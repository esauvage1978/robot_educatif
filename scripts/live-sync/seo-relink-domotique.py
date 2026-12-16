import re,json,html as _h
OLD_FR='/domotique/debuter-en-domotique-guide-complet/'; NEW_FR='/domotique/debuter-domotique-par-ou-commencer/'
BASE='https://robot-educatif.info'
# ---------- relink domotique ----------
OLD_FR='/domotique/debuter-en-domotique-guide-complet/'; NEW_FR='/domotique/debuter-domotique-par-ou-commencer/'
PAIRS={
 "fr": [
  "/domotique/debuter-en-domotique-guide-complet/",
  "/domotique/debuter-domotique-par-ou-commencer/"
 ],
 "en": [
  "/en/smart-home/begin-smart-home-complete-guide/",
  "/en/smart-home/getting-started/"
 ],
 "uk": [
  "/uk/smart-home/begin-smart-home-complete-guide/",
  "/uk/smart-home/getting-started/"
 ],
 "ca": [
  "/ca/smart-home/begin-smart-home-complete-guide/",
  "/ca/smart-home/getting-started/"
 ],
 "de": [
  "/de/smart-home/smart-home-einstieg-kompletter-leitfaden/",
  "/de/smart-home/einstieg/"
 ],
 "it": [
  "/it/domotica/iniziare-domotica-guida-completa/",
  "/it/domotica/come-iniziare/"
 ],
 "es": [
  "/es/domotica/empezar-domotica-guia-completa/",
  "/es/domotica/como-empezar/"
 ]
}
PAIRS={k:tuple(v) for k,v in PAIRS.items()}
LOSERS=set(o for o,n in PAIRS.values())
HUB={'fr':'/domotique/','en':'/en/smart-home/','uk':'/uk/smart-home/','ca':'/ca/smart-home/','de':'/de/smart-home/','it':'/it/domotica/','es':'/es/domotica/'}
TITLES={
 "fr": [
  "Débuter en domotique : le guide complet",
  "Débuter en domotique : par où commencer en 2026 ?"
 ],
 "en": [
  "Begin smart home: the complete beginner guide",
  "Smart home for beginners (UK &amp; US): where to start in 2026"
 ],
 "uk": [
  "Begin smart home: the complete beginner guide",
  "Smart home for beginners (UK &amp; US): where to start in 2026"
 ],
 "ca": [
  "Begin smart home: the complete beginner guide",
  "Smart home for beginners (UK &amp; US): where to start in 2026"
 ],
 "de": [
  "Smart Home Einstieg: kompletter Leitfaden",
  "Smart Home für Einsteiger (DE, AT, CH): wo anfangen 2026?"
 ],
 "it": [
  "Iniziare la domotica: guida completa",
  "Domotica per principianti: da dove iniziare nel 2026?"
 ],
 "es": [
  "Empezar en domótica: guía completa",
  "Domótica para principiantes: ¿por dónde empezar en 2026?"
 ]
}
QUELLE='/domotique/quelle-box-domotique-choisir-debutant/'

def _list_item_rule(h,OLD,NEW,old_t,new_t,selfpage):
    # <li> items
    def li_sub(m):
        s=m.group(0)
        if selfpage: return ''
        # dedupe inside enclosing <ul>
        u0=h.rfind('<ul',0,m.start()); u1=h.find('</ul>',m.end())
        if u0>=0 and u1>=0 and ('href="'+NEW+'"') in h[u0:u1].replace(s,''): return ''
        s=s.replace('href="'+OLD+'"','href="'+NEW+'"')
        s=re.sub(r'(<strong[^>]*>)Guide complet(</strong>)',r'\1Guide débutant\2',s)
        return s.replace(old_t,new_t)
    h=re.sub(r'<li\b(?:(?!</li>).)*?href="'+re.escape(OLD)+r'(?:#[^"]*)?"(?:(?!</li>).)*?</li>',li_sub,h,flags=re.S)
    return h

