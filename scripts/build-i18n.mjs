import fs from 'node:fs';
import path from 'node:path';
import { parse, serialize } from 'parse5';

const REPO = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const LOCALES_DIR = path.join(REPO, 'i18n', 'locales');
const RUNTIME_OUT = path.join(REPO, 'assets', 'i18n');
const SITE = 'https://axelsarassamit.github.io';
const CACHE_VER = '20261224c';

const HTML_FILES = [
  'index.html',
  'about/index.html',
  'resume/index.html',
  'infrastructure/index.html',
  'engineering/index.html',
  'lab/index.html',
  'studio/index.html',
  '404.html',
  'pathops/index.html',
  'pathmove/index.html',
  'pathassure/index.html',
  'product-engineering.html',
  'ridedeck-gallery.html',
  'sweet-infrastructure.html',
  'new-wave-infrastructure.html',
  'microsoft365-migration.html',
  'physical-infrastructure.html'
];

const LOCALES = [
  { code: 'en', prefix: '', htmlLang: 'en', hreflang: 'en', ogLocale: 'en_US' },
  { code: 'sv', prefix: '/sv', htmlLang: 'sv', hreflang: 'sv', ogLocale: 'sv_SE' },
  { code: 'th', prefix: '/th', htmlLang: 'th', hreflang: 'th', ogLocale: 'th_TH' },
  { code: 'zh-Hans', prefix: '/zh-hans', htmlLang: 'zh-Hans', hreflang: 'zh-Hans', ogLocale: 'zh_CN' },
  { code: 'zh-Hant', prefix: '/zh-hant', htmlLang: 'zh-Hant', hreflang: 'zh-Hant', ogLocale: 'zh_TW' }
];

const INLINE_TAGS = new Set(['span', 'strong', 'em', 'b', 'i', 'code', 'kbd', 'a', 'br', 'small', 'mark', 'sup', 'sub']);
const SKIP_TAGS = new Set(['script', 'style', 'svg', 'noscript', 'iframe']);
const TRANS_ATTRS = new Set(['alt', 'title', 'placeholder', 'aria-label', 'data-zoom-title', 'data-zoom-caption', 'data-zoom-cat']);

function getAttr(node, name) {
  return node.attrs?.find((a) => a.name === name);
}
function setAttr(node, name, value) {
  const existing = getAttr(node, name);
  if (existing) existing.value = value;
  else {
    node.attrs = node.attrs || [];
    node.attrs.push({ name, value });
  }
}
function norm(s) {
  return (s || '').replace(/\s+/g, ' ').trim();
}
function isTranslatableText(s) {
  if (!s) return false;
  const n = norm(s);
  if (n.length < 2) return false;
  if (!/[A-Za-z]{2,}/.test(n)) return false;
  if (/^https?:\/\//.test(n)) return false;
  if (/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(n)) return false;
  if (/^(DWG|SEC)-\d+/i.test(n)) return false;
  return true;
}
function relToUrlPath(rel) {
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -10);
  return '/' + rel;
}
function localizeUrl(href, prefix) {
  if (!prefix || !href || typeof href !== 'string') return href;
  const trimmed = href.trim();
  if (
    !trimmed.startsWith('/') ||
    trimmed.startsWith('//') ||
    trimmed.startsWith('/assets/') ||
    trimmed.startsWith('/pictalune/') ||
    trimmed.startsWith('/google1adfd165e1fb1ef4.html') ||
    trimmed.startsWith('/sv/') || trimmed === '/sv' ||
    trimmed.startsWith('/th/') || trimmed === '/th' ||
    trimmed.startsWith('/zh-hans/') || trimmed === '/zh-hans' ||
    trimmed.startsWith('/zh-hant/') || trimmed === '/zh-hant'
  ) {
    return href;
  }
  const idx = (() => {
    const h = trimmed.indexOf('#');
    const q = trimmed.indexOf('?');
    if (h === -1 && q === -1) return trimmed.length;
    if (h === -1) return q;
    if (q === -1) return h;
    return Math.min(h, q);
  })();
  const base = trimmed.slice(0, idx);
  const rest = trimmed.slice(idx);
  return base === '/' ? `${prefix}/${rest}` : `${prefix}${base}${rest}`;
}

