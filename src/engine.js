import * as T from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
export {T};
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
export const C={red:0xff2a3d,blue:0x4aa3ff,green:0x35d28a,amber:0xffb648,ink:0x0b0c14,steel:0x8d97a8};
export const floor=s=>{const m=new T.MeshStandardMaterial({color:0x10121c,roughness:1,metalness:0,envMapIntensity:.3}),o=new T.Mesh(new T.CircleGeometry(60,48),m);o.rotation.x=-Math.PI/2;o.receiveShadow=true;s.add(o);return o};
export const mat=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.55,metalness:.2,...o});
export function mesh(geo,m,x=0,y=0,z=0,parent){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent&&parent.add(o);return o}
export const box=(w,h,d,m,x,y,z,p)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p);
export function label(text,{size=.62,color='#fff',bg='rgba(8,9,16,.88)',edge='rgba(255,255,255,.22)'}={}){
  const c=document.createElement('canvas'),g=c.getContext('2d'),f='600 52px Archivo,system-ui,sans-serif';
  g.font=f;const w=Math.ceil(g.measureText(text).width)+56;c.width=w;c.height=88;
  g.font=f;g.fillStyle=bg;g.strokeStyle=edge;g.lineWidth=3;g.beginPath();g.roundRect(2,2,w-4,84,18);g.fill();g.stroke();
  g.fillStyle=color;g.textBaseline='middle';g.fillText(text,28,46);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
  const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthTest:false,toneMapped:false}));
  s.scale.set(size*w/88,size,1);s.renderOrder=10;return s}
const loader=new T.TextureLoader();
export function screen(url,w,h,parent,x,y,z){ // ecran avec une vraie capture
  const g=new T.Group();g.position.set(x,y,z);
  box(w+.24,h+.24,.16,mat(0x14161f,{metalness:.6,roughness:.4}),0,0,-.1,g);
  const t=loader.load(url,()=>g.userData.dirty=true);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,toneMapped:false}));g.add(m);parent.add(g);return g}
export function packets(parent,n,color,r=.13){ // paquets de donnees qui suivent un trajet
  const m=new T.InstancedMesh(new T.IcosahedronGeometry(r,1),new T.MeshBasicMaterial({color,toneMapped:false}),n);
  m.frustumCulled=false;parent.add(m);const o=new T.Object3D();
  m.follow=(t,pts,{from=0,to=1,speed=.3,show=1}={})=>{const cur=m.userData.k===pts?m.userData.c:(m.userData.k=pts,m.userData.c=new T.CatmullRomCurve3(pts,false,'centripetal'));
    for(let i=0;i<n;i++){const u=((t*speed+i/n)%1);cur.getPoint(from+(to-from)*u,o.position);o.scale.setScalar(show*Math.min(1,u*8,(1-u)*8)+1e-4);o.updateMatrix();m.setMatrixAt(i,o.matrix)}
    m.instanceMatrix.needsUpdate=true;m.visible=show>.01};
  return m}
export const v=(x,y,z)=>new T.Vector3(x,y,z);
export function cable(parent,pts,color=0x39415a,r=.035){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,false,'centripetal'),40,r,6),mat(color,{metalness:.4}),0,0,0,parent)}

export function mount(el,build,{onStep}={}){
  const canvas=el.querySelector('canvas');
  const r=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
  const small=matchMedia('(max-width:760px)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  r.setPixelRatio(Math.min(devicePixelRatio,small?1.5:2));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
  r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
  const s=new T.Scene();s.background=new T.Color(0x0a0b12);s.fog=new T.Fog(0x0a0b12,24,46);
  const pm=new T.PMREMGenerator(r);s.environment=pm.fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.45;
  const key=new T.DirectionalLight(0xfff0dd,2.6);key.position.set(9,16,10);key.castShadow=true;key.shadow.mapSize.set(small?1024:2048,small?1024:2048);
  Object.assign(key.shadow.camera,{left:-16,right:16,top:14,bottom:-14,far:50});key.shadow.bias=-.0005;key.shadow.normalBias=.03;s.add(key);
  const rim=new T.DirectionalLight(0xff3348,.8);rim.position.set(-12,7,-12);s.add(rim);
  const cam=new T.PerspectiveCamera(36,1,.1,200),ctl=new OrbitControls(cam,canvas);
  ctl.enableZoom=false;ctl.enablePan=false;ctl.enableDamping=true;ctl.minPolarAngle=.5;ctl.maxPolarAngle=1.5;canvas.style.touchAction='pan-y';
  const sc=build(s);let step=0,t0=0,t=0,free=false,vis=false,last=0,raf=0;
  let lab=1,labNow=1;const tags=[];s.traverse(o=>{if(o.isSprite)tags.push([o,o.scale.clone()])});
  const goal={p:v(0,0,0),q:v(0,0,0)};
  const aim=()=>{const st=sc.steps[step],c=st.cam,a=cam.aspect,d=v(...c[0]).sub(v(...c[1])),base=d.length();let len=base*(a<1.5?Math.min(1.35,1.5/a):1);goal.q.set(...c[1]);
    if(a<1.15&&st.m){goal.q.set(...st.m[0]);len=st.m[1]/(Math.tan(cam.fov*Math.PI/360)*a)}
    goal.p.copy(d).setLength(len).add(goal.q);lab=clamp(len/base,1,1.15)};
  const size=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.setViewOffset(w,h,0,h*.13,w,h);aim()};
  const draw=(dt,snap)=>{const k=snap?1:1-Math.exp(-dt*2.6);if(!free){cam.position.lerp(goal.p,k);ctl.target.lerp(goal.q,k)}
    ctl.update();const far=cam.position.distanceTo(ctl.target);s.fog.near=far+7;s.fog.far=far+30;
    labNow+=(lab-labNow)*k;tags.forEach(([o,b])=>o.scale.copy(b).multiplyScalar(labNow));sc.update(t,step,t-t0);r.render(s,cam)};
  const loop=n=>{raf=0;const dt=clamp((n-last)/1000,0,.05);last=n;t+=dt;draw(dt);if(vis&&!document.hidden)raf=requestAnimationFrame(loop)};
  const wake=()=>{if(vis&&!raf&&!document.hidden){last=performance.now();raf=requestAnimationFrame(loop)}};
  const go=i=>{step=i;t0=t;free=false;aim();onStep&&onStep(i);wake()};
  ctl.addEventListener('start',()=>free=true);
  new ResizeObserver(()=>{size();draw(0,!free)}).observe(canvas);
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;wake()},{rootMargin:'80px'}).observe(canvas);
  document.addEventListener('visibilitychange',wake);
  size();draw(0,true);
  // rendu image par image, pour les videos
  const at=(i,time,snap,turn=0)=>{vis=false;cancelAnimationFrame(raf);raf=0;if(i!==step){step=i;t0=t}aim();if(turn)goal.p.sub(goal.q).applyAxisAngle(v(0,1,0),turn).add(goal.q);t=t0+time;free=false;draw(1/30,snap)};
  return {go,at,steps:sc.steps,get step(){return step},calm,info:()=>r.info.render}}
