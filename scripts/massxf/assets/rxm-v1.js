(function(){function fit(){var hs=[].slice.call(document.querySelectorAll('h2.st'));if(!hs.length)return;var min=20,sizes=[];hs.forEach(function(h){var b=h.querySelector('.st-band');h.style.fontSize='';if(b)b.style.whiteSpace='nowrap';var host=h.closest('.ans')||h.parentElement,box=host.getBoundingClientRect().width-(host===h.parentElement?26:52),fs=parseFloat(getComputedStyle(h).fontSize);while(h.scrollWidth>box&&fs>min){fs-=0.5;h.style.fontSize=fs+'px'}sizes.push(h.scrollWidth>box?null:fs)});var ok=sizes.filter(function(s){return s!==null});var g=ok.length?Math.min.apply(null,ok):min;hs.forEach(function(h,k){var b=h.querySelector('.st-band');h.style.fontSize=g+'px';if(sizes[k]===null&&b)b.style.whiteSpace=''})}if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);window.addEventListener('load',fit);var t;window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(fit,120)});fit()})();
/* rxm : sommaire C3 (repliable en mobile, lien actif au défilement) */
(function(){
 var w=document.querySelector('.rxm .atoc-wrap');if(!w)return;
 var b=w.querySelector('.atoc-tog'),n=w.querySelector('.atoc');
 if(b&&n){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',o?'false':'true');n.classList.toggle('open',!o)})}
 var links=[].slice.call(w.querySelectorAll('.atoc a[href^="#"]'));if(!links.length||!('IntersectionObserver' in window))return;
 var map={};links.forEach(function(a){var id=decodeURIComponent(a.getAttribute('href').slice(1));var t=document.getElementById(id);if(t)map[id]=a});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&map[e.target.id]){links.forEach(function(x){x.classList.remove('active')});map[e.target.id].classList.add('active')}})},{rootMargin:'0px 0px -70% 0px'});
 Object.keys(map).forEach(function(id){io.observe(document.getElementById(id))});
})();

/* rxm-zoom-v1 : agrandissement des photos d'article (lightbox) - 08/12/2026
   Photos du corps d'article uniquement (.gt-prose, .prose, .article-content, .blk-gallery__item), hors [data-nozoom], liens, boutons, svg, listes (cartes produits), tableaux, en-tête, pied de page.
   Aucun changement du HTML de la page : l'image reçoit seulement role/tabindex/aria-label, la loupe est un <span> absolu ajouté à son parent. CSS injectée ici. */