function hasOnlyInlineDescendants(node) {
  for (const child of node.childNodes || []) {
    if (child.nodeName === '#text' || child.nodeName === '#comment') continue;
    if (!INLINE_TAGS.has(child.tagName)) return false;
    if (!hasOnlyInlineDescendants(child)) return false;
  }
  return true;
}
function hasBlockText(node) {
  let buf = '';
  const walk = (n) => {
    if (n.nodeName === '#text') buf += n.value;
    for (const c of n.childNodes || []) walk(c);
  };
  walk(node);
  return isTranslatableText(buf);
}

function captureTemplate(node) {
  let out = '';
  const slots = [];
  let idx = 0;
  for (const child of node.childNodes || []) {
    if (child.nodeName === '#text') {
      out += child.value;
    } else if (child.nodeName === '#comment') {
      continue;
    } else if (child.tagName === 'br') {
      const id = idx++;
      slots.push({ id, node: child, isVoid: true });
      out += `<br${id}/>`;
    } else {
      const id = idx++;
      const inner = captureTemplate(child);
      slots.push({ id, node: child, isVoid: false, subSlots: inner.slots });
      if (inner.text.trim() === '') out += `<${id}/>`;
      else out += `<${id}>${inner.text}</${id}>`;
    }
  }
  return { text: norm(out), slots };
}

function applyTemplate(translated, slots, parent, dict, prefix) {
  const slotMap = new Map(slots.map((s) => [s.id, s]));
  const result = [];
  let pos = 0;

  while (pos < translated.length) {
    const lt = translated.indexOf('<', pos);
    if (lt === -1) {
      result.push({ nodeName: '#text', value: translated.slice(pos), parentNode: parent });
      break;
    }
    if (lt > pos) {
      result.push({ nodeName: '#text', value: translated.slice(pos, lt), parentNode: parent });
    }

    const tail = translated.slice(lt);
    const brMatch = tail.match(/^<br(\d+)\/>/);
    if (brMatch) {
      const slot = slotMap.get(Number(brMatch[1]));
      if (slot) {
        slot.node.parentNode = parent;
        result.push(slot.node);
      }
      pos = lt + brMatch[0].length;
      continue;
    }

    const selfMatch = tail.match(/^<(\d+)\/>/);
    if (selfMatch) {
      const slot = slotMap.get(Number(selfMatch[1]));
      if (slot) {
        slot.node.parentNode = parent;
        if (slot.node.tagName === 'a') {
          const h = getAttr(slot.node, 'href');
          if (h) h.value = localizeUrl(h.value, prefix);
        }
        result.push(slot.node);
      }
      pos = lt + selfMatch[0].length;
      continue;
    }

    const openMatch = tail.match(/^<(\d+)>/);
    if (openMatch) {
      const id = openMatch[1];
      const innerStart = lt + openMatch[0].length;
      let scan = innerStart;
      let depth = 1;
      const tagRe = new RegExp(`<(/?)${id}(/?)>`, 'g');
      tagRe.lastIndex = scan;
      let tm;
      let closeStart = -1;
      let closeEnd = -1;
      while ((tm = tagRe.exec(translated)) !== null) {
        if (tm[2] === '/') continue; // self-closing <id/> doesn't affect depth
        if (tm[1] === '/') {
          depth--;
          if (depth === 0) {
            closeStart = tm.index;
            closeEnd = tm.index + tm[0].length;
            break;
          }
        } else {
          depth++;
        }
      }
      if (closeStart === -1) {
        throw new Error(`Unbalanced placeholder tag <${id}> in "${translated.slice(0, 80)}"`);
      }
      const inner = translated.slice(innerStart, closeStart);
      const slot = slotMap.get(Number(id));
      if (slot) {
        const el = slot.node;
        el.parentNode = parent;
        if (el.tagName === 'a') {
          const h = getAttr(el, 'href');
          if (h) h.value = localizeUrl(h.value, prefix);
        }
        for (const attr of el.attrs || []) {
          if (TRANS_ATTRS.has(attr.name)) {
            const k = norm(attr.value);
            if (dict[k]) attr.value = dict[k];
          }
        }
        el.childNodes = applyTemplate(inner, slot.subSlots || [], el, dict, prefix);
        result.push(el);
      }
      pos = closeEnd;
      continue;
    }

    // Plain '<' character
    result.push({ nodeName: '#text', value: '<', parentNode: parent });
    pos = lt + 1;
  }

  return result;
}

