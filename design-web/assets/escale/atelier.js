'use strict';
// 1. Catalogue fictif. L’offre sélectionnée sert à la fois à la carte et au fichier.
const encres = {
  pin:    { nom:'Pin',      nuit:'#093c3d', milieu:'#38796a', jour:'#adc4a1', soleil:'#ef7540' },
  argile: { nom:'Argile',   nuit:'#702f26', milieu:'#ba5134', jour:'#f1ad70', soleil:'#eb5b23' },
  bleu:   { nom:'Outremer', nuit:'#182e6b', milieu:'#3768aa', jour:'#9bbed7', soleil:'#ef854f' }
};
const scenes = {
  mer:   { nom:'Bord de mer', exemple:'Tanger', encre:'pin' },
  alpes: { nom:'Montagne', exemple:'Annecy', encre:'bleu' },
  ville: { nom:'Vieille ville', exemple:'Marrakech', encre:'argile' }
};
const offres = {
  svg: { nom:'Fichier SVG', prix:'Gratuit', texte:'Composez votre affiche ici et gardez le fichier vectoriel sur votre appareil.', action:'Composer en haut' },
  papier: { nom:'Tirage A3', prix:'35 €', texte:'Une affiche de 29,7 × 42 cm sur papier mat, avec la destination de votre choix.', action:'Préparer un A3' },
  grand: { nom:'Tirage A2', prix:'55 €', texte:'Une affiche de 42 × 59,4 cm sur papier mat, pour donner plus de place au paysage.', action:'Préparer un A2' },
  special:{ nom:'Format sur mesure', prix:'Sur devis' }
};
const $ = id => document.getElementById(id);
const lieu = $('lieu'), demande = $('demande'), composition = $('composition');
let encre = document.documentElement.dataset.encre;
let exempleAutomatique = false;
let scene = 'mer', offre = 'papier', origine, lienSVG;
const glyphe = '<svg aria-hidden="true" class="diag"><use href="#fleche"/></svg>';

