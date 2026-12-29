import fs from 'node:fs';
import path from 'node:path';
import { racineProjet } from '../../lib/racine-projet.mjs';
import { lireRegistre, partenairesPublies } from '../../../public/cron/partenaires-md.mjs';
import { LANGS, PREFIX } from './site.mjs';
import { srcLogoPartenaire } from './partnerLogo.mjs';
import { goIdsPartenaire, midPartenaire } from './ficheDonnees.mjs';
import {
	LOCALES_FICHES,
	partenairePourLocale,
	prefixPourLocale,
	slugsPourLocale,
	cheminFichePartenaire,
} from './marcheLocale.mjs';

export { LANGS, PREFIX, LOCALES_FICHES, partenairePourLocale, prefixPourLocale, slugsPourLocale, cheminFichePartenaire };

const root = racineProjet();
const markdown = fs.readFileSync(path.join(root, 'PARTENAIRES.md'), 'utf8');
export const PUBLIES = partenairesPublies(lireRegistre(markdown));
export const SLUGS = PUBLIES.map((p) => p.slug);

const HUB_LANGS = [...LANGS, 'uk', 'ca'];
export const PAIRES_PARTENAIRES = [
  Object.fromEntries(
    HUB_LANGS.filter((l) => prefixPourLocale(l)).map((l) => [l, prefixPourLocale(l)]),
  ),
  ...PUBLIES.map((p) => {
    const row = {};
    for (const l of HUB_LANGS) {
      if (partenairePourLocale(p, l)) row[l] = `${prefixPourLocale(l)}${p.slug}/`;
    }
    if (row.fr) row.frCa = row.fr;
    return row;
  }).filter((row) => Object.keys(row).length > 0),
];

export function paireDe(pathname) {
  const n = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return PAIRES_PARTENAIRES.find((r) => Object.values(r).includes(n)) || null;
}

export function defautMarche(lang) {
  if (lang === 'en') return '';
  if (lang === 'uk') return 'uk';
  if (lang === 'ca') return 'ca';
  return lang;
}

const PAYS = {
  fr: { fr: 'France', de: 'Allemagne', it: 'Italie', es: 'Espagne', uk: 'Royaume-Uni', us: 'États-Unis', ca: 'Canada', nl: 'Pays-Bas', eu: 'Europe', international: 'international' },
  en: { fr: 'France', de: 'Germany', it: 'Italy', es: 'Spain', uk: 'United Kingdom', us: 'United States', ca: 'Canada', nl: 'Netherlands', eu: 'Europe', international: 'international' },
  de: { fr: 'Frankreich', de: 'Deutschland', it: 'Italien', es: 'Spanien', uk: 'Vereinigtes Königreich', us: 'USA', ca: 'Kanada', nl: 'Niederlande', eu: 'Europa', international: 'international' },
  it: { fr: 'Francia', de: 'Germania', it: 'Italia', es: 'Spagna', uk: 'Regno Unito', us: 'Stati Uniti', ca: 'Canada', nl: 'Paesi Bassi', eu: 'Europa', international: 'internazionale' },
  es: { fr: 'Francia', de: 'Alemania', it: 'Italia', es: 'España', uk: 'Reino Unido', us: 'Estados Unidos', ca: 'Canadá', nl: 'Países Bajos', eu: 'Europa', international: 'internacional' },
  nl: { fr: 'Frankrijk', de: 'Duitsland', it: 'Italië', es: 'Spanje', uk: 'Verenigd Koninkrijk', us: 'Verenigde Staten', ca: 'Canada', nl: 'Nederland', eu: 'Europa', international: 'internationaal' },
};

export function paysDe(lang, marche) {
  return (PAYS[lang] || PAYS.fr)[marche] || (PAYS.fr[marche] || marche);
}