function translateInlineLinks(node, dict, prefix) {
  for (const c of node.childNodes || []) {
    if (c.nodeName === '#text' || c.nodeName === '#comment') continue;
    if (c.tagName === 'a') {
      const h = getAttr(c, 'href');
      if (h) h.value = localizeUrl(h.value, prefix);
    }
    for (const a of c.attrs || []) {
      if (TRANS_ATTRS.has(a.name)) {
        const k = norm(a.value);
        if (dict[k]) a.value = dict[k];
      }
    }
    translateInlineLinks(c, dict, prefix);
  }
}

function transformNode(node, dict, locale) {
  if (node.nodeName === '#document' || node.nodeName === '#document-fragment') {
    for (const c of node.childNodes || []) transformNode(c, dict, locale);
    return;
  }
  if (node.nodeName === '#text' || node.nodeName === '#comment') return;
  const tag = node.tagName;

  if (tag === 'html') {
    setAttr(node, 'lang', locale.htmlLang);
  }
  if (tag === 'title') {
    const t = norm(node.childNodes?.map((c) => c.value || '').join('') || '');
    if (dict[t]) node.childNodes = [{ nodeName: '#text', value: dict[t], parentNode: node }];
    return;
  }
  if (tag === 'meta') {
    const name = getAttr(node, 'name')?.value;
    const prop = getAttr(node, 'property')?.value;
    const content = getAttr(node, 'content');
    if (prop === 'og:locale' && content) {
      content.value = locale.ogLocale;
      return;
    }
    if (content && (name === 'description' || name === 'twitter:title' || name === 'twitter:description' || prop === 'og:title' || prop === 'og:description')) {
      const k = norm(content.value);
      if (dict[k]) content.value = dict[k];
    }
    return;
  }
  if (tag === 'a') {
    const h = getAttr(node, 'href');
    if (h) h.value = localizeUrl(h.value, locale.prefix);
  }
  if (SKIP_TAGS.has(tag)) return;

  for (const attr of node.attrs || []) {
    if (TRANS_ATTRS.has(attr.name)) {
      const k = norm(attr.value);
      if (dict[k]) attr.value = dict[k];
    }
  }

  const isInline = INLINE_TAGS.has(tag);
  if (!isInline && hasOnlyInlineDescendants(node) && hasBlockText(node)) {
    const cap = captureTemplate(node);
    const plain = cap.text.replace(/<\/?\d+\/?>|<br\d+\/>/g, ' ').trim();
    if (isTranslatableText(plain)) {
      const tr = dict[cap.text];
      if (tr) {
        node.childNodes = applyTemplate(tr, cap.slots, node, dict, locale.prefix);
        return;
      }
      translateInlineLinks(node, dict, locale.prefix);
      return;
    }
  }

  for (const c of node.childNodes || []) {
    if (c.nodeName === '#text') {
      const t = norm(c.value);
      if (dict[t]) {
        const lead = c.value.match(/^\s*/)[0];
        const trail = c.value.match(/\s*$/)[0];
        c.value = `${lead}${dict[t]}${trail}`;
      }
    } else {
      transformNode(c, dict, locale);
    }
  }
}

function buildHreflangBlock(urlPath) {
  const lines = LOCALES.map((l) => {
    const u = l.prefix && urlPath === '/' ? `${SITE}${l.prefix}/` : `${SITE}${l.prefix}${urlPath}`;
    return `  <link rel="alternate" hreflang="${l.hreflang}" href="${u}" />`;
  });
  lines.push(`  <link rel="alternate" hreflang="x-default" href="${SITE}${urlPath}" />`);
  return lines.join('\n');
}

function updateHeadSeo(html, rel, locale) {
  const urlPath = relToUrlPath(rel);
  // Strip any previously injected hreflang block so script is 100% idempotent
  html = html.replace(/\s*<!-- i18n-hreflang-start -->[\s\S]*?<!-- i18n-hreflang-end -->/g, '');
  if (rel !== '404.html') {
    const canonicalUrl = locale.prefix && urlPath === '/' ? `${SITE}${locale.prefix}/` : `${SITE}${locale.prefix}${urlPath}`;
    html = html.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`);
    html = html.replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`);
    const block = `\n  <!-- i18n-hreflang-start -->\n${buildHreflangBlock(urlPath)}\n  <!-- i18n-hreflang-end -->`;
    html = html.replace('</head>', `${block}\n</head>`);
  }
  return html;
}

function bumpCacheBusters(content) {
  return content.replace(/\?v=2026122[0-9][a-z]?/g, `?v=${CACHE_VER}`);
}

