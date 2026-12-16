#!/usr/bin/env python3
"""vitesse-v1 sous forme de fonction relancable (idempotente). Port de re-vitesse/build.py.
transform(h, rel, ctx) -> (html, compteurs). ctx = dict(size=..., hdr5=...)."""
import re,os,json,urllib.request
from urllib.parse import urljoin
BASE='https://robot-educatif.info'
STATS=['fp_hero','dims','pin_lazy','preload_unused','gstatic','p4_header','p4_dupcss']
HDR_RE=lambda h:(h.find('<header class="site-header"'))
def header_bounds(h):
    s=h.find('<header class="site-header"'); c=h.find('<aside class="christmas-banner"',s); e=h.find('</aside>',c)+8
    return s,e
def load_ctx(here,ref_html,live_pages_iter=None):
    dims=json.load(open(os.path.join(here,'dims.json')))
    size={}
    for u,v in dims.items():
        if isinstance(v['info'],list): size[u]=tuple(v['info'][0])
    size['https://m.media-amazon.com/images/I/41EMt+aj4bL._SL500_.jpg']=(500,500)
    s,e=header_bounds(ref_html)
    nod=json.load(open(os.path.join(here,'nodims_pages.json')))
    return dict(size=size,hdr5=ref_html[s:e],nodims=set((p.strip('/')+'/index.html') if p!='/' else 'index.html' for p in nod))
def img_src(t,pageurl):
    sm=re.search(r'\ssrc="([^"]*)"',t)
    if sm and sm.group(1): return urljoin(pageurl,sm.group(1).replace('&amp;','&')).split('#')[0]
def needs_dims(t):
    return (not re.search(r'\bwidth=',t) or not re.search(r'\bheight=',t)) and '-9999px' not in t
def transform(h,rel,ctx,st):
    size=ctx['size']; HDR5=ctx['hdr5']
    pageurl=BASE+'/'+rel[:-len('index.html')]
    if rel=='robot-enfant-4-ans/index.html':
        s,e=header_bounds(h); old=h[s:e]; new=HDR5
        ol=re.findall(r'<a [^>]*hreflang="[^"]*"[^>]*>',old); nl=re.findall(r'<a [^>]*hreflang="[^"]*"[^>]*>',new)
        assert len(ol)==len(nl)==9
        for o_,n_ in zip(ol,nl): new=new.replace(n_,o_,1)
        if new!=old:
            h=h[:s]+new+h[e:]; st['p4_header']+=1
        # bloc <style> en double : 1er bloc, retire seulement s'il est contenu dans un autre bloc <style>
        blocks=list(re.finditer(r'<style>(.*?)</style>',h,re.S))
        ws=lambda x:re.sub(r'\s+','',x)
        if len(blocks)>1 and any(ws(blocks[0].group(1)) in ws(b.group(1)) for b in blocks[1:]):
            m=blocks[0]; h=h[:m.start()]+h[m.end():]; st['p4_dupcss']+=1
    def rmpre(m):
        t=m.group(0)
        if 're-hero-projet-800.webp' in t and 're-hero-projet' not in h.replace(t,'',1):
            st['preload_unused']+=1; return ''
        return t
    h=re.sub(r'<link[^>]*rel="preload"[^>]*as="image"[^>]*>',rmpre,h)
    if 'fonts.googleapis.com/css' in h and 'fonts.gstatic.com' not in h:
        h=h.replace('<link rel="preconnect" href="https://fonts.googleapis.com">','<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',1)
        st['gstatic']+=1 if 'fonts.gstatic.com' in h else 0
    out=[]; last=0
    for m in re.finditer(r'<img\b[^>]*>',h):
        t=m.group(0); nt=t
        pre=h[max(0,m.start()-250):m.start()]
        if '-9999px' in t and 'data-pin-media' in t and 'loading=' not in t:
            nt=nt[:-1].rstrip('/')+' loading="lazy">' if not nt.endswith('/>') else nt[:-2].rstrip()+' loading="lazy"/>'
            st['pin_lazy']+=1
        is_hero = ('loading="eager"' in t and ('rxm-hero-fig' in pre[-200:] and pre.rfind('<figure')>pre.rfind('</figure>'))) or \
                  ('loading="eager"' in t and re.search(r'class="[^"]*\b(error-hero__img|rnoel__img|rh__robot-photo|track-hero)\b',t)) or \
                  'class="h2-bot"' in t or 'class="h2-car"' in t or \
                  (rel=='robot-enfant-4-ans/index.html' and 'robot-enfant-4-ans.webp' in t and 'loading="eager"' in t)
        if is_hero and 'fetchpriority' not in nt:
            if 'loading="lazy"' in nt: nt=nt.replace('loading="lazy"','loading="eager"')
            if 'loading=' not in nt: nt=nt[:-1].rstrip()+ ' loading="eager">'
            if nt.endswith('/>'): nt=nt[:-2].rstrip()+' fetchpriority="high"/>'
            else: nt=nt[:-1].rstrip()+' fetchpriority="high">'
            st['fp_hero']+=1
        if needs_dims(nt) and ctx.get('dims',False) and rel not in ctx.get('nodims',()):
            u=img_src(nt,pageurl)
            if u and u in size:
                w,hh=size[u]
                if re.search(r'\bwidth=',nt) and not re.search(r'\bheight=',nt):
                    wv=int(re.search(r'\bwidth="(\d+)"',nt).group(1)); hv=round(wv*hh/w)
                    nt=nt[:-2].rstrip()+f' height="{hv}"/>' if nt.endswith('/>') else nt[:-1].rstrip()+f' height="{hv}">'
                    st['dims']+=1
                elif not re.search(r'\bwidth=',nt) and not re.search(r'\bheight=',nt):
                    if nt.endswith('/>'): nt=nt[:-2].rstrip()+f' width="{w}" height="{hh}"/>'
                    else: nt=nt[:-1].rstrip()+f' width="{w}" height="{hh}">'
                    st['dims']+=1
        out.append(h[last:m.start()]); out.append(nt); last=m.end()
    out.append(h[last:])
    return ''.join(out),st
def missing_dims(h,rel,size):
    """URLs d'images sans dimensions et inconnues de size."""
    pageurl=BASE+'/'+rel[:-len('index.html')]; r=set()
    for m in re.finditer(r'<img\b[^>]*>',h):
        t=m.group(0)
        if needs_dims(t):
            u=img_src(t,pageurl)
            if u and u not in size: r.add(u)
    return r
def learn_dims(urls,here,size,workers=8):
    from concurrent.futures import ThreadPoolExecutor
    from PIL import Image
    import io
    def dl(u):
        try:
            d=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=40).read()
            return u,Image.open(io.BytesIO(d)).size
        except Exception as e: return u,None
    with ThreadPoolExecutor(workers) as ex: res=list(ex.map(dl,sorted(urls)))
    fail=[u for u,s in res if s is None]
    for u,s in res:
        if s: size[u]=tuple(s)
    return fail
