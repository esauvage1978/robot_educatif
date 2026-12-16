#!/usr/bin/env python3
"""meta-v1 : applique mapping.json (title / meta description, plus og:* et twitter:* s'ils reprennent le meme texte)
sur la version EN LIGNE de chaque page de robot-educatif.info. Idempotent.
Usage : python3 apply.py [--mapping mapping.json] [--out meta-v1.tar.gz] [--workers 16]
"""
import argparse,hashlib,html,io,json,os,random,re,sys,tarfile,tempfile,time,datetime,concurrent.futures as cf,urllib.request
HERE=os.path.dirname(os.path.abspath(__file__))
BASE='https://robot-educatif.info'

def sha(b): return hashlib.sha256(b).hexdigest()
def relpath(u):
    p=u[len(BASE):].split('#')[0].split('?')[0].strip('/')
    return (p+'/index.html') if p else 'index.html'
def fetch(u):
    err=None
    for k in range(4):
        try:
            req=urllib.request.Request(u+'?nc=%d'%random.randint(1,10**12),headers={'User-Agent':'Mozilla/5.0 re-meta-apply','Cache-Control':'no-cache'})
            r=urllib.request.urlopen(req,timeout=40)
            if r.status!=200: raise Exception('HTTP %s'%r.status)
            return r.read()
        except Exception as e:
            err=e; time.sleep(1+k)
    raise RuntimeError('%s : %s'%(u,err))

def esc(s): return html.escape(s,quote=True)

META_RE=re.compile(r'<meta\b[^>]*>',re.I)
def attr(tag,name):
    m=re.search(r'\b'+name+r'\s*=\s*"([^"]*)"',tag,re.I) or re.search(r"\b"+name+r"\s*=\s*'([^']*)'",tag,re.I)
    return html.unescape(m.group(1)) if m else None
def set_content(tag,new):
    if re.search(r'\bcontent\s*=\s*"[^"]*"',tag,re.I):
        return re.sub(r'(\bcontent\s*=\s*")[^"]*(")',lambda m:m.group(1)+esc(new)+m.group(2),tag,count=1,flags=re.I)
    if re.search(r"\bcontent\s*=\s*'[^']*'",tag,re.I):
        return re.sub(r"(\bcontent\s*=\s*')[^']*(')",lambda m:m.group(1)+html.escape(new,quote=False).replace("'",'&#39;')+m.group(2),tag,count=1,flags=re.I)
    raise ValueError('meta sans content: '+tag)

def head_bounds(h):
    a=h.find('<head'); b=h.find('</head>')
    if a<0 or b<0: raise ValueError('pas de <head>')
    return a,b

def transform(h,entry):
    """Retourne (nouveau html, journal). Ne touche que le <head>."""
    a,b=head_bounds(h); head=h[a:b]; log=[]
    tm=re.search(r'<title>(.*?)</title>',head,re.S)
    if not tm: raise ValueError('pas de <title>')
    old_title=html.unescape(tm.group(1))
    dm=[m for m in META_RE.finditer(head) if (attr(m.group(0),'name') or '').lower()=='description']
    if len(dm)!=1: raise ValueError('%d meta description'%len(dm))
    old_desc=attr(dm[0].group(0),'content')
    new_title=entry.get('title'); new_desc=entry.get('description')
    # remplacements : liste (start,end,texte) dans head
    reps=[]
    if new_title and new_title!=old_title:
        reps.append((tm.start(1),tm.end(1),html.escape(new_title,quote=False))); log.append('title')
    title_keys={('name','title'),('property','og:title'),('name','twitter:title')}
    desc_keys={('name','description'),('property','og:description'),('name','twitter:description')}
    for m in META_RE.finditer(head):
        t=m.group(0)
        key=None
        for k in ('name','property'):
            v=attr(t,k)
            if v: key=(k,v.lower()); break
        c=attr(t,'content')
        if c is None: continue
        tgt=None
        if new_title and key in title_keys and c==old_title and c!=new_title: tgt=new_title
        if new_desc and key in desc_keys and (c==old_desc or key==('name','description')) and c!=new_desc: tgt=new_desc
        # og/twitter description : aussi si identique a l'ancienne meta description
        if tgt is not None:
            nt=set_content(t,tgt)
            if nt!=t: reps.append((m.start(),m.end(),nt)); log.append(':'.join(key))
    for s,e,txt in sorted(reps,reverse=True):
        head=head[:s]+txt+head[e:]
    return h[:a]+head+h[b:],log,old_title,old_desc

