/* Écran de cours — danse : ce qui est propre à l'activité.
   Source : mon-eps/atelier/ecran-de-cours/apps/. Le moteur commun est ecran.js. */
/* Le cycle de danse tient en un niveau (Seconde). Chaque séance garde son déroulé (tl) et ses fiches. */
const courtD=t=>String(t||'').split(/\s:\s|\s·\s/)[0];
const convD=f=>({t:f.titre,k:f.cat,disp:f.dispo,four:f.roles,deroul:f.deroul||[],cons:f.crit?[f.crit]:[],reus:f.reussite,moins:f.moins,plus:f.plus,spec:f.schema});
const PASSAGE_TXT={ensemble:'Plusieurs groupes ensemble',jumeles:'Groupes jumelés',classe:'Seul devant la classe'};
const DANSE=SEANCES.map(S=>({id:S.id.toLowerCase(),pronote:S.pronote,n:S.id,title:S.titre,short:courtD(S.titre),obj:S.obj,passage:S.passage,tirage:S.tirage,porters:S.porters||[],
  prepare:S.prepare||[],install:S.install,bilan:S.bilan,
  tl:S.tl.map(t=>[t[0],String(t[1]),t[2]]),ex:S.fiches.map(convD),evalPage:false,status:/^Évaluation/.test(S.titre)?'eval':''}));
const DA_OUTILS=[['tirage','Tirage au sort','thème, procédé, espace'],['porters','Portés','ceux de la séance, sécurité'],['procedes','Procédés','unisson, cascade, canon…'],['leviers','Effets sur le public','émotion, rire, spectaculaire, danger'],
  ['cartes','Cartes à piocher','relancer un groupe bloqué'],['parametres','Transformer un geste','du quotidien au dansé'],['oeuvres','Partir d’une œuvre','un point de départ'],
  ['echauff','Échauffements','guidé et autonome'],['banque','Situations de rechange','quand un exercice ne marche pas'],['diff','Adapter au groupe','peur, aisance, dispense'],
  ['eval','Grille sur 20','critères et degrés'],['notation','Groupe qui passe','noter S7 et S8'],['observer','Observer','AFL2 et AFL3 en 2 touches'],['synthese','Notes et export','CSV, sauvegarde'],['classe','Classe et groupes','liste Pronote, groupes'],['passages','Organiser les passages','public et fiche spectateur'],['miroir','Miroir vidéo','se revoir en différé'],
  ['securite','Sécurité','règles, prises, rôles'],['figdyn','Figures d’acrosport','code A à D'],['sources','Sources','pour préparer']];
const daO=id=>DA_OUTILS.find(o=>o[0]===id);
const DA_JOUR={S1:['porters','securite','classe','observer'],S2:['porters','tirage','classe','observer'],S3:['porters','procedes','observer'],S4:['tirage','porters','leviers','observer'],S5:['tirage','porters','procedes','observer'],S6:['echauff','miroir','observer'],S7:['notation','observer','passages'],S8:['notation','synthese','passages']};
/* séance ouverte à l'écran de cours (J et sea viennent d'ecran.js) */
const daSea=()=>{try{return sea(J.c,J.id)}catch(e){return null}};
document.addEventListener('click',e=>{if(!e.target.closest('#btOutils'))return;
  const h=[...document.querySelectorAll('#couche h3.og')],k=h.findIndex(x=>/^Pour /.test(x.textContent));if(k<0||document.querySelector('#couche .da-plus'))return;
  const jour=h[k],tj=jour.nextElementSibling,d=document.createElement('details');d.className='da-plus';d.innerHTML='<summary>Tous les outils <span aria-hidden="true">▾</span></summary>';
  const suite=h.filter(x=>x!==jour&&!/^Cahier/.test(x.textContent)),cah=h.find(x=>/^Cahier/.test(x.textContent));h[0].before(jour,tj);(cah?cah.nextElementSibling:tj).after(d);suite.forEach(x=>{const n=x.nextElementSibling;d.append(x,n)})});
