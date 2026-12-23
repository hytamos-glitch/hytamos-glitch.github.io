const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)],root=document.documentElement;
// intro et choix de la vue
const intro=$('#intro');if(intro){const A=$('#introA'),B=$('#introB');
const rest=()=>$$('nav,header,main,footer');
const lock=on=>rest().forEach(e=>e.inert=on);
function leave(mode){try{sessionStorage.vu=1}catch(e){}
  lock(false);if(mode)try{sessionStorage.mode=mode}catch(e){}
  intro.classList.add('out');setTimeout(()=>{root.classList.remove('intro-on');intro.classList.remove('out')},matchMedia('(prefers-reduced-motion:reduce)').matches?0:560);
  const to={simple:'#projets',tech:'#projets',parcours:'#apropos',tout:'#top'}[mode];if(to)$(to).scrollIntoView({behavior:'instant'})}
function profiles(){A.classList.add('off');B.hidden=false;$('button',B).focus({preventScroll:true})}
$('#enter').onclick=profiles;$('#skip').onclick=()=>leave();$$('.profiles button').forEach(b=>b.onclick=()=>leave(b.dataset.mode));
$('#who').onclick=()=>{root.classList.add('intro-on');lock(true);profiles()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('intro-on'))leave()});
if(root.classList.contains('intro-on')){lock(true);$('#enter').focus({preventScroll:true})}}
// vue technique : details deja ouverts sur les pages projets
try{if(sessionStorage.mode==='tech')$$('details').forEach(d=>d.open=true)}catch(e){}
// menu
const nav=$('#nav'),burger=$('#burger'),menu=$('#menu');
const onS=()=>nav.classList.toggle('solid',scrollY>60||menu.classList.contains('open'));addEventListener('scroll',onS,{passive:true});onS();
burger.onclick=()=>{burger.setAttribute('aria-expanded',menu.classList.toggle('open'));onS()};
$$('a',menu).forEach(a=>a.onclick=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)});
const spy=new IntersectionObserver(es=>es.forEach(e=>{const a=$(`a[href="#${e.target.id}"]`,menu);a&&a.classList.toggle('on',e.isIntersecting)}),{rootMargin:'-45% 0px -50%'});$$('main section[id]').forEach(s=>spy.observe(s));
// competences
const K=[['Réseaux',"Switches et points d'accès|VLAN|DMZ|VPN IPsec|Racks data center",'scada cloud'],['Sécurité','FortiGate|IDS/IPS|Splunk SIEM|Kali Linux|Nmap|hping3|Hydra|IEC 62443|ISO 27001','scada pentest'],['Virtualisation et systèmes','VMware ESXi|vCenter Server|VMware Workstation|Windows Server 2019|Active Directory|DNS / DHCP|Ubuntu','cloud scada'],['Sécurité des IA','OWASP LLM Top 10|Prompt injection|RAG|Red & Blue Team|Garde-fous','llm'],['Développement et outils','Python|FastAPI|React|TypeScript|PostgreSQL|Supabase|Docker|CI/CD (GitHub Actions)|Git','encours pentest llm'],['Systèmes industriels','SCADA|ScadaBR|Modbus TCP','scada'],['Support',"Support technique|Résolution d'incidents",'parcours']];
const N={scada:['scada.html','Sécurité SCADA'],cloud:['cloud.html','Cloud privé'],llm:['llm.html',"Sécurité d'une IA"],pentest:['pentest.html','Plateforme de pentest'],encours:['smartapply.html','SmartApply'],parcours:['#parcours','Data centers NOMAC']};
const cats=$('.cats'),pane=$('#pane');if(cats){
K.forEach(([n],i)=>{const b=document.createElement('button');b.role='tab';b.textContent=n;b.setAttribute('aria-controls','pane');b.onclick=()=>pick(i);cats.append(b)});
function pick(i){[...cats.children].forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});const c=document.createElement('div');c.className='chips';K[i][1].split('|').forEach((t,k)=>{const s=document.createElement('span');s.textContent=t;s.style.animationDelay=k*35+'ms';c.append(s)});
  const p=document.createElement('p');p.append('Mis en pratique dans : ');K[i][2].split(' ').forEach((k,j)=>{const a=document.createElement('a');[a.href,a.textContent]=N[k];p.append(j?', ':'',a)});pane.replaceChildren(c,p)}
cats.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const i=([...cats.children].indexOf(document.activeElement)+d+K.length)%K.length;pick(i);cats.children[i].focus()};pick(0)}
// scenes 3D, chargees seulement a l'approche
let lib;const load=()=>lib||=new Promise((ok,ko)=>{const s=document.createElement('script');s.src='assets/scenes.js';s.onload=()=>ok(window.Scenes);s.onerror=ko;document.head.append(s)});
window.stages={};
async function start(el){let S,api;const name=el.dataset.scene;try{S=await load();await document.fonts.load('600 52px Archivo').catch(()=>{});const bar=$('.steps',el),cap=$('.cap',el);let play=true,timer,inView=false;
  api=S.mount($('.stage',el),S[name],{onStep:i=>{$('b',cap).textContent=api.steps[i].title;$('p',cap).textContent=api.steps[i].text;[...bar.children].forEach((b,j)=>{if(j<5){b.setAttribute('aria-current',i===j);b.classList.toggle('done',j<=i)}})}});
  if(api.calm)play=false;
  api.steps.forEach((s,i)=>{const b=document.createElement('button');b.innerHTML='<i></i><em></em><span></span>';$('em',b).textContent=i+1;$('span',b).textContent=s.title;b.setAttribute('aria-label',`Étape ${i+1} : ${s.title}`);b.onclick=()=>{set(false);api.go(i)};bar.append(b)});
  const pp=document.createElement('button');pp.className='pp';bar.append(pp);
  const small=matchMedia('(max-width:760px)').matches;
  const set=p=>{play=p;pp.textContent=small?(p?'❚❚':'▶'):(p?'❚❚ Pause':'▶ Lecture');pp.setAttribute('aria-label',p?'Mettre en pause':'Lire les étapes');clearInterval(timer);if(p&&inView)timer=setInterval(()=>api.go((api.step+1)%5),9500)};
  pp.onclick=()=>{set(!play);if(play)api.go((api.step+1)%5)};$('canvas',el).addEventListener('pointerdown',()=>set(false));
  new IntersectionObserver(e=>{inView=e[0].isIntersecting;set(play)},{threshold:.35}).observe($('.stage',el));
  set(play);api.go(0);stages[name]=api}catch(e){console.warn('3D indisponible',e);el.classList.add('no3d');$('.cap p',el).textContent='La 3D ne peut pas s’afficher sur cet appareil. Le projet est décrit sur cette page.'}}
const lazy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){lazy.unobserve(e.target);start(e.target)}}),{rootMargin:'500px'});$$('.show').forEach(s=>lazy.observe(s));