// 2. Trois illustrations originales. Seules les couleurs contrôlées et les nombres
// entrent dans les tracés. Le nom du lieu est ajouté ensuite par textContent.
function paysage(type, p) {
  const { nuit:n, milieu:m, jour:j, soleil:s } = p, blanc='#fff3d3';
  const astre = (x,y,r) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+s+'"/>';
  const vague = (y,i) => '<path d="M'+(40+i*39%170)+' '+y+'h'+(140-i*11)+'" stroke="'+blanc+'" stroke-width="2"/>';
  const vols = '<path fill="'+n+'" d="M76 238q19-11 37 0 6-17 31-17-25 6-30 25-14-13-38-8zm44-42q13-6 25 2 4-12 21-13-16 5-20 19-9-9-26-8z"/>';
  if(type==='mer') return astre(333,285,83)+vols+
    '<path fill="'+j+'" d="M0 312l60-20 64 15 37 27 65 7 19 18H0z"/>'+
    '<path fill="'+m+'" d="M0 313l55 9 70 38h-125ZM0 364h480v315H0Z"/>'+
    '<path fill="'+n+'" d="M37 467q108-32 210-13t248-37v280H0V480ZM203 424l21 13h69l23-13zM257 261h4v160h-4z"/>'+
    '<path fill="'+blanc+'" d="M251 272q-7 97-53 136l53 10zm15 7q33 91 1 135l51-8z"/>'+
    Array.from({length:9},(_,i)=>vague(472+i*13,i)).join('')+
    '<path fill="'+j+'" d="M0 515l125 28 59 54 101 17 75 66H0Z"/>'+
    '<path fill="'+n+'" d="M0 549l53 12 62 56 79 25 20 38H0z"/>';
  if(type==='alpes') return astre(136,255,78)+
    '<path fill="'+j+'" d="M0 312l85-63 28 17 19-4 120 102 62-35 62 23 104-78v319H0z"/>'+
    '<path fill="'+m+'" d="M0 481l134-135 21-1 118-138 37 39 25-5 80 105 65 18v316H0Z"/>'+
    '<path fill="'+blanc+'" d="M161 338l112-131 37 39 25-5 60 78-56-35 11 40-70-79-6 61-19-35-49 76 4-35z"/>'+
    '<path fill="'+n+'" d="M0 348l91 19 58 35 67 38 61 21 203-90v309H0z"/>'+
    '<path fill="'+j+'" d="M85 451H447l-212 43 142 43-235 135H22l277-135-122-43z"/>'+
    Array.from({length:19},(_,i)=>'<path fill="'+n+'" transform="translate('+(i*26)+' '+(528+Math.round(Math.sin(i)*20))+') scale('+(i%5*.19+.48)+')" d="M0 0l-22 64h9l-27 55h32v70H9v-70h31L14 62h8z"/>').join('');
  const arche=(x,y,taille,c)=>'<path fill="'+c+'" transform="translate('+x+' '+y+') scale('+taille+')" d="M0 83V26Q1 8 20 0q20 8 20 26v57Z"/>';
  return astre(330,245,78)+vols+
    '<path fill="'+j+'" d="M0 305h140v40h110v-21h90v-31h140v387H0Z"/>'+
    '<path fill="'+m+'" d="M0 377h106V262h18v-40h16v40h18v115h30v-60q68-89 136 0v60h103v-26h53v329H0z"/>'+
    arche(124,280,.38,n)+arche(45,411,.73,n)+arche(105,411,.73,n)+
    '<path fill="'+n+'" d="M0 449h163v-67h188v22h108v-38h21v314H0Z"/>'+
    arche(204,404,2.7,j)+arche(224,446,1.8,m)+arche(239,483,1.05,n)+
    '<path fill="'+blanc+'" d="M222 574h72l107 106H111Z"/>'+
    '<path fill="'+n+'" d="M222 574h72l48 48-115-26zm-54 53 136 53h-51l-103-36z"/>';
}
function affiche(nom,type,ton){
  const p=encres[ton], box=document.createElement('div');
  box.innerHTML='<svg class="dessin" viewBox="0 0 480 680" role="img" xmlns="http://www.w3.org/2000/svg">'+
    '<rect width="480" height="680" fill="#fff3d3"/>'+paysage(type,p)+
    '<text text-anchor="middle" x="240" y="117" font-family="Georgia,serif" font-style="italic" fill="'+p.nuit+'"></text>'+
    '<path stroke="'+p.nuit+'" stroke-width="2" d="M180 156h49m22 0h49"/><circle cx="240" cy="156" r="5" fill="'+p.soleil+'"/>'+
    '<rect x="7" y="7" width="466" height="666" stroke="#fff3d3" stroke-width="15" fill="none"/></svg>';
  const svg=box.firstChild, txt=svg.querySelector('text');
  txt.textContent=nom;
  txt.setAttribute('font-size','88');
  const ctx=document.createElement('canvas').getContext('2d');
  ctx.font='italic 88px Georgia,serif';
  if(ctx.measureText(nom).width>400) {
    txt.setAttribute('font-size',String(Math.floor(88*390/ctx.measureText(nom).width)));
    txt.setAttribute('y','103');
  }
  svg.setAttribute('aria-label',nom+' · '+scenes[type].nom+' · '+p.nom);
  return svg;
}

