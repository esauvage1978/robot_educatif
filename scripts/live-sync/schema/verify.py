import os,re,json,collections,sys
from lxml import html as LH
ROOT='/workspace/re-schema'; LIVE=ROOT+'/live'; STAGE=ROOT+'/stage'
LDRE=re.compile(r'<script type="application/ld\+json">(.*?)</'+'script>',re.S)
RA=re.compile(r'<section class="gt-readalso[^"]*".*?</section>',re.S)
bad=collections.Counter(); ex=collections.defaultdict(list); newlinks=set(); types=collections.Counter()
BF=re.compile(r'black.?friday',re.I); CU=re.compile(r'cultura',re.I)
files=[]
for dp,dn,fn in os.walk(STAGE):
    for f in fn:
        if f=='index.html': files.append(os.path.join(dp,f))
for f in files:
    p=f[len(STAGE):-len('index.html')]
    new=open(f,encoding='utf-8',errors='surrogateescape',newline='').read(); old=open(LIVE+p+'index.html',encoding='utf-8',errors='surrogateescape',newline='').read()
    def strip(h): return RA.sub('<RA/>',LDRE.sub('',h))
    if strip(new)!=strip(old): bad['diff hors LD/readalso']+=1; ex['diff'].append(p)
    for m in LDRE.finditer(new):
        try: j=json.loads(m.group(1))
        except Exception as e: bad['json']+=1; ex['json'].append(p); continue
        t=j.get('@type'); types[t]+=1
        if t=='FAQPage':
            me=j['mainEntity']
            if not me or any(not q['name'] or not q['acceptedAnswer']['text'] for q in me): bad['faq vide']+=1; ex['faqv'].append(p)
        if t=='BreadcrumbList':
            if [i['position'] for i in j['itemListElement']]!=list(range(1,len(j['itemListElement'])+1)): bad['bc pos']+=1
        if t in ART if (ART:=('BlogPosting','TechArticle','Article')) else 0:
            if not j.get('author') or j['author'].get('name')!='Emmanuel Sauvage': bad['auteur']+=1; ex['aut'].append(p)
    if sum(1 for m in LDRE.finditer(new) if '"FAQPage"' in m.group(1))>1: bad['2 FAQ']+=1
    # nouveaux textes: BF / Cultura
    nb=len(BF.findall(LDRE.sub('',new)))-len(BF.findall(LDRE.sub('',old)))
    if nb>0 and 'black-friday' not in p: bad['BF ajoute']+=1; ex['bf'].append(p)
    if len(CU.findall(new))>len(CU.findall(old)): bad['cultura ajoute']+=1; ex['cu'].append(p)
    ro=set(re.findall(r'href="([^"]+)"',''.join(RA.findall(old)))); rn=re.findall(r'href="([^"]+)"',''.join(RA.findall(new)))
    if len(rn)-len(set(rn))>len(re.findall(r'href="([^"]+)"',''.join(RA.findall(old))))-len(ro): bad['href en double (readalso)']+=1; ex['dup'].append(p)
    for h in set(rn)-ro: newlinks.add(h)
    LH.fromstring(new)
print('pages',len(files),dict(bad),{k:v[:3] for k,v in ex.items()})
print('types dans les pages modifiees',dict(types))
open(ROOT+'/newlinks.txt','w').write('\n'.join(sorted(newlinks)))
print('liens distincts ajoutes',len(newlinks))
