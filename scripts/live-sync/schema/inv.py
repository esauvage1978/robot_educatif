#!/usr/bin/env python3
"""Inventaire JSON-LD / fil d'Ariane / FAQ / A lire aussi / liens internes. Sortie inv.json"""
import os, re, json, sys, collections
from lxml import html as LH
ROOT='/workspace/re-schema'; LIVE=ROOT+'/live'; BASE='https://robot-educatif.info'
LANGS=['en','uk','ca','de','es','it','nl']
def lang_of(p):
    s=p.strip('/').split('/')[0]
    return s if s in LANGS else 'fr'
def flat(o, out):
    if isinstance(o, list):
        for x in o: flat(x,out)
    elif isinstance(o, dict):
        t=o.get('@type')
        if t: out.append(t if isinstance(t,str) else '+'.join(t))
        for k,v in o.items():
            if k!='@type': flat(v,out)
def parse_page(path, h):
    d={'path':path,'lang':lang_of(path)}
    try: doc=LH.fromstring(h)
    except Exception as e: d['err']='parse'; return d
    ld=[]; types=[]; bad=0
    for s in doc.xpath('//script[@type="application/ld+json"]'):
        t=s.text or ''
        try: j=json.loads(t); ld.append(j); flat(j,types)
        except Exception: bad+=1
    d['ld_bad']=bad; d['ld_types']=sorted(set(types)); d['ld_top']=[ (x.get('@type') if isinstance(x,dict) else 'list') for x in ld]
    h1=doc.xpath('//h1'); d['h1']=(h1[0].text_content().strip()[:140] if h1 else '')
    d['robots']=(doc.xpath('string(//meta[@name="robots"]/@content)') or '')
    d['canon']=doc.xpath('string(//link[@rel="canonical"]/@href)')
    d['bc_vis']=bool(doc.xpath('//nav[contains(@class,"breadcrumb")]|//nav[contains(@aria-label,"riane") or contains(@aria-label,"readcrumb")]'))
    bcl=doc.xpath('(//nav[contains(@class,"breadcrumb")])[1]//a/@href'); d['bc_links']=bcl
    d['faq_vis']=len(doc.xpath('//details[contains(@class,"gt-fold--faq")]'))
    d['faq_sec']=bool(doc.xpath('//section[contains(@class,"gt-faq")]'))
    ra=doc.xpath('//section[contains(@class,"gt-readalso")]'); d['readalso']=bool(ra)
    d['readalso_links']=len(ra[0].xpath('.//a')) if ra else 0
    main=doc.xpath('//main'); m=main[0] if main else doc
    links=set()
    for a in m.xpath('.//a/@href'):
        a=a.split('#')[0].split('?')[0]
        if a.startswith(BASE): a=a[len(BASE):]
        if a.startswith('/') and not a.startswith('/go/') and not a.startswith('//'): links.add(a)
    d['out']=sorted(links)
    d['data_tpl']=(m.xpath('string(.//*[@data-guide-template]/@data-guide-template)') if main else '')
    d['words']=len(m.text_content().split())
    d['has_price_date']=bool(re.search(r'(relev|updated|stand|actualizado|aggiornato|bijgewerkt)',m.text_content()[:200000],re.I))
    return d
if __name__=='__main__':
    urls=[u.strip() for u in open(ROOT+'/urls.txt') if u.strip()]
    res=[]; miss=[]
    for u in urls:
        p=u[len(BASE):]
        f=LIVE+p+'index.html'
        if not os.path.exists(f): miss.append(p); continue
        res.append(parse_page(p, open(f,encoding='utf8',errors='ignore').read()))
    json.dump(res,open(ROOT+'/inv.json','w'))
    print(len(res),'pages, manquantes',len(miss),miss[:5])
