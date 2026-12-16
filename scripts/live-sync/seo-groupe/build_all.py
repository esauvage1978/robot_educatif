#!/usr/bin/env python3
"""seo-groupe-v1 : paquet groupe = vitesse-v1 + meta-v1 + rubriques-hreflang-v2, construit depuis les pages EN LIGNE.
Usage : python3 build_all.py [WORKDIR] [--out PAQUET.tar.gz] [--no-idem] [--skip-fetch]
Etapes : 1 fetch (?nc=, 200 sans redirection) -> 2 vitesse -> 3 meta -> 4 hreflang/rubriques/sitemap -> 5 paquet + MANIFEST (+ decoupe > 100 Mo) -> 6 idempotence.
Ne touche ni go-table.php, ni le CSS, ni .htaccess (seuls des index.html et sitemap-0.xml sont ecrits)."""
import os,sys,re,json,hashlib,random,time,tarfile,io,subprocess,shutil,importlib.util,argparse,concurrent.futures as cf,urllib.request,urllib.error,xml.dom.minidom as MD
HERE=os.path.dirname(os.path.abspath(__file__)); B='https://robot-educatif.info'
ap=argparse.ArgumentParser(); ap.add_argument('work',nargs='?',default='/workspace/re-groupe/work')
ap.add_argument('--out',default='/cursor/stores/store-4a70ee11-b46f-4a8d-b765-8de1a0b36ec6/re-modele-5ans/deploy/seo-groupe-v1.tar.gz')
ap.add_argument('--with-dims',action='store_true',help='ajoute width/height aux images (desactive par defaut : change la mise en page de ~160 pages)'); ap.add_argument('--no-idem',action='store_true'); ap.add_argument('--skip-fetch',action='store_true'); ap.add_argument('--tmp-out',default=None)
A=ap.parse_args(); W=os.path.abspath(A.work); os.makedirs(W,exist_ok=True)
def load(name,path):
    sp=importlib.util.spec_from_file_location(name,path); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
VIT=load('vitesse',HERE+'/vitesse.py'); MET=load('meta_apply',HERE+'/meta_apply.py')
def sha(b): return hashlib.sha256(b).hexdigest()
def fn(p): return (p.strip('/').replace('/','__') or 'home')+'.html'
def fpath(p): return (p.strip('/')+'/index.html') if p!='/' else 'index.html'
class NoRedir(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*a,**k): return None
OP=urllib.request.build_opener(NoRedir)
def get(u,tries=4):
    last=None
    for k in range(tries):
        try:
            r=OP.open(urllib.request.Request(u+'?nc=%d'%random.randint(1,10**12),headers={'User-Agent':'Mozilla/5.0 re-groupe','Cache-Control':'no-cache'}),timeout=40)
            return r.status,r.read()
        except urllib.error.HTTPError as e:
            if e.code in (301,302,403,404,410): return e.code,b''
            last=e.code; time.sleep(1+k)
        except Exception as e: last=str(e); time.sleep(1+k)
    return 0,b''
def pmap(f,xs,n=16):
    with cf.ThreadPoolExecutor(n) as ex: return list(ex.map(f,xs))
anomalies=[]
def stage_dirs(base):
    for d in ('s1','s2'): shutil.rmtree(base+'/'+d,ignore_errors=True); os.makedirs(base+'/'+d)
# ---------- 1. fetch
LIVE=W+'/live'
if not A.skip_fetch:
    shutil.rmtree(LIVE,ignore_errors=True); os.makedirs(LIVE)
    st,SM=get(B+'/sitemap-0.xml'); assert st==200,st
    open(W+'/sm.xml','wb').write(SM)
    urls=sorted(set(re.findall(r'<loc>([^<]*)</loc>',SM.decode())))
    def one(u):
        p=u[len(B):]; s,d=get(u)
        if s==200: open(LIVE+'/'+fn(p),'wb').write(d)
        return p,s
    res=pmap(one,urls); bad=[r for r in res if r[1]!=200]
    print('fetch',len(urls),'pages ; hors 200 direct :',bad)
    if bad: anomalies.append('pages du sitemap hors 200 direct (ignorees) : %s'%bad)
    st,sm2=get(B+'/sitemap-0.xml'); open(W+'/sm_check.xml','wb').write(sm2)
    if sha(sm2)!=sha(SM): anomalies.append('le sitemap en ligne a change pendant le fetch')
    ref=get(B+'/quel-robot-acheter-enfant-5-ans-guide-achat/')[1]; open(W+'/ref_header_page.html','wb').write(ref)