// 3. Validation et confort de lecture. Ne déplacer que ce qui sort du cadre.
function montrer(element) {
  const r=element.getBoundingClientRect();
  if(r.bottom>innerHeight || r.top<0) element.scrollIntoView({block:r.height>innerHeight?'start':'nearest'});
}
function erreur(champ, message='') {
  $('erreur-'+champ.id).textContent=message;
  if(message) {
    champ.setAttribute('aria-invalid','true');
    champ.focus({preventScroll:true});
    montrer(champ.closest('label') || composition);
  } else champ.removeAttribute('aria-invalid');
  return !message;
}
const nomValable = nom => /\p{L}/u.test(nom) && /^[\p{L}\p{M}\p{N} .’‘\x27,–&()·-]+$/u.test(nom);
function valide(champ) {
  const nom=champ.value.trim();
  if(!nom || !/\p{L}/u.test(nom)) return erreur(champ,'Écrivez un nom de lieu, par exemple Oran.');
  if(!nomValable(nom)) return erreur(champ,'Gardez les lettres et la ponctuation du nom du lieu.');
  return erreur(champ);
}
for(const champ of [lieu,$('destination'),$('mail'),$('detail')]){
  champ.addEventListener('input',()=>{erreur(champ);$('retour').textContent='';});
}
function choisir(type){
  scene=type;
  document.querySelectorAll('[data-scene]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.scene===scene)));
  $('illustration').value=type;
}
function dessiner(){
  const nom=lieu.value.trim();
  if(!nomValable(nom)){
    $('apercu').hidden=true;
    $('sauver').removeAttribute('href');
    return;
  }
  $('apercu').hidden=false;
  const svg=affiche(nom,scene,encre);
  $('tirage').replaceChildren(svg);
  $('titre-apercu').textContent=nom;
  $('resume').textContent=scenes[scene].nom+' · Encre '+encres[encre].nom;
  const source=new XMLSerializer().serializeToString(svg);
  if(lienSVG) URL.revokeObjectURL(lienSVG);
  lienSVG=URL.createObjectURL(new Blob([source],{type:'image/svg+xml;charset=utf-8'}));
  $('sauver').href=lienSVG;
}
function composer(type){
  if(!valide(lieu)) return;
  choisir(type);
  $('destination').value=lieu.value.trim();
  $('retour').textContent='';
  erreur($('destination'));
  $('debut').classList.add('ouvert');
  $('apercu').hidden=false;
  dessiner();
  $('etat').textContent='Affiche prête. '+$('titre-apercu').textContent+', '+$('resume').textContent;
  montrer($('apercu'));
}
composition.addEventListener('submit',event=>{event.preventDefault();composer(scene);});
composition.noValidate=true;
function synchroniser(source,autre) {
  exempleAutomatique=false;
  autre.value=source.value;
  erreur(autre);
  if($('debut').classList.contains('ouvert')) dessiner();
}
lieu.addEventListener('input',()=>synchroniser(lieu,$('destination')));
document.querySelectorAll('[data-scene]').forEach(b=>b.addEventListener('click',()=>{
  if(!lieu.value.trim() || exempleAutomatique) {
    lieu.value=scenes[b.dataset.scene].exemple;
    exempleAutomatique=true;
  }
  composer(b.dataset.scene);
}));
function appliquer(ton){
  $('retour').textContent='';
  encre=ton;
  document.documentElement.dataset.encre=ton;
  composition.elements.encre.value=ton;
  $('nom-encre').textContent='Encre '+encres[ton].nom;
  if(!$('apercu').hidden) dessiner();
}
composition.addEventListener('change',e=>{
  if(e.target.name!=='encre') return;
  appliquer(e.target.value);
  try{localStorage.setItem('escale.encre.v1',encre);}catch{}
});
appliquer(encre);
window.addEventListener('pageshow',event=>{
  if(!event.persisted) return;
  try{const ton=localStorage.getItem('escale.encre.v1');if(Object.hasOwn(encres,ton)) appliquer(ton);}catch{}
});

// 4. Galerie et prix. Les actions portent un identifiant, jamais un tarif recopié.
for(const [type,fiche] of Object.entries(scenes)) {
  const b=document.createElement('button');
  b.className='exemple';
  b.innerHTML='<span class="feuille"></span><span class="nom"></span><small></small>';
  b.firstChild.append(affiche(fiche.exemple,type,fiche.encre));
  b.querySelector('.nom').append(fiche.exemple);
  b.querySelector('.nom').insertAdjacentHTML('beforeend',glyphe);
  b.lastChild.textContent=fiche.nom+' · Essayer en haut';
  b.addEventListener('click',()=>{
    if(!lieu.value.trim() || exempleAutomatique) {
      lieu.value=fiche.exemple;
      exempleAutomatique=true;
    }
    if(!valide(lieu)) return;
    appliquer(fiche.encre);
    try{localStorage.setItem('escale.encre.v1',encre);}catch{}
    composer(type);
    $('titre-apercu').focus({preventScroll:true});
  });
  $('exemples').append(b);
}
for(const [key,fiche] of Object.entries(offres)) {
  if(!fiche.action) continue;
  const article=document.createElement('article');
  article.className='carte '+(key==='papier'?'aplat':'papier');
  article.innerHTML='<h3></h3><span class="montant"></span><p></p><button class="cadre"></button>';
  article.querySelector('h3').textContent=fiche.nom;
  article.querySelector('.montant').textContent=fiche.prix;
  article.querySelector('p').textContent=fiche.texte;
  const b=article.querySelector('button');
  b.textContent=fiche.action;
  b.insertAdjacentHTML('beforeend',glyphe);
  if(key==='svg') b.dataset.composer='';
  else b.dataset.demande=key;
  $('gamme').append(article);
}
function editer(){
  lieu.focus({preventScroll:true});lieu.select();montrer(composition);
}
document.querySelectorAll('[data-composer]').forEach(b=>b.addEventListener('click',editer));

// 5. Le formulaire suit le bouton choisi. Export local seulement.
function fermer(restaurer=true) {
  demande.hidden=true;
  if(restaurer && origine?.isConnected && origine.getClientRects().length){
    origine.focus({preventScroll:true});montrer(origine);
  }
}
function ouvrir(b){
  origine=b;
  offre=b.dataset.demande;
  const cible=b.closest('footer')?'contact-bas':b.closest('#formats')?'contact-prix':'contact-haut';
  $(cible).append(demande);
  $('offre').textContent=offres[offre].nom;
  $('prix').textContent=offres[offre].prix+' · Démonstration locale';
  $('destination').value=lieu.value.trim();
  $('illustration').value=scene;
  $('detail').required=offre==='special';
  $('aide-detail').textContent=offre==='special'?'(dimensions et quantité)':'(facultatif)';
  $('retour').textContent='';
  for(const id of ['detail','mail','destination']) erreur($(id));
  demande.hidden=false;
  const premier=$('destination').value?$('detail'):$('destination');
  premier.focus({preventScroll:true});
  montrer(demande);
}
document.querySelectorAll('[data-demande]').forEach(b=>b.addEventListener('click',()=>ouvrir(b)));
$('fermer').addEventListener('click',()=>fermer());
$('destination').addEventListener('input',()=>synchroniser($('destination'),lieu));
$('illustration').addEventListener('change',e=>{
  choisir(e.target.value);
  if($('debut').classList.contains('ouvert')) dessiner();
  $('retour').textContent='';
});
demande.addEventListener('submit',event=>{
  event.preventDefault();
  if(!valide($('destination'))) return;
  if($('detail').required && !$('detail').value.trim()) return erreur($('detail'),'Indiquez le format et la quantité souhaités.');
  if(!$('mail').validity.valid) return erreur($('mail'),'Vérifiez votre adresse, par exemple vous@exemple.fr.');
  const lignes=['Démonstration locale · Demande à partager',offres[offre].nom+' · '+offres[offre].prix,
    $('destination').value.trim(),scenes[scene].nom,'Encre '+encres[encre].nom,$('detail').value.trim(),$('mail').value.trim()];
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([lignes.filter(Boolean).join('\n')],{type:'text/plain;charset=utf-8'}));
  a.download='demande-escale.txt';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  $('retour').textContent='Fichier préparé. Vous pouvez le partager vous-même.';
});
demande.noValidate=true;

