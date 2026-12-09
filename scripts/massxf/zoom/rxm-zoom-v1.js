/* rxm-zoom-v1 : composant RELightbox du catalogue (C6 + B11) — voir scripts/massxf/assets. Généré à partir de catalogue-blocs/src/lightbox.js (strings i18n + auto-marquage des photos d'article). */
(function(){
if(window.RELightbox)return;
var LB={"fr": ["Image agrandie", "Zoom arrière", "Taille d’origine", "Zoom avant", "Fermer (Échap)", "Image précédente", "Image suivante", "Chargement…", "Agrandir l’image : "], "en": ["Enlarged image", "Zoom out", "Original size", "Zoom in", "Close (Esc)", "Previous image", "Next image", "Loading…", "Enlarge image: "], "de": ["Vergrößertes Bild", "Verkleinern", "Originalgröße", "Vergrößern", "Schließen (Esc)", "Vorheriges Bild", "Nächstes Bild", "Wird geladen …", "Bild vergrößern: "], "es": ["Imagen ampliada", "Alejar", "Tamaño original", "Acercar", "Cerrar (Esc)", "Imagen anterior", "Imagen siguiente", "Cargando…", "Ampliar la imagen: "], "it": ["Immagine ingrandita", "Riduci", "Dimensione originale", "Ingrandisci", "Chiudi (Esc)", "Immagine precedente", "Immagine successiva", "Caricamento…", "Ingrandisci l’immagine: "], "nl": ["Vergrote afbeelding", "Uitzoomen", "Oorspronkelijk formaat", "Inzoomen", "Sluiten (Esc)", "Vorige afbeelding", "Volgende afbeelding", "Laden…", "Afbeelding vergroten: "], "ca": ["Imatge ampliada", "Allunya", "Mida original", "Apropa", "Tanca (Esc)", "Imatge anterior", "Imatge següent", "S’està carregant…", "Amplia la imatge: "]},lg=(document.documentElement.getAttribute('lang')||'fr').toLowerCase().split('-')[0],T=LB[lg]||LB.en;

const I={x:'<path d="M6 6l12 12M18 6 6 18"/>',pv:'<path d="M15 5l-7 7 7 7"/>',nx:'<path d="M9 5l7 7-7 7"/>',zi:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2M11 8.5v5M8.5 11h5"/>',zo:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2M8.5 11h5"/>',rs:'<path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6"/>'};
const ic=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+I[n]+'</svg>';
const root=document.createElement('div');root.className='re-lb';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label',T[0]);
root.innerHTML='<div class="re-lb-top"><span class="re-lb-count" aria-live="polite"></span><span class="re-lb-sp"></span><button type="button" class="re-z" data-a="zo" aria-label="'+T[1]+'">'+ic('zo')+'</button><button type="button" class="re-z" data-a="rs" aria-label="'+T[2]+'">'+ic('rs')+'</button><button type="button" class="re-z" data-a="zi" aria-label="'+T[3]+'">'+ic('zi')+'</button><button type="button" class="re-x" data-a="x" aria-label="'+T[4]+'">'+ic('x')+'</button></div><button type="button" class="re-pv" data-a="pv" aria-label="'+T[5]+'">'+ic('pv')+'</button><div class="re-lb-stage"><span class="re-lb-load">'+T[7]+'</span><img alt=""></div><button type="button" class="re-nx" data-a="nx" aria-label="'+T[6]+'">'+ic('nx')+'</button><p class="re-lb-cap"></p>';
document.body.appendChild(root);
const stage=root.querySelector('.re-lb-stage'),img=stage.querySelector('img'),cap=root.querySelector('.re-lb-cap'),cnt=root.querySelector('.re-lb-count'),load=root.querySelector('.re-lb-load'),pv=root.querySelector('.re-pv'),nx=root.querySelector('.re-nx');
let list=[],idx=0,opener=null,sc=1,tx=0,ty=0;
const apply=()=>{img.style.transform='translate('+tx+'px,'+ty+'px) scale('+sc+')';stage.classList.toggle('zoomed',sc>1)};
const clamp=()=>{if(sc<=1){tx=ty=0;return}const r=stage.getBoundingClientRect(),w=img.offsetWidth*sc,h=img.offsetHeight*sc,mx=Math.max(0,(w-r.width)/2+40),my=Math.max(0,(h-r.height)/2+40);tx=Math.max(-mx,Math.min(mx,tx));ty=Math.max(-my,Math.min(my,ty))};
const setZ=(z,cx,cy)=>{const o=sc;sc=Math.max(1,Math.min(5,z));if(cx!=null&&o!==sc){const r=stage.getBoundingClientRect(),dx=cx-(r.left+r.width/2),dy=cy-(r.top+r.height/2);tx-=(dx-tx)*(sc/o-1);ty-=(dy-ty)*(sc/o-1)}clamp();apply()};
function src(el){const im=el.tagName==='IMG'?el:el.querySelector('img');return{im,full:el.dataset.full||(im&&(im.currentSrc||im.src)),set:el.dataset.fullset||'',alt:(im&&im.alt)||'',cap:el.dataset.caption||(el.closest('figure')&&el.closest('figure').querySelector('figcaption')&&el.closest('figure').querySelector('figcaption').textContent.trim())||(im&&im.alt)||''}}
function show(i){idx=(i+list.length)%list.length;const s=src(list[idx]);sc=1;tx=ty=0;apply();load.style.display='';img.style.opacity='.0';img.removeAttribute('srcset');img.onload=()=>{load.style.display='none';img.style.opacity=''};img.sizes='100vw';if(s.set)img.srcset=s.set;img.src=s.full;img.alt=s.alt;cap.textContent=s.cap;cap.hidden=!s.cap;const n=list.length>1;pv.hidden=nx.hidden=!n;cnt.textContent=n?(idx+1)+' / '+list.length:'';cnt.hidden=!n}
function open(el){opener=el;const g=el.dataset.zoomGroup;list=g?[...document.querySelectorAll('[data-zoom][data-zoom-group="'+g+'"]')]:[el];show(Math.max(0,list.indexOf(el)));var sb=window.innerWidth-document.documentElement.clientWidth;if(sb>0)document.body.style.paddingRight=sb+'px';root.classList.add('open');document.body.classList.add('re-lb-lock');root.querySelector('.re-x').focus()}
function close(){root.classList.remove('open');document.body.classList.remove('re-lb-lock');document.body.style.paddingRight='';if(opener&&opener.focus)opener.focus()}
// auto-wrap : <img data-zoom> devient un <button> accessible avec pastille loupe
function enhance(){document.querySelectorAll('[data-zoom]').forEach(el=>{if(el._z)return;el._z=1;let b=el;if(el.tagName==='IMG'){b=document.createElement('button');b.type='button';b.className='zoom-btn';[...el.attributes].forEach(a=>{if(/^data-(zoom|full|caption)/.test(a.name)){b.setAttribute(a.name,a.value);el.removeAttribute(a.name)}});el.parentNode.insertBefore(b,el);b.appendChild(el);el._z=1;b._z=1}
  b.setAttribute('aria-haspopup','dialog');if(!b.getAttribute('aria-label')){const s=src(b);b.setAttribute('aria-label',T[8]+(s.alt||s.cap))}
  if(!b.querySelector('.zoom-hint')){const h=document.createElement('span');h.className='zoom-hint';h.setAttribute('aria-hidden','true');h.innerHTML=ic('zi');b.appendChild(h)}
  b.addEventListener('click',e=>{e.preventDefault();open(b)})})}
enhance();window.RELightbox={enhance,open,close};
// --- auto-marquage : toute photo de contenu d'article (hors data-nozoom) devient <img data-zoom data-zoom-group="article"> puis est enveloppée par enhance()
var SEL='.gt-prose img,.prose img,.article-content img,.blk-gallery__item img,.zoomable img',EXC='[data-nozoom],a,button,svg,header,footer,nav,li,table,aside,picture,.error-hero,.re-lb,.zoom-btn',MINW=300;
function mark(im){if(im._m)return;if(im.hasAttribute('data-zoom')||im.closest(EXC)||im.getAttribute('aria-hidden')==='true')return;
 var aw=parseInt(im.getAttribute('width'),10);if(aw&&aw<MINW)return;
 /* on n'enveloppe qu'une image chargée (dimensions réelles connues, pas de décalage de mise en page) ; les images lazy sont traitées à leur chargement */
 var svg=/\.svg(\?|#|$)/i.test(im.currentSrc||im.src);
 if(!(im.complete&&(im.naturalWidth||svg))){im._m=1;im.addEventListener('load',function(){im._m=0;mark(im)},{once:true});return}
 if((svg||!im.naturalWidth?im.getBoundingClientRect().width:im.naturalWidth)<MINW)return;
 im._m=1;var par=im.parentNode,cr=im.getBoundingClientRect(),cw=cr.width,ch=cr.height,pw=par&&par.clientWidth,cs=getComputedStyle(im),mg=[cs.marginTop,cs.marginRight,cs.marginBottom,cs.marginLeft],fl=cs.cssFloat,cl=cs.clear;
 im.setAttribute('data-zoom','');im.setAttribute('data-zoom-group','article');enhance();
 /* le bouton garde la largeur d'affichage d'origine de la photo (un <button> ne s'étire pas seul) */
 var bt=im.parentNode;if(bt&&bt.classList.contains('zoom-btn')){
  if(cw>0&&pw&&cw<pw-1){bt.style.width=Math.round(cw*100)/100+'px';bt.style.maxWidth='100%'}
  /* les marges de la photo passent au bouton (elles ne se replient pas à travers un <button>) */
  bt.style.marginTop=mg[0];bt.style.marginBottom=mg[2];
  var ml=parseFloat(mg[3]),mr=parseFloat(mg[1]);if(ml>1&&Math.abs(ml-mr)<1&&cw>0&&pw&&cw<pw-1){bt.style.marginLeft=bt.style.marginRight='auto'}else{bt.style.marginLeft=mg[3];bt.style.marginRight=mg[1]}
  if(fl&&fl!=='none'){bt.style.cssFloat=fl;bt.style.clear=cl}
  /* vignettes à hauteur imposée (object-fit) : on garde la hauteur d'affichage d'origine */
  if(cw>0&&ch>0&&Math.abs(im.getBoundingClientRect().height-ch)>1){im.style.height=ch+'px'}}}
function scan(){document.querySelectorAll(SEL).forEach(mark)}
scan();window.addEventListener('load',scan);
root.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a){const k=a.dataset.a;if(k==='x')close();else if(k==='pv')show(idx-1);else if(k==='nx')show(idx+1);else if(k==='zi')setZ(sc*1.5);else if(k==='zo')setZ(sc/1.5);else if(k==='rs')setZ(1);return}
  if(e.target===root||(e.target===stage&&sc===1&&!stage._moved))close()});
stage.addEventListener('wheel',e=>{e.preventDefault();setZ(sc*(e.deltaY<0?1.15:1/1.15),e.clientX,e.clientY)},{passive:false});
stage.addEventListener('dblclick',e=>{e.preventDefault();setZ(sc>1?1:2.5,e.clientX,e.clientY)});
const P=new Map();let d0=0,s0=1;
stage.addEventListener('pointerdown',e=>{stage._moved=false;P.set(e.pointerId,{x:e.clientX,y:e.clientY});stage.setPointerCapture(e.pointerId);if(P.size===2){const[a,b]=[...P.values()];d0=Math.hypot(a.x-b.x,a.y-b.y);s0=sc}stage.classList.toggle('dragging',sc>1)});
stage.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;if(P.size===2){const[a,b]=[...P.values()];p.x=e.clientX;p.y=e.clientY;const d=Math.hypot(a.x-b.x,a.y-b.y);if(d0){setZ(s0*d/d0,(a.x+b.x)/2,(a.y+b.y)/2)}stage._moved=true;return}
  if(sc>1){tx+=e.clientX-p.x;ty+=e.clientY-p.y;clamp();apply();stage._moved=true}p.x=e.clientX;p.y=e.clientY});
const up=e=>{P.delete(e.pointerId);d0=0;stage.classList.remove('dragging')};stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
document.addEventListener('keydown',e=>{if(!root.classList.contains('open'))return;
  if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='ArrowLeft'&&list.length>1)show(idx-1);else if(e.key==='ArrowRight'&&list.length>1)show(idx+1);else if(e.key==='+'||e.key==='=')setZ(sc*1.5);else if(e.key==='-')setZ(sc/1.5);else if(e.key==='0')setZ(1);
  else if(e.key==='Tab'){const f=[...root.querySelectorAll('button:not([hidden])')];if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}else if(!root.contains(document.activeElement)){e.preventDefault();a.focus()}}});
})();
