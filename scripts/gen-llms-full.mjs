#!/usr/bin/env node
// Genere dist/llms-full.txt (llmstxt.org) depuis llms.txt + HTML du dist.
// Ajoute le lien vers llms-full.txt dans dist/llms.txt s il manque.
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, sep } from 'node:path';

const argv = process.argv.slice(2);
function arg(name, fallback) {
  const i = argv.indexOf('--' + name);
  if (i === -1) return fallback;
  const v = argv[i + 1];
  if (!v || v.startsWith('--')) return true;
  return v;
}
const MAX_BYTES = Number(arg('max-bytes', 1800000)) || 1800000;

function findDist() {
  const requested = arg('dist');
  if (requested && requested !== true) {
    if (!existsSync(requested)) throw new Error('dist introuvable: ' + requested);
    return requested;
  }
  for (const d of ['dist-v19', 'dist']) if (existsSync(d)) return d;
  throw new Error('Aucun dist / dist-v19');
}

function decodeEntities(s) {
  return String(s)
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;|&apos;/g, '\u2019')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)));
}
function plain(s) {
  return decodeEntities(String(s).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}
function stripChrome(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<iframe\b[\s\S]*?<\/iframe>/gi, ' ')
    .replace(/<form\b[\s\S]*?<\/form>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(nav|header|footer|aside|menu)\b[\s\S]*?<\/\1>/gi, ' ');
}
function pickMain(html) {
  const cleaned = stripChrome(html);
  const chunks = [];
  const re = /<article\b[^>]*>([\s\S]*?)<\/article>/gi;
  let m;
  while ((m = re.exec(cleaned))) chunks.push(m[1]);
  if (chunks.length) return chunks.join('\n\n');
  const main = cleaned.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  if (main) return main[1];
  const role = cleaned.match(/<[^>]+role=["']main["'][^>]*>([\s\S]*?)<\/[a-zA-Z0-9]+>/i);
  if (role) return role[1];
  const body = cleaned.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  return body ? body[1] : cleaned;
}
function toMarkdown(htmlFragment) {
  let s = htmlFragment;
  s = s.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, n, t) => '\n\n' + '#'.repeat(Number(n)) + ' ' + plain(t) + '\n\n');
  s = s.replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_, t) => '- ' + plain(t) + '\n');
  s = s.replace(/<(ul|ol)\b[^>]*>/gi, '\n').replace(/<\/(ul|ol)>/gi, '\n');
  s = s.replace(/<br\s*\/?>/gi, '\n');
  s = s.replace(/<hr\s*\/?>/gi, '\n\n---\n\n');
  s = s.replace(/<p\b[^>]*>([\s\S]*?)<\/p>/gi, (_, t) => '\n\n' + plain(t) + '\n\n');
  s = s.replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, t) => '\n\n> ' + plain(t) + '\n\n');
  s = s.replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, _t, t) => '**' + plain(t) + '**');
  s = s.replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, _t, t) => '*' + plain(t) + '*');
  s = s.replace(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (_, href, t) => {
    const label = plain(t);
    return label ? '[' + label + '](' + href + ')' : '';
  });
  s = s.replace(/<img\b[^>]*alt=["']([^"']*)["'][^>]*>/gi, (_, alt) => (alt ? '*(' + plain(alt) + ')*' : ''));
  s = s.replace(/<[^>]+>/g, ' ');
  s = decodeEntities(s);
  s = s.replace(/[ \t]+\n/g, '\n').replace(/\n[ \t]+/g, '\n').replace(/[ \t]{2,}/g, ' ');
  return s.replace(/\n{3,}/g, '\n\n').trim();
}
function parseLinks(llmsTxt) {
  const links = [];
  const re = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)(?::\s*(.*))?/g;
  let m;
  while ((m = re.exec(llmsTxt))) {
    links.push({ title: m[1].trim(), url: m[2].trim(), summary: (m[3] || '').trim() });
  }
  return links;
}
function headerOf(llmsTxt) {
  const lines = llmsTxt.split(/\r?\n/);
  const keep = [];
  for (const line of lines) {
    if (/^\s*##\s+/.test(line) || /^\s*-\s+\[/.test(line)) break;
    keep.push(line);
  }
  while (keep.length && keep[keep.length - 1].trim() === '') keep.pop();
  return keep.join('\n').trim();
}
function siteFrom(llmsTxt, explicit) {
  if (explicit && explicit !== true) return explicit.replace(/\/+$/, '');
  const m = llmsTxt.match(/https?:\/\/[a-z0-9.-]+/i);
  return m ? m[0].replace(/\/+$/, '') : '';
}
function urlToDistFile(dist, site, url) {
  let u;
  try { u = new URL(url); } catch { return null; }
  if (site) {
    try {
      const host = new URL(site).hostname.replace(/^www\./, '');
      if (u.hostname.replace(/^www\./, '') !== host) return null;
    } catch { /* ignore */ }
  }
  let p = u.pathname || '/';
  if (p === '/sitemap-index.xml' || p.endsWith('.xml') || /\/llms(-full)?\.txt$/.test(p) || p.endsWith('/robots.txt')) return null;
  if (p.endsWith('/')) p += 'index.html';
  else if (!/\.[a-z0-9]{1,8}$/i.test(p)) p += '/index.html';
  const file = join(dist, p.replace(/^\/+/, '').split('/').join(sep));
  if (existsSync(file) && statSync(file).isFile()) return file;
  return null;
}
function ensureLink(llmsTxt, fullUrl) {
  if (llmsTxt.includes('llms-full.txt')) return llmsTxt;
  const line = 'Version intégrale des pages listées (Markdown, sans menus) : ' + fullUrl;
  const lines = llmsTxt.split(/\r?\n/);
  let insertAt = -1;
  let inQuote = false;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (l.startsWith('>')) { inQuote = true; continue; }
    if (inQuote && l.trim() === '') { insertAt = i; break; }
    if (/^\s*##\s+/.test(l) || /^\s*-\s+\[/.test(l)) { insertAt = i; break; }
  }
  if (insertAt === -1) return llmsTxt.replace(/\s+$/, '') + '\n\n' + line + '\n';
  const before = lines.slice(0, insertAt);
  const after = lines.slice(insertAt);
  while (before.length && before[before.length - 1].trim() === '') before.pop();
  return [...before, '', line, '', ...after].join('\n').replace(/\n{3,}/g, '\n\n');
}

function main() {
  const dist = findDist();
  const llmsPath = existsSync(join(dist, 'llms.txt')) ? join(dist, 'llms.txt') : (existsSync('public/llms.txt') ? 'public/llms.txt' : null);
  if (!llmsPath) throw new Error('llms.txt introuvable');
  let llmsTxt = readFileSync(llmsPath, 'utf8');
  const site = siteFrom(llmsTxt, arg('site'));
  if (!site) throw new Error('Passez --site https://exemple.fr');
  const fullUrl = site + '/llms-full.txt';
  const patched = ensureLink(llmsTxt, fullUrl);
  if (patched !== llmsTxt) {
    writeFileSync(llmsPath, patched.endsWith('\n') ? patched : patched + '\n', 'utf8');
    llmsTxt = patched;
    console.log('gen-llms-full : lien ajouté dans ' + llmsPath);
  }
  const header = headerOf(llmsTxt);
  const links = parseLinks(llmsTxt);
  const seen = new Set();
  const pages = [];
  for (const link of links) {
    const key = link.url.replace(/\/+$/, '').replace(/index\.html$/i, '').toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const file = urlToDistFile(dist, site, link.url);
    if (!file) continue;
    let html;
    try { html = readFileSync(file, 'utf8'); } catch { continue; }
    const md = toMarkdown(pickMain(html));
    if (!md || md.length < 40) continue;
    pages.push({ title: link.title, url: link.url, summary: link.summary, body: md });
  }
  const parts = [];
  if (header) parts.push(header, '');
  else parts.push('# ' + site.replace(/^https?:\/\//, ''), '');
  if (!header.includes('llms-full.txt')) {
    parts.push('Ce fichier est la version intégrale des pages listées dans ' + site + '/llms.txt.', '');
  }
  let bytes = Buffer.byteLength(parts.join('\n'), 'utf8');
  let included = 0;
  let truncated = 0;
  for (const page of pages) {
    let body = page.body;
    const make = (b) => ['# ' + page.title, '', page.url, page.summary ? '\n' + page.summary + '\n' : '', b, '', '---', ''].join('\n');
    let block = make(body);
    let blockBytes = Buffer.byteLength(block, 'utf8');
    if (bytes + blockBytes + 400 > MAX_BYTES) {
      const room = MAX_BYTES - bytes - 400 - 80;
      if (room < 200) { truncated += pages.length - included; break; }
      body = body.slice(0, room).trim() + '\n\n… (tronqué pour rester sous 2 Mo)';
      block = make(body);
      parts.push(block);
      bytes += Buffer.byteLength(block, 'utf8');
      included += 1;
      truncated += pages.length - included;
      break;
    }
    parts.push(block);
    bytes += blockBytes;
    included += 1;
  }
  const out = parts.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  const outPath = join(dist, 'llms-full.txt');
  writeFileSync(outPath, out, 'utf8');
  const size = Buffer.byteLength(out, 'utf8');
  console.log('gen-llms-full : ' + outPath + ' (' + size + ' octets, ' + included + ' pages, ' + links.length + ' liens, ' + truncated + ' tronquées/omises)');
  if (size > 2000000) {
    console.error('gen-llms-full : fichier au-delà de 2 Mo');
    process.exit(1);
  }
}
main();