const APP={
  old:'outils.html',
  cle:'da',
  niv:{s:{label:'Seconde',court:'2de',long:'SECONDE',L:DANSE}},
  defaut:'s',
  lienOld:()=>APP.old,
  lireCur(){const j=lire('danse2de_jour',-1);return {s:j>=0&&DANSE[j]?DANSE[j].id:''}},
  marquerJour(c,id){const j=DANSE.findIndex(s=>s.id===id);if(j<0)return;ecrire('danse2de_jour',j);CUR.s=id},
  /* 23/12/2026 : d'abord les outils de la séance ouverte, le reste replié (voir plus bas) */
  outils:[{get titre(){return 'Pour '+(daSea()||{n:'la séance'}).n},get items(){const s=daSea(),L=DA_JOUR[s?s.n:'S1'];return L.map(id=>DA_OUTILS.find(o=>o[0]===id))}},
          {titre:'Séances',items:['echauff','banque','diff'].map(daO)},
          {titre:'Créer',items:['tirage','porters','procedes','leviers','cartes','parametres','oeuvres'].map(daO)},
          {titre:'Évaluer',items:['notation','observer','synthese','classe','eval','passages','miroir'].map(daO)},
          {titre:'Préparer',items:['securite','figdyn','sources'].map(daO)}],
  urlOutil:id=>{const s=daSea();return APP.old+'#tab-'+id+(s?'-'+s.n:'')},
  racc:[[/tir(er|age)/i,'tirage','Tirage au sort'],[/\bATR\b|renversement|redressement/i,'figdyn','Figures dynamiques'],[/\bP\d{1,2}\b|porter/i,'porters','Répertoire des porters'],[/unisson|miroir|cascade|canon|question-réponse|accumulation|lâcher/i,'procedes','Frises des procédés'],[/focale|émotion|danger|spectaculaire/i,'leviers','Les focales'],[/échauffement autonome|fiche d’échauffement/i,'echauff','Fiche d’échauffement'],[/spectateur|grille|jumeau|jumelés/i,'passages','Fiche spectateur']],
  schemaDe:e=>{if(!e||!e.spec)return '';return schema(e.spec)},
  /* l'installation : un bloc d'information, sans fiche */
  plan(c,id){
    const s=sea(c,id);if(!s)return [];
    let fi=0;
    return s.tl.map(t=>{const typ=t[2],dur=+t[1];
      if(typ==='acc'||typ==='inst')return {k:'info',typ,label:t[0],court:'Install.',dur};
      const e=s.ex[fi],lab=e?courtD(e.t):t[0];
      return {k:'ex',typ,ref:{c,id,i:fi++},label:lab,dur}})
     .map(x=>(x.orig=x.dur,x.st='todo',x));
  },
  blocInfo(b,s,i){
    const por=s.porters.length?`<h2 class="rub">Porters du jour</h2><p class="texte">${s.porters.map(id=>{const p=porterById(id);return p?`${id} ${esc(p.nom)}`:id}).join(' · ')}</p>`:'';
    return `${s.install?`<h2 class="rub">Installation et sécurité</h2>${orgHTML(s.install)}`:''}${i===0?`<h2 class="rub">Objectif de la séance</h2><p class="texte">${esc(s.obj)}</p>${por}`:''}${s.tirage&&i===0?`<h2 class="rub">Tirage au sort</h2><p class="texte">Étape ${esc(s.tirage)} : onglet Outils › Tirage au sort.</p>`:''}${s.prepare.length&&i===0?`<h2 class="rub">Ce que la séance prépare pour l’évaluation</h2><ul class="org">${s.prepare.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}`},
  bascule:s=>s&&s.passage?`<span class="passage">${esc(PASSAGE_TXT[s.passage]||'')}</span>`:''
};
