#!/usr/bin/env python3
# rubriques-hreflang-v2, adapte pour le paquet groupe : travaille sur W/s2 (HTML deja transforme par vitesse + meta)
# et W/sm.xml (sitemap en ligne). Usage: hreflang_v2.py WORKDIR. Sortie : W/hl_out/ (pages modifiees, noms plats) + sitemap-0.xml + report.json
import re,sys,os,json,hashlib,random,time,urllib.request,concurrent.futures as cf,tarfile,html as H
import xml.dom.minidom as MD
B='https://robot-educatif.info'
W=sys.argv[1]; HERE=os.path.dirname(os.path.abspath(__file__))
LIVE=W+'/s2'; PKG=W+'/hl_out'
def sha(b): return hashlib.sha256(b).hexdigest()
def get(u):
    for i in range(3):
        try:
            r=urllib.request.urlopen(urllib.request.Request(u+'?nc=%d'%random.randint(1,10**9),headers={'User-Agent':'Mozilla/5.0 re-v2'}),timeout=40)
            return r.status,r.read()
        except Exception as e:
            c=getattr(e,'code',None)
            if c in (403,404): return c,b''
            time.sleep(1)
    return 0,b''
def fn(p): return LIVE+'/'+(p.strip('/').replace('/','__') or 'home')+'.html'
def fpath(p): return (p.strip('/')+'/index.html') if p!='/' else 'index.html'
LAB={'fr':'fr','en':'en','uk':'en-GB','ca':'en-CA','fr-ca':'fr-CA','de':'de','it':'it','es':'es','nl':'nl'}
ORDER=['fr','en','en-US','en-GB','en-CA','fr-CA','de','it','es','nl']
def lang_of(p):
    pre=p.split('/')[1] if p.count('/')>=2 else ''
    if pre=='fr-ca': return 'fr-ca'
    return pre if pre in ('en','uk','ca','de','es','it','nl') else 'fr'
# ---- 1. fetch
SM=open(W+'/sm.xml','rb').read()
SMS=SM.decode('utf-8')
urls=sorted(set(re.findall(r'<loc>([^<]*)</loc>',SMS)))
res=[(u[len(B):],200 if os.path.exists(fn(u[len(B):])) else 0) for u in urls]
bad=[r for r in res if r[1]!=200]; print('pages',len(urls),'absentes',bad)
HUB_EXISTS=os.path.exists(fn('/nl/smart-home/')) and os.path.getsize(fn('/nl/smart-home/'))>1000
RAW={}
def raw(p):
    if p not in RAW: RAW[p]=open(fn(p),'rb').read()
    return RAW[p]
def txt(p): return raw(p).decode('utf-8','surrogateescape')
def head(s):
    i=s.find('</head>'); return s[:i] if i>0 else s
HLRE=re.compile(r'<link rel="alternate" hreflang="([^"]*)" href="([^"]*)">')
IDX={}
for p,s_ in res:
    if s_!=200: continue
    h=head(txt(p))
    IDX[p]={'hl':HLRE.findall(h),'can':re.findall(r'<link rel="canonical" href="([^"]*)"',h)}
# ---- 2. groupes
G=json.load(open(HERE+'/groups_v2.json'))
comps=[list(c) for c in G['clusters']]
for anchor,new in G['extras']: comps.append([anchor]+new)
comps.append(['/domotique/','/nl/smart-home/'])
par={}
def f(x):
    par.setdefault(x,x)
    while par[x]!=x: par[x]=par[par[x]]; x=par[x]
    return x
for c in comps:
    for m in c[1:]: par[f(m)]=f(c[0])
    f(c[0])
for p,d in IDX.items():
    for l,h in d['hl']:
        if l!='x-default' and h.startswith(B) and h[len(B):]!=p: par[f(h[len(B):])]=f(p)
