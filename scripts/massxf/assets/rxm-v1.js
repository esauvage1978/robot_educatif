(function(){function narrow(){return window.matchMedia('(max-width:900px)').matches}function fit(){var hs=[].slice.call(document.querySelectorAll('h2.st'));if(!hs.length)return;if(narrow()){hs.forEach(function(h){h.style.fontSize='';h.style.width='100%';h.style.maxWidth='100%';var b=h.querySelector('.st-band');if(b)b.style.whiteSpace='normal'});return}var min=20,sizes=[];hs.forEach(function(h){var b=h.querySelector('.st-band');h.style.fontSize='';h.style.width='';h.style.maxWidth='';if(b)b.style.whiteSpace='nowrap';var host=h.closest('.ans')||h.parentElement,box=host.getBoundingClientRect().width-(host===h.parentElement?26:52),fs=parseFloat(getComputedStyle(h).fontSize);while(h.scrollWidth>box&&fs>min){fs-=0.5;h.style.fontSize=fs+'px'}sizes.push(h.scrollWidth>box?null:fs)});var ok=sizes.filter(function(s){return s!==null});var g=ok.length?Math.min.apply(null,ok):min;hs.forEach(function(h,k){var b=h.querySelector('.st-band');h.style.fontSize=g+'px';if(sizes[k]===null&&b)b.style.whiteSpace=''})}if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);window.addEventListener('load',fit);var t;window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(fit,120)});fit()})();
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

/* rxm-zoom-v1 : charge le composant RELightbox (CSS puis JS) uniquement sur les pages qui ont des photos d'article (08/12/2026) */
(function(){
 if(window.__rxzl||!document.querySelector('.gt-prose img,.prose img,.article-content img,.blk-gallery__item img,.zoomable img'))return;window.__rxzl=1;
 var v='?v=20261208',l=document.createElement('link');l.rel='stylesheet';l.href='/rxm/rxm-zoom-v1.css'+v;
 l.onload=l.onerror=function(){var s=document.createElement('script');s.src='/rxm/rxm-zoom-v1.js'+v;s.defer=true;document.head.appendChild(s)};
 document.head.appendChild(l);
})();
