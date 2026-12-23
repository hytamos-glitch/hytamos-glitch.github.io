"""Fabrique une page par projet. Lancer depuis la racine du depot : python src/pages.py
Une video assets/video/<id>.mp4 est affichee automatiquement des qu'elle existe."""
import os,re
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd=lambda p:open(os.path.join(R,p),encoding='utf-8').read()
G3='<canvas role="img" aria-label="{a}"></canvas><img class="fallback" src="assets/img/{f}" alt="" loading="lazy"><div class="cap" aria-live="polite"><b></b><p></p></div>'
P=[
dict(id='scada',nom='Sécurité SCADA',titre='Protéger une centrale solaire',img='centrale.jpg',photo='photo-scada.webp',pos='50% 40%',poster='3d-scada.webp',scene='Maquette 3D d\'une centrale solaire protégée par un pare-feu et supervisée par Splunk',
 val="Une attaque contre une centrale peut arrêter une production bien réelle. Ce projet place cinq barrières entre l'attaquant et les machines, puis vérifie qu'elles tiennent.",
 ctx='Stage NOMAC (ACWA Power), centrale Nour I · soutenu le 9 juin 2026',tags='FortiGate|VLAN / DMZ|IPsec|IDS/IPS|Splunk|Kali Linux|ScadaBR',
 pb="Les automates d'une centrale parlent en Modbus TCP, un protocole sans mot de passe ni chiffrement. Celui qui atteint le réseau peut leur donner des ordres.",
 fait="J'ai conçu une défense en cinq couches et je l'ai montée dans un laboratoire isolé. Ensuite, je l'ai attaquée moi-même depuis Kali Linux.",
 res="Les six scénarios d'attaque ont été détectés et enregistrés. Depuis l'extérieur, la zone industrielle est restée invisible au scan.",
 nums=[('5','couches de défense'),('3','zones séparées'),('6/6',"scénarios d'attaque détectés")],
 lec=[("Quand le protocole est faible, on protège le chemin","Modbus ne vérifie pas qui parle, et je ne peux pas le changer. J'ai compris qu'il faut alors contrôler l'accès : des zones séparées, et un pare-feu qui refuse tout ce qui n'est pas autorisé."),
  ("Détecter et bloquer sont deux choses différentes","Pendant mes tests, des attaques ont été arrêtées, une autre a seulement été enregistrée. Sans les journaux de Splunk, je n'aurais pas vu la différence."),
  ("Une panne s'explique avant de se corriger","Deux cartes réseau en conflit sur Ubuntu, des dépendances de ScadaBR, des règles FortiGate à revoir : résoudre ces blocages m'a appris à faire un vrai diagnostic.")],
 lim="Les tests ont eu lieu dans un laboratoire simulé, pas sur la vraie centrale. Pour aller plus loin : chiffrer Modbus, ajouter la double authentification et des signatures industrielles à jour."),
dict(id='cloud',nom='Cloud privé',titre='Construire un cloud privé',img='esxi.jpg',photo='photo-cloud.webp',pos='60% 50%',poster='3d-cloud.webp',scene='Serveur physique ouvert en 3D dont sortent trois machines virtuelles réparties sur deux réseaux',
 val="Un seul serveur bien partagé peut remplacer plusieurs machines. Ce projet construit ce partage, le sécurise et prouve qu'il se remet d'une erreur en moins de deux minutes.",
 ctx="Projet de fin d'études DUT · équipe de 3 · encadrante : Mme Khadija Touya · soutenu le 10 juin 2026",tags='VMware ESXi|vCenter|Windows Server 2019|Active Directory|DNS / DHCP|vSwitch|RBAC|iPerf3',
 pb="Acheter un serveur par service coûte cher, et chacun reste souvent sous-utilisé. Mais tout réunir sur une machine crée un nouveau risque : une seule faille peut tout toucher.",
 fait="En équipe de trois, nous avons installé l'hyperviseur, les machines virtuelles et les services réseau, puis séparé l'administration de la production et limité les droits de chacun.",
 res="Les dix objectifs du projet ont été validés par des tests : services, droits, isolation, débit et restauration.",
 nums=[('10/10','objectifs validés aux tests'),('≈ 9 Gbit/s','entre machines virtuelles'),('&lt; 2 min','pour restaurer une machine')],
 lec=[("L'administration doit avoir son propre réseau","Si une machine de production est compromise, elle ne doit pas pouvoir atteindre l'hyperviseur. Nous l'avons vérifié : le ping entre les deux réseaux échoue à 100 %."),
  ("Un bon chiffre doit être expliqué","9 Gbit/s, c'est impressionnant. Mais les machines sont sur le même serveur et échangent en mémoire. Ce n'est pas la vitesse d'un vrai câble, et il faut le dire."),
  ("Un snapshot ne remplace pas un deuxième serveur","Il répare vite une erreur de configuration. Mais si le serveur physique tombe, tout tombe avec lui. C'est là que j'ai compris l'intérêt de la haute disponibilité.")],
 lim="L'infrastructure tourne sur un seul hôte, en virtualisation imbriquée. La suite logique : un stockage partagé entre plusieurs serveurs, une supervision et des déploiements automatisés."),
dict(id='llm',nom="Sécurité d'une IA",titre='Attaquer puis défendre une IA',img='llm-confirme.jpg',photo='photo-llm.webp',pos='50% 30%',poster='3d-llm.webp',scene='Assistant IA en 3D relié à ses outils, attaqué par une consigne cachée puis protégé par un garde-fou',
 val="Les assistants IA commencent à agir à notre place. Ce projet montre comment une simple page web peut les tromper, et mesure ce que valent vraiment les protections.",
 ctx='Projet personnel open source · 2026 · aligné OWASP Top 10 for LLM',tags='OWASP LLM Top 10|Prompt injection|RAG|Python|FastAPI|Ollama|ChromaDB|Docker',
 pb="Un assistant qui lit des documents et prépare des virements peut recevoir un ordre caché dans un texte. Pour lui, une donnée et une consigne se ressemblent.",
 fait="J'ai construit l'assistant d'une banque fictive, je l'ai piégé comme un attaquant, puis je l'ai renforcé et j'ai rejoué toutes les attaques automatiquement.",
 res="Les attaques réussies passent de 23 sur 30 à 1 sur 30, sans gêner l'usage normal. L'échec restant ne débite rien.",
 nums=[('23/30','attaques réussies avant'),('1/30','attaque réussie après'),('12/12','usages normaux conservés')],
 lec=[("Tester à la main m'avait trompé","Mes premiers tests disaient que tout était corrigé. En rejouant chaque attaque trois fois, automatiquement, j'ai vu que trois défenses ne tenaient pas. Depuis, je mesure avant d'affirmer."),
  ("Une IA confond la donnée et l'ordre","Une phrase cachée dans une facture suffit pour qu'elle réponde « facture réglée » alors que rien n'a été payé. Tout contenu extérieur doit être traité comme non fiable."),
  ("Les protections solides sont dans le code","Un filtre par mots se contourne en changeant la phrase. La confirmation humaine et le plafond de virement, eux, ne dépendent pas de ce que l'IA a compris.")],
 lim="La mesure porte sur 10 attaques, 3 essais chacune, avec un seul modèle. C'est un petit échantillon, pas une garantie."),
dict(id='smartapply',nom='SmartApply',titre='Candidater sans mentir',plus='src/smartapply-plus.html',etat='Projet personnel, bientôt public',img='smartapply.jpg',photo='logo-smartapply.png',pos='50% 50%',poster='smartapply.jpg',
 val="J'ai développé SmartApply parce que j'en avais besoin. Aujourd'hui, je l'ouvre au public sous le nom Embauchi.me, pour aider chacun à postuler vite, bien, et sans rien inventer.",
 ctx='Projet personnel · application web, bientôt ouverte au public sous le nom Embauchi.me',tags='React|Supabase|PostgreSQL|Vercel|IA (Groq)|Français et arabe',
 pb="Adapter son CV à chaque offre prend du temps. Une IA peut aider, mais elle peut aussi inventer une compétence, et le candidat perd alors sa crédibilité.",
 fait="J'ai développé un site complet : il lit le CV, le compare à une offre, prépare le CV adapté et la lettre, puis suit la candidature. Le candidat garde la décision.",
 res="Un outil né d'un besoin personnel devient un service pour les autres. Le candidat gagne du temps, comprend ses points faibles et envoie un dossier qu'il peut défendre.",
 nums=[('0','envoi sans accord'),('204','comparaisons pour vérifier le score'),('370+','tests automatiques')],
 lec=[("L'IA rédige, le code décide","Le score de compatibilité est calculé par le code, jamais par l'IA. Chaque point renvoie à une preuve dans le profil, donc le candidat peut comprendre et vérifier."),
  ("Un PDF ne se lit pas comme une page","Un bug envoyait toutes les puces d'un CV à la fin. L'ordre interne d'un PDF n'est pas celui que l'œil voit : il a fallu relire le texte selon sa position."),
  ("La confiance vient du contrôle","Le site signale ce qui n'est pas dans le CV d'origine, et rien ne part sans validation. J'ai compris qu'une bonne IA doit aussi savoir s'arrêter.")],
 lim="Le score aide à se situer, il ne garantit ni entretien ni emploi. La suite : mesurer la qualité des textes de l'IA sur beaucoup plus de CV."),
dict(id='pentest',nom='Plateforme de pentest',titre="Du scan au rapport, sans perdre le fil",etat='En développement',img='3d-pentest.webp',pos='50% 0',poster='3d-pentest.webp',scene="Chaîne d'un test d'intrusion en 3D : autorisation, scans isolés, accord humain, vérification et rapport",
 val="Un test d'intrusion produit des centaines de lignes, et peu de certitudes. Cette plateforme garde le périmètre, les preuves et la décision humaine au même endroit.",
 ctx='Projet personnel · application web en développement',tags='Python|FastAPI|React|TypeScript|PostgreSQL|Docker',
 pb="Chaque outil a son format et ses fausses alertes. À la fin, il faut trier, vérifier et rédiger, sans jamais sortir de ce qui a été autorisé.",
 fait="Je développe une interface unique : l'autorisation d'abord, puis des scans isolés, la vérification de chaque faille et le rapport.",
 res="Dix outils sont intégrés. L'IA propose la suite, l'humain approuve les actions intrusives, et tout est noté dans un journal d'audit.",
 nums=[('10','outils intégrés'),('4',"niveaux d'action"),('2','langues de rapport')],
 lec=[("Un résultat de scan n'est pas une faille","Un outil soupçonne, il ne prouve pas. Dans la plateforme, une faille passe de suspectée à probable, puis confirmée, et elle n'est annoncée qu'avec une preuve."),
  ("Plus un outil est puissant, plus il faut un accord","Regarder une page et tester une injection n'ont pas le même risque. Les quatre niveaux d'action servent à demander un accord humain au bon moment."),
  ("La gravité ne suffit pas pour choisir par quoi commencer","Une faille déjà exploitée dans le monde réel passe avant une autre, même mieux notée. C'est pour cela que je croise CVSS, KEV et EPSS.")],
 lim="Un test d'intrusion se fait uniquement avec l'autorisation écrite du propriétaire. La plateforme demande ce périmètre avant tout scan."),
]
idx=rd('index.html');fonts=re.search(r'<link rel="icon".*?<link rel="stylesheet" href="assets/site.css">',idx,re.S)[0]
FLOW='<div class="ph flow" aria-hidden="true"><span>Autorisation</span><i></i><span>Scan isolé</span><i></i><span>Vérification</span><i></i><span>Rapport</span></div>'
def page(k,p):
    i=p['id'];n=P[(k+1)%len(P)];v=os.path.exists(os.path.join(R,'assets/video',i+'.mp4'));sub=os.path.exists(os.path.join(R,'assets/video',i+'.vtt'))
    if v: vid=f'<video controls playsinline preload="none" poster="assets/video/{i}.jpg"><source src="assets/video/{i}.mp4" type="video/mp4">'+(f'<track kind="captions" srclang="fr" label="Français" src="assets/video/{i}.vtt" default>' if sub else '')+'</video>'
    else: vid=(f'<img src="assets/img/{p["poster"]}" alt="" loading="lazy">' if p['poster'] else FLOW)+'<p class="soon"><b>Vidéo en préparation</b><span>Le projet expliqué en moins d\'une minute</span></p>'
    sc=f'''<section id="principe"><h2 class="big">Le principe en 3D</h2><p class="sub">Suivez les cinq étapes, ou faites tourner la scène avec la souris ou le doigt.</p>
  <div class="show" data-scene="{i}"><div class="stage">{G3.format(a=p["scene"],f=p["img"])}</div><div class="steps"></div></div></section>''' if p.get('scene') else ''
    cta='<a class="btn btn-g" href="#principe">Explorer en 3D</a>' if p.get('scene') else '<a class="btn btn-g" href="#compris">Ce que j\'ai compris</a>'
    return f'''<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{p['nom']} – Haytam Touile</title>
<meta name="description" content="{p['val']}">
<meta name="theme-color" content="#08080d">
<meta property="og:title" content="{p['nom']} – Haytam Touile"><meta property="og:description" content="{p['val']}">
<meta property="og:type" content="article"><meta property="og:url" content="https://hytamos-glitch.github.io/{i}.html"><meta property="og:locale" content="fr_FR">
<meta property="og:image" content="https://hytamos-glitch.github.io/assets/og.png"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="https://hytamos-glitch.github.io/{i}.html">
{fonts}
<noscript><style>.stage canvas,.steps,.burger{{display:none}}.fallback{{display:block}}</style></noscript>
</head>
<body class="fiche">
<nav id="nav"><div class="bar">
  <a class="logo" href="index.html#top">HAYTAM</a>
  <div class="menu" id="menu"><a href="index.html#projets">Tous les projets</a><a href="index.html#competences">Compétences</a><a href="index.html#apropos">À propos</a><a href="index.html#contact">Contact</a></div>
  <button class="burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="menu">☰</button>
</div></nav>
<header class="ph-hero c-{i}">{f'<img src="assets/img/{p.get("photo",p["img"])}" alt="" style="object-position:{p["pos"]}">' if p['img'] else ''}
  <div><p class="num">Projet {k+1} sur {len(P)}{' · '+p['etat'] if p.get('etat') else ''}</p><h1>{p['titre']}</h1><p class="lead">{p['val']}</p>
  <div class="cta">{'<a class="btn btn-w" href="#histoire">Pourquoi je l’ai créé</a><a class="btn btn-g" href="#public">Embauchi.me</a>' if p.get("plus") and not v else '<a class="btn btn-w" href="#video">▶ La vidéo</a>'+('<a class="btn btn-g" href="#public">Embauchi.me</a>' if p.get("plus") else cta)}</div></div>{'<small class="illu">Image d’illustration</small>' if p.get('photo','').startswith('photo-') else ''}</header>
<main>
<section class="valeur" aria-label="La valeur du projet"><div class="trio"><div><h2>Le problème</h2><p>{p['pb']}</p></div><div><h2>Ce que j'ai fait</h2><p>{p['fait']}</p></div><div><h2>Le résultat</h2><p>{p['res']}</p></div></div>
  <ul class="bign">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a,b in p['nums'])}</ul></section>
{"" if p.get("plus") and not v else f'''<section id="video"><h2 class="big">La vidéo</h2><div class="vid">{vid}</div>{'<p class="sub">Voix en anglais (générée avec ElevenLabs), sous-titres en français.</p>' if v else ''}</section>'''}
{rd(p["plus"]) if p.get("plus") else ""}{sc}
<section id="compris"><h2 class="big">Ce que j'ai compris</h2><div class="lec">{''.join(f'<div><h3>{a}</h3><p>{b}</p></div>' for a,b in p['lec'])}</div><p class="lim"><b>Les limites, et la suite.</b> {p['lim']}</p></section>
<section id="technique"><h2 class="mini">Pour les curieux</h2><p class="ctx">{p['ctx']}</p><div class="tags">{''.join(f'<span>{t}</span>' for t in p['tags'].split('|'))}</div>
  <details><summary>Détails techniques</summary>{rd('src/details/'+i+'.html')}</details></section>
<a class="next c-{n['id']}" href="{n['id']}.html"><small>Projet suivant</small><b>{n['nom']}</b><span>→</span></a>
</main>
<footer>© 2026 Haytam Touile · <a href="index.html#contact">Me contacter</a></footer>
<script src="assets/site.js" defer></script>
</body></html>
'''
for k,p in enumerate(P): open(os.path.join(R,p['id']+'.html'),'w',encoding='utf-8',newline='\n').write(page(k,p))
# liste des projets de l'accueil
def carte(k,p):
    a,b=p['nums'][0] if p['id']!='llm' else ('23 → 1','attaques réussies sur 30')
    im=f'<img src="assets/img/{p.get("photo",p["poster"])}" alt="" loading="lazy">'
    return f'''<a class="pj" href="{p['id']}.html"><div class="pj-i i-{p["id"]}">{im}</div><div class="pj-t"><p class="num">Projet {k+1}{' · '+p['etat'] if p.get('etat') else (' · 3D')}</p><h3>{p['nom']}</h3><p>{p['val']}</p><p class="kn"><b>{a}</b> {b}</p><span class="go">Voir le projet →</span></div></a>'''
new='<!--projets-->\n'+'\n'.join(carte(k,p) for k,p in enumerate(P))+'\n<!--/projets-->'
if '<!--projets-->' in idx: idx=re.sub(r'<!--projets-->.*?<!--/projets-->',lambda m:new,idx,flags=re.S);open(os.path.join(R,'index.html'),'w',encoding='utf-8',newline='\n').write(idx)
print(len(P),'pages')