export function textes(lang) {
  const L = {
    fr: {
      titreIndex: 'Partenaires',
      descriptionIndex: 'Les enseignes et les marques dont le partenariat est accepté, avec leur site lorsqu’il est connu et les articles du site qui les citent.',
      titreFiche: (nom) => `${nom}, partenaire`,
      descriptionFiche: (nom, marche) => `${nom} figure parmi les partenaires du site pour le marché ${paysDe('fr', marche)}.`,
      chapo: (nom, marche) => `${nom} figure parmi les partenaires du site pour le marché ${paysDe('fr', marche)}.`,
      intro: 'Chaque fiche correspond à un partenariat accepté pour le marché français. Seuls les partenaires France sont listés ici.',
      tous: 'Tous',
      marcheLabel: 'Pays',
      familleLabel: 'Type',
      marques: 'Marques',
      revendeurs: 'Revendeurs',
      accueil: 'Accueil',
      marche: 'Marché',
      depuis: 'Partenariat accepté le',
      site: 'Site officiel',
      voir: (nom) => `Voir chez ${nom}`,
      prix: 'Consulter le prix',
      articles: 'Articles du site qui en parlent',
      autres: 'Le même partenaire sur d’autres marchés',
      affiliation: 'Comment le site parle de ses liens commerciaux',
      vide: 'Aucun partenaire accepté n’est encore publié.',
      heroSubtitle:
        'Marques et revendeurs avec lesquels nous travaillons — fiches détaillées, liens officiels et références sur le site.',
      voirFiche: 'Voir la fiche →',
      comptePartenaires: (n) => `${n} partenaire${n > 1 ? 's' : ''}`,
    },
    en: {
      titreIndex: 'Partners — robot-educatif.info',
      descriptionIndex:
        'Partners and affiliate programmes accepted by robot-educatif.info: official sites when known, and editorial pages that mention each brand or retailer.',
      titreFiche: (nom) => `${nom}, partner`,
      descriptionFiche: (nom, marche) => `${nom} is one of the site’s partners for the ${paysDe('en', marche)} market.`,
      chapo: (nom, marche) => `${nom} is one of the site’s partners for the ${paysDe('en', marche)} market.`,
      intro:
        'Each profile is an accepted affiliate partnership for the US or international market covered in English. Use the filter by country, then open a partner for shop links and featured products.',
      tous: 'All',
      marcheLabel: 'Country',
      familleLabel: 'Type',
      marques: 'Brands',
      revendeurs: 'Retailers',
      accueil: 'Home',
      marche: 'Market',
      depuis: 'Partnership accepted on',
      site: 'Official site',
      voir: (nom) => `View at ${nom}`,
      prix: 'See the price',
      articles: 'Articles on this site that mention it',
      autres: 'The same partner on other markets',
      affiliation: 'How this site uses commercial links',
      vide: 'No accepted partner is published yet.',
      heroSubtitle:
        'Brands and retailers we work with — partner profiles, official shop links, and where they appear on the site.',
      voirFiche: 'View profile →',
      comptePartenaires: (n) => `${n} partner${n === 1 ? '' : 's'}`,
    },
    de: {
      titreIndex: 'Partner',
      descriptionIndex: 'Marken und Händler mit angenommenem Partnerprogramm, ihre Website wenn sie bekannt ist, und die Artikel dieser Website, die sie nennen.',
      titreFiche: (nom) => `${nom}, Partner`,
      descriptionFiche: (nom, marche) => `${nom} gehört zu den Partnern der Website für den Markt ${paysDe('de', marche)}.`,
      chapo: (nom, marche) => `${nom} gehört zu den Partnern der Website für den Markt ${paysDe('de', marche)}.`,
      intro: 'Jede Seite ist ein angenommenes Partnerprogramm. Der Filter zeigt das Land dieser Seite, europäische Programme und internationale Programme.',
      tous: 'Alle',
      marcheLabel: 'Land',
      familleLabel: 'Art',
      marques: 'Marken',
      revendeurs: 'Händler',
      accueil: 'Start',
      marche: 'Markt',
      depuis: 'Partnerschaft angenommen am',
      site: 'Offizielle Website',
      voir: (nom) => `Bei ${nom} ansehen`,
      prix: 'Preis ansehen',
      articles: 'Artikel dieser Website, die davon sprechen',
      autres: 'Derselbe Partner auf anderen Märkten',
      affiliation: 'Wie die Website mit Werbelinks umgeht',
      vide: 'Noch kein angenommener Partner ist veröffentlicht.',
      heroSubtitle:
        'Marken und Händler mit Partnerschaft — Profilseiten, offizielle Shops und Erwähnungen auf der Website.',
      voirFiche: 'Zum Profil →',
      comptePartenaires: (n) => `${n} Partner`,
    },
    it: {
      titreIndex: 'Partner',
      descriptionIndex: 'Marchi e negozi con una partnership accettata, il sito ufficiale quando è noto, e gli articoli di questo sito che li citano.',
      titreFiche: (nom) => `${nom}, partner`,
      descriptionFiche: (nom, marche) => `${nom} è tra i partner del sito per il mercato ${paysDe('it', marche)}.`,
      chapo: (nom, marche) => `${nom} è tra i partner del sito per il mercato ${paysDe('it', marche)}.`,
      intro: 'Ogni scheda è una partnership accettata. Il filtro tiene il paese di questa pagina, i programmi europei e quelli internazionali.',
      tous: 'Tutti',
      marcheLabel: 'Paese',
      familleLabel: 'Tipo',
      marques: 'Marchi',
      revendeurs: 'Negozi',
      accueil: 'Home',
      marche: 'Mercato',
      depuis: 'Partnership accettata il',
      site: 'Sito ufficiale',
      voir: (nom) => `Vedi su ${nom}`,
      prix: 'Vedi il prezzo',
      articles: 'Articoli del sito che ne parlano',
      autres: 'Lo stesso partner su altri mercati',
      affiliation: 'Come il sito usa i link commerciali',
      vide: 'Nessun partner accettato è ancora pubblicato.',
      heroSubtitle:
        'Marchi e rivenditori partner — schede, link ufficiali e riferimenti sul sito.',
      voirFiche: 'Vai alla scheda →',
      comptePartenaires: (n) => `${n} partner`,
    },
    es: {
      titreIndex: 'Socios',
      descriptionIndex: 'Marcas y tiendas con una colaboración aceptada, su sitio oficial cuando se conoce, y los artículos de este sitio que las citan.',
      titreFiche: (nom) => `${nom}, socio`,
      descriptionFiche: (nom, marche) => `${nom} figura entre los socios del sitio para el mercado ${paysDe('es', marche)}.`,
      chapo: (nom, marche) => `${nom} figura entre los socios del sitio para el mercado ${paysDe('es', marche)}.`,
      intro: 'Cada ficha es una colaboración aceptada. El filtro deja el país de esta página, los programas europeos y los internacionales.',
      tous: 'Todos',
      marcheLabel: 'País',
      familleLabel: 'Tipo',
      marques: 'Marcas',
      revendeurs: 'Tiendas',
      accueil: 'Inicio',
      marche: 'Mercado',
      depuis: 'Colaboración aceptada el',
      site: 'Sitio oficial',
      voir: (nom) => `Ver en ${nom}`,
      prix: 'Consultar el precio',
      articles: 'Artículos del sitio que lo mencionan',
      autres: 'El mismo socio en otros mercados',
      affiliation: 'Cómo el sitio usa los enlaces comerciales',
      vide: 'Todavía no hay un socio aceptado publicado.',
      heroSubtitle:
        'Marcas y tiendas asociadas — fichas, enlaces oficiales y menciones en el sitio.',
      voirFiche: 'Ver la ficha →',
      comptePartenaires: (n) => `${n} socio${n === 1 ? '' : 's'}`,
    },
    nl: {
      titreIndex: 'Partners — samenwerkingen per markt',
      descriptionIndex:
        'Merken en winkels met een aanvaarde samenwerking, hun officiële site wanneer die bekend is, en de artikelen op deze site die hen noemen.',
      titreFiche: (nom) => `${nom}, partner`,
      descriptionFiche: (nom, marche) => `${nom} hoort bij de partners van de site voor de markt ${paysDe('nl', marche)}.`,
      chapo: (nom, marche) => `${nom} hoort bij de partners van de site voor de markt ${paysDe('nl', marche)}.`,
      intro: 'Elke fiche is een aanvaarde samenwerking. De filter houdt het land van deze pagina, Europese programma’s en internationale programma’s.',
      tous: 'Alles',
      marcheLabel: 'Land',
      familleLabel: 'Type',
      marques: 'Merken',
      revendeurs: 'Winkels',
      accueil: 'Home',
      marche: 'Markt',
      depuis: 'Samenwerking aanvaard op',
      site: 'Officiële site',
      voir: (nom) => `Bekijk bij ${nom}`,
      prix: 'Prijs bekijken',
      articles: 'Artikelen op deze site die het noemen',
      autres: 'Dezelfde partner op andere markten',
      affiliation: 'Hoe de site commerciële links gebruikt',
      vide: 'Er is nog geen aanvaarde partner gepubliceerd.',
      heroSubtitle:
        'Merken en winkels met een partnerschap — profielen, officiële links en vermeldingen op de site.',
      voirFiche: 'Bekijk profiel →',
      comptePartenaires: (n) => `${n} partner${n === 1 ? '' : 's'}`,
    },
  };
  const key = lang === 'uk' || lang === 'ca' ? 'en' : lang;
  return L[key] || L.fr;
}

