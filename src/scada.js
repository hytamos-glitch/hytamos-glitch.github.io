import {T,C,floor,mat,mesh,box,label,screen,packets,v,cable,ease,clamp} from './engine.js';
// Miroirs cylindro-paraboliques, d'apres la photo de la centrale : y = x^2/4f
function trough(L,w=1.5,f=.45){const n=18,g=new T.PlaneGeometry(1,L,n,1),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i)*w,z=p.getY(i);p.setXYZ(i,x,x*x/(4*f),z)}g.computeVertexNormals();return g}
export default s=>{
  const sand=mat(0xa9805a,{roughness:.95,metalness:0}),dark=mat(0x141722,{roughness:.8}),conc=mat(0xb9b4aa,{roughness:.9}),steel=mat(0xc3cad4,{metalness:.85,roughness:.28});
  floor(s).position.y=-.5;
  const plant=new T.Group();plant.position.set(6.4,0,0);s.add(plant);
  box(10.4,.5,10.6,sand,0,-.25,0,plant);
  // champ solaire
  const mir=new T.MeshStandardMaterial({color:0xdfe9f5,metalness:1,roughness:.08,side:T.DoubleSide,envMapIntensity:2.2}),G=trough(7),rows=[];
  for(let i=0;i<4;i++){const g=new T.Group();g.position.set(-4+i*1.75,.95,1.3);plant.add(g);
    const tilt=new T.Group();g.add(tilt);mesh(G,mir,0,-.25,0,tilt);
    const tube=mesh(new T.CylinderGeometry(.05,.05,7.1,10),new T.MeshStandardMaterial({color:0x331a10,emissive:0xff7a2a,emissiveIntensity:1.1}),0,.2,0,tilt);tube.rotation.x=Math.PI/2;
    for(let k=-3;k<=3;k+=1.5){box(.07,.9,.07,steel,0,-.5,k,g);box(.04,.42,.04,steel,0,0,k,tilt)}rows.push(tilt)}
  // bloc de puissance : turbine, stockage de sels fondus, aerocondenseur
  const pb=new T.Group();pb.position.set(3.4,0,-1.2);plant.add(pb);
  box(1.9,1.3,2.2,conc,0,.65,2.6,pb);box(2,.12,2.3,mat(0x7a2f22),0,1.36,2.6,pb);
  for(const z of[-.2,-2.3]){mesh(new T.CylinderGeometry(.85,.85,1.35,32),steel,0,.68,z,pb);mesh(new T.ConeGeometry(.88,.32,32),steel,0,1.51,z,pb)}
  const ctrl=new T.Group();ctrl.position.set(-2.4,0,-3.9);plant.add(ctrl); // salle de controle
  box(3.4,1.2,1.5,conc,0,.6,0,ctrl);const glass=box(3,.5,.06,new T.MeshStandardMaterial({color:0x0c1a2a,emissive:0x4aa3ff,emissiveIntensity:.7}),0,.75,.76,ctrl);
  const l1=label('Salle de contrôle · ScadaBR');l1.position.set(4,2.35,-3.9);s.add(l1);
  const l0=label('Centrale solaire');l0.position.set(9.7,3.3,-3.2);s.add(l0);
  // attaquant
  const at=new T.Group();at.position.set(-11,0,0);s.add(at);box(2.6,.2,2.6,mat(0x2a1118),0,-.4,0,at);
  box(1.5,.08,1,mat(0x20232e,{metalness:.7}),0,.35,.2,at);box(1.1,.55,.8,mat(0x1b1d27),0,0,.2,at);
  const lid=box(1.5,.95,.06,mat(0x20232e,{metalness:.7}),0,.85,-.35,at);lid.rotation.x=-.2;
  const lp=mesh(new T.PlaneGeometry(1.36,.8),new T.MeshBasicMaterial({color:C.red,toneMapped:false}),0,.86,-.31,at);lp.rotation.x=-.2;
  const la=label('Attaquant · Kali Linux',{edge:'#ff2a3d'});la.position.set(-11,2.2,0);s.add(la);
  // pare-feu en rack
  const fw=new T.Group();fw.position.set(-4.3,0,0);s.add(fw);
  box(1.3,2.3,2.5,mat(0x1c202c,{metalness:.7,roughness:.35}),0,.75,0,fw);
  const leds=[];for(let r=0;r<4;r++){box(.05,.42,2.2,mat(r==1?0xc8202f:0x2c3242,{metalness:.5}),-.66,.05+r*.5,0,fw);for(let k=0;k<8;k++)leds.push(mesh(new T.BoxGeometry(.03,.07,.09),new T.MeshBasicMaterial({color:C.green,toneMapped:false}),-.7,.05+r*.5,-.85+k*.2,fw))}
  const lf=label('Pare-feu FortiGate',{edge:'#ff2a3d'});lf.position.set(-4.3,2.8,0);s.add(lf);
  // murs de segmentation
  const wm=(c)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false,toneMapped:false});
  const wall=(x,z,w,ry,c)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;s.add(g);const a=new T.Mesh(new T.PlaneGeometry(w,2),wm(c));a.position.y=1;g.add(a);
    const e=new T.Mesh(new T.BoxGeometry(w,.06,.06),wm(c));e.position.y=2;g.add(e);g.userData=[a.material,e.material];return g};
  const walls=[wall(1,0,10.8,Math.PI/2,C.blue),wall(6.4,5.45,10.8,0,C.blue),wall(6.4,-5.45,10.8,0,C.blue),wall(11.8,0,10.8,Math.PI/2,C.blue),wall(-2.2,4.4,2.6,Math.PI/2,C.amber),wall(-.7,3.1,3,0,C.amber),wall(-.7,5.7,3,0,C.amber),wall(.8,4.4,2.6,Math.PI/2,C.amber)];
  const dmz=new T.Group();dmz.position.set(-.7,0,4.4);s.add(dmz);box(3,.3,2.6,mat(0x2b2417),0,-.35,0,dmz);for(const x of[-.6,.6])box(.7,1.1,1,mat(0x2a2f3d,{metalness:.6}),x,.35,0,dmz);
  const zl=[label('Zone SCADA',{edge:'#4aa3ff'}),label('DMZ',{edge:'#ffb648'})];zl[0].position.set(9.6,2.7,4.6);zl[1].position.set(-.7,2.6,4.4);zl.forEach(x=>s.add(x));
  // supervision et preuve
  const spl=screen('assets/img/splunk.jpg',4.9,3,s,-3.6,2.6,-6.6);spl.rotation.y=.12;
  const ls=label('Splunk · journaux centralisés',{edge:'#35d28a'});ls.position.set(-3.6,4.7,-6.6);s.add(ls);
  const nm=screen('assets/img/nmap.jpg',5.6,.76,s,-9.6,3.7,-2.4);nm.rotation.y=.3;
  cable(s,[v(-9.9,-.3,0),v(-7,-.35,0),v(-5,-.3,0)]);cable(s,[v(-3.6,-.3,0),v(-1,-.3,-1.6),v(1.4,-.2,-3)]);const cs=cable(s,[v(-4.3,-.3,-1.2),v(-4.6,-.3,-3.6),v(-3.8,.6,-6.5)]);
  const bad=packets(s,7,C.red,.16),good=packets(s,5,C.blue,.12),logs=packets(s,8,C.green,.1);
  const P1=[v(-10,.6,0),v(-7,.8,0),v(-3,1.9,-.4),v(0,1.4,-2.4),v(3,.8,-3.4)],P2=[v(-10,.6,0),v(-7.4,.8,0),v(-5.1,.7,0)],PL=[v(-4.3,1.8,-1.2),v(-4.7,2.7,-3.4),v(-3.8,2.4,-6.3)],PG=[v(4,.4,-3.2),v(3.6,.35,-1),v(2.6,.4,2),v(4.2,.4,4.6)];
  const hit=mesh(new T.TorusGeometry(.7,.05,8,40),new T.MeshBasicMaterial({color:C.red,transparent:true,toneMapped:false}),-5.15,.75,0,s);hit.rotation.y=Math.PI/2;hit.castShadow=false;
  let w=0,sw=0,dn=0,nmv=0,prev=0;
  const steps=[
   {title:'La centrale',text:"Une centrale solaire se pilote à distance : des automates règlent les miroirs et la turbine. Ils parlent en Modbus TCP, un protocole sans mot de passe ni chiffrement.",m:[[6.3,.2,0],7.8],cam:[[-1,8.5,17],[5.6,.4,0]]},
   {title:'Le danger',text:"Sans protection, un attaquant qui atteint ce réseau peut parler directement aux équipements. Rien ne vérifie qui il est.",m:[[-1.6,.4,-1],13],cam:[[-4,9.5,21],[-1.2,.2,0]]},
   {title:'On sépare',text:"Première défense : découper le réseau. Le pare-feu FortiGate se place au centre, et chaque zone est isolée des autres.",m:[[3,0,.3],11.8],cam:[[-5,11.5,19],[1.8,0,.4]]},
   {title:"L'attaque est bloquée",text:"Le scan lancé vers la zone SCADA s'arrête au pare-feu. Résultat réel du test Nmap : 256 adresses testées, 0 machine visible.",m:[[-7.6,1.7,-1],7],cam:[[-12.5,4.6,12],[-6.4,1.5,-.8]]},
   {title:'On surveille',text:"Chaque tentative laisse une trace dans Splunk. Les 6 scénarios d'attaque du laboratoire ont été détectés et journalisés.",m:[[-3.3,2.2,-4.6],4.6],cam:[[1.5,6.2,8],[-3.1,2.1,-4.6]]}];
  return {steps,update(t,i,st){const dt=clamp(t-prev,0,.1),k=1-Math.exp(-dt*4);prev=t;
    w+=((i>=2?1:0)-w)*k;sw+=((i>=4?1:0)-sw)*k;dn+=((i==1?1:0)-dn)*k;nmv+=((i==3?1:0)-nmv)*k;
    walls.forEach(g=>{g.scale.y=Math.max(.01,ease(w));g.userData[0].opacity=.13*w;g.userData[1].opacity=.9*w});
    fw.position.y=-3.2*(1-ease(w));fw.visible=w>.02;dmz.visible=w>.05;lf.material.opacity=i==4?0:w;zl.forEach(x=>x.material.opacity=i==4?0:w);
    cs.visible=sw>.2;spl.scale.setScalar(Math.max(.001,ease(sw)));ls.material.opacity=globalThis.film?0:sw;nm.scale.setScalar(Math.max(.001,ease(nmv)));nm.visible=!globalThis.film;
    at.visible=i==1||i==3;la.material.opacity=i==1||i==3?1:0;l0.material.opacity=i==0?1:0;l1.material.opacity=i<3?1:0;
    rows.forEach((r,n)=>r.rotation.z=-.5+.06*Math.sin(t*.25+n*.2));
    glass.material.emissive.setHex(dn>.5?C.red:C.blue);glass.material.emissiveIntensity=.7+dn*(.6+.6*Math.sin(t*9));
    good.follow(t,PG,{speed:.25});
    if(i==1)bad.follow(t,P1,{speed:.28});else bad.follow(t,P2,{speed:.55,show:i>=3?1:0});
    logs.follow(t,PL,{speed:.4,show:sw});
    const p=(t*1.6)%1;hit.visible=i>=3;hit.scale.setScalar(.4+p*1.1);hit.material.opacity=1-p;
    leds.forEach((l,n)=>l.material.color.setHex(i>=3&&n%8>4&&Math.sin(t*12+n)>0?C.red:C.green))}}}