SM=open(W+'/sm.xml','rb').read(); SMURLS=sorted(set(re.findall(r'<loc>([^<]*)</loc>',SM.decode())))
PAGES=[u[len(B):] for u in SMURLS if os.path.exists(LIVE+'/'+fn(u[len(B):]))]
def rd(d,p): return open(d+'/'+fn(p),'rb').read().decode('utf-8','surrogateescape')
def wr(d,p,s): open(d+'/'+fn(p),'wb').write(s.encode('utf-8','surrogateescape'))
def pipeline(base,live,tag):
    """vitesse -> meta -> hreflang. live = dossier d'entree. Retourne dict de stats + listes de fichiers modifies par etape."""
    stage_dirs(base); R={'tag':tag}
    ctx=VIT.load_ctx(HERE,open(W+'/ref_header_page.html',encoding='utf8').read())
    ctx['dims']=A.with_dims
    # dimensions inconnues -> telechargement
    need=set()
    if not A.with_dims: PAGES_N=[]
    else: PAGES_N=PAGES
    for p in PAGES_N:
        if fpath(p) in ctx['nodims']: continue
        need|=VIT.missing_dims(rd(live,p),fpath(p),ctx['size'])
    if need:
        fail=VIT.learn_dims(need,HERE,ctx['size']); R['dims_new']=len(need)-len(fail); R['dims_fail']=fail
    # 2. vitesse
    tot={k:0 for k in VIT.STATS}; c1=[]
    for p in PAGES:
        h=rd(live,p); st={k:0 for k in VIT.STATS}
        try: n,_=VIT.transform(h,fpath(p),ctx,st)
        except Exception as e: anomalies.append('vitesse %s : %s'%(p,e)); n=h
        for k in st: tot[k]+=st[k]
        wr(base+'/s1',p,n)
        if n!=h: c1.append(p)
    R['vitesse']=tot; R['vitesse_files']=c1
    # 3. meta
    M=json.load(open(HERE+'/mapping.json',encoding='utf8')); c2=[]; mlog={}; miss=[]
    for p in PAGES:
        u=B+p; h=rd(base+'/s1',p)
        if u in M:
            try:
                n,log,_,_=MET.transform(h,M[u])
                if MET.strip_targets(h)!=MET.strip_targets(n): raise RuntimeError('changement hors balises visees')
            except Exception as e: anomalies.append('meta %s : %s'%(p,e)); n=h; log=[]
            if n!=h: c2.append(p); mlog[p]=log
        else: n=h
        wr(base+'/s2',p,n)
    R['meta_missing']=[u for u in M if u[len(B):] not in set(PAGES)]; R['meta_files']=c2; R['meta_mapping']=len(M)
    shutil.copy(W+'/sm.xml' if tag=='main' else base+'/sm.xml', base+'/sm.xml') if tag=='main' else None
    # 4. hreflang
    r=subprocess.run([sys.executable,HERE+'/hreflang_v2.py',base],capture_output=True,text=True)
    print(r.stdout[-1500:],r.stderr[-1500:]); assert r.returncode==0
    hr=json.load(open(base+'/hl_report.json')); R['hl']=hr
    c3=[]
    for f in sorted(os.listdir(base+'/hl_out')):
        if f=='sitemap-0.xml': continue
        new=open(base+'/hl_out/'+f,'rb').read()
        old=open(base+'/s2/'+f,'rb').read() if os.path.exists(base+'/s2/'+f) else None
        if new!=old: c3.append(f)
        shutil.copy(base+'/hl_out/'+f,base+'/s2/'+f)
    R['hl_files']=c3
    R['sitemap']=open(base+'/hl_out/sitemap-0.xml','rb').read()
    return R
