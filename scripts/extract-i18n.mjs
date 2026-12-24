import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'parse5';

const REPO = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const OUT_DIR = path.join(REPO, 'i18n', 'source');
fs.mkdirSync(OUT_DIR, { recursive: true });

export const HTML_FILES = [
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

const INLINE_TAGS = new Set(['span', 'strong', 'em', 'b', 'i', 'code', 'kbd', 'a', 'br', 'small', 'mark', 'sup', 'sub']);
const SKIP_TAGS = new Set(['script', 'style', 'svg', 'noscript', 'iframe']);
const TRANS_ATTRS = new Set(['alt', 'title', 'placeholder', 'aria-label', 'data-zoom-title', 'data-zoom-caption', 'data-zoom-cat']);

const WIDGET_JS_FILES = [
  'assets/js/nav.js',
  'assets/js/command-palette.js',
  'assets/js/diagrams.js',
  'assets/js/pathops-diagrams.js',
  'assets/js/cad-graphics.js',
  'assets/js/cad-stage.js',
  'assets/js/ridedeck-switcher.js',
  'assets/js/spec-drawer.js',
  'assets/js/compare-slider.js',
  'assets/js/lightbox.js',
  'assets/js/github-stats.js'
];

function getAttr(node, name) {
  return node.attrs?.find((a) => a.name === name)?.value;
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

function serializeWithPlaceholders(node) {
  let out = '';
  let idx = 0;
  for (const child of node.childNodes || []) {
    if (child.nodeName === '#text') {
      out += child.value;
    } else if (child.nodeName === '#comment') {
      continue;
    } else if (child.tagName === 'br') {
      out += `<br${idx++}/>`;
    } else {
      const id = idx++;
      const inner = serializeWithPlaceholders(child);
      if (inner.trim() === '') {
        out += `<${id}/>`;
      } else {
        out += `<${id}>${inner}</${id}>`;
      }
    }
  }
  return norm(out);
}

function extractNode(node, add) {
  if (node.nodeName === '#document' || node.nodeName === '#document-fragment') {
    for (const c of node.childNodes || []) extractNode(c, add);
    return;
  }
  if (node.nodeName === '#text' || node.nodeName === '#comment') return;
  const tag = node.tagName;

  // Head metadata
  if (tag === 'title') {
    const t = norm(node.childNodes?.map((c) => c.value || '').join('') || '');
    if (isTranslatableText(t)) add(t);
    return;
  }
  if (tag === 'meta') {
    const name = getAttr(node, 'name');
    const prop = getAttr(node, 'property');
    const content = norm(getAttr(node, 'content') || '');
    if ((name === 'description' || name === 'twitter:title' || name === 'twitter:description' || prop === 'og:title' || prop === 'og:description') && isTranslatableText(content)) {
      add(content);
    }
    return;
  }

  if (SKIP_TAGS.has(tag)) return;

  // Translatable attributes on element
  for (const attr of node.attrs || []) {
    if (TRANS_ATTRS.has(attr.name) && isTranslatableText(attr.value)) {
      add(norm(attr.value));
    }
  }

  // Leaf content block with inline placeholders
  const isInline = INLINE_TAGS.has(tag);
  if (!isInline && hasOnlyInlineDescendants(node) && hasBlockText(node)) {
    const templ = serializeWithPlaceholders(node);
    // Avoid keys that are purely placeholder markup with no plain letters outside tags
    const plain = templ.replace(/<\/?\d+\/?>|<br\d+\/>/g, ' ').trim();
    if (isTranslatableText(plain)) {
      add(templ);
      // Also extract inline child translatable attributes (e.g. a[aria-label], a[title])
      const walkAttrs = (n) => {
        for (const c of n.childNodes || []) {
          if (c.nodeName !== '#text' && c.nodeName !== '#comment') {
            for (const a of c.attrs || []) {
              if (TRANS_ATTRS.has(a.name) && isTranslatableText(a.value)) add(norm(a.value));
            }
            walkAttrs(c);
          }
        }
      };
      walkAttrs(node);
      return;
    }
  }

  // Standalone text nodes inside mixed containers
  for (const c of node.childNodes || []) {
    if (c.nodeName === '#text') {
      const t = norm(c.value);
      if (isTranslatableText(t)) add(t);
    } else {
      extractNode(c, add);
    }
  }
}

function extractJsStrings(code, add) {
  // Capture single/double/template strings that look like human UI copy
  const re = /(['"`])((?:\\.|(?!\1)[^\\\r\n]){2,280})\1/g;
  let m;
  while ((m = re.exec(code)) !== null) {
    const s = norm(m[2].replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\n/g, ' '));
    if (!isTranslatableText(s)) continue;
    if (/[{}$<>]|^\/|\.[a-z]{2,4}$|^rgb|^var\(|^#[0-9a-f]{3,8}$|^data-|^aria-|^al-|^text-|^bg-|^border-|^grid-|^flex-|^font-|^px-|^py-|^gap-|^space-|^min-|^max-|^rounded|^hover:|^focus:|^sm:|^md:|^lg:|^xl:/.test(s)) continue;
    if (/^[#.][a-zA-Z]/.test(s) || /\[data-|\[aria-|^rgba?\(|^-?\d+%/.test(s)) continue; // CSS selectors & observers
    if (/(?:^|\s)(?:border-|bg-|text-|px-|py-|pt-|pb-|pl-|pr-|mx-|my-|w-|h-|inset-|items-|justify-|shrink-|inline-flex|grid-cols-|gap-|overflow-|pointer-events-|font-mono|font-display|transition|cursor-|uppercase|tracking-|shadow-)/.test(s)) continue; // Tailwind class strings
    if (/^[a-z]+(-[a-z0-9]+){1,}$/.test(s)) continue; // CSS/slug tokens
    if (/^[a-z0-9_]+$/.test(s) && s.length < 18 && !/^[A-Z]/.test(s)) continue; // identifiers
    if (/^(?:[a-z]+\s)?\d+px\b|\bsolid\b|\bdashed\b|\bmonospace\b|\bJetBrains Mono\b|\bSpace Grotesk\b|\bInter\b/.test(s)) continue; // CSS values/fonts
    if (/^(class|style|href|src|type|role|id|value|name|width|height|stroke|fill|viewBox|xmlns|transform|opacity|filter|clip|marker|pattern|button|submit|text|auto|none|block|flex|grid|hidden|true|false|click|input|keydown|resize|scroll|load|change|pointerdown|pointermove|pointerup|pointercancel|mousemove|mouseleave|DOMContentLoaded|Content-Type|application\/|utf-8|noopener|noreferrer|lazy|eager|no-referrer|GMT\+7|Asia\/Bangkok|en-GB|en-US)$/i.test(s)) continue;
    if (/^\d+(\.\d+)?(px|em|rem|%|ms|s|deg|vh|vw|fr)?$/i.test(s)) continue;
    if (/^(M\d|L\d|C\d|Q\d|Z$)/.test(s)) continue; // SVG path data
    if (s.includes(' ') || /^[A-Z][a-z]{2,}$/.test(s) || /^[A-Z]{2,} /.test(s)) {
      add(s);
    }
  }
  // Also extract text inside HTML template literals inside JS files (>Text Here<)
  const htmlTextRe = />([^<>{}$`\\]{2,220})</g;
  while ((m = htmlTextRe.exec(code)) !== null) {
    const s = norm(m[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'"));
    if (isTranslatableText(s) && !/^[-·/|+×✕→←↑↓↗ ]+$/.test(s)) {
      add(s);
    }
  }
}

function classify(rel) {
  if (['index.html', 'about/index.html', 'resume/index.html', 'infrastructure/index.html', 'engineering/index.html', 'lab/index.html', 'studio/index.html', '404.html'].includes(rel)) {
    return '01-core';
  }
  if (['pathops/index.html', 'pathmove/index.html', 'pathassure/index.html', 'product-engineering.html', 'ridedeck-gallery.html'].includes(rel)) {
    return '02-products';
  }
  return '03-cases';
}

const buckets = {
  '01-core': new Set(),
  '02-products': new Set(),
  '03-cases': new Set(),
  '04-widgets': new Set()
};
const seen = new Set();
function addTo(bucket) {
  return (s) => {
    const clean = norm(s);
    if (!clean || seen.has(clean)) return;
    seen.add(clean);
    buckets[bucket].add(clean);
  };
}

for (const rel of HTML_FILES) {
  const full = path.join(REPO, rel);
  const html = fs.readFileSync(full, 'utf8');
  const doc = parse(html);
  const b = classify(rel);
  extractNode(doc, addTo(b));
  // Inline script strings -> 04-widgets runtime dictionary so client-side JS updates translate seamlessly
  const scriptRe = /<script(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/gi;
  let sm;
  while ((sm = scriptRe.exec(html)) !== null) {
    if (sm[1].includes('axel_chassis_theme')) continue;
    extractJsStrings(sm[1], addTo('04-widgets'));
  }
}

for (const rel of WIDGET_JS_FILES) {
  const code = fs.readFileSync(path.join(REPO, rel), 'utf8');
  // Strip block & single-line comments so comments are never extracted as UI copy
  const stripped = code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '');
  extractJsStrings(stripped, addTo('04-widgets'));
}

// Always ensure core runtime UI labels are included
for (const extra of ['Download A4 PDF', 'Copy axel.sarassamit@gmail.com', 'Email Axel ↗', 'Contact Card', 'Load SoundCloud Player', 'SoundCloud · Opt-In Embed', 'Open on SoundCloud ↗', 'Click below to load the SoundCloud player on demand. Nothing connects to SoundCloud until you choose to play.']) {
  addTo('04-widgets')(extra);
}

let total = 0;
for (const [name, set] of Object.entries(buckets)) {
  const obj = {};
  for (const k of set) obj[k] = k;
  const outPath = path.join(OUT_DIR, `${name}.json`);
  fs.writeFileSync(outPath, JSON.stringify(obj, null, 2) + '\n', 'utf8');
  console.log(`${name}.json: ${set.size} unique strings`);
  total += set.size;
}
console.log(`TOTAL EXTRACTED: ${total} unique strings`);