LOG=[]
# ---- 3. hub nl
HUBINFO={}
def build_hub():
    s=txt('/nl/aanbiedingen/')
    TO=re.search(r'<title>(.*?)</title>',s,re.S).group(1)
    DO=re.search(r'<meta name="description" content="([^"]*)"',s).group(1)
    TN='Smart home: gidsen, tests en ESP32-projecten'
    DN='Smart home-gidsen en -tests voor gezinnen en makers: Home Assistant, Homey, ESP32-projecten en foutcodes, met praktische installaties stap voor stap.'
    s=s.replace(B+'/nl/aanbiedingen/',B+'/nl/smart-home/').replace(DO,DN).replace(TO,TN)
    HUBINFO.update(TO=TO,DO=DO)
    def h1(p):
        m=re.search(r'<h1[^>]*>(.*?)</h1>',txt(p),flags=re.S); return re.sub(r'<[^>]+>','',m.group(1)).strip()
    nlp=[p for p in IDX if lang_of(p)=='nl' and p!='/nl/smart-home/']
    dom=[p for p in nlp if any(l=='fr' and h[len(B):].startswith('/domotique/') for l,h in IDX[p]['hl'])]
    sub=[x for x in ['/nl/smart-home/topics/','/nl/smart-home/esp32-projects/','/nl/smart-home/error/'] if x in IDX]
    art=sorted(p for p in dom if p not in sub)
    def lst(ps): return '<ul class="pn-hub-list">'+''.join('<li><a href="%s">%s →</a></li>'%(p,h1(p)) for p in ps)+'</ul>'
    def sec(i,icon,t,ps,cls=' class="pn-hub"'): return ('<section%s aria-labelledby="%s"><div class="rx rxm-h"><h2 class="st y" id="%s"><span class="st-bubble"><svg viewBox="0 0 24 24" overflow="visible" aria-hidden="true"><use width="24" height="24" href="#rxc-ti-%s"/></svg></span><span class="st-band">%s</span><svg class="sparks" viewBox="0 0 20 28" aria-hidden="true"><use href="#rxc-ti-sparks"/></svg></h2></div>%s</section>')%(cls,i,i,icon,t,lst(ps))
    body=('<nav class="pn-fil" aria-label="Fil d\'Ariane"><a href="/nl/">Home</a><span aria-hidden="true"> › </span><span>Smart home</span></nav>'
      '<p class="pn-etiquette">Smart home</p><div class="ph-head rxm-ph" role="banner"><div class="ttl"><h1>'+TN+'</h1></div></div>'
      '<p class="promo-intro">Hier vind je onze pagina’s over de verbonden woning: onderwerpen, ESP32-projecten en foutcodes, plus tests en praktische installaties met Home Assistant en Homey. Kies een onderwerp of ga direct naar een gids.</p>'
      +sec('pn-hub-h','tag','Onderwerpen en projecten',sub)+sec('rh-more','star','Gidsen en tests',art,''))
    a=s.index('<nav class="pn-fil"'); b=s.index('</div></article>',a)
    s=s[:a]+body+s[b:]
    for bad_ in ('Kerst','ELEGOO','ECOVACS','</'+'script>'.replace('<','<\\/') ):
        pass
    LOG.append('hub nl: %d sous-hubs, %d articles'%(len(sub),len(art)))
    return s
NEW={}   # path -> html (str)
if HUB_EXISTS:
    HUB=txt('/nl/smart-home/'); LOG.append('hub nl deja en ligne : conserve')
else:
    HUB=build_hub()
    IDX['/nl/smart-home/']={'hl':[],'can':[B+'/nl/smart-home/']}
    RAW['/nl/smart-home/']=HUB.encode('utf-8','surrogateescape')
def src(p): return HUB if p=='/nl/smart-home/' else txt(p)
# ---- 4. groupes finaux
def eligible_en(u):
    if not u.startswith(B): return False
    p=u[len(B):]
    return p in IDX and p!='/nl/smart-home/' and IDX[p]['can']==[u]
