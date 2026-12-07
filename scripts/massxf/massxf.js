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