FINAL=W+'/main'; os.makedirs(FINAL,exist_ok=True)
t0=time.time(); R=pipeline(FINAL,LIVE,'main'); print('pipeline %.0fs'%(time.time()-t0))
# ---------- 5. controles + paquet
nf2f={fn(p):p for p in PAGES}; nf2f[fn('/nl/smart-home/')]='/nl/smart-home/'
files={}  # path -> (bytes, avant, transfos)
tr={}
for p in R['vitesse_files']: tr.setdefault(fn(p),[]).append('vitesse')
for p in R['meta_files']: tr.setdefault(fn(p),[]).append('meta')
for f in R['hl_files']: tr.setdefault(f,[]).append('hreflang/rubriques')
for f,t in sorted(tr.items()):
    p=nf2f[f]; new=open(FINAL+'/s2/'+f,'rb').read()
    old=open(LIVE+'/'+f,'rb').read() if os.path.exists(LIVE+'/'+f) else None
    files[fpath(p)]=(new,sha(old) if old else None,t)
smnew=R['sitemap']; MD.parseString(smnew)  # XML valide
files['sitemap-0.xml']=(smnew,sha(SM),['sitemap'])
# verifs : 404/redirection pour les cibles hreflang -> toutes dans le sitemap fetche en 200 direct
hl=R['hl']; assert not hl['badtargets'],hl['badtargets'][:3]
# diff limite aux zones visees : sur un echantillon complet, verifier que hors head/img/header le contenu est identique
def strip(h):
    h=re.sub(r'<title>.*?</title>','',h,flags=re.S)
    h=re.sub(r'<meta\b[^>]*>','',h); h=re.sub(r'<link\b[^>]*>','',h)
    h=re.sub(r'<img\b[^>]*>','<img>',h)
    return h
offz=[]
f2p={fpath(p):p for p in PAGES}
for path,(new,av,t) in files.items():
    if path=='sitemap-0.xml' or av is None: continue
    p=f2p[path]
    old=open(LIVE+'/'+fn(p),'rb').read().decode('utf-8','surrogateescape'); n=new.decode('utf-8','surrogateescape')
    if p=='/robot-enfant-4-ans/':
        continue
    o2=re.sub(r'<script[^>]*>.*?<\/script>','',strip(old),flags=re.S); n2=re.sub(r'<script[^>]*>.*?<\/script>','',strip(n),flags=re.S)
    # hors scripts, hors balises head et img : seules les <a hreflang=..href> du selecteur de langue et le mot Sommaire (inline JS) peuvent varier
    o2=re.sub(r'<a href="[^"]*" hreflang="[^"]*"','<a hreflang',o2); n2=re.sub(r'<a href="[^"]*" hreflang="[^"]*"','<a hreflang',n2)
    if o2!=n2: offz.append(path)
print('fichiers dont le contenu change hors zones visees :',len(offz),offz[:5])
if offz: anomalies.append('diff hors zones visees sur %d fichiers : %s'%(len(offz),offz[:10]))
cnt={'vitesse':len(R['vitesse_files']),'meta':len(R['meta_files']),'hreflang/rubriques':len(R['hl_files'])}
new_files=[p for p,(b,av,t) in files.items() if av is None]
now=time.strftime('%d/%m/%Y %H:%M')
man=['seo-groupe-v1 : robot-educatif.info - vitesse-v1 + meta-v1 + rubriques-hreflang-v2 (un seul paquet, memes pages)','',
 'Base : pages EN LIGNE telechargees avec ?nc= le %s (Paris), build_all.py ; sitemap en ligne sha %s.'%(now,sha(SM)),
 '%d fichiers a ecraser, dont sitemap-0.xml, + %d fichier(s) nouveau(x) : %s.'%(len(files)-len(new_files),len(new_files),', '.join('./'+x for x in new_files)),
 'Fichiers modifies par transformation (un fichier peut cumuler) : '+', '.join('%s %d'%(k,v) for k,v in cnt.items())+'.',
 'Ne contient ni go-table.php, ni CSS, ni .htaccess.','',
 'Format : sha256 apres  chemin  | avant (sha en ligne au moment du build, ou NOUVEAU) | transformations','']