FINAL={}  # path -> hl list
skipped=[]
members_by_root={}
for x in list(par): members_by_root.setdefault(f(x),set()).add(x)
for root,mem in members_by_root.items():
    declared=[m for m in mem if m in IDX and IDX[m]['hl']]
    orph=[m for m in mem if m in IDX and not IDX[m]['hl']]
    missing=[m for m in mem if m not in IDX]
    if not orph and root not in ('/domotique/',) and not any(m=='/nl/smart-home/' for m in mem): continue
    d={}; xdef=None; ok=True
    for m in declared:
        for l,h in IDX[m]['hl']:
            if l=='x-default': xdef=xdef or h; continue
            if l=='en-US': continue
            if l not in ORDER: ok=False; LOG.append('label inconnu %s sur %s'%(l,m)); continue
            if d.get(l,h)!=h: ok=False; LOG.append('conflit %s %s'%(l,m))
            d[l]=h
    for m in orph:
        if IDX[m]['can']!=[B+m]: ok=False; LOG.append('canonical non auto-référent '+m); continue
        l=LAB[lang_of(m)]
        if d.get(l,B+m)!=B+m: ok=False; LOG.append('langue deja prise %s %s'%(l,m))
        d[l]=B+m
    if missing: LOG.append('membres absents ignores: %s'%missing); mem=set(mem)-set(missing)
    if not ok:
        skipped.append(sorted(mem)); continue
    if xdef is None:
        for l in ['fr','en','de','it','es','nl']:
            if l in d: xdef=d[l]; break
    for m in mem:
        FINAL[m]=(d,xdef)
# ---- 5. liste finale par page
def std(d,xdef):
    d=dict(d)
    if 'en' in d and 'en-US' not in d and eligible_en(d['en']): d['en-US']=d['en']
    out=[(l,d[l]) for l in ORDER if l in d]
    if xdef: out.append(('x-default',xdef))
    return out
CHG={}
for p,d in IDX.items():
    if p=='/nl/smart-home/':
        dd,xd=FINAL['/nl/smart-home/']; nw=std(dd,xd)
        if not HUB_EXISTS or nw!=d['hl']: CHG[p]=nw
        continue
    if not d['hl']: 
        if p in FINAL: CHG[p]=std(*FINAL[p])
        continue
    if p in FINAL: new=std(*FINAL[p])
    else:
        dd={}; xd=None; unk=False
        for l,h in d['hl']:
            if l=='x-default': xd=h
            elif l=='en-US': pass
            elif l in ORDER: dd[l]=h
            else: unk=True
        if unk: continue
        new=std(dd,xd)
    if new!=d['hl']: CHG[p]=new
print('pages hreflang modifiees',len(CHG),'groupes ignores',len(skipped))
# ---- 6. reecriture
BLK=re.compile(r'(?:<link rel="alternate" hreflang="[^"]*" href="[^"]*">)+')
SW=re.compile(r'<a href="([^"]*)" hreflang="(fr|fr-ca|en|en-us|en-gb|en-ca|de|it|es|nl)"')
OUTF={}
for p,hl in CHG.items():
    s=src(p); i=s.find('</head>')
    h=s[:i]; rest=s[i:]
    blk=''.join('<link rel="alternate" hreflang="%s" href="%s">'%(l,u) for l,u in hl)
    m=BLK.search(h)
    if m: h=h[:m.start()]+blk+h[m.end():]
    else:
        c=re.search(r'<link rel="canonical" href="[^"]*">',h); assert c,p
        h=h[:c.end()]+blk+h[c.end():]
    s=h+rest
    own=LAB[lang_of(p)]
    tgt={l.lower():u[len(B):] for l,u in hl if l!='x-default'}
    def sw(m):
        l=m.group(2)
        if l==own.lower(): return m.group(0)
        return '<a href="%s" hreflang="%s"'%(tgt[l],l) if l in tgt else m.group(0)
    s=SW.sub(sw,s)
    OUTF[p]=s
