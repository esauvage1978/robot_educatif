
/* rxm-zoom-v1 : charge le composant RELightbox (CSS puis JS) uniquement sur les pages qui ont des photos d'article (08/12/2026) */
(function(){
 if(window.__rxzl||!document.querySelector('.gt-prose img,.prose img,.article-content img,.blk-gallery__item img,.zoomable img'))return;window.__rxzl=1;
 var v='?v=20261208',l=document.createElement('link');l.rel='stylesheet';l.href='/rxm/rxm-zoom-v1.css'+v;
 l.onload=l.onerror=function(){var s=document.createElement('script');s.src='/rxm/rxm-zoom-v1.js'+v;s.defer=true;document.head.appendChild(s)};
 document.head.appendChild(l);
})();