def strip_targets(h):
    """head sans le contenu des balises visees, pour verifier que rien d'autre ne change."""
    a,b=head_bounds(h); head=h[a:b]
    head=re.sub(r'<title>.*?</title>','<title></title>',head,count=1,flags=re.S)
    def f(m):
        t=m.group(0); key=None
        for k in ('name','property'):
            v=attr(t,k)
            if v: key=(k,v.lower()); break
        if key in {('name','title'),('property','og:title'),('name','twitter:title'),('name','description'),('property','og:description'),('name','twitter:description')}:
            return set_content(t,'')
        return t
    head=META_RE.sub(f,head)
    return h[:a]+head+h[b:]

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('--mapping',default=os.path.join(HERE,'mapping.json'))
    ap.add_argument('--out',default='/cursor/stores/store-4a70ee11-b46f-4a8d-b765-8de1a0b36ec6/re-modele-5ans/deploy/meta-v1.tar.gz')
    ap.add_argument('--baseline',default=os.path.join(HERE,'baseline_sha.json'))
    ap.add_argument('--workers',type=int,default=16)
    ap.add_argument('--report',default=os.path.join(HERE,'apply_report.json'))
    a=ap.parse_args()
    M=json.load(open(a.mapping,encoding='utf8'))
    baseline=json.load(open(a.baseline)) if os.path.exists(a.baseline) else {}
    urls=sorted(M)
    with cf.ThreadPoolExecutor(a.workers) as ex:
        live=dict(zip(urls,ex.map(fetch,urls)))
    files={}; rows=[]; unchanged=[]
    for u in urls:
        raw=live[u]; h=raw.decode('utf8')
        new,log,ot,od=transform(h,M[u])
        nb=new.encode('utf8')
        # controle : hors balises visees, identique
        if strip_targets(h)!=strip_targets(new): raise RuntimeError('changement hors balises visees : '+u)
        rp=relpath(u)
        row=dict(url=u,path='./'+rp,sha_baseline=baseline.get(u),sha_live=sha(raw),sha_after=sha(nb),changed=nb!=raw,log=log,old_title=ot,old_desc=od,new=M[u])
        rows.append(row)
        if nb!=raw: files[rp]=nb
        else: unchanged.append(u)
    now=datetime.datetime.now().strftime('%d/%m/%Y %H:%M')
    man=[]
    man.append('meta-v1 : robot-educatif.info - titres et meta descriptions')
    man.append('')
    man.append('Base : versions EN LIGNE telechargees avec ?nc= le %s (Paris) par apply.py.'%now)
    man.append('Fichiers a ecraser : %d pages index.html (sur %d URL du mapping ; %d deja conformes, non incluses).'%(len(files),len(urls),len(unchanged)))
    man.append('')
    man.append('Modifications : <title> (si title dans le mapping), meta name=description, et meta name=title / og:title / twitter:title')
    man.append('quand ils reprenaient l ancien titre, og:description / twitter:description quand ils reprenaient l ancienne description.')
    man.append('Rien d autre n est modifie (controle par comparaison du HTML hors balises visees).')
    man.append('')
    man.append('Colonnes : sha256 apres  chemin  | sha256 en ligne au moment de l execution | sha256 avant (instantane du 15/12/2026 ~16h18 Paris)')
    man.append('')
    for r in rows:
        if not r['changed']: continue
        man.append('%s  %s  | en ligne %s | avant %s%s'%(r['sha_after'],r['path'],r['sha_live'],r['sha_baseline'] or 'n/a',' | en ligne different de avant' if r['sha_baseline'] and r['sha_baseline']!=r['sha_live'] else ''))
    if unchanged:
        man.append(''); man.append('Deja conformes (non inclus) :'); man += ['  '+u for u in unchanged]
    tmp=a.out+'.tmp'
    os.makedirs(os.path.dirname(a.out),exist_ok=True)
    with tarfile.open(tmp,'w:gz',format=tarfile.PAX_FORMAT) as tf:
        def add(name,data):
            ti=tarfile.TarInfo(name); ti.size=len(data); ti.mtime=int(time.time()); ti.mode=0o644
            tf.addfile(ti,io.BytesIO(data))
        add('./MANIFEST.txt',('\n'.join(man)+'\n').encode())
        for rp in sorted(files): add('./'+rp,files[rp])
    os.replace(tmp,a.out)
    json.dump(rows,open(a.report,'w'),ensure_ascii=False,indent=1)
    print('pages mapping',len(urls),'| modifiees',len(files),'| deja conformes',len(unchanged))
    print('paquet',a.out,'sha256',sha(open(a.out,'rb').read()))
if __name__=='__main__':
    main()