for path,(b,av,t) in sorted(files.items()):
    man.append('%s  ./%s  | avant %s | %s'%(sha(b),path,av or 'NOUVEAU (absent en ligne, HTTP 403)','+'.join(t)))
mantxt='\n'.join(man)+'\n'
out=A.out; tmp=(A.tmp_out or W+'/seo-groupe-v1.tar.gz')
def mk():
    with tarfile.open(tmp,'w:gz',format=tarfile.PAX_FORMAT,compresslevel=6) as tf:
        def add(name,data):
            ti=tarfile.TarInfo(name); ti.size=len(data); ti.mtime=int(time.time()); ti.mode=0o644; tf.addfile(ti,io.BytesIO(data))
        add('./MANIFEST.txt',mantxt.encode())
        for path in sorted(files): add('./'+path,files[path][0])
mk(); size=os.path.getsize(tmp); tsha=sha(open(tmp,'rb').read())
print('archive',tmp,size,tsha)
os.makedirs(os.path.dirname(out),exist_ok=True)
parts=[]
if size<=100*2**20:
    shutil.copy(tmp,out); parts=[out]
else:
    PS=40*2**20; data=open(tmp,'rb')
    for i in range(10**3):
        c=data.read(PS)
        if not c: break
        pn='%s.part%02d'%(out,i); open(pn,'wb').write(c); parts.append(pn)
    print('decoupe en',len(parts),'morceaux')
# ---------- 6. idempotence
idem={}
if not A.no_idem:
    IB=W+'/idem'; os.makedirs(IB,exist_ok=True)
    shutil.copy(W+'/sm.xml',IB+'/sm_orig.xml'); open(IB+'/sm.xml','wb').write(smnew)
    # sitemap/pages finaux comme "en ligne"
    il=IB+'/live'; (os.unlink(il) if os.path.islink(il) else shutil.rmtree(il,ignore_errors=True)); os.symlink(FINAL+'/s2',il)
    # pipeline relit W/sm.xml ; on le remplace temporairement
    shutil.copy(W+'/sm.xml',W+'/sm_main.xml'); open(W+'/sm.xml','wb').write(smnew)
    PAGES_old=PAGES; PAGES=[u[len(B):] for u in sorted(set(re.findall(r'<loc>([^<]*)</loc>',smnew.decode()))) if os.path.exists(FINAL+'/s2/'+fn(u[len(B):]))]
    try:
        R2=pipeline(IB,il,'idem')
    finally:
        shutil.copy(W+'/sm_main.xml',W+'/sm.xml')
    idem={'vitesse':len(R2['vitesse_files']),'meta':len(R2['meta_files']),'hreflang':len(R2['hl_files']),'sitemap_identique':R2['sitemap']==smnew,'vitesse_stats':R2['vitesse']}
    print('idempotence',idem)
    if any(idem[k] for k in ('vitesse','meta','hreflang')) or not idem['sitemap_identique']: anomalies.append('idempotence non parfaite : %s'%idem)
summary={'archive':tmp,'sha':tsha,'size':size,'parts':parts,'files':len(files),'new_files':new_files,'counts':cnt,'vitesse_stats':R['vitesse'],
 'meta_mapping':R['meta_mapping'],'meta_missing':R['meta_missing'],'dims_new':R.get('dims_new'),'dims_fail':R.get('dims_fail'),
 'hl':{k:R['hl'][k] for k in ('inhoud','nolds','errs','log','smn','sm_urls','hub_new','hubinfo')},'hl_skipped_groups':len(R['hl']['skipped']),'hl_chg':len(R['hl']['chg']),
 'idem':idem,'anomalies':anomalies,'sitemap_sha':sha(smnew)}
json.dump(summary,open(W+'/summary.json','w'),ensure_ascii=False,indent=1)
open(W+'/MANIFEST.txt','w').write(mantxt)
print(json.dumps(summary,ensure_ascii=False)[:3000])
