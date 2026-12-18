#!/usr/bin/env python3
"""schema-maillage-v1 : JSON-LD + maillage. Lit live/ (versions en ligne), ecrit stage/ (pages modifiees seulement)
et report.json. Reutilisable : python3 build.py"""
import os, re, json, math, collections, hashlib, html as H, sys
from lxml import html as LH
BASE='https://robot-educatif.info'
_DIST=os.environ.get('LIVE_SYNC_DIST')
_INV=os.environ.get('LIVE_SYNC_INV')
ROOT=_DIST or '/workspace/re-schema'
LIVE=ROOT if _DIST else ROOT+'/live'
STAGE=ROOT if _DIST else ROOT+'/stage'
LANGS=['en','uk','ca','de','es','it','nl']
PARTNER=re.compile(r'/(partners?|socios|partenaires)/')
def lang_of(p):
    s=p.strip('/').split('/')[0]; return s if s in LANGS else 'fr'
def _html_path(p):
    return os.path.join(LIVE,'index.html') if p=='/' else os.path.join(LIVE,p.strip('/'),'index.html')
def rd(p): return open(_html_path(p),encoding='utf-8',errors='surrogateescape').read()
def wr(p,s):
    f=_html_path(p); os.makedirs(os.path.dirname(f),exist_ok=True)
    open(f,'w',encoding='utf-8',errors='surrogateescape',newline='').write(s)