function loadLocaleDict(code) {
  const dict = {};
  for (const batch of ['01-core', '02-products', '03-cases', '04-widgets']) {
    const p = path.join(LOCALES_DIR, code, `${batch}.json`);
    if (fs.existsSync(p)) {
      Object.assign(dict, JSON.parse(fs.readFileSync(p, 'utf8')));
    }
  }
  return dict;
}

function buildRuntimeDict(code) {
  const out = {};
  for (const batch of ['01-core', '02-products', '03-cases', '04-widgets']) {
    const p = path.join(LOCALES_DIR, code, `${batch}.json`);
    if (!fs.existsSync(p)) continue;
    const obj = JSON.parse(fs.readFileSync(p, 'utf8'));
    for (const [k, v] of Object.entries(obj)) {
      if (v && v !== k && !k.includes('<0>') && !k.includes('<br0/>')) {
        out[k] = v;
      }
    }
  }
  return out;
}

// 1. Write runtime dictionaries for dynamic JS widgets
fs.mkdirSync(RUNTIME_OUT, { recursive: true });
for (const loc of LOCALES) {
  if (loc.code === 'en') continue;
  const rt = buildRuntimeDict(loc.code);
  fs.writeFileSync(path.join(RUNTIME_OUT, `${loc.code}-runtime.json`), JSON.stringify(rt), 'utf8');
  console.log(`Wrote assets/i18n/${loc.code}-runtime.json (${Object.keys(rt).length} keys)`);
}

// 2. Inject hreflang + bump cache busters on canonical English HTML pages
for (const rel of HTML_FILES) {
  const full = path.join(REPO, rel);
  let html = fs.readFileSync(full, 'utf8');
  html = updateHeadSeo(html, rel, LOCALES[0]);
  html = bumpCacheBusters(html);
  fs.writeFileSync(full, html, 'utf8');
}
console.log(`Updated ${HTML_FILES.length} canonical English HTML files (hreflang + cache-buster ?v=${CACHE_VER})`);

// 3. Build 68 localized static HTML pages
let generated = 0;
for (const loc of LOCALES) {
  if (loc.code === 'en') continue;
  const dict = loadLocaleDict(loc.code);
  for (const rel of HTML_FILES) {
    const srcHtml = fs.readFileSync(path.join(REPO, rel), 'utf8');
    const doc = parse(srcHtml);
    transformNode(doc, dict, loc);
    let outHtml = serialize(doc);
    const leaked = outHtml.match(/&lt;\/?(?:br)?\d+\/?&gt;/);
    if (leaked) {
      throw new Error(`Leaked placeholder token ${leaked[0]} in ${loc.code}/${rel}`);
    }
    outHtml = updateHeadSeo(outHtml, rel, loc);
    outHtml = bumpCacheBusters(outHtml);
    const dest = path.join(REPO, loc.prefix.slice(1), rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, outHtml, 'utf8');
    generated++;
  }
}
console.log(`Generated ${generated} localized static HTML pages across sv, th, zh-hans, zh-hant`);

// 4. Update sitemap.xml with all 5 locales + xhtml:link hreflang (keep /pictalune/ English-only)
const sitemapEntries = [];
const today = '2026-12-24';
for (const rel of HTML_FILES) {
  if (rel === '404.html') continue;
  const urlPath = relToUrlPath(rel);
  const altLinks = LOCALES.map((l) => {
    const u = l.prefix && urlPath === '/' ? `${SITE}${l.prefix}/` : `${SITE}${l.prefix}${urlPath}`;
    return `    <xhtml:link rel="alternate" hreflang="${l.hreflang}" href="${u}" />`;
  });
  altLinks.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${urlPath}" />`);
  for (const l of LOCALES) {
    const u = l.prefix && urlPath === '/' ? `${SITE}${l.prefix}/` : `${SITE}${l.prefix}${urlPath}`;
    sitemapEntries.push(
      `  <url>\n    <loc>${u}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${urlPath === '/' ? 'weekly' : 'monthly'}</changefreq>\n${altLinks.join('\n')}\n  </url>`
    );
  }
}
// Keep Pictalune English-only
sitemapEntries.push(
  `  <url>\n    <loc>${SITE}/pictalune/</loc>\n    <lastmod>2026-12-17</lastmod>\n    <changefreq>monthly</changefreq>\n  </url>`
);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapEntries.join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(REPO, 'sitemap.xml'), sitemapXml, 'utf8');
console.log(`Updated sitemap.xml with ${sitemapEntries.length} URLs (all 5 locales + English-only Pictalune)`);
