/*rx-search-v1*/
;(function(){
 var Orig=window.PagefindUI;if(typeof Orig!=='function'||Orig.__rxs)return;
 var cs=document.currentScript,base=(cs&&cs.src?cs.src:location.origin+'/pagefind/pagefind-ui.js').replace(/[^\/]*(\?.*)?$/,'');
 var head=document.head||document.documentElement;
 /* feuille de style Pagefind (absente de la fenêtre de recherche du header), puis styles rx-search */
 if(!document.querySelector('link[href*="pagefind-ui.css"]')){var l=document.createElement('link');l.rel='stylesheet';l.href=base+'pagefind-ui.css';head.appendChild(l)}
 if(!document.querySelector('link[href*="family=Baloo"]')){var f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@400;600;700;800&display=swap';head.appendChild(f)}
 var st=document.createElement('style');st.id='rx-search-css';st.textContent=/*RX_CSS*/'';head.appendChild(st);
 /* vignettes : jamais la photo de l'auteur ni le logo ; sinon l'image mise en avant de la page (rx-search-images.json) ou aucune vignette */
 var BAD=/authors\/emmanuel|blog-placeholder|logo-a\.|favicon|pin-logo|\.svg(\?|$)/i,map=null,mapP=null;
 function loadMap(){if(!mapP){mapP=fetch(base+'rx-search-images.json',{credentials:'omit'}).then(function(r){return r.ok?r.json():{}}).then(function(j){map=j||{}}).catch(function(){map={}})}return mapP}
 function pathOf(u){try{return new URL(u,location.origin).pathname}catch(e){return u||''}}
 function fix(r){
  if(!r||!r.meta)return r;var img=r.meta.image;
  if(img&&!BAD.test(img))return r;
  var p=pathOf(r.meta.url||r.url),alt=(map&&map[p])||'';
  var meta={};for(var k in r.meta)meta[k]=r.meta[k];meta.image=alt;
  var o={};for(var j in r)o[j]=r[j];o.meta=meta;return o;
 }
 function RxUI(opts){
  opts=opts||{};var user=opts.processResult;
  opts.showSubResults=false;opts.showImages=true;
  opts.processResult=function(r){if(user){var u=user(r);if(u)r=u}return fix(r)};
  loadMap();
  return new Orig(opts);
 }
 RxUI.prototype=Orig.prototype;RxUI.__rxs=1;window.PagefindUI=RxUI;
 /* détourages produit (fond blanc/transparent avec de grandes marges) : la vignette est recadrée sur le produit (object-view-box)
    pour remplir la tuile comme les photos de la maquette B3. Les photos plein cadre ne sont pas touchées. Cache par image. */
 var cropCache={},TH=28,PAD=0.04,MAXSHARE=0.85,OVB=(typeof CSS!=='undefined'&&CSS.supports&&CSS.supports('object-view-box','inset(10%)'));
 function analyze(img){
  var NW=img.naturalWidth,NH=img.naturalHeight;if(!NW||!NH)return null;
  var k0=Math.min(1,240/Math.max(NW,NH)),W=Math.max(1,Math.round(NW*k0)),H=Math.max(1,Math.round(NH*k0));
  var c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,W,H);
  var d;try{d=x.getImageData(0,0,W,H).data}catch(e){return null}
  var hw=W>>1,hh=H>>1,pts=[[0,0],[W-1,0],[0,H-1],[W-1,H-1],[hw,0],[hw,H-1],[0,hh],[W-1,hh]],sm=[],tr=0,i,j,q;
  for(i=0;i<pts.length;i++){q=(pts[i][1]*W+pts[i][0])*4;sm.push([d[q],d[q+1],d[q+2],d[q+3]]);if(d[q+3]<20)tr++}
  var kind,bg;
  if(tr>=5){kind='t';bg=[0,0,0,0]}else{bg=[0,1,2,3].map(function(n){return sm.reduce(function(s,v){return s+v[n]},0)/sm.length});kind=(bg[0]>240&&bg[1]>240&&bg[2]>240)?'w':'p'}
  if(kind==='p')return null;
  var N=W*H,mask=new Uint8Array(N),y,xx;
  for(i=0;i<N;i++){q=i*4;var df=kind==='t'?d[q+3]:Math.max(Math.abs(d[q]-bg[0]),Math.abs(d[q+1]-bg[1]),Math.abs(d[q+2]-bg[2]),Math.abs(d[q+3]-bg[3]));if(df>TH)mask[i]=1}
  /* dilatation (1,5 % du côté) pour réunir les parties d'un même objet, puis composantes connexes : on garde l'objet principal
     (et les morceaux d'au moins 8 % de sa surface), pas les logos ou petits éléments isolés dans les coins */
  var R=Math.max(1,Math.round(Math.max(W,H)*0.015)),m1=new Uint8Array(N),m2=new Uint8Array(N);
  for(y=0;y<H;y++)for(xx=0;xx<W;xx++){for(j=-R;j<=R;j++){var nx=xx+j;if(nx>=0&&nx<W&&mask[y*W+nx]){m1[y*W+xx]=1;break}}}
  for(y=0;y<H;y++)for(xx=0;xx<W;xx++){for(j=-R;j<=R;j++){var ny=y+j;if(ny>=0&&ny<H&&m1[ny*W+xx]){m2[y*W+xx]=1;break}}}
  var lab=new Int32Array(N),comps=[],st=[],nl=0;
  for(i=0;i<N;i++){if(!m2[i]||lab[i])continue;nl++;lab[i]=nl;st.push(i);
   while(st.length){var p0=st.pop(),px=p0%W,py=(p0/W)|0;
    for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){var ax=px+dx,ay=py+dy;if(ax<0||ay<0||ax>=W||ay>=H)continue;var nn=ay*W+ax;if(m2[nn]&&!lab[nn]){lab[nn]=nl;st.push(nn)}}}
   comps.push({a:0,x0:W,y0:H,x1:-1,y1:-1})}
  if(!nl)return null;
  for(i=0;i<N;i++){if(!mask[i])continue;var cc=comps[lab[i]-1];if(!cc)continue;xx=i%W;y=(i/W)|0;cc.a++;if(xx<cc.x0)cc.x0=xx;if(xx>cc.x1)cc.x1=xx;if(y<cc.y0)cc.y0=y;if(y>cc.y1)cc.y1=y}
  comps.sort(function(u,v){return v.a-u.a});var big=comps[0];if(!big.a)return null;
  var minx=big.x0,miny=big.y0,maxx=big.x1,maxy=big.y1;
  for(i=1;i<comps.length;i++){var o=comps[i];if(o.a>=0.08*big.a){minx=Math.min(minx,o.x0);miny=Math.min(miny,o.y0);maxx=Math.max(maxx,o.x1);maxy=Math.max(maxy,o.y1)}}
  var cw=maxx-minx+1,ch=maxy-miny+1;if((cw*ch)/N>=MAXSHARE)return null;
  var pw=cw*PAD,ph=ch*PAD;minx=Math.max(0,minx-pw);miny=Math.max(0,miny-ph);maxx=Math.min(W-1,maxx+pw);maxy=Math.min(H-1,maxy+ph);
  var f=function(v){return (Math.round(Math.max(0,v)*1000)/10)+'%'};
  return 'inset('+f(miny/H)+' '+f((W-1-maxx)/W)+' '+f((H-1-maxy)/H)+' '+f(minx/W)+')';
 }
 function cropOne(img){
  if(!OVB||!img.naturalWidth)return;var key=img.currentSrc||img.src;if(!key)return;
  if(key in cropCache){if(cropCache[key])img.style.objectViewBox=cropCache[key];return}
  var v=null;try{v=analyze(img)}catch(e){v=null}cropCache[key]=v;if(v)img.style.objectViewBox=v;
 }
 function cropAll(root){var l=(root||document).querySelectorAll('img.pagefind-ui__result-image');for(var i=0;i<l.length;i++){var im=l[i];if(im.complete)cropOne(im);else im.addEventListener('load',function(){cropOne(this)},{once:true})}}
 if(OVB&&typeof MutationObserver==='function'){new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var n=ms[i].addedNodes;for(var j=0;j<n.length;j++){var e=n[j];if(e.nodeType===1&&(e.matches&&e.matches('img.pagefind-ui__result-image')||e.querySelector&&e.querySelector('img.pagefind-ui__result-image'))){cropAll(e.matches('img.pagefind-ui__result-image')?e.parentNode:e)}}}}).observe(document.documentElement,{childList:true,subtree:true})}
 /* image introuvable : on retire la vignette plutôt que d'afficher une icône cassée */
 document.addEventListener('error',function(e){var t=e.target;if(t&&t.tagName==='IMG'&&t.classList&&t.classList.contains('pagefind-ui__result-image')){var th=t.closest('.pagefind-ui__result-thumb');if(th&&th.parentNode)th.parentNode.removeChild(th)}},true);
})();