def relink(h,path):
    if path in LOSERS: return h
    for l,(OLD,NEW) in PAIRS.items():
        if ('href="'+OLD) not in h: continue
        old_t,new_t=TITLES[l]; selfpage=(path==NEW)
        hq=new_t
        # 0. FR sentence on survivor
        if selfpage and l=='fr':
            h=re.sub(r'\s*Si vous voulez ensuite tout approfondir, le <a href="'+re.escape(OLD)+r'">guide complet pour débuter</a> reprend chaque étape en détail\.','',h)
        # 1. nav "tout afficher" -> hub
        h=re.sub(r'(href=")'+re.escape(OLD)+r'(#[^"]*)?("[^>]*class="nav-guides__all")',lambda m:m.group(1)+HUB[l]+m.group(3),h)
        # 2. FR subnav item
        def sub_item(m):
            a=m.group(0).replace('href="'+OLD+'"','href="'+NEW+'"')
            a=re.sub(r'>[^<]*</a>$','>Par où commencer</a>',a)
            a=re.sub(r'class="subnav-item( active)?"','class="subnav-item"',a); a=a.replace(' aria-current="page"','').replace(' aria-current="true"','')
            if selfpage: a=a.replace('class="subnav-item"','class="subnav-item active" aria-current="page"')
            return a
        h=re.sub(r'<a [^>]*?href="'+re.escape(OLD)+r'"[^>]*class="subnav-item[^"]*"[^>]*>[^<]*</a>',sub_item,h)
        # 3. parcours-nav (FR)
        def pn(m):
            a=m.group(0)
            if 'btn--next' in a and selfpage:
                a=a.replace('href="'+OLD+'"','href="'+QUELLE+'"'); a=a.replace('Le guide complet','Choisir sa box'); return a
            a=a.replace('href="'+OLD+'"','href="'+NEW+'"'); return a.replace('Le guide complet','Par où commencer')
        h=re.sub(r'<a class="parcours-nav__btn[^>]*href="'+re.escape(OLD)+r'"[^>]*>.*?</a>',pn,h,flags=re.S)
        # 4. cards .ac
        def card(m):
            s=m.group(0)
            if selfpage or ('<a class="ac" href="'+NEW+'"') in h: return ''
            s=s.replace('href="'+OLD+'"','href="'+NEW+'"')
            return re.sub(r'<h3>.*?</h3>','<h3>'+hq+'</h3>',s,flags=re.S)
        h=re.sub(r'<a class="ac" href="'+re.escape(OLD)+r'(?:#[^"]*)?">(?:(?!</a>).)*</a>',card,h,flags=re.S)
        # 5. rx-related
        def rel(m):
            blk=m.group(0)
            if ('href="'+NEW+'"') in blk or selfpage:
                return re.sub(r'<a href="'+re.escape(OLD)+r'(?:#[^"]*)?">[^<]*</a>','',blk)
            return re.sub(r'<a href="'+re.escape(OLD)+r'(?:#[^"]*)?">[^<]*</a>','<a href="'+NEW+'">'+hq+'</a>',blk)
        h=re.sub(r'<div class="rx-related">.*?</div>',rel,h,flags=re.S)
        # 6. li items
        h=_list_item_rule(h,OLD,NEW,old_t,new_t,selfpage)
        # 7. inline anchors
        if selfpage:
            h=re.sub(r'<a [^>]*?href="'+re.escape(OLD)+r'(?:#[^"]*)?"[^>]*>(.*?)</a>',r'\1',h,flags=re.S)
        else:
            h=re.sub(r'href="'+re.escape(OLD)+r'(?:#[^"]*)?"','href="'+NEW+'"',h)
    return h

def sitemap_strip(sm):
    n=0
    for o in LOSERS:
        pat=r'<url><loc>'+re.escape(BASE+o)+r'</loc>.*?</url>'
        sm,k=re.subn(pat,'',sm,flags=re.S); n+=k
    return sm,n



# ---------------------------------------------------------------------------
# CLI : python3 seo-relink-domotique.py DOCROOT [--dry-run]
# Reecrit en place les liens vers les 7 pages "guide complet" fusionnees (voir redirects-seo-v1.conf),
# retire leurs entrees du sitemap-0.xml. Idempotent : peut etre rejoue apres chaque autre deploiement.
import os,sys,tempfile
def main():
    args=[a for a in sys.argv[1:] if not a.startswith('--')]; dry='--dry-run' in sys.argv
    if len(args)!=1: sys.exit('usage: seo-relink-domotique.py DOCROOT [--dry-run]')
    root=os.path.abspath(args[0]); changed=[]; scanned=0; skipped=0
    keys=['href="'+o for o in LOSERS]
    for d,dirs,files in os.walk(root):
        dirs[:]=[x for x in dirs if not x.startswith('.')]
        if 'index.html' not in files: continue
        rel=os.path.relpath(d,root); path='/' if rel=='.' else '/'+rel.replace(os.sep,'/')+'/'
        fn=os.path.join(d,'index.html'); scanned+=1
        try: s=open(fn,encoding='utf-8').read()
        except Exception: skipped+=1; continue
        if not any(k in s for k in keys): continue
        t=relink(s,path)
        if t!=s:
            changed.append(path)
            if not dry:
                fd,tmp=tempfile.mkstemp(dir=d); os.write(fd,t.encode('utf-8')); os.close(fd)
                os.chmod(tmp,os.stat(fn).st_mode & 0o777); os.replace(tmp,fn)
    sm=os.path.join(root,'sitemap-0.xml'); smn=0
    if os.path.exists(sm):
        s=open(sm,encoding='utf-8').read(); t,smn=sitemap_strip(s)
        if smn and not dry: open(sm,'w',encoding='utf-8').write(t)
    print('pages analysees: %d, modifiees: %d, ignorees (non utf-8): %d, entrees sitemap retirees: %d%s'%(scanned,len(changed),skipped,smn,' (dry-run)' if dry else ''))
    if not dry: open('relink-changed.txt','w').write('\n'.join(changed)+'\n')
    elif changed: print('\n'.join(changed[:5]),'...')
if __name__=='__main__': main()
