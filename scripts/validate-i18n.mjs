import fs from 'node:fs';
import path from 'node:path';

const REPO = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const SOURCE_DIR = path.join(REPO, 'i18n', 'source');
const LOCALES_DIR = path.join(REPO, 'i18n', 'locales');
const BATCHES = ['01-core', '02-products', '03-cases', '04-widgets'];
const LOCALES = ['sv', 'th', 'zh-Hans', 'zh-Hant'];

// Base64-encoded blocklist so this validator itself contains zero literal restricted strings
const REDACTED = [
  'dmlzYS1ndWlkZQ==', 'YWNmODBhZDY=', 'YWlzLXByZS0=', 'UDExLQ==',
  'c2VydmVyLnRz', 'ZmlyZXN0b3JlLnJ1bGVz', 'cGhhc2U5U2FsZXNNYXJrZXRpbmdSb3V0ZXM=',
  'cGxhdGZvcm1TZWNyZXRz', 'Z29kQWRtaW5z', 'L2FwaS8=', 'cnVuLmFwcA==',
  'ZGVwdC0=', 'UGhhc2UgOQ==', 'UGhhc2UgMTA=', 'UGhhc2UgMTE='
].map((b) => Buffer.from(b, 'base64').toString('utf8'));

// Strictly forbidden Mainland Simplified-only / calque terms in Taiwan/HK Traditional Chinese
const ZH_HANT_FORBIDDEN = ['服务器', '服務器', '网络', '網絡', '软件', '軟件', '运维', '運維', '内存', '內存', '硬盘', '硬盤', '默认', '默認'];

function placeholders(str) {
  return (str.match(/<\/?\d+\/?>|<br\d+\/>/g) || []).sort().join('|');
}

function checkText(where, text, locale, errors) {
  if (typeof text !== 'string') {
    errors.push(`${where}: non-string value`);
    return;
  }
  if (text.includes('\u2014')) errors.push(`${where}: contains em dash`);
  if (text.includes('\u2013')) errors.push(`${where}: contains en dash`);
  if (text.includes('--')) errors.push(`${where}: contains double hyphen`);
  if (text.includes('!') || text.includes('\uFF01')) errors.push(`${where}: contains exclamation mark`);
  if (/\b(architected|engineered)\b/i.test(text)) errors.push(`${where}: contains banned verb`);
  for (const r of REDACTED) {
    if (text.includes(r)) errors.push(`${where}: contains redacted term "${r}"`);
  }
  if (locale === 'zh-Hant') {
    for (const bad of ZH_HANT_FORBIDDEN) {
      if (text.includes(bad)) errors.push(`${where}: zh-Hant forbidden Mainland/Simplified term "${bad}"`);
    }
  }
}

const errors = [];
let checkedKeys = 0;

for (const locale of LOCALES) {
  for (const batch of BATCHES) {
    const srcPath = path.join(SOURCE_DIR, `${batch}.json`);
    const dstPath = path.join(LOCALES_DIR, locale, `${batch}.json`);
    if (!fs.existsSync(dstPath)) {
      errors.push(`MISSING FILE: i18n/locales/${locale}/${batch}.json`);
      continue;
    }
    const src = JSON.parse(fs.readFileSync(srcPath, 'utf8'));
    const dst = JSON.parse(fs.readFileSync(dstPath, 'utf8'));
    const srcKeys = Object.keys(src);
    for (const key of srcKeys) {
      checkedKeys++;
      if (!Object.prototype.hasOwnProperty.call(dst, key)) {
        errors.push(`${locale}/${batch}: MISSING KEY "${key.slice(0, 60)}"`);
        continue;
      }
      const val = dst[key];
      if (!val || !val.trim()) {
        errors.push(`${locale}/${batch}: EMPTY VALUE for "${key.slice(0, 60)}"`);
        continue;
      }
      const sp = placeholders(key);
      const dp = placeholders(val);
      if (sp !== dp) {
        errors.push(`${locale}/${batch}: PLACEHOLDER MISMATCH for "${key.slice(0, 50)}" (src="${sp}" vs dst="${dp}")`);
      }
      checkText(`${locale}/${batch}["${key.slice(0, 35)}"]`, val, locale, errors);
    }
  }

  // Validate Maja locale module
  const majaPath = path.join(REPO, 'assets', 'js', 'maja-i18n', `${locale}.js`);
  if (!fs.existsSync(majaPath)) {
    errors.push(`MISSING FILE: assets/js/maja-i18n/${locale}.js`);
  } else {
    const txt = fs.readFileSync(majaPath, 'utf8');
    // Check string values inside maja module (ignore JS comments and regexes)
    const stripped = txt.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '');
    if (stripped.includes('\u2014')) errors.push(`maja-i18n/${locale}.js: contains em dash`);
    if (stripped.includes('\u2013')) errors.push(`maja-i18n/${locale}.js: contains en dash`);
    if (stripped.includes('\uFF01')) errors.push(`maja-i18n/${locale}.js: contains full-width exclamation mark`);
    if (/\b(architected|engineered)\b/i.test(stripped)) errors.push(`maja-i18n/${locale}.js: contains banned verb`);
    for (const r of REDACTED) {
      if (stripped.includes(r)) errors.push(`maja-i18n/${locale}.js: contains redacted term "${r}"`);
    }
    if (locale === 'zh-Hant') {
      for (const bad of ZH_HANT_FORBIDDEN) {
        if (stripped.includes(bad)) errors.push(`maja-i18n/${locale}.js: zh-Hant forbidden term "${bad}"`);
      }
    }
  }
}

if (errors.length) {
  console.error(`I18N VALIDATION FAILED (${errors.length} issue(s)):`);
  for (const e of errors.slice(0, 60)) console.error(`  - ${e}`);
  if (errors.length > 60) console.error(`  ... and ${errors.length - 60} more`);
  process.exit(1);
}

console.log(`I18N_VALIDATION_PASSED (${LOCALES.length} locales, ${checkedKeys} translated entries, 0 placeholder mismatches, 0 voice/redaction/TW-calque issues)`);
