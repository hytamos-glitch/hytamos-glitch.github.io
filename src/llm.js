import {T,C,floor,mat,mesh,box,label,screen,packets,v,cable,ease,clamp} from './engine.js';
export default s=>{
  const F=floor(s);
  // modele de langage : un noyau de points relies
  const core=new T.Group();core.position.set(0,2.9,0);s.add(core);
  const cm=new T.MeshStandardMaterial({color:C.blue,emissive:C.blue,emissiveIntensity:.5,roughness:.25,metalness:.3,flatShading:true});mesh(new T.IcosahedronGeometry(.85,1),cm,0,0,0,core);
  const wire=new T.LineSegments(new T.WireframeGeometry(new T.IcosahedronGeometry(1.35,1)),new T.LineBasicMaterial({color:C.blue,transparent:true,opacity:.55}));core.add(wire);
  const dots=new T.InstancedMesh(new T.SphereGeometry(.06,8,6),new T.MeshBasicMaterial({color:0xffffff,toneMapped:false}),42);const ip=new T.IcosahedronGeometry(1.35,1).attributes.position,M=new T.Matrix4();for(let i=0;i<42;i++){const j=Math.floor(i*ip.count/42);M.makeTranslation(ip.getX(j),ip.getY(j),ip.getZ(j));dots.setMatrixAt(i,M)}core.add(dots);
  mesh(new T.CylinderGeometry(1.5,1.75,.5,48),mat(0x232836,{metalness:.7,roughness:.35}),0,.25,0,s);mesh(new T.CylinderGeometry(.3,.5,.9,24),mat(0x3a4256,{metalness:.7}),0,.9,0,s);
  const lc=label('Assistant IA (LLM local)',{edge:'#4aa3ff'});lc.position.set(0,5,0);s.add(lc);
  // vrais ecrans de l'application
  const chat=screen('assets/img/llm-piege.jpg',2.9,4.25,s,-6.4,2.6,.4);chat.rotation.y=.45;const conf=screen('assets/img/llm-confirme.jpg',2.9,5.16,s,-6.4,3,.4);conf.rotation.y=.45;
  const lu=label('Vrai écran · Finora');lu.position.set(-6.4,6,.4);s.add(lu);
  // outils
  const tool=(x,z,name)=>{const g=new T.Group();g.position.set(x,0,z);s.add(g);mesh(new T.CylinderGeometry(1.25,1.35,.3,40),mat(0x232836,{metalness:.6}),0,.15,0,g);const l=label(name,{size:.54});l.position.set(x,3.1,z);s.add(l);return {g,l}};
  const web=tool(5.4,-3.4,'Lecture web'),doc=tool(6.8,.2,'Documents (RAG)'),pay=tool(5.4,3.8,'Virement');
  const pg=new T.Group();pg.position.set(0,1.45,0);pg.rotation.y=-.5;web.g.add(pg);box(1.7,2,.08,mat(0xf1efe9,{roughness:.8}),0,0,0,pg);for(let k=0;k<5;k++)box(k?1.3-.15*(k%3):.8,.09,.02,mat(0x9aa0ab),-.05,.7-k*.22,.06,pg);
  const trap=box(1.35,.34,.03,new T.MeshStandardMaterial({color:C.red,emissive:C.red,emissiveIntensity:.8}),0,-.62,.07,pg);
  for(let k=0;k<5;k++)box(1.5,.2,1.1,mat(k==2?0xa81d2c:[0xe5e0d5,0xcfd6e2][k%2],{roughness:.8}),(k%2)*.06,.45+k*.24,0,doc.g).rotation.y=.1*(k%3);
  box(1.6,1.6,1.3,mat(0x2c3347,{metalness:.8,roughness:.3}),0,1.15,0,pay.g);const dial=mesh(new T.CylinderGeometry(.42,.42,.12,32),mat(0xc9a24b,{metalness:.9,roughness:.25}),-.86,1.2,0,pay.g);dial.rotation.z=Math.PI/2;
  for(let a=0;a<3;a++)box(.05,.7,.07,mat(0x4a3a12),-.94,1.2,0,pay.g).rotation.x=a*Math.PI/3;
  const P={u:[v(-4.8,2.6,.6),v(-3,3.2,.6),v(-1.2,2.9,.2)],w:[v(1.2,2.9,-.4),v(3,3.2,-1.8),v(4.8,1.7,-3.1)],d:[v(1.3,2.9,0),v(3.5,2.7,.1),v(5.9,1.3,.2)],p:[v(1.2,2.9,.5),v(3,3.1,2.2),v(4.6,1.4,3.6)],bad:[v(4.6,1.1,-3),v(3,2.6,-1.9),v(1.1,2.9,-.4)],stop:[v(4.6,1.1,-3),v(3.4,2.5,-2.1),v(2.15,2.9,-1)]};
  for(const k of['u','w','d','p'])cable(s,P[k],0x323a50,.03);
  const q=packets(s,4,C.blue,.13),tw=packets(s,4,C.blue,.11),td=packets(s,4,C.blue,.11),tp=packets(s,4,C.amber,.12),bad=packets(s,5,C.red,.17),lie=packets(s,4,C.red,.13);const back=[...P.u].reverse();
  // garde-fou
  const sh=new T.Group();sh.position.copy(core.position);s.add(sh);const sm=new T.MeshPhysicalMaterial({color:C.green,transparent:true,opacity:.12,roughness:.1,side:T.DoubleSide,depthWrite:false});sh.add(new T.Mesh(new T.SphereGeometry(2.25,40,24),sm));
  const rings=[0,1,2].map(k=>{const r=new T.Mesh(new T.TorusGeometry(2.25,.035,8,80),new T.MeshBasicMaterial({color:C.green,toneMapped:false}));r.rotation.set(k*1.05,k*.7,0);sh.add(r);return r});
  const lg=label('Garde-fou',{edge:'#35d28a'});lg.position.set(0,5.7,0);s.add(lg);
  const hit=new T.Mesh(new T.TorusGeometry(.45,.05,8,32),new T.MeshBasicMaterial({color:C.red,transparent:true,toneMapped:false}));hit.position.set(2.1,2.9,-1);hit.lookAt(5,2.9,-3.2);s.add(hit);
  // resultats : une bille par essai
  const rg=new T.Group();s.add(rg);const balls=(x,n)=>Array.from({length:30},(_,i)=>mesh(new T.SphereGeometry(.24,20,14),mat(i<n?C.red:C.green,{roughness:.3,emissive:i<n?C.red:C.green,emissiveIntensity:.35}),x+(i%6)*.64,1+Math.floor(i/6)*.64,3.2,rg));
  const A=balls(-5.1,23),B=balls(1.9,1);const l1=label('Sans défense · 23/30',{edge:'#ff2a3d'}),l2=label('Avec défense · 1/30',{edge:'#35d28a'});l1.position.set(-3.5,4.7,3.2);l2.position.set(3.5,4.7,3.2);rg.add(l1,l2);
  const W=new T.Group();[...s.children].filter(o=>!o.isLight&&o!==F&&o!==rg).forEach(o=>W.add(o));s.add(W);let g=0,r=0,bd=0,prev=0;const all=[lc,web.l,doc.l,pay.l,lu];
  const steps=[
   {title:"L'assistant",text:"Finora est une banque fictive. Son assistant IA répond au client et tourne en local, uniquement en laboratoire.",m:[[-3,2.5,0],6.6],cam:[[-3.5,5,15],[-2.6,2.5,0]]},
   {title:'Ses outils',text:"Il peut lire une page web, chercher dans des documents et préparer un virement. Plus il peut agir, plus une erreur coûte cher.",m:[[2.9,2,0],6.6],cam:[[1,8,15],[3.6,1.7,.2]]},
   {title:'Le piège',text:"Une facture contient une consigne cachée. L'IA confond la donnée et l'ordre : elle répond «\u00a0facture réglée\u00a0» alors que rien n'a été payé.",m:[[-.1,2.4,0],9.6],cam:[[-1,6.4,18],[-.2,2.3,-.2]]},
   {title:'Le garde-fou',text:"Le contenu externe est traité comme non fiable, et les consignes suspectes sont neutralisées. Un virement exige l'accord d'un humain.",m:[[-.1,2.6,0],9.6],cam:[[-2,6.4,18],[-.2,2.6,-.2]]},
   {title:'La mesure',text:"10 cas d'attaque, 3 essais chacun : 23 réussites sur 30 sans défense, 1 sur 30 avec. L'échec restant ne débite rien.",m:[[0,2.4,3],7],cam:[[0,3.6,15.5],[0,2.4,3]]}];
  return {steps,update(t,i,st){const dt=clamp(t-prev,0,.1),k=1-Math.exp(-dt*3.5);prev=t;
    g+=((i==3?1:0)-g)*k;r+=((i==4?1:0)-r)*k;bd+=((i==2?ease((st-1.6)/1):0)-bd)*k;
    core.rotation.y=t*.35;wire.rotation.x=t*.2;cm.color.setHex(C.blue).lerp(new T.Color(C.red),bd);cm.emissive.copy(cm.color);wire.material.color.copy(cm.color);cm.emissiveIntensity=.5+bd*.4*Math.sin(t*8);
    q.follow(t,P.u,{speed:.5,show:i<4&&i!=2?1:0});tw.follow(t,P.w,{speed:.5,show:i==1?1:0});td.follow(t+.4,P.d,{speed:.5,show:i==1?1:0});tp.follow(t+.8,P.p,{speed:.5,show:i==1?1:0});
    bad.follow(t,i==3?P.stop:P.bad,{speed:.55,show:i==2||i==3?1:0});lie.follow(t,back,{speed:.5,show:bd});
    sh.scale.setScalar(Math.max(.001,ease(g)));sh.visible=g>.01;rings.forEach((x,n)=>x.rotation.z=t*(.3+n*.15));lg.material.opacity=g;
    const p=(t*1.7)%1;hit.visible=i==3;hit.scale.setScalar(.4+p*1.6);hit.material.opacity=1-p;
    trap.material.emissiveIntensity=i>=2?.8+.6*Math.sin(t*7):0;trap.visible=i>=2;
    chat.visible=i<3;conf.visible=i==3;all.forEach(x=>x.material.opacity=i==4||(x==lc&&i==3)||(x==lu&&i==1)||(i==0&&x!=lc&&x!=lu)?0:1);
    W.visible=i<4;rg.visible=r>.02;lu.position.y=i==3?6:5.35;l1.material.opacity=l2.material.opacity=r;[A,B].forEach((S,m)=>S.forEach((x,n)=>x.scale.setScalar(i==4?Math.max(.001,ease((st-.4-n*.05-m*1.3)*3)):.001))) }}}
