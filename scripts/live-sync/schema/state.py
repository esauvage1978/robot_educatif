import os,re,json,collections
from lxml import html as LH
exec(open('/workspace/re-schema/build_all.py').read().split("if __name__")[0])
TESTR=TEST
def ptype(d):
    p=d['path']
    if PARTNER.search(p): return 'partenaires'
    if p in ('/','/en/','/uk/','/ca/','/de/','/es/','/it/','/nl/'): return 'accueils'
    if '/categorie/' in p: return 'catégories'
    if re.search(r'black-friday|codes-promo|/deals/|/angebote/|/ofertas/|/offerte/|/aanbiedingen/|price-drops|baisses-de-prix|preissenkungen|bajadas|ribassi|prijsdalingen',p): return 'promos/baisses'
    if not (set(d['ld_types'])&set(ART)): return 'autres (sans Article)'
    if TESTR.search(p) and 'pytest' not in p and 'python' not in p: return 'tests'
    if GUIDE.search(p): return 'guides/comparatifs'
    return 'autres articles (tutos, projets…)'
def feat(h):
    doc=LH.fromstring(h); f=set()
    ts=[]
    for m in LDRE.finditer(h):
        j=json.loads(m.group(1)); fl=[]; 
        def w(o):
            if isinstance(o,dict):
                t=o.get('@type'); 
                if t: fl.append(t)
                for v in o.values(): w(v)
            elif isinstance(o,list):
                for v in o: w(v)
        w(j); ts+=fl
        if j.get('@type') in ART and j.get('author',{}) and j['author'].get('name')=='Emmanuel Sauvage': f.add('Article+auteur')
        if j.get('@type')=='FAQPage':
            vq={norm(q) for q,a in visible_faq(doc,True)}
            if all(norm(q['name']) in vq for q in j['mainEntity']): f.add('FAQ conforme')
            else: f.add('FAQ NON conforme')
    if 'BreadcrumbList' in ts: f.add('BreadcrumbList')
    if 'Product' in ts: f.add('Product+Offer')
    if doc.xpath('//nav[contains(@class,"breadcrumb")]'): f.add('fil visible')
    if doc.xpath('//details[contains(@class,"gt-fold--faq")]|//h2[contains(@class,"fq")]'): f.add('FAQ visible')
    return f
rows=collections.defaultdict(lambda: collections.Counter())
for d in inv:
    p=d['path']
    if p.endswith('.pdf/'): continue
    t=ptype(d)
    rows[t]['n']+=1
    fb=feat(raw[p])
    fa=feat(open(STAGE+p+'index.html',encoding='utf-8',errors='surrogateescape',newline='').read()) if os.path.exists(STAGE+p+'index.html') else fb
    for k in fb: rows[t]['avant '+k]+=1
    for k in fa: rows[t]['après '+k]+=1
for t,c in sorted(rows.items()):
    print(t,dict(sorted(c.items())))
