import {T,C,floor,mat,mesh,box,label,screen,packets,v,cable,ease,clamp} from './engine.js';
export default s=>{
  floor(s);
  // serveur rack 2U ouvert
  const sv=new T.Group();s.add(sv);const met=mat(0x9aa3b2,{metalness:.85,roughness:.34}),blk=mat(0x15171f,{metalness:.5,roughness:.45}),pcb=mat(0x12362a,{roughness:.7});
  box(9,.08,6.4,met,0,.1,0,sv);for(const x of[-4.5,4.5])box(.08,1.3,6.4,met,x,.72,0,sv);box(9,1.3,.08,met,0,.72,-3.2,sv);box(8.6,.06,4,pcb,0,.18,-1,sv);
  box(9.1,1.36,.14,blk,0,.74,3.24,sv);const leds=[];
  for(let i=0;i<8;i++){box(1,.98,.1,mat(0x2b303d,{metalness:.6}),-3.7+i*1.06,.74,3.33,sv);for(let k=0;k<3;k++)box(.7,.05,.03,blk,-3.75+i*1.06,.5+k*.17,3.39,sv);leds.push(mesh(new T.SphereGeometry(.05,10,8),new T.MeshBasicMaterial({color:C.green,toneMapped:false}),-3.32+i*1.06,1.08,3.4,sv))}
  const fans=[];for(let i=0;i<5;i++){const f=new T.Group();f.position.set(-3.4+i*1.7,.75,1.9);sv.add(f);box(1.5,1.15,.5,blk,0,0,0,f).visible=true;const r=mesh(new T.TorusGeometry(.5,.05,8,28),met,0,0,-.27,f);const h=new T.Group();h.position.z=-.28;f.add(h);for(let k=0;k<7;k++){const b=box(.12,.42,.03,met,0,.24,0,new T.Group());const g=new T.Group();g.rotation.z=k/7*Math.PI*2;g.add(b);b.rotation.y=.5;h.add(g)}fans.push(h)}
  for(const x of[-1.9,1.9]){for(let k=0;k<14;k++)box(1.7,.72,.04,met,x,.62,-1.75+k*.125,sv);for(let k=0;k<6;k++)for(const d of[-1,1])box(.07,.52,1.8,mat(0x1d6b4a),x+d*(1.05+k*.0)+d*(k%3)*.14,.5,-.95,sv)}
  // couvercle
  const lid=new T.Group();lid.position.set(0,1.42,-3.2);sv.add(lid);const lm=mat(0x9aa3b2,{metalness:.85,roughness:.34,transparent:true}),top=box(9,.07,6.4,lm,0,0,3.2,lid);
  // reseaux virtuels et machines
  const plane=(x,w,c)=>{const g=new T.Group();g.position.set(x,3.3,0);s.add(g);const a=new T.Mesh(new T.BoxGeometry(w,.12,4),new T.MeshStandardMaterial({color:c,transparent:true,opacity:.5,emissive:c,emissiveIntensity:.5}));g.add(a);
    const e=new T.LineSegments(new T.EdgesGeometry(a.geometry),new T.LineBasicMaterial({color:c}));g.add(e);return g};
  const n0=plane(-3.4,3.4,C.amber),n1=plane(2.2,6.2,C.blue);
  const vm=(x,c,name)=>{const g=new T.Group();g.position.set(x,4.4,0);s.add(g);
    const m=new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.16,roughness:.05,metalness:0,side:T.DoubleSide,depthWrite:false});g.add(new T.Mesh(new T.BoxGeometry(1.9,1.9,1.9),m));
    const e=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.9,1.9,1.9)),new T.LineBasicMaterial({color:c}));g.add(e);
    const core=mesh(new T.BoxGeometry(.8,.8,.8),new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.45,roughness:.3}),0,0,0,g);const l=label(name,{size:.54});l.position.set(x,5.95,0);s.add(l);return {g,e,core,l,m,c}};
  const V=[vm(-3.4,C.amber,'vCenter'),vm(.6,C.blue,'Windows Server'),vm(4.1,C.blue,'Poste client')];
  const L0=label('vSwitch0 · gestion',{edge:'#ffb648',size:.5}),L1=label('vSwitch1 · production',{edge:'#4aa3ff',size:.5});L0.position.set(-3.4,2.75,2.3);L1.position.set(2.2,2.75,2.3);s.add(L0,L1);
  const ls=label('Serveur physique',{});ls.position.set(0,2.3,3.4);s.add(ls);const lh=label('Hyperviseur VMware ESXi',{edge:'#35d28a'});lh.position.set(0,2.4,3.6);s.add(lh);
  const snap=vm(4.1,C.green,'Snapshot');snap.l.position.set(7.4,5.95,0);
  const barrier=new T.Mesh(new T.PlaneGeometry(4.4,3.4),new T.MeshBasicMaterial({color:C.red,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false,toneMapped:false}));barrier.position.set(-1.25,4.5,0);barrier.rotation.y=Math.PI/2;s.add(barrier);
  const scr=screen('assets/img/esxi.jpg',6,2.81,s,0,8.6,-5);const lsc=label('Capture réelle · hôte ESXi',{size:.5});lsc.position.set(0,10.5,-5);s.add(lsc);
  const res=[0,1,2].map(()=>packets(s,6,C.green,.09)),R=[-3.4,.6,4.1].map(x=>[v(x*.55,.9,-1),v(x*.8,2.2,-.4),v(x,3.9,0)]);
  const ping=packets(s,5,C.red,.13),PP=[v(.7,4.4,.9),v(-.3,4.5,1.1),v(-1.15,4.5,1.1)],svc=packets(s,6,C.blue,.13),PS=[v(.7,4.5,.6),v(2.3,5.1,1.2),v(3.9,4.5,.6)];
  let up=0,net=0,b=0,o=0,prev=0,sh=0;
  const steps=[
   {title:'Un seul serveur',text:"Une entreprise a besoin de plusieurs serveurs. En acheter un par service coûte cher et reste souvent sous-utilisé.",m:[[0,.7,0],5.9],cam:[[7,6.5,12.5],[0,.7,0]]},
   {title:'On virtualise',text:"L'hyperviseur VMware ESXi partage le processeur, la mémoire et le disque. Un seul serveur fait tourner plusieurs machines virtuelles.",m:[[0,5,0],5.6],cam:[[5,8.5,22.5],[0,5.5,0]]},
   {title:'On isole',text:"Deux réseaux virtuels séparent l'administration de la production. Test réel : un ping entre les deux échoue à 100 %.",m:[[0,3.5,0],6.2],cam:[[-4.5,8,15],[.4,3.6,0]]},
   {title:'On centralise',text:"Windows Server gère les comptes et les adresses du réseau : Active Directory, DNS et DHCP. Le poste client rejoint le domaine.",m:[[.1,3.6,0],6.8],cam:[[5,7,14],[1,3.9,0]]},
   {title:'On restaure',text:"Une machine tombe en panne ? Un snapshot, copie de son état, la remet en service en moins de 2 minutes.",m:[[1.2,3.7,0],6.9],cam:[[7,6.8,14],[2.8,3.8,0]]}];
  return {steps,update(t,i,st){const dt=clamp(t-prev,0,.1),k=1-Math.exp(-dt*3);prev=t;
    o+=((i==0?ease((st-.8)/1.4):1)-o)*k*1.4;up+=((i>=1?1:0)-up)*k;net+=((i>=2?1:0)-net)*k;b+=((i==2?1:0)-b)*k;sh+=((i==1?1:0)-sh)*k;
    lid.position.y=1.42+2.6*o;lm.opacity=1-ease(o*1.5-.45);lid.visible=lm.opacity>.01;top.castShadow=o<.3;fans.forEach((f,n)=>f.rotation.z=t*9+n);leds.forEach((l,n)=>l.material.color.setHex(Math.sin(t*(5+n)+n*2)>-.2?C.green:0x0d3b28));
    ls.material.opacity=i==0&&!(globalThis.film&&st<2.8)?1:0;lh.material.opacity=i==1?up:0;
    n0.visible=n1.visible=net>.03;n0.scale.x=n1.scale.x=Math.max(.01,ease(net));L0.material.opacity=L1.material.opacity=i==4?0:net;
    const c=i==4?st%9:0,fail=i==4&&c>1.2&&c<5.2,back=i==4?ease((c-3.4)/1.6):0;
    V.forEach((m,n)=>{const e=ease(up*1.4-n*.13);m.g.visible=e>.01;m.g.scale.setScalar(Math.max(.01,e));m.g.position.y=1+3.4*e+.05*Math.sin(t*1.4+n);m.l.material.opacity=ease(up*2-1);m.core.rotation.y=t*.5+n;m.core.rotation.x=.4});
    const m=V[2],f=i==4?ease((c-1.2)/1)*(1-(c>5?1:0)):0;m.g.rotation.z=-.5*f;m.g.position.y-=1*f;m.core.material.color.setHex(fail?0x55121a:C.blue);m.core.material.emissive.setHex(fail?C.red:C.blue);m.core.material.emissiveIntensity=fail?.4+.4*Math.sin(t*14):.45;m.e.material.color.setHex(fail?C.red:C.blue);
    const sv_=i==4&&c<5.1;snap.g.visible=sv_;snap.l.material.opacity=sv_&&c<3.4?1:0;snap.g.position.set(7.4-3.3*back,4.4,0);snap.core.rotation.y=t;snap.g.scale.setScalar(.85+.15*back);
    barrier.material.opacity=b*(.16+.08*Math.sin(t*6));ping.follow(t,PP,{speed:.7,show:b});svc.follow(t,PS,{speed:.45,show:i==3?1:0});
    res.forEach((p,n)=>p.follow(t+n*.3,R[n],{speed:.5,show:i==1?up:0}));
    scr.scale.setScalar(Math.max(.001,ease(sh)));lsc.material.opacity=sh}}}