// 6. Aide de proximité, menu et clavier.
const menu=$('menu'), nav=$('navigation'), info=$('info'), aide=$('precision');
function navigation(on){
  menu.setAttribute('aria-expanded',String(on));
  menu.textContent=on?'Fermer':'Menu';
  nav.classList.toggle('visible',on);
}
menu.addEventListener('click',()=>navigation(!nav.classList.contains('visible')));
nav.addEventListener('click',()=>navigation(false));
document.addEventListener('focusin',e=>{
  if(nav.classList.contains('visible') && !e.target.closest('#menu,#navigation')) navigation(false);
});
function expliquer(on){aide.hidden=!on;info.setAttribute('aria-expanded',String(on));}
let epingle=false,delai;
function cacher(){epingle=false;clearTimeout(delai);expliquer(false);}
function quitter(){if(!epingle) delai=setTimeout(cacher,180);}
for(const el of [info,aide]){
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(delai);expliquer(true);}});
  el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse') quitter();});
}
info.addEventListener('focus',()=>{if(info.matches(':focus-visible')) expliquer(true);});
info.addEventListener('blur',cacher);
info.addEventListener('click',()=>{epingle=!epingle;expliquer(epingle);});
document.addEventListener('click',e=>{
  if(!e.target.closest('#info,#precision')) cacher();
  if(!e.target.closest('#menu,#navigation')) navigation(false);
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape') return;
  if(!aide.hidden){cacher();return;}
  if(nav.classList.contains('visible')) {navigation(false);menu.focus();return;}
  if(!demande.hidden) fermer();
});