# Sommaire -> Inhoud
BT=chr(96)
OLD='h==='+BT+'de'+BT+'?'+BT+'Inhalt'+BT+':'
NEWT='h==='+BT+'nl'+BT+'?'+BT+'Inhoud'+BT+':h==='+BT+'de'+BT+'?'+BT+'Inhalt'+BT+':'
nsom=0; nolds=[]
for p in list(IDX):
    if lang_of(p)!='nl': continue
    s=OUTF.get(p) or src(p)
    if 'lang="nl"' not in s[:200]: continue
    if NEWT in s: pass
    elif OLD in s:
        OUTF[p]=s.replace(OLD,NEWT); nsom+=1
    elif 'Sommaire' in s: nolds.append(p)
print('Inhoud patch',nsom,'nl sans motif',len(nolds))
# ---- 7. sitemap
def alts(hl): return ''.join('<xhtml:link rel="alternate" hreflang="%s" href="%s"/>'%(l,u) for l,u in hl)
smn=0
def fix(m):
    global smn
    blk=m.group(0); loc=re.search(r'<loc>([^<]*)</loc>',blk).group(1); p=loc[len(B):]
    hl=CHG.get(p) or IDX.get(p,{}).get('hl')
    if not hl: return blk
    stripped=re.sub(r'<xhtml:link [^>]*/>','',blk)
    k=stripped.find('</lastmod>'); k=(k+10) if k>0 else stripped.find('</loc>')+6
    nb=stripped[:k]+alts(hl)+stripped[k:]
    if nb!=blk: smn+=1
    return nb
SMN=re.sub(r'<url>.*?</url>',fix,SMS,flags=re.S)
hubloc='' if HUB_EXISTS else '<url><loc>'+B+'/nl/smart-home/</loc><lastmod>2026-12-15T00:00:00.000Z</lastmod>'+alts(CHG['/nl/smart-home/'])+'</url>'
SMN=SMN.replace('</urlset>',hubloc+'</urlset>')
MD.parseString(SMN.encode('utf-8'))
print('sitemap entrees modifiees',smn,'urls',len(re.findall('<loc>',SMN)))
# ---- 8. verifs
errs=[]
for p,hl in CHG.items():
    for l,u in hl:
        if l=='x-default' or not u.startswith(B): continue
        q=u[len(B):]
        if q not in IDX: errs.append('cible absente '+u); continue
        if q!=p and q not in CHG and q in IDX and (l,B+q) not in [(a,b) for a,b in IDX[q]['hl']] and l not in('en-US',): errs.append('non reciproque %s -> %s'%(p,q))
hub=OUTF.get('/nl/smart-home/') or HUB
for bad_ in ('Kerst','ELEGOO','ECOVACS','<\\/script>','codes-promo'):
    if bad_ in hub[hub.find('<main'):hub.find('</main>')]: errs.append('hub contient '+bad_)
ld=re.search(r'<script type="application/ld\+json">(.*?)<\/script>',hub,flags=re.S); json.loads(ld.group(1))
print('erreurs',len(errs),errs[:10])
# ---- 9. sortie
import shutil
shutil.rmtree(PKG,ignore_errors=True); os.makedirs(PKG)
for p,s_ in sorted(OUTF.items()):
    open(PKG+'/'+(p.strip('/').replace('/','__') or 'home')+'.html','wb').write(s_.encode('utf-8','surrogateescape'))
open(PKG+'/sitemap-0.xml','wb').write(SMN.encode('utf-8'))
# cibles hreflang finales : toutes dans le sitemap (donc 200 sans redirection), pages d'origine du sitemap + hub
allp=set(IDX); badt=[]
final_hl={p:(CHG.get(p) or IDX[p]['hl']) for p in IDX}
for p,hl in final_hl.items():
    for l,u in hl:
        if not u.startswith(B): badt.append((p,l,u)); continue
        if u[len(B):] not in allp: badt.append((p,l,u))
print('cibles hreflang hors sitemap/200 :',len(badt),badt[:5])
json.dump({'skipped':skipped,'log':LOG,'errs':errs,'chg':sorted(CHG),'inhoud':nsom,'nolds':nolds,'badtargets':badt,'hub_new':not HUB_EXISTS,'hubinfo':HUBINFO,'smn':smn,'sm_urls':len(re.findall('<loc>',SMN))},open(W+'/hl_report.json','w'),indent=1)