export function dateAffichee(valeur, lang) {
  const m = String(valeur || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return '';
  if (lang === 'de') return `${m[3]}.${m[2]}.${m[1]}`;
  if (lang === 'en') {
    const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
    return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
  }
  return `${m[3]}/${m[2]}/${m[1]}`;
}

export function logoDe(slug) {
  const p = PUBLIES.find((x) => x.slug === slug);
  return srcLogoPartenaire(slug, p?.groupe);
}

export function metaPage(lang, slug) {
  const t = textes(lang);
  if (!slug) return { titre: t.titreIndex, description: t.descriptionIndex };
  const p = PUBLIES.find((x) => x.slug === slug);
  const nom = p ? p.nom : slug;
  return { titre: t.titreFiche(nom), description: t.descriptionFiche(nom, p ? p.marche : 'international') };
}

let indexPages;

function langDu(url) {
  const m = url.match(/^\/(en|de|it|es|nl|uk|ca|us)\//);
  if (!m) return 'fr';
  if (m[1] === 'uk' || m[1] === 'ca' || m[1] === 'us') return 'en';
  return m[1];
}

function urlDe(rel) {
  let u = rel.replace(/\\/g, '/').replace(/\.(astro|md|mdx)$/i, '');
  if (u.endsWith('/index')) u = u.slice(0, -'/index'.length);
  if (u === 'index' || u === '') return '/';
  return `/${u}/`;
}

function titrePropre(s) {
  const t = String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  if (t.length < 3 || t.length > 140 || /[{}<>]/.test(t)) return '';
  return t;
}

function champFrontmatter(brut, key) {
  const quoted = brut.match(new RegExp(`^${key}:\\s*["'\`]([^"'\`]+)["'\`]`, 'm'));
  const raw = quoted?.[1] ?? '';
  const plain = !quoted && brut.match(new RegExp(`^${key}:\\s*([^\\n]+)$`, 'm'));
  const text = String(raw || plain?.[1] || '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text || text.length < 3) return '';
  if (key === 'description') return text.length <= 320 ? text : `${text.slice(0, 317)}…`;
  return titrePropre(text);
}

function metaIndexPage(brut) {
  return {
    description: champFrontmatter(brut, 'description'),
    heroImage: champFrontmatter(brut, 'heroImage'),
    pubDate: champFrontmatter(brut, 'pubDate'),
    category: champFrontmatter(brut, 'category'),
  };
}

const CATEGORY_LABELS = {
  fr: {
    'home-assistant': 'Home Assistant',
    esp32: 'ESP32',
    'guides-achat': "Guide d'achat",
    debuter: 'Débuter',
  },
  en: {
    'home-assistant': 'Home Assistant',
    esp32: 'ESP32',
    'guides-achat': 'Buying guide',
    debuter: 'Getting started',
  },
  de: { 'home-assistant': 'Home Assistant', esp32: 'ESP32', debuter: 'Einstieg' },
  it: { 'home-assistant': 'Home Assistant', esp32: 'ESP32', debuter: 'Primi passi' },
  es: { 'home-assistant': 'Home Assistant', esp32: 'ESP32', debuter: 'Primeros pasos' },
  nl: { 'home-assistant': 'Home Assistant', esp32: 'ESP32', debuter: 'Beginnen' },
};

function categoryLabel(category, lang) {
  const key = lang === 'uk' || lang === 'ca' || lang === 'us' ? 'en' : lang;
  const map = CATEGORY_LABELS[key] || CATEGORY_LABELS.fr;
  if (category && map[category]) return map[category];
  return '';
}

function hubLabel(url, lang) {
  if (/\/domotique\//.test(url) || /\/domotica\//.test(url)) {
    return lang === 'fr' ? 'Domotique' : lang === 'de' ? 'Smart Home' : lang === 'en' ? 'Smart home' : 'Domotique';
  }
  if (/\/smart-home\//.test(url)) return 'Smart home';
  if (/\/programmation\//.test(url) || /\/mblock-/.test(url) || /\/mbot-/.test(url)) {
    return lang === 'fr' ? 'Robotique' : 'Robotics';
  }
  return '';
}

function imageArticle(url, heroImage) {
  if (heroImage?.startsWith('/')) return heroImage;
  const slug = url.replace(/\/$/, '').split('/').filter(Boolean).pop() || '';
  const candidates = [
    path.join(root, 'public', 'images', 'illustrations', `${slug}.webp`),
    path.join(root, 'public', 'images', 'blog-thumbnails', `${slug}.webp`),
    path.join(root, 'public', 'images', 'blog-thumbnails', `${slug}.png`),
  ];
  for (const abs of candidates) {
    if (fs.existsSync(abs)) {
      const rel = path.relative(path.join(root, 'public'), abs).replace(/\\/g, '/');
      return `/${rel}`;
    }
  }
  return '';
}

function carteArticlePour(href, titre, pages, langue) {
  const url = href.endsWith('/') ? href : `${href}/`;
  const page = pages.find((p) => p.url === url);
  return {
    href: url,
    titre: titre || page?.titre || url,
    description: page?.description || '',
    image: page ? imageArticle(page.url, page.heroImage) : '',
    category: page
      ? categoryLabel(page.category, langue) || hubLabel(page.url, langue)
      : hubLabel(url, langue),
    date: page?.pubDate || '',
  };
}

function titreDe(brut, url) {
  const fm = brut.match(/^---\s*[\s\S]*?\ntitle:\s*(?:["']([^"']+)["']|([^\n]+))/m);
  if (fm) {
    const ok = titrePropre((fm[1] || fm[2] || '').trim());
    if (ok) return ok;
  }
  const h1 = brut.match(/<h1[^>]*>([\s\S]{0,240}?)<\/h1>/i);
  const inner = h1 ? h1[1].replace(/<[^>]+>/g, '').trim() : '';
  const expr = inner.match(/^\{([A-Za-z_][\w]*)\}$/);
  if (expr) {
    const lu = brut.match(new RegExp(`(?:const|let)\\s+${expr[1]}\\s*=\\s*['"\`]([^'"\`]{3,160})['"\`]`));
    const ok = lu && titrePropre(lu[1]);
    if (ok) return ok;
  }
  const candidats = [
    inner,
    (brut.match(/^#\s+(.{3,160})$/m) || [])[1],
    (brut.match(/title:\s*["']([^"']{3,160})["']/) || [])[1],
    (brut.match(/(?:const|let)\s+(?:titreSeo|titrePage|titre|title)\s*=\s*['"`]([^'"`]{3,160})['"`]/) || [])[1],
  ];
  for (const c of candidats) {
    const ok = titrePropre(c);
    if (ok) return ok;
  }
  const seg = url.split('/').filter(Boolean).pop() || 'Article';
  const mots = seg.replace(/-/g, ' ');
  return mots.charAt(0).toUpperCase() + mots.slice(1);
}

function slugFichierArticle(rel) {
  const forward = rel.replace(/\\/g, '/');
  const base = forward.split('/').pop() ?? forward;
  return base.replace(/\.mdx?$/i, '').replace(/^\/+|\/+$/g, '');
}

function indexerFichiers(baseDir, urlPourRel) {
  const liste = [];
  if (!fs.existsSync(baseDir)) return liste;
  function walk(dir) {
    for (const name of fs.readdirSync(dir)) {
      if (name.startsWith('.')) continue;
      const abs = path.join(dir, name);
      const st = fs.statSync(abs);
      if (st.isDirectory()) {
        walk(abs);
        continue;
      }
      if (!/\.(md|mdx)$/i.test(name) || st.size > 1_500_000) continue;
      const rel = path.relative(baseDir, abs);
      const url = urlPourRel(rel);
      const brut = fs.readFileSync(abs, 'utf8').slice(0, 200_000);
      liste.push({
        url,
        lang: langDu(url),
        titre: titreDe(brut, url),
        bas: brut.toLowerCase(),
        ...metaIndexPage(brut),
      });
    }
  }
  walk(baseDir);
  return liste;
}

function indexer() {
  if (indexPages) return indexPages;
  const pages = path.join(root, 'src', 'pages');
  const hors = new Set(['partenaires', 'partners', 'partner', 'socios', 'node_modules', 'dist', 'dist-v19']);
  const liste = [];
  function walk(dir) {
    if (!fs.existsSync(dir)) return;
    for (const name of fs.readdirSync(dir)) {
      if (name.startsWith('.') || name.startsWith('[')) continue;
      const abs = path.join(dir, name);
      const st = fs.statSync(abs);
      if (st.isDirectory()) {
        if (!hors.has(name)) walk(abs);
        continue;
      }
      if (!/\.(astro|md|mdx)$/i.test(name) || st.size > 1_500_000) continue;
      const rel = path.relative(pages, abs);
      if (rel.includes('[')) continue;
      const url = urlDe(rel);
      const brut = fs.readFileSync(abs, 'utf8').slice(0, 200_000);
      liste.push({
        url,
        lang: langDu(url),
        titre: titreDe(brut, url),
        bas: brut.toLowerCase(),
        ...metaIndexPage(brut),
      });
    }
  }
  walk(pages);
  liste.push(
    ...indexerFichiers(path.join(root, 'src', 'content', 'blog'), (rel) => `/${slugFichierArticle(rel)}/`),
  );
  liste.push(
    ...indexerFichiers(
      path.join(root, 'src', 'content', 'domotique'),
      (rel) => `/domotique/${slugFichierArticle(rel)}/`,
    ),
  );
  enrichirIndexGuideTemplates(liste);
  indexPages = liste;
  return liste;
}

/** Ajoute le contenu des gabarits guide (TS) aux pages blog correspondantes — liens /go/ inclus. */
function enrichirIndexGuideTemplates(liste) {
  const indexPath = path.join(root, 'src/data/guideTemplates/index.ts');
  if (!fs.existsSync(indexPath)) return;
  const indexTxt = fs.readFileSync(indexPath, 'utf8');
  const debut = indexTxt.indexOf('GUIDE_TEMPLATES');
  const fin = indexTxt.indexOf('};', debut);
  if (debut < 0 || fin < 0) return;
  const bloc = indexTxt.slice(debut, fin);
  const byUrl = new Map(liste.map((p) => [p.url, p]));
  for (const m of bloc.matchAll(/'([^']+)':\s*(\w+)/g)) {
    const slug = m[1];
    const varName = m[2];
    const imp = new RegExp(
      `import\\s*\\{[^}]*\\b${varName}\\b[^}]*\\}\\s*from\\s*'\\.\\/([^']+)'`,
    );
    const im = indexTxt.match(imp);
    if (!im) continue;
    const tplPath = path.join(root, 'src/data/guideTemplates', `${im[1].replace(/^\.\//, '')}.ts`);
    if (!fs.existsSync(tplPath)) continue;
    const extra = fs.readFileSync(tplPath, 'utf8').toLowerCase();
    const url = `/${slug}/`;
    const page = byUrl.get(url);
    if (page) page.bas += `\n${extra}`;
  }
  enrichirDomotiqueGuideTemplates(liste);
}

/** Gabarits domotique (ex. HA Pi 5) : contenu TS fusionné dans l’index MDX — liens /go/ des fiches produits. */
function enrichirDomotiqueGuideTemplates(liste) {
  const domPath = path.join(root, 'src/data/guideTemplates/domotique.ts');
  if (!fs.existsSync(domPath)) return;
  const domTxt = fs.readFileSync(domPath, 'utf8');
  const debut = domTxt.indexOf('DOMOTIQUE_GUIDE_TEMPLATES');
  const fin = domTxt.indexOf('};', debut);
  if (debut < 0 || fin < 0) return;
  const bloc = domTxt.slice(debut, fin);
  for (const m of bloc.matchAll(/'([^']+)':\s*(\w+)/g)) {
    const slug = m[1];
    const varName = m[2];
    const imp = new RegExp(
      `import\\s*\\{[^}]*\\b${varName}\\b[^}]*\\}\\s*from\\s*'\\.\\/([^']+)'`,
    );
    const im = domTxt.match(imp);
    if (!im) continue;
    const baseRel = im[1].replace(/^\.\//, '');
    const extra = lireSourcesGabaritDomotique(baseRel);
    if (!extra) continue;
    const url = `/domotique/${slug}/`;
    const page = liste.find((p) => p.url === url);
    if (page) page.bas += `\n${extra}`;
  }
}

function lireSourcesGabaritDomotique(baseRel) {
  const baseDir = path.join(root, 'src/data/guideTemplates', baseRel.replace(/\/index$/, ''));
  const chunks = [];
  if (fs.existsSync(baseDir) && fs.statSync(baseDir).isDirectory()) {
    for (const name of fs.readdirSync(baseDir)) {
      if (!name.endsWith('.ts')) continue;
      chunks.push(fs.readFileSync(path.join(baseDir, name), 'utf8'));
    }
  } else {
    const single = path.join(root, 'src/data/guideTemplates', `${baseRel}.ts`);
    if (fs.existsSync(single)) chunks.push(fs.readFileSync(single, 'utf8'));
  }
  return chunks.join('\n').toLowerCase();
}

function echapper(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const HORS_ARTICLE = /\/(affiliation|affiliate|affiliazione|afiliacion|transpar|werbehinweis|mentions|impressum|privacy|confidential|cookies|contact|kontakt|contatti|contacto|a-propos|about|ueber-uns|chi-siamo|partenariat|partnership|annoncer|advertise|werben|pubblicita|anunciar|adverteren|black-friday|404)(\/|$)/;

/** Liens éditoriaux manuels quand la détection automatique ne trouve rien (B08). */
const EDITORIAL_LINKS = {
	'outin-germany': {
		en: [
			{ href: '/en/smart-home/', titre: 'Smart home hub' },
			{ href: '/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/', titre: 'Compatibility matrix' },
			{ href: '/en/partners/', titre: 'All partners on robot-educatif.info' },
		],
		de: [
			{ href: '/de/smart-home/', titre: 'Smart-Home-Übersicht' },
			{ href: '/de/smart-home/kompatibilitaetsmatrix-home-assistant-homey-zigbee-matter/', titre: 'Kompatibilitätsmatrix' },
			{ href: '/de/partner/', titre: 'Partner-Verzeichnis' },
		],
		fr: [
			{ href: '/domotique/', titre: 'Hub domotique' },
			{ href: '/partenaires/', titre: 'Annuaire partenaires' },
		],
	},
	'wirkaufens-de': {
		en: [
			{ href: '/en/best-programmable-robot-for-kids/', titre: 'Best programmable robot for kids' },
			{ href: '/en/class-robot-budget-calculator/', titre: 'Classroom budget calculator' },
			{ href: '/en/partners/', titre: 'Partners on robot-educatif.info' },
		],
		de: [
			{ href: '/de/bester-programmierbarer-roboter-fuer-kinder/', titre: 'Programmierbarer Roboter für Kinder' },
			{ href: '/de/mbot-vs-mbot2/', titre: 'mBot vs mBot2' },
			{ href: '/de/partner/', titre: 'Partner-Verzeichnis' },
		],
		fr: [
			{ href: '/meilleur-robot-programmable-enfant-2026/', titre: 'Robot programmable enfant' },
			{ href: '/calculateur-budget-robot-classe/', titre: 'Calculateur budget classe' },
		],
	},
	'cambuy-de': {
		es: [
			{ href: '/es/domotica/como-empezar/', titre: 'Domótica para principiantes' },
			{ href: '/es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/', titre: 'Matriz compatibilidad HA / Homey' },
			{ href: '/es/domotica/robot-aspirador-navegacion-lidar/', titre: 'Robots aspirador: navegación LiDAR' },
		],
		de: [
			{ href: '/de/smart-home/einstieg/', titre: 'Smart Home Einstieg' },
			{ href: '/de/smart-home/kompatibilitaetsmatrix-home-assistant-homey-zigbee-matter/', titre: 'Kompatibilitätsmatrix' },
		],
		fr: [
			{ href: '/domotique/debuter-domotique-par-ou-commencer/', titre: 'Débuter en domotique' },
			{ href: '/domotique/matrice-compatibilite-home-assistant-homey-zigbee-matter/', titre: 'Matrice compatibilité' },
		],
	},
};

export function editorialPour(partenaire, lang) {
	const bloc = EDITORIAL_LINKS[partenaire.slug];
	if (!bloc) return [];
	const langue = lang === 'uk' || lang === 'ca' || lang === 'us' ? 'en' : lang;
	return bloc[langue] || bloc.fr || [];
}

const PREFIX_LOCALE = {
  fr: '',
  en: '/en/',
  uk: '/uk/',
  ca: '/ca/',
  de: '/de/',
  it: '/it/',
  es: '/es/',
  nl: '/nl/',
};

function pagePourLocale(page, lang) {
  const prefix = PREFIX_LOCALE[lang] ?? PREFIX_LOCALE.en;
  if (lang === 'fr') {
    return page.lang === 'fr' && !/^\/(en|de|it|es|nl|uk|ca|us)\//.test(page.url);
  }
  return page.url.startsWith(prefix);
}

function hotesPartenaireContenu(partenaire, mid) {
  const hosts = new Set();
  for (const href of [partenaire.officiel, partenaire.bouton, partenaire.liens]) {
    if (!href) continue;
    try {
      hosts.add(new URL(href).hostname.toLowerCase().replace(/^www\./, ''));
    } catch {
      /* ignore */
    }
  }
  if (mid) {
    for (const id of goIdsPartenaire(mid)) {
      const row = goLinksCached[id];
      const d = String(row?.dest || '').toLowerCase().replace(/^www\./, '');
      if (d) hosts.add(d);
    }
  }
  return [...hosts].filter((h) => h.length > 3);
}

let goLinksCached;
function goLinksIndex() {
  if (!goLinksCached) {
    const abs = path.join(root, 'scripts/go-table.json');
    goLinksCached = fs.existsSync(abs) ? JSON.parse(fs.readFileSync(abs, 'utf8')).links || {} : {};
  }
  return goLinksCached;
}

function nomsMarquePartenaire(partenaire) {
  const raw = [
    partenaire.nom,
    partenaire.marque,
    String(partenaire.nom || '').replace(/\s*\([^)]*\)\s*$/g, ''),
    String(partenaire.marque || '').replace(/\s*\([^)]*\)\s*$/g, ''),
  ];
  const out = new Set();
  for (const n of raw) {
    const t = String(n || '').trim();
    if (t.length < 3) continue;
    out.add(t);
    const court = t.replace(/\s+(FR|DE|UK|US|IT|ES|NL|CA|EU)\s*$/i, '').trim();
    if (court.length >= 3) out.add(court);
  }
  return [...out];
}

function pageContientGoId(bas, id) {
  const low = id.toLowerCase();
  return (
    bas.includes(`href="/go/${low}/`) ||
    bas.includes(`href='/go/${low}/`) ||
    bas.includes(`href={"/go/${low}/"`) ||
    bas.includes(`'/go/${low}/'`)
  );
}

function pageMentionneMarque(bas, nom) {
  const n = String(nom || '').trim();
  if (n.length < 3) return false;
  const tech = new RegExp(`${echapper(n.toLowerCase())}(url|slug|id|key|class)`, 'i');
  if (tech.test(bas) && !new RegExp(`\\b${echapper(n)}\\b`, 'i').test(bas.replace(tech, ''))) {
    return false;
  }
  return new RegExp(`\\b${echapper(n)}\\b`, 'i').test(bas);
}

export function articlesPour(partenaire, lang, limite = 8) {
  const pages = indexer();
  goLinksIndex();
  const langue = lang === 'uk' || lang === 'ca' || lang === 'us' ? 'en' : lang;
  const scores = new Map();

  function noter(url, titre, pts) {
    if (
      HORS_ARTICLE.test(url) ||
      /\/(partenaires|partners|partner|socios)\//.test(url)
    ) {
      return;
    }
    const cur = scores.get(url) || { score: 0, titre: titre || '' };
    cur.score += pts;
    if (titre) cur.titre = titre;
    scores.set(url, cur);
  }

  if (partenaire.amazon) {
    const domaine = {
      fr: 'amazon.fr',
      de: 'amazon.de',
      it: 'amazon.it',
      es: 'amazon.es',
      uk: 'amazon.co.uk',
      us: 'amazon.com',
      ca: 'amazon.ca',
      nl: 'amazon.nl',
    }[partenaire.marche];
    if (!domaine) {
      return editorialPour(partenaire, lang)
        .slice(0, limite)
        .map((link) => carteArticlePour(link.href, link.titre, pages, langue));
    }
    const motif = domaine === 'amazon.com' ? 'amazon\\.com(?!\\.be)' : echapper(domaine);
    const re = new RegExp(motif, 'i');
    for (const p of pages) {
      if (!pagePourLocale(p, lang)) continue;
      if (re.test(p.bas)) noter(p.url, p.titre, 4);
    }
  } else {
    const mid = midPartenaire(partenaire);
    const goIds = goIdsPartenaire(mid);
    const hotes = hotesPartenaireContenu(partenaire, mid);
    const noms = nomsMarquePartenaire(partenaire);
    for (const p of pages) {
      if (!pagePourLocale(p, lang)) continue;
      const bas = p.bas;
      for (const id of goIds) {
        if (pageContientGoId(bas, id)) noter(p.url, p.titre, 8);
      }
      if (mid && bas.includes(`awinmid=${mid}`)) noter(p.url, p.titre, 6);
      for (const host of hotes) {
        const hostRe = new RegExp(`\\b${echapper(host)}\\b`, 'i');
        if (hostRe.test(bas)) noter(p.url, p.titre, 1);
      }
      for (const nom of noms) {
        if (pageMentionneMarque(bas, nom)) noter(p.url, p.titre, 4);
      }
    }
  }

  let results = [...scores.entries()]
    .filter(([, v]) => v.score >= 4 && v.titre)
    .sort((a, b) => b[1].score - a[1].score || a[1].titre.localeCompare(b[1].titre, 'fr'))
    .slice(0, limite)
    .map(([href, v]) => carteArticlePour(href, v.titre, pages, langue));

  if (results.length < Math.min(3, limite)) {
    for (const link of editorialPour(partenaire, lang)) {
      if (results.length >= limite) break;
      const url = link.href.endsWith('/') ? link.href : `${link.href}/`;
      if (results.some((r) => r.href === url)) continue;
      results.push(carteArticlePour(link.href, link.titre, pages, langue));
    }
  }
  return results.slice(0, limite);
}

export function liensUtiles(lang) {
  const pages = indexer();
  const langue = lang === 'uk' || lang === 'ca' ? 'en' : lang;
  const meme = pages.filter((p) => p.lang === langue && (langue !== 'en' || p.url.startsWith('/en/')));
  const aff = meme.find((p) => /\/(affiliation|affiliate-disclosure|affiliate-hinweis|affiliazione|afiliacion|werbehinweis|transparenz|transparantie|trasparenza|transparencia|affiliatebeleid)\//.test(p.url))
    || meme.find((p) => /\/(partenariat|partnership|partnerschaft|colaboracion)\//.test(p.url));
  const contact = meme.find((p) => /\/(contact|kontakt|contatti|contacto|contatto)\/$/.test(p.url));
  const about = meme.find((p) => /\/(a-propos|about|ueber-uns|chi-siamo|sobre-nosotros|over-ons)\/$/.test(p.url));
  const t = textes(lang);
  const out = [];
  if (aff) out.push({ href: aff.url, titre: t.affiliation });
  if (contact) out.push({ href: contact.url, titre: contact.titre });
  if (about) out.push({ href: about.url, titre: about.titre });
  const hub = PREFIX[langue];
  if (hub) out.push({ href: hub, titre: t.titreIndex });
  return out;
}