(function(){
 if(window.__rxzoom)return;window.__rxzoom=1;
 var SEL='.gt-prose img,.prose img,.article-content img,.blk-gallery__item img',MINW=300,MINR=56;
 var L={fr:['Agrandir la photo','Fermer','Photo précédente','Photo suivante','Taille réelle / ajuster'],en:['Enlarge photo','Close','Previous photo','Next photo','Actual size / fit'],de:['Foto vergrößern','Schließen','Vorheriges Foto','Nächstes Foto','Originalgröße / anpassen'],es:['Ampliar la foto','Cerrar','Foto anterior','Foto siguiente','Tamaño real / ajustar'],it:['Ingrandisci la foto','Chiudi','Foto precedente','Foto successiva','Dimensione reale / adatta'],nl:['Foto vergroten','Sluiten','Vorige foto','Volgende foto','Ware grootte / aanpassen'],ca:['Amplia la foto','Tanca','Foto anterior','Foto següent','Mida real / ajusta']};
 var lg=((document.documentElement.getAttribute('lang')||'fr').toLowerCase().split('-')[0]),T=L[lg]||L.en;
 var css='.rxz-img{cursor:zoom-in}.rxz-img:focus-visible{outline:3px solid #7ff0d6;outline-offset:3px}'
 +'.rxz-hint{position:absolute;width:36px;height:36px;border-radius:50%;background:#ffd23a;color:#101c32;display:grid;place-items:center;box-shadow:0 3px 10px rgba(16,28,50,.3);pointer-events:none;transition:transform .15s;z-index:2;margin:0;padding:0;line-height:0}'
 +'.rxz-hint svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}'
 +'.rxz-hint.sm{width:28px;height:28px}.rxz-hint.sm svg{width:16px;height:16px}.rxz-hint.on{transform:scale(1.12)}.rxz-hint[hidden]{display:none}'
 +'.rxz-lb{position:fixed;inset:0;z-index:10000;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:64px 16px 16px;background:rgba(16,28,50,.9);font-family:Nunito,system-ui,-apple-system,"Segoe UI",sans-serif}'
 +'.rxz-lb.open{display:flex;animation:rxzIn .18s ease-out}@keyframes rxzIn{from{opacity:0}to{opacity:1}}'
 +'@media (prefers-reduced-motion:reduce){.rxz-lb.open{animation:none}.rxz-hint{transition:none}}'
 +'.rxz-stage{flex:1;min-height:0;width:100%;display:flex;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}'
 +'.rxz-stage img{margin:auto;display:block;flex:none;border-radius:12px;background:#fff;box-shadow:0 18px 60px rgba(0,0,0,.5);cursor:zoom-in;user-select:none;-webkit-user-drag:none}'
 +'.rxz-stage.full img{cursor:zoom-out}'
 +'.rxz-cap{max-width:900px;text-align:center;color:#fff;font:700 .95rem/1.4 Nunito,system-ui,sans-serif;margin:0;flex:none;max-height:5.6em;overflow:auto}'
 +'.rxz-lb button{all:unset;box-sizing:border-box;cursor:pointer;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;transition:transform .15s,background .15s;z-index:3}'
 +'.rxz-lb button:focus-visible{outline:3px solid #fff;outline-offset:2px}'
 +'.rxz-lb button svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}'
 +'.rxz-lb .rxz-x{position:absolute;top:12px;right:14px;background:#7ff0d6;color:#101c32}.rxz-lb .rxz-x:hover{transform:scale(1.08) rotate(90deg)}'
 +'.rxz-lb .rxz-pv,.rxz-lb .rxz-nx{position:absolute;top:50%;margin-top:-23px;background:#ffd23a;color:#101c32;box-shadow:0 4px 14px rgba(0,0,0,.35)}.rxz-lb .rxz-pv{left:12px}.rxz-lb .rxz-nx{right:12px}.rxz-lb .rxz-pv:hover,.rxz-lb .rxz-nx:hover{transform:scale(1.1)}'
 +'.rxz-lb button[hidden]{display:none}'
 +'.rxz-n{position:absolute;top:18px;left:16px;background:#ffd23a;color:#101c32;font:800 .85rem Nunito,system-ui,sans-serif;padding:6px 14px;border-radius:999px}'
 +'@media (max-width:600px){.rxz-lb .rxz-pv,.rxz-lb .rxz-nx{top:auto;bottom:14px;margin-top:0}.rxz-lb .rxz-pv{left:14px}.rxz-lb .rxz-nx{right:14px}.rxz-lb{padding-bottom:70px}}'
 +'@media print{.rxz-hint,.rxz-lb{display:none!important}}';
 var st=document.createElement('style');st.id='rxz-css';st.textContent=css;document.head.appendChild(st);
 var LOUPE='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/><path d="M10.5 8v5M8 10.5h5"/></svg>';
 var items=[],seen=new Set(),ro=window.ResizeObserver?new ResizeObserver(function(){place()}):null,raf=0;
 function ok(im){
  if(im.hasAttribute('data-nozoom')||im.closest('[data-nozoom],a,button,svg,header,footer,nav,li,table,.error-hero,.rxz-lb'))return false;
  if(!im.matches(SEL))return false;
  var w=im.naturalWidth;if(im.complete&&w&&w<MINW)return false;
  return true;
 }
 function place(){cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){items.forEach(function(it){
  var r=it.im.getBoundingClientRect(),p=it.hint.parentNode;
  if(r.width<MINR||r.height<MINR||(it.im.naturalWidth&&it.im.naturalWidth<MINW)){it.hint.hidden=true;return}
  var q=p.getBoundingClientRect();
  var sm=r.width<200||r.height<140,d=sm?38:46;it.hint.classList.toggle('sm',sm);it.hint.hidden=false;
  it.hint.style.left=(r.right-q.left-p.clientLeft-d)+'px';it.hint.style.top=(r.bottom-q.top-p.clientTop-d)+'px';
 })})}
 function add(im){
  if(seen.has(im)||!ok(im))return;seen.add(im);
  var p=im.parentNode;if(!p||p.nodeType!==1)return;
  if(getComputedStyle(p).position==='static')p.style.position='relative';
  var h=document.createElement('span');h.className='rxz-hint';h.setAttribute('aria-hidden','true');h.innerHTML=LOUPE;h.hidden=true;
  p.appendChild(h);
  im.classList.add('rxz-img');im.setAttribute('role','button');im.setAttribute('tabindex','0');
  im.setAttribute('aria-label',(im.alt?im.alt+' - ':'')+T[0]);
  var it={im:im,hint:h};items.push(it);
  im.addEventListener('click',function(e){e.preventDefault();open(it)});
  im.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(it)}});
  im.addEventListener('mouseenter',function(){h.classList.add('on')});im.addEventListener('mouseleave',function(){h.classList.remove('on')});
  im.addEventListener('focus',function(){h.classList.add('on')});im.addEventListener('blur',function(){h.classList.remove('on')});
  if(!im.complete)im.addEventListener('load',function(){if(im.naturalWidth<MINW){h.hidden=true;im.classList.remove('rxz-img');im.removeAttribute('role');im.removeAttribute('tabindex');im.removeAttribute('aria-label');it.off=1}place()});
  if(ro){ro.observe(im);ro.observe(p)}
 }
 function scan(){[].forEach.call(document.querySelectorAll(SEL),add);items=items.filter(function(it){return !it.off});place()}
 var lb,stage,big,cap,cnt,bx,bp,bn,cur=-1,last=null,full=false,lockPad='',lockOv='';
 function list(){return items.filter(function(it){return !it.off&&it.im.getBoundingClientRect().width>0})}
 function build(){
  lb=document.createElement('div');lb.className='rxz-lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
  lb.innerHTML='<span class="rxz-n"></span><button type="button" class="rxz-x" aria-label="'+T[1]+'"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button><button type="button" class="rxz-pv" aria-label="'+T[2]+'"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="rxz-nx" aria-label="'+T[3]+'"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><div class="rxz-stage"><img alt=""></div><p class="rxz-cap"></p>';
  document.body.appendChild(lb);
  stage=lb.querySelector('.rxz-stage');big=stage.querySelector('img');cap=lb.querySelector('.rxz-cap');cnt=lb.querySelector('.rxz-n');
  bx=lb.querySelector('.rxz-x');bp=lb.querySelector('.rxz-pv');bn=lb.querySelector('.rxz-nx');
  bx.addEventListener('click',close);bp.addEventListener('click',function(){go(-1)});bn.addEventListener('click',function(){go(1)});
  stage.addEventListener('click',function(e){if(e.target===stage||e.target===cap)close()});
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  big.addEventListener('click',function(e){e.stopPropagation();toggle()});
  window.addEventListener('resize',fitBig);
 }
 function fitBig(){
  if(!lb||!lb.classList.contains('open'))return;
  var nw=big.naturalWidth,nh=big.naturalHeight;if(!nw||!nh)return;
  var sw=stage.clientWidth,sh=stage.clientHeight,k=Math.min(sw/nw,sh/nh,2.5);
  if(full){big.style.width=nw+'px';big.style.height=nh+'px';stage.classList.add('full')}
  else{big.style.width=Math.round(nw*k)+'px';big.style.height=Math.round(nh*k)+'px';stage.classList.remove('full')}
 }
 function toggle(){full=!full;fitBig();if(full){stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2;stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2}}
 function show(i){
  var ls=list();cur=i;var it=ls[i],im=it.im;full=false;
  big.style.width='';big.style.height='';stage.classList.remove('full');
  big.onload=function(){fitBig()};
  big.src=im.currentSrc||im.src;big.alt=im.alt||'';
  if(big.complete&&big.naturalWidth)fitBig();
  cap.textContent=im.alt||'';cap.hidden=!im.alt;
  cnt.textContent=(i+1)+' / '+ls.length;cnt.hidden=bp.hidden=bn.hidden=ls.length<2;
  last=im;
 }
 function open(it){
  if(!lb)build();
  var ls=list(),i=ls.indexOf(it);if(i<0){ls=[it];i=0}
  var sbw=window.innerWidth-document.documentElement.clientWidth;
  lockOv=document.documentElement.style.overflow;lockPad=document.body.style.paddingRight;
  if(sbw>0)document.body.style.paddingRight=(parseFloat(getComputedStyle(document.body).paddingRight)||0)+sbw+'px';
  document.documentElement.style.overflow='hidden';
  lb.classList.add('open');show(i);bx.focus({preventScroll:true});
  document.addEventListener('keydown',onKey,true);
 }
 function go(d){var ls=list();if(ls.length<2)return;show((cur+d+ls.length)%ls.length)}
 function close(){
  if(!lb||!lb.classList.contains('open'))return;
  lb.classList.remove('open');big.removeAttribute('src');
  document.documentElement.style.overflow=lockOv;document.body.style.paddingRight=lockPad;
  document.removeEventListener('keydown',onKey,true);
  if(last)last.focus({preventScroll:true});
 }
 function onKey(e){
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}
  else if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}
  else if(e.key==='ArrowRight'){e.preventDefault();go(1)}
  else if(e.key==='Tab'){var f=[bx,bp,bn].filter(function(b){return !b.hidden}),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}
 }
 window.addEventListener('resize',place);window.addEventListener('load',function(){scan();place()});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(place);
 scan();
})();