def ws(s): return ' '.join(s.split())
def norm(s): return re.sub(r'\W+',' ',s.lower()).strip()
LDRE=re.compile(r'<script type="application/ld\+json">(.*?)</'+'script>',re.S)
def dump(j): return json.dumps(j,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
def script(j): return '<script type="application/ld+json">'+dump(j)+'</'+'script>'
ART=('BlogPosting','TechArticle','Article')
ORG={"@type":"Organization","name":"ROBOT éducatif","url":BASE+"/","logo":{"@type":"ImageObject","url":BASE+"/favicon.png"}}
CUR={'€':'EUR','£':'GBP','$':'USD'}
_SCHEMA_DIR=os.path.dirname(os.path.abspath(__file__))
_REPO=os.path.normpath(os.path.join(_SCHEMA_DIR,'..','..','..'))
_DATA=os.path.join(_REPO,'src','data')
_GO_TABLE=os.path.join(_REPO,'scripts','go-table.json')
_LANG_MARKET={'fr':'fr','de':'de','es':'es','it':'it','uk':'uk','ca':'ca','en':'us','nl':'fr'}
_AMAZON_FILE={'fr':'amazon-latest.json','de':'amazon-latest-de.json','es':'amazon-latest-es.json','it':'amazon-latest-it.json','uk':'amazon-latest-uk.json','ca':'amazon-latest-ca.json','us':'amazon-latest-us.json'}
ASIN_RE=re.compile(r'/dp/([A-Z0-9]{10})',re.I)
GO_ID_RE=re.compile(r'/go/([^/"\'#?\s]+)/?')
_AUX=None
def _aux():
    global _AUX
    if _AUX is not None: return _AUX
    go={}
    if os.path.isfile(_GO_TABLE):
        try: go=json.load(open(_GO_TABLE,encoding='utf-8')).get('links') or {}
        except: go={}
    amazon={}
    for mk,f in _AMAZON_FILE.items():
        p=os.path.join(_DATA,f)
        if os.path.isfile(p):
            try: amazon[mk]=json.load(open(p,encoding='utf-8')).get('items') or {}
            except: amazon[mk]={}
    catalog={}
    cp=os.path.join(_DATA,'products.json')
    if os.path.isfile(cp):
        try:
            raw=json.load(open(cp,encoding='utf-8'))
            for pid,p in raw.items():
                if isinstance(p,dict) and p.get('name'):
                    catalog[norm(p['name'])]=p
        except: pass
    _AUX={'go':go,'amazon':amazon,'catalog':catalog}
    return _AUX
BRAND_RULES=[
    (re.compile(r'\blego\b',re.I),'LEGO'),
    (re.compile(r'makeblock|mbot\s*neo|\bmbot2\b|\bmbot\b|codey\s*rocky|cyberpi|mbuild|ranger\b',re.I),'Makeblock'),
    (re.compile(r'learning\s*resources|botley|code\s*&\s*go|robotermaus|rat[oó]n\s*programador|topolino|coding\s*critters|code\s+and\s+go',re.I),'Learning Resources'),
    (re.compile(r'\belegoo\b',re.I),'ELEGOO'),
    (re.compile(r'raspberry\s*pi|joy-?pi',re.I),'Raspberry Pi'),
    (re.compile(r'\barduino\b|\balvik\b',re.I),'Arduino'),
    (re.compile(r'\bsphero\b',re.I),'Sphero'),
    (re.compile(r'\bthymio\b',re.I),'Thymio'),
    (re.compile(r'clementoni',re.I),'Clementoni'),
    (re.compile(r'lexibook|powerman',re.I),'Lexibook'),
    (re.compile(r'\bvtech\b',re.I),'VTech'),
    (re.compile(r'\bozobot\b',re.I),'Ozobot'),
    (re.compile(r'sunfounder|picar',re.I),'SunFounder'),
    (re.compile(r'\bfreenove\b',re.I),'Freenove'),
    (re.compile(r'\byahboom\b',re.I),'Yahboom'),
    (re.compile(r'wonder\s*workshop|\bdash\b|\bcue\b',re.I),'Wonder Workshop'),
    (re.compile(r'\bkosmos\b',re.I),'Kosmos'),
    (re.compile(r'fischertechnik',re.I),'Fischertechnik'),
    (re.compile(r'\bbuki\b',re.I),'Buki'),
    (re.compile(r'silverlit',re.I),'Silverlit'),
    (re.compile(r'xtrem\s*bots',re.I),'Xtrem Bots'),
    (re.compile(r'matatalab|tale\s*bot',re.I),'Matatalab'),
    (re.compile(r'\bosoyoo\b',re.I),'OSOYOO'),
    (re.compile(r'keyestudio',re.I),'KEYESTUDIO'),
    (re.compile(r'monk\s*makes|monkmakes',re.I),'Monk Makes'),
    (re.compile(r'\broborock\b',re.I),'Roborock'),
    (re.compile(r'\becovacs\b',re.I),'Ecovacs'),
    (re.compile(r'\bhomey\b',re.I),'Athom Homey'),
    (re.compile(r'\bshelly\b',re.I),'Shelly'),
    (re.compile(r'\bgmktec\b',re.I),'GMKtec'),
    (re.compile(r'\bheatzy\b',re.I),'Heatzy'),
    (re.compile(r'tobb?ie',re.I),'Silverlit'),
    (re.compile(r'robosapien|wowwee',re.I),'WowWee'),
    (re.compile(r'anki\s*vector|vector\s*robot',re.I),'Anki'),
    (re.compile(r'\bjirobot\b',re.I),'JIMU'),
    (re.compile(r'ubtech|jim[uú]\s*robot',re.I),'UBTECH'),
    (re.compile(r'petoi|bittle',re.I),'Petoi'),
    (re.compile(r'kano',re.I),'Kano'),
    (re.compile(r'\bsonoff\b',re.I),'SONOFF'),
    (re.compile(r'home\s*assistant',re.I),'Home Assistant'),
    (re.compile(r'hc-sr04',re.I),'KEYESTUDIO'),
    (re.compile(r'micro-hdmi|hdmi.*raspberry',re.I),'Raspberry Pi'),
    (re.compile(r'electrohobby',re.I),'ElectroHobby'),
    (re.compile(r'sandisk',re.I),'SanDisk'),
]
def brand_for(title):
    for rx,name in BRAND_RULES:
        if rx.search(title or ''): return name
    # premier token « marque » si le titre commence par un nom propre de marque connue
    m=re.match(r'^([A-Z][A-Za-z0-9&\.\-]+(?:\s+[A-Z][a-z]+)?)',title or '')
    if m:
        lead=m.group(1).strip()
        if len(lead)>2 and lead.lower() not in ('le','la','les','lot','câble','cable','carte','the','der','die','das','el','los','las','kit','pack','set'):
            return lead
    return 'ROBOT éducatif'
def _truncate_desc(s,lo=180,hi=240):
    s=ws(s)
    if len(s)<=hi: return s
    cut=s[:hi]
    sp=cut.rfind(' ')
    if sp>=lo: cut=cut[:sp]
    return cut.rstrip('.,;:-')+'…'
def desc_from_card(b,lang,title):
    for xp in ('.//*[contains(@class,"product-desc")]','.//*[contains(@class,"rx-desc")]'):
        t=ws(b.xpath('string(%s)'%xp))
        if t: return _truncate_desc(t)
    parts=[]
    badge=ws(b.xpath('string(.//*[contains(@class,"product-badge")])'))
    meta=ws(b.xpath('string(.//*[contains(@class,"product-meta")])')) or ws(b.xpath('string(.//*[contains(@class,"rx-meta")])'))
    if meta: parts.append(meta)
    elif badge and not re.search(r'meilleur|best|top|choix|premium|cadeau',badge,re.I):
        parts.append(badge)
    pros=[ws(x.text_content()) for x in b.xpath('.//*[contains(@class,"pros")]//li|.//ul[contains(@class,"checks")]//li') if ws(x.text_content())]
    if pros: parts.append('; '.join(pros[:2]))
    if parts:
        body=' — '.join(parts)
        if title and norm(title) not in norm(body):
            body=title+' — '+body
        return _truncate_desc(body)
    if lang=='fr':
        cat=_aux()['catalog'].get(norm(title))
        if cat and cat.get('description'):
            return _truncate_desc(cat['description'])
    if title:
        return _truncate_desc(title)
    return ''
def asin_from_card(b):
    aux=_aux()['go']
    for a in b.xpath('.//a[@href]'):
        hr=a.get('href') or ''
        gm=GO_ID_RE.search(hr)
        if gm:
            url=(aux.get(gm.group(1)) or {}).get('url') or ''
            am=ASIN_RE.search(url)
            if am: return am.group(1).upper()
        am=ASIN_RE.search(hr)
        if am: return am.group(1).upper()
    return None
def availability_for(asin,lang,has_price):
    if not has_price: return None
    mk=_LANG_MARKET.get(lang,'fr')
    items=_aux()['amazon'].get(mk) or {}
    if asin and asin in items:
        d=items[asin].get('dispo')
        return 'https://schema.org/InStock' if d is not False else 'https://schema.org/OutOfStock'
    return 'https://schema.org/InStock'
def _product_itemlist(j):
    if j.get('@type')!='ItemList': return False
    els=j.get('itemListElement') or []
    if not els: return False
    for e in els:
        if not isinstance(e,dict): return False
        it=e.get('item') or e
        if not isinstance(it,dict) or it.get('@type')!='Product': return False
    return True
def strip_product_ld(html,blocks):
    new=html
    for m,j in blocks:
        if j.get('@type')=='Product' or _product_itemlist(j):
            new=new.replace(m.group(0),'',1)
    return new

_inv_file=_INV or (ROOT+'/inv.json')
inv=json.load(open(_inv_file,encoding='utf-8')); byp={d['path']:d for d in inv}; paths=set(byp)
cnt=collections.Counter(); changed={}; log=collections.defaultdict(list)
def mark(p,what):
    cnt[what]+=1; log[p].append(what)

# ---------------- visible FAQ ----------------
def ans_text(el):
    ps=[p for p in el.iter('p') if not (len(p)==1 and p[0].tag=='em' and 'Sauvage' in p.text_content()) and not (p.xpath('./em') and 'Sauvage' in p.text_content() and len(ws(p.text_content()))<140)]
    t=ws(' '.join(p.text_content() for p in ps)) if el.xpath('.//p') else ws(el.text_content())
    return re.sub(r'^[\s—–:\-]+','',t)
def _pairs_in(cont):
    pairs=[]
    dets=[cont] if cont.tag=='details' else cont.xpath('.//details')
    if dets:
        for d in dets:
            q=ws(''.join(d.xpath('./summary//text()[not(ancestor::span[@class="q"]) and not(ancestor::svg)]'))); a=ans_text(d)
            if not a or d.xpath('.//span[@class="a"]'): a=ws(''.join(d.xpath('.//div[contains(@class,"ans-row")]//text()[not(ancestor::span[@class="a"])]'))) or a
            if q and a: pairs.append((q,a))
        return pairs
    q=None; a=[]
    for n in cont.iter():
        if n.tag in ('h3','h4'):
            if q and a: pairs.append((q,ws(' '.join(a))))
            q=ws(n.text_content()); a=[]
        elif n.tag in ('p','ul','ol') and q and not any(x.tag in ('p','ul','ol') for x in n.iterancestors() if x is not cont and cont in list(x.iterancestors())+[x]):
            a.append(ws(n.text_content()))
    if q and a: pairs.append((q,ws(' '.join(a))))
    if pairs: return pairs
    for li in cont.xpath('.//li|./p|.//p[not(ancestor::li)]'):
        st=li.xpath('./strong[1]|./b[1]')
        if not st: continue
        if (li.text or '').strip(): continue
        q=ws(st[0].text_content()); full=ws(li.text_content()); a=re.sub(r'^[\s—–:\-]+','',ws(full[len(q):]))
        if q.endswith('?') and a and (li.index(st[0])==0): pairs.append((q,a))
    return pairs
def visible_faq(doc,loose=False):
    pairs=[]
    for det in doc.xpath('//main//details[contains(@class,"gt-fold--faq")]'):
        q=ws(det.xpath('string(./summary)')); an=det.xpath('.//*[contains(@class,"gt-fold__answer")]'); a=ans_text(an[0]) if an else ''
        if q and a: pairs.append((q,a))
    if pairs: return pairs
    hs=doc.xpath('//main//h2[contains(@class,"fq")]')
    if loose:
        hs=hs+[h for h in doc.xpath('//main//h2[not(contains(@class,"fq"))]') if re.search(r'\b(faq|fragen|questions?|preguntas|domande|vragen)\b',h.text_content(),re.I)]
    for h in hs:
        rm=h.getparent(); nx=rm.getnext(); got=0
        if h.getnext() is not None and 'rxm-h' not in (rm.get('class') or ''): nx=h.getnext()
        q=None; a=[]
        while nx is not None and nx.tag in ('h3','p','ul','ol'):
            if nx.tag=='h3':
                if q and a: pairs.append((q,ws(' '.join(a))))
                q=ws(nx.text_content()); a=[]
            elif nx.tag in ('ul','ol') and q is None and not pairs: pairs+=_pairs_in(nx)
            elif q: a.append(ws(nx.text_content()))
            nx=nx.getnext()
        if q and a: pairs.append((q,ws(' '.join(a))))
        while nx is not None:
            cl=nx.get('class') or ''
            if nx.tag not in ('div','section','details') or 'rxm-h' in cl or 'gt-readalso' in cl or 'gt-engage' in cl: break
            pp=_pairs_in(nx)
            if pp: pairs+=pp; got+=1
            elif got: break
            nx=nx.getnext()
    return pairs

# ---------------- liens : corpus ----------------
def short_title(h1):
    segs=[x.strip() for x in re.split(r'\s[:–—|]\s|:\s',h1) if x.strip()]
    t=segs[0] if segs else h1.strip()
    if re.match(r'^(comment réaliser|how to|wie|cómo|come|hoe)\b',t,re.I) and len(t)<26 and len(segs)>1: t=segs[1]
    t=t.rstrip(' ?')
    if len(t)>62: t=t[:62].rsplit(' ',1)[0]+'…'
    return t
titles=collections.defaultdict(collections.Counter); thumbs={}; klabel=collections.defaultdict(collections.Counter); rtitle=collections.defaultdict(collections.Counter)
def norm_href(a):
    a=a.split('#')[0].split('?')[0]
    if a.startswith(BASE): a=a[len(BASE):]
    return a if a.startswith('/') and a.endswith('/') else None
def scan_readalso(p,h,lang):
    for m in re.finditer(r'<section class="gt-readalso[^"]*".*?</section>',h,re.S):
        sec=m.group(0)
        for k in re.findall(r'<span class="k">(.*?)</span>',sec): klabel[lang][k]+=1
        mt=re.search(r'class="st-band">(.*?)</span>',sec)
        if mt: rtitle[lang][mt.group(1)]+=1
        for a in re.finditer(r'<a [^>]*href="([^"]+)"[^>]*>(.*?)</a>',sec,re.S):
            hr=norm_href(a.group(1)); inner=a.group(2)
            if not hr: continue
            im=re.search(r'<img src="([^"]+)"',inner)
            if im:
                s=im.group(1); s=re.sub(r'^(\.\./)+','/',s)
                if s.startswith('/images/') and hr not in thumbs: thumbs[hr]=s
            t=re.search(r'<h3[^>]*>(.*?)</h3>',inner,re.S) or re.search(r'<span>(.*?)</span>',inner,re.S)
            txt=ws(re.sub(r'<[^>]+>','',t.group(1) if t else inner))
            if txt and 3<len(txt)<70: titles[hr][txt]+=1
raw={}
for d in inv:
    p=d['path']
    if p.endswith('.pdf/') : continue
    raw[p]=rd(p)
    scan_readalso(p,raw[p],d['lang'])

# ---------------- 1) JSON-LD ----------------
def ld_blocks(h): return [(m,json.loads(m.group(1))) for m in LDRE.finditer(h)]
def build_bc(doc,p):
    nav=doc.xpath('(//nav[contains(@class,"breadcrumb")])[1]')
    if not nav: return None
    nav=nav[0]; items=[]
    for n in nav.iter('a'):
        hr=n.get('href'); nm=ws(n.text_content())
        if not hr or not nm or not hr.startswith('/'): return None
        items.append((nm,BASE+hr))
    last=ws(''.join(nav.xpath('./a[last()]/following-sibling::text()|./a[last()]/following-sibling::*[not(self::a)]//text()'))).strip(' ·›»/>-')
    if items and items[-1][1]==BASE+p: pass
    else:
        if not last: last=ws(doc.xpath('string(//h1)'))
        if not last: return None
        items.append((last,BASE+p))
    if len(items)<2: return None
    return {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":u} for i,(n,u) in enumerate(items)]}
def price_of(s):
    m=re.search(r'(\d[\d\s\u00a0\u202f.,]*\d|\d)\s*([€£$])|([€£$])\s*(\d[\d\s\u00a0\u202f.,]*\d|\d)',s)
    if not m: return None
    num=m.group(1) or m.group(4); cur=m.group(2) or m.group(3)
    n=re.sub(r'[\s\u00a0\u202f]','',num)
    if ',' in n and '.' in n: n=n.replace('.','').replace(',','.')
    elif ',' in n: n=n.replace(',','.')
    elif re.fullmatch(r'\d{1,3}(\.\d{3})+',n): n=n.replace('.','')
    try: float(n)
    except: return None
    return n,CUR[cur]
def _card_price_date(b,kind):
    if kind=='box':
        pv=ws(b.xpath('string(.//*[contains(@class,"product-price-value")])'))
        pd=ws(b.xpath('string(.//*[contains(@class,"product-price-date")])'))
        title=ws(b.xpath('string(.//*[contains(@class,"product-title")])'))
    else:
        title=ws(b.xpath('string(.//h3[contains(@class,"pname")])'))
        pv=ws(b.xpath('string(.//*[contains(@class,"cmp-foot")]//*[contains(@class,"price")]//b|.//*[contains(@class,"price")]//b[1])'))
        pd=ws(b.xpath('string(.//*[contains(@class,"cmp-foot")]//*[contains(@class,"when")])'))
    return title,pv,pd
def products(doc,lang):
    out=[]; seen=set()
    for b in doc.xpath('//main//article[contains(@class,"product-box") or contains(@class,"rxm-prod") or contains(@class,"rx-pick")]'):
        if id(b) in seen: continue
        seen.add(id(b))
        kind='rx' if 'product-box' not in (b.get('class') or '') else 'box'
        title,pv,pd=_card_price_date(b,kind)
        if not pv.strip() or not pd or not re.search(r'\d',pd) or not title: continue
        pr=price_of(pv)
        if not pr: continue
        img=b.xpath('string(.//img[1]/@src)')
        if img: img=re.sub(r'^(\.\./)+','/',img)
        desc=desc_from_card(b,lang,title)
        asin=asin_from_card(b)
        avail=availability_for(asin,lang,True)
        item={"@type":"Product","name":title,"brand":{"@type":"Brand","name":brand_for(title)},"description":desc,"offers":{"@type":"Offer","price":pr[0],"priceCurrency":pr[1],"availability":avail}}
        if img.startswith('/'): item["image"]=BASE+img.split('?')[0]
        elif img.startswith('http'): item["image"]=img
        out.append(item)
    return out

def jsonld_pass(p,h):
    d=byp[p]; lang=d['lang']
    if PARTNER.search(p): return h
    bfp='black-friday' in p
    doc=LH.fromstring(h)
    blocks=ld_blocks(h); new=h; adds=[]
    og=doc.xpath('string(//meta[@property="og:image"]/@content)').strip()
    md=doc.xpath('string(//meta[@name="description"]/@content)').strip()
    types=[b[1].get('@type') for b in blocks]
    # --- Article
    for m,j in blocks:
        if j.get('@type') in ART:
            before=dump(j); 
            a=j.get('author')
            if not a: j['author']={"@type":"Person","name":"Emmanuel Sauvage"}; mark(p,'article: auteur ajouté')
            elif isinstance(a,dict) and a.get('name')!='Emmanuel Sauvage' and a.get('name','').lower()=='emmanuel sauvage': a['name']='Emmanuel Sauvage'; mark(p,'article: auteur normalisé')
            if not j.get('publisher'): j['publisher']=ORG; mark(p,'article: publisher ajouté')
            if not j.get('image') and og:
                j['image']=og if og.startswith('http') else BASE+og; mark(p,'article: image ajoutée')
            if not j.get('description') and md: j['description']=md; mark(p,'article: description ajoutée')
            if dump(j)!=before: new=new.replace(m.group(0),script(j),1)
    # --- Breadcrumb
    if 'BreadcrumbList' not in types:
        bc=build_bc(doc,p)
        if bc: adds.append(bc); mark(p,'BreadcrumbList ajouté')
    # --- FAQ
    faqs=[(m,j) for m,j in blocks if j.get('@type')=='FAQPage'] if not bfp else []
    pairs=visible_faq(doc,loose=bool(faqs))
    def mk(pairs): return {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in pairs]}
    vq={norm(q) for q,a in pairs}
    if faqs:
        ok=len(faqs)==1 and all(norm(q.get('name',''))in vq for q in faqs[0][1].get('mainEntity',[]))
        if not ok:
            if pairs:
                new=new.replace(faqs[0][0].group(0),script(mk(pairs)),1)
                for m,j in faqs[1:]: new=new.replace(m.group(0),'',1)
                mark(p,'FAQPage régénéré depuis la FAQ visible' if len(faqs)==1 else 'FAQPage dédoublonné + régénéré')
            else:
                for m,j in faqs: new=new.replace(m.group(0),'',1)
                mark(p,'FAQPage retiré (pas de FAQ visible)')
    elif len(pairs)>=2 and not bfp and 'BlogPosting' in types+[''] and not any('FAQPage' in m.group(1) for m,j in blocks):
        adds.append(mk(pairs)); mark(p,'FAQPage ajouté')
    # --- Product / Offer (régénère depuis cartes visibles ; retire l’ancien JSON-LD Product incomplet)
    pr=products(doc,lang)
    had_product=any(j.get('@type')=='Product' or _product_itemlist(j) for _,j in blocks)
    if pr or had_product:
        new=strip_product_ld(new,blocks)
        if pr:
            mark(p,'Product JSON-LD régénéré')
            if len(pr)==1: adds.append({"@context":"https://schema.org",**pr[0]}); mark(p,'Product+Offer ajouté')
            else:
                adds.append({"@context":"https://schema.org","@type":"ItemList","itemListElement":[{"@type":"ListItem","position":i+1,"item":x} for i,x in enumerate(pr)]}); mark(p,'ItemList Product+Offer ajouté')
                cnt['Product (dans ItemList)']+=len(pr)
        elif had_product:
            mark(p,'Product JSON-LD retiré (cartes sans prix daté)')
    if adds:
        last=list(LDRE.finditer(new))
        if last:
            e=last[-1].end(); new=new[:e]+''.join(script(x) for x in adds)+new[e:]
        else:
            new=new.replace('</head>',''.join(script(x) for x in adds)+'</head>',1)
    return new


# ---------------- 2) maillage ----------------
TEST=re.compile(r'(^|[-/])(test|tests|avis|review|unboxing|deballage|prueba|recensione|recensie|erfahrung|erfahrungen|essai|analisis|resena|ervaring|hands-on|bewertung)([-/]|$)')
GUIDE=re.compile(r'(meilleur|best|comparatif|comparison|-vs-|guide|choisir|quel|beste|vergleich|mejor|miglior|comparativa|confronto|vergelijk|kiezen|elegir|scegliere|choose|debuter|ratgeber|quale|welche|cual|which|top-)')
KFALL={'nl':'Over hetzelfde onderwerp'}
def tok(s):
    s=s.lower(); s=re.sub(r'[^a-z0-9àâäçéèêëîïôöùûüÿñßáíóúãõ]+',' ',s); return [w for w in s.split() if len(w)>2 and not w.isdigit()]
def core_ok(d):
    p=d['path']
    return (not PARTNER.search(p)) and bool(set(d['ld_types'])&set(ART)) and '/categorie/' not in p and 'black-friday' not in p and 'noindex' not in d['robots'] and not p.endswith('comment-nous-mesurons/') and not p.endswith('how-we-measure/') and not p.endswith('.pdf/')
def link_plan():
    core=[d for d in inv if core_ok(d)]
    inb=collections.defaultdict(set)
    for d in inv:
        for l in d['out']:
            l2=l if l.endswith('/') else l+'/'
            if l2 in paths and l2!=d['path']: inb[l2].add(d['path'])
    plan=collections.defaultdict(list)   # source -> [target]
    why={}
    adds=collections.Counter(); got=collections.Counter()
    bylang=collections.defaultdict(list)
    for d in core: bylang[d['lang']].append(d)
    vec={}
    for lang,ds in bylang.items():
        docs=[]
        for d in ds:
            seg=d['path'].strip('/').split('/')
            t=tok(d['h1'])+tok(seg[-1])*2
            docs.append((d['path'],collections.Counter(t),'/'.join(seg[:-1])))
        df=collections.Counter(w for _,c,_ in docs for w in c)
        n=len(docs); stop={w for w,v in df.items() if v>0.06*n}
        for p,c,dr in docs:
            v={w:(1+math.log(x))*math.log(n/df[w]) for w,x in c.items() if w not in stop}
            nr=math.sqrt(sum(x*x for x in v.values())) or 1
            vec[p]=({w:x/nr for w,x in v.items()},dr)
    def sim(a,b):
        va,da=vec[a]; vb,db=vec[b]
        if len(va)>len(vb): va,vb=vb,va
        s=sum(x*vb.get(w,0) for w,x in va.items())
        return s+(0.08 if da==db and s>0 else 0)
    hasra={p for p,h in raw.items() if re.search(r'<section class="gt-readalso',h)}
    def linked(a,b): return b in {x if x.endswith('/') else x+'/' for x in byp[a]['out']} or b in plan[a]
    def room(a): return adds[a]<4
    def add(a,b,r):
        plan[a].append(b); adds[a]+=1; got[b]+=1; why[(a,b)]=r
    isTest=lambda d: bool(TEST.search(d['path'])) and 'pytest' not in d['path'] and 'python' not in d['path']

    # ---- R1/R2 : tests <-> guides (liste FR relue, declinee via hreflang)
    CUR={
     '/deballage-et-premier-pas-du-robot-tale-bot-de-chez-matatalab/':['/le-robot-tale-bot-de-chez-matatalab-un-outil-educatif-pour-enfants/','/le-robot-tale-bot-de-chez-matatalab-questions-reponses/','/marque-matatalab/'],
     '/domotique/test-gmktec-m6-ultra-serveur-domotique-home-assistant/':['/domotique/home-assistant-jeedom-homey-quel-systeme-choisir/','/domotique/home-assistant-raspberry-pi-5-installation/','/domotique/home-assistant-green-vs-raspberry-pi-5/'],
     '/domotique/test-heatzy-pilote-pro-fil-pilote-homey/':['/domotique/piloter-chauffage-electrique-fil-pilote-zigbee-shelly-home-assistant/','/domotique/projets/radiateur-fil-pilote/','/domotique/home-assistant-jeedom-homey-quel-systeme-choisir/'],
     '/domotique/test-homey-pro-deballage-installation/':['/domotique/home-assistant-jeedom-homey-quel-systeme-choisir/','/domotique/maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa/','/domotique/test-homey-pro-mini-deballage-installation/'],
     '/domotique/test-homey-pro-mini-deballage-installation/':['/domotique/home-assistant-jeedom-homey-quel-systeme-choisir/','/domotique/maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa/','/domotique/test-homey-pro-deballage-installation/'],
     '/domotique/unboxing-kit-electrohobby-esp32/':['/domotique/quelle-carte-esp32-choisir-domotique/','/premiers-pas-esp32-esphome-homey-pro/','/domotique/projets-esp32-domotique/'],
     '/mbot-avis-faut-il-acheter-pour-un-enfant/':['/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/','/quel-robot-acheter-enfant-8-ans-guide-achat/','/prix-mbot-mbot2-ranger-comparatif-2026/'],
     '/sphero-blueprint-robotics-presentation-avis-robot-modulaire/':['/robots-educatifs-2026-2027-nouveautes-calendrier-comparatif/','/quel-robot-educatif-choisir-2026/'],
     '/thymio-3-nouveautes-prix-avis-comparatif-mbot2/':['/prix-mbot-mbot2-ranger-comparatif-2026/','/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/','/robots-educatifs-2026-2027-nouveautes-calendrier-comparatif/'],
     '/unboxing-osoyoo-sport-car-v1-arduino/':['/utilisation-osoyoo-sport-car-v1-arduino/','/assemblage-branchement-osoyoo-sport-car-v1-arduino/','/meilleur-robot-educatif-arduino-kit-choisir/'],
     '/unboxing-joy-pi-note-2-raspberry-pi-5/':['/raspberry-pi-3-vs-4-vs-5-comparatif-2026/','/kit-raspberry-pi-5-complet/'],
     '/unboxing-monkmakes-plant-monitor/':['/capteur-humidite-sol-monkmakes-plant-monitor/'],
    }
    alt={}
    for p,h in raw.items():
        a={}
        for m in re.finditer(r'<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"',h):
            hl,u=m.groups()
            if u.startswith(BASE): u=u[len(BASE):]
            l={'fr':'fr','en':'en','en-GB':'uk','en-CA':'ca','de':'de','es':'es','it':'it','nl':'nl'}.get(hl)
            if l and u in paths: a[l]=u
        alt[p]=a
    coreset={d['path'] for d in core}
    for t,xs in CUR.items():
        if t not in byp: log['_cur_absent'].append(t); continue
        for lang in ['fr']+LANGS:
            tl=alt.get(t,{}).get(lang)
            if not tl or tl not in coreset: continue
            k=0
            for x in xs:
                if x not in byp: log['_cur_absent'].append(x); continue
                xl=alt.get(x,{}).get(lang)
                if not xl or xl not in coreset or xl==tl: continue
                if tl in hasra and room(tl) and not linked(tl,xl): add(tl,xl,'test->guide'); k+=1
                if xl in hasra and room(xl) and not linked(xl,tl): add(xl,tl,'guide->test')
    for lang,ds in bylang.items():
        # R3 faible maillage
        low=[d for d in ds if len(inb[d['path']])+got[d['path']]<=1]
        for d in sorted(low,key=lambda d:len(inb[d['path']])):
            need=2-got[d['path']] if len(inb[d['path']])==1 else 3-got[d['path']]
            if need<=0: continue
            cands=sorted(((sim(d['path'],s['path']),s) for s in ds if s['path']!=d['path'] and s['path'] in hasra and len(inb[s['path']])+got[s['path']]>=3),key=lambda x:-x[0])
            k=0
            for s,src in cands:
                if k>=need: break
                if s<0.02: break
                if room(src['path']) and not linked(src['path'],d['path']): add(src['path'],d['path'],'faible maillage'); k+=1
            if k<need:
                dr=vec[d['path']][1]
                for src in sorted((x for x in ds if x['path']!=d['path'] and x['path'] in hasra and vec[x['path']][1]==dr and len(inb[x['path']])+got[x['path']]>=3),key=lambda x:adds[x['path']]):
                    if k>=need: break
                    if room(src['path']) and not linked(src['path'],d['path']): add(src['path'],d['path'],'faible maillage'); k+=1
            if k==0: log['_sans_source'].append(d['path'])
    return plan,why,inb,got
OGI={}
def og_of(t):
    if t not in OGI:
        m=re.search(r'<meta property="og:image" content="([^"]+)"',raw.get(t,''))
        u=m.group(1) if m else ''
        OGI[t]=u[len(BASE):] if u.startswith(BASE) else (u if u.startswith('/') else '')
    return OGI[t]
GENERIC=re.compile(r'^(comment réaliser|how to|read more|lire|en savoir plus|voir)',re.I)
def pill_title(t):
    c=titles.get(t)
    if c:
        txt,n=c.most_common(1)[0]
        if n>=2 and len(txt)>=15 and not GENERIC.search(txt): return txt
    m=re.search(r'<title>(.*?)</title>',raw.get(t,''),re.S)
    tt=H.unescape(m.group(1)).strip() if m else byp[t]['h1']
    tt=re.sub(r'\s*[|–—-]\s*(ROBOT [ée]ducatif|robot-educatif\.info)\s*$','',tt,flags=re.I)
    return short_title(tt) if tt else short_title(byp[t]['h1'])
def apply_links(p,h,targets):
    lang=byp[p]['lang']; m=re.search(r'<section class="gt-readalso[^"]*".*?</section>',h,re.S)
    if not m: return h
    sec=m.group(0); new=sec
    if re.search(r'<section class="[^"]*\brx\b',sec):
        pills=''.join('<a href="%s">%s</a>'%(t,H.escape(pill_title(t))) for t in targets)
        if '<div class="rx-related">' in sec:
            i=sec.index('<div class="rx-related">'); j=sec.index('</div>',i)
            new=sec[:j]+pills+sec[j:]
        else:
            lab=(klabel[lang].most_common(1)[0][0] if klabel[lang] else KFALL.get(lang,'Sur le même sujet'))
            k=sec.rindex('</section>'); new=sec[:k]+'<div class="rx-related"><span class="k">'+lab+'</span>'+pills+'</div>'+sec[k:]
    elif '<ul>' in sec and 'gt-related' in sec:
        lis=''
        for t in targets:
            th=thumbs.get(t) or og_of(t); img=('<img src="%s" alt="" width="112" height="84" loading="lazy" decoding="async"/>'%th) if th else ''
            lis+='<li><a href="%s">%s<span>%s</span></a></li>'%(t,img,H.escape(pill_title(t)))
        k=sec.rindex('</ul>'); new=sec[:k]+lis+sec[k:]
    else: return h
    return h.replace(sec,new,1)

if __name__=='__main__':
    import tarfile, io, time
    # 1) JSON-LD
    html1={}
    for p,h in raw.items():
        html1[p]=jsonld_pass(p,h) if not p.endswith('.pdf/') else h
    ldcnt=dict(cnt)
    # 2) liens
    plan,why,inb,got=link_plan()
    nlinks=0; applied={}
    for src,ts in plan.items():
        h=html1[src]; m=re.search(r'<section class="gt-readalso[^"]*".*?</section>',h,re.S)
        if not m or m.group(0).count('<section')>1: continue
        n=apply_links(src,h,ts)
        if n!=h: html1[src]=n; applied[src]=ts; nlinks+=len(ts)
    changed={p:h for p,h in html1.items() if h!=raw[p]}
    # 3) ecriture
    import shutil
    man=[]
    if _DIST:
        for p,h in sorted(changed.items()):
            wr(p,h)
            man.append((p,'dist','dist'))
    else:
        if os.path.exists(STAGE): shutil.rmtree(STAGE)
        for p,h in sorted(changed.items()):
            f=STAGE+p+'index.html'; os.makedirs(os.path.dirname(f),exist_ok=True)
            open(f,'w',encoding='utf-8',errors='surrogateescape',newline='').write(h)
            b=hashlib.sha256(open(_html_path(p),'rb').read()).hexdigest(); a=hashlib.sha256(open(f,'rb').read()).hexdigest()
            man.append((p,b,a))
    inb_after=collections.defaultdict(set)
    for d in inv:
        h=changed.get(d['path'])
        outs=d['out']
        if h and d['path'] in applied: outs=list(outs)+applied[d['path']]
        for l in outs:
            l2=l if l.endswith('/') else l+'/'
            if l2 in paths and l2!=d['path']: inb_after[l2].add(d['path'])
    low_before=[d['path'] for d in inv if core_ok(d) and len(inb[d['path']])<=1]
    low_after=[p for p in low_before if len(inb_after[p])<=1]
    treated=[p for p in low_before if got[p]>0]
    rep={'ld':ldcnt,'pages_modifiees':len(changed),'par_langue':dict(collections.Counter(byp[p]['lang'] for p in changed)),
         'liens_ajoutes':nlinks,'pages_avec_liens':len(applied),'liens_par_regle':dict(collections.Counter(why[(a,b)] for a,ts in applied.items() for b in ts)),
         'orphelines_avant(<=1)':len(low_before),'orphelines_traitees':len(treated),'encore<=1':low_after,'sans_source':log.get('_sans_source',[])}
    json.dump(rep,open(ROOT+'/report.json','w'),ensure_ascii=False,indent=1)
    json.dump({'man':man,'plan':{a:ts for a,ts in applied.items()},'why':{a+' > '+b:w for (a,b),w in why.items()},'log':{k:v for k,v in log.items()}},open(ROOT+'/detail.json','w'),ensure_ascii=False)
    print(json.dumps(rep,ensure_ascii=False,indent=1)[:3500])
