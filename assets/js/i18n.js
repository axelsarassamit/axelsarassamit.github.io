/* Shared 5-Locale Internationalization Helper & Runtime Translator (zero external deps) */

export const SUPPORTED_LOCALES = [
  { code: 'en', prefix: '', shortLabel: 'EN', nativeLabel: 'English', htmlLang: 'en', ogLocale: 'en_US' },
  { code: 'sv', prefix: '/sv', shortLabel: 'SV', nativeLabel: 'Svenska', htmlLang: 'sv', ogLocale: 'sv_SE' },
  { code: 'th', prefix: '/th', shortLabel: 'TH', nativeLabel: 'ไทย', htmlLang: 'th', ogLocale: 'th_TH' },
  { code: 'zh-Hans', prefix: '/zh-hans', shortLabel: '简体', nativeLabel: '简体中文', htmlLang: 'zh-Hans', ogLocale: 'zh_CN' },
  { code: 'zh-Hant', prefix: '/zh-hant', shortLabel: '繁體', nativeLabel: '繁體中文', htmlLang: 'zh-Hant', ogLocale: 'zh_TW' }
];

const PREFIXES = ['/sv', '/th', '/zh-hans', '/zh-hant'];
const BY_CODE = new Map(SUPPORTED_LOCALES.map((l) => [l.code, l]));

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'SVG', 'PATH', 'TEXT', 'TSPAN', 'CODE', 'PRE', 'NOSCRIPT', 'IFRAME']);
const TRANSLATE_ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

export function getLocale() {
  const path = (window.location.pathname || '/').toLowerCase();
  if (path === '/sv' || path.startsWith('/sv/')) return 'sv';
  if (path === '/th' || path.startsWith('/th/')) return 'th';
  if (path === '/zh-hans' || path.startsWith('/zh-hans/')) return 'zh-Hans';
  if (path === '/zh-hant' || path.startsWith('/zh-hant/')) return 'zh-Hant';
  const htmlLang = (document.documentElement.lang || '').toLowerCase();
  if (htmlLang.startsWith('sv')) return 'sv';
  if (htmlLang.startsWith('th')) return 'th';
  if (htmlLang === 'zh-hant' || htmlLang === 'zh-tw' || htmlLang === 'zh-hk') return 'zh-Hant';
  if (htmlLang.startsWith('zh')) return 'zh-Hans';
  return 'en';
}

export function getLocaleMeta(code = getLocale()) {
  return BY_CODE.get(code) || SUPPORTED_LOCALES[0];
}

export function getLocalePrefix(code = getLocale()) {
  return getLocaleMeta(code).prefix;
}

export function stripLocalePrefix(pathname = window.location.pathname || '/') {
  for (const p of PREFIXES) {
    if (pathname === p) return '/';
    if (pathname.startsWith(`${p}/`)) return pathname.slice(p.length) || '/';
  }
  return pathname.startsWith('/') ? pathname : `/${pathname}`;
}

export function localizeHref(href, code = getLocale()) {
  if (!href || typeof href !== 'string') return href;
  const trimmed = href.trim();
  if (
    !trimmed.startsWith('/') ||
    trimmed.startsWith('//') ||
    trimmed.startsWith('/assets/') ||
    trimmed.startsWith('/pictalune/') ||
    trimmed.startsWith('/google1adfd165e1fb1ef4.html')
  ) {
    return href;
  }
  const prefix = getLocalePrefix(code);
  const hashIdx = trimmed.indexOf('#');
  const qIdx = trimmed.indexOf('?');
  let splitIdx = trimmed.length;
  if (hashIdx !== -1 && hashIdx < splitIdx) splitIdx = hashIdx;
  if (qIdx !== -1 && qIdx < splitIdx) splitIdx = qIdx;

  const basePath = stripLocalePrefix(trimmed.slice(0, splitIdx));
  const suffix = trimmed.slice(splitIdx);
  if (prefix && basePath === '/') return `${prefix}/${suffix}`;
  return `${prefix}${basePath}${suffix}`;
}

export function switchLocaleUrl(targetLocale) {
  const basePath = stripLocalePrefix(window.location.pathname || '/');
  const prefix = getLocalePrefix(targetLocale);
  const query = window.location.search || '';
  const hash = window.location.hash || '';
  if (prefix && basePath === '/') return `${prefix}/${query}${hash}`;
  return `${prefix}${basePath}${query}${hash}`;
}

export function getRuntimePdfSuffix(code = getLocale()) {
  return code === 'en' ? '' : ' (EN)';
}

function normStr(s) {
  return (s || '').replace(/\s+/g, ' ').trim();
}

function buildDynamicPatterns(code) {
  if (code === 'sv') {
    return [
      [/^Showing (\d+) of (\d+) production deliveries$/, (_, a, b) => `Visar ${a} av ${b} produktionsleveranser`],
      [/^Updated (\d+)d ago$/, (_, d) => `Uppdaterad för ${d}d sedan`],
      [/^Updated (\d+)mo ago$/, (_, m) => `Uppdaterad för ${m} mån sedan`],
      [/^Updated today$/, () => 'Uppdaterad idag'],
      [/^Updated 1d ago$/, () => 'Uppdaterad igår'],
      [/^Public GitHub repo$/, () => 'Publikt GitHub-repo'],
      [/^(\d+) of (\d+) roles$/, (_, a, b) => `${a} av ${b} roller`],
      [/^All \((\d+)\)$/, (_, n) => `Alla (${n})`],
      [/^Standard \((\d+)\)$/, (_, n) => `Standard (${n})`],
      [/^Yamaha \((\d+)\)$/, (_, n) => `Yamaha (${n})`],
      [/^Dash \((\d+)\)$/, (_, n) => `Dash (${n})`],
      [/^Selected Area \((\d+) \/ 12\)$/, (_, n) => `Valt område (${n} / 12)`],
      [/^No matches found for "(.*)"\.$/, (_, q) => `Inga träffar för "${q}".`]
    ];
  }
  if (code === 'th') {
    return [
      [/^Showing (\d+) of (\d+) production deliveries$/, (_, a, b) => `แสดง ${a} จาก ${b} โครงการจริง`],
      [/^Updated (\d+)d ago$/, (_, d) => `อัปเดตเมื่อ ${d} วันที่แล้ว`],
      [/^Updated (\d+)mo ago$/, (_, m) => `อัปเดตเมื่อ ${m} เดือนที่แล้ว`],
      [/^Updated today$/, () => 'อัปเดตวันนี้'],
      [/^Updated 1d ago$/, () => 'อัปเดตเมื่อวาน'],
      [/^Public GitHub repo$/, () => 'รีโป GitHub สาธารณะ'],
      [/^All \((\d+)\)$/, (_, n) => `ทั้งหมด (${n})`],
      [/^Standard \((\d+)\)$/, (_, n) => `มาตรฐาน (${n})`],
      [/^Yamaha \((\d+)\)$/, (_, n) => `Yamaha (${n})`],
      [/^Dash \((\d+)\)$/, (_, n) => `Dash (${n})`],
      [/^Selected Area \((\d+) \/ 12\)$/, (_, n) => `ส่วนที่เลือก (${n} / 12)`],
      [/^No matches found for "(.*)"\.$/, (_, q) => `ไม่พบผลลัพธ์สำหรับ "${q}"`]
    ];
  }
  if (code === 'zh-Hans') {
    return [
      [/^Showing (\d+) of (\d+) production deliveries$/, (_, a, b) => `当前显示 ${a} / ${b} 个生产交付项目`],
      [/^Updated (\d+)d ago$/, (_, d) => `${d} 天前更新`],
      [/^Updated (\d+)mo ago$/, (_, m) => `${m} 个月前更新`],
      [/^Updated today$/, () => '今日更新'],
      [/^Updated 1d ago$/, () => '昨天更新'],
      [/^Public GitHub repo$/, () => '公开 GitHub 仓库'],
      [/^All \((\d+)\)$/, (_, n) => `全部 (${n})`],
      [/^Selected Area \((\d+) \/ 12\)$/, (_, n) => `当前选中模块 (${n} / 12)`],
      [/^No matches found for "(.*)"\.$/, (_, q) => `未找到 "${q}" 的匹配结果。`]
    ];
  }
  if (code === 'zh-Hant') {
    return [
      [/^Showing (\d+) of (\d+) production deliveries$/, (_, a, b) => `目前顯示 ${a} / ${b} 個正式環境專案`],
      [/^Updated (\d+)d ago$/, (_, d) => `${d} 天前更新`],
      [/^Updated (\d+)mo ago$/, (_, m) => `${m} 個月前更新`],
      [/^Updated today$/, () => '今日更新'],
      [/^Updated 1d ago$/, () => '昨天更新'],
      [/^Public GitHub repo$/, () => '公開 GitHub 儲存庫'],
      [/^All \((\d+)\)$/, (_, n) => `全部 (${n})`],
      [/^Selected Area \((\d+) \/ 12\)$/, (_, n) => `目前選取模組 (${n} / 12)`],
      [/^No matches found for "(.*)"\.$/, (_, q) => `找不到「${q}」的相符結果。`]
    ];
  }
  return [];
}

let runtimeDict = null;
let runtimePatterns = [];
let runtimeReadyPromise = null;
let observerStarted = false;
let applying = false;

function lookupString(raw) {
  if (!raw || !runtimeDict) return null;
  const trimmed = normStr(raw);
  if (!trimmed || trimmed.length < 2) return null;
  if (Object.prototype.hasOwnProperty.call(runtimeDict, trimmed)) {
    const val = runtimeDict[trimmed];
    if (val && val !== trimmed) return val;
  }
  const m = trimmed.match(/^([←↑↓→↗+·\s]+)?(.+?)([\s→←↑↓↗+·]+)?$/);
  if (m && (m[1] || m[3])) {
    const core = m[2].trim();
    if (Object.prototype.hasOwnProperty.call(runtimeDict, core) && runtimeDict[core] !== core) {
      return `${m[1] || ''}${runtimeDict[core]}${m[3] || ''}`;
    }
  }
  for (const [re, fn] of runtimePatterns) {
    if (re.test(trimmed)) return trimmed.replace(re, fn);
  }
  return null;
}

function shouldSkipElement(el) {
  if (!el || el.nodeType !== 1) return false;
  if (SKIP_TAGS.has(el.tagName)) return true;
  if (el.hasAttribute('data-i18n-skip') || el.id === 'alPortfolioAssistant') return true;
  return false;
}

export function translateSubtree(root = document.body) {
  const locale = getLocale();
  if (locale === 'en' || !root || applying) return;
  applying = true;
  try {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (node.nodeType === 1) {
          if (shouldSkipElement(node)) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
        const parent = node.parentElement;
        if (!parent || parent.closest('[data-i18n-skip], #alPortfolioAssistant, svg, script, style, code, pre')) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === 1) {
        if (node.tagName === 'A') {
          const href = node.getAttribute('href');
          if (href && href.startsWith('/') && !node.hasAttribute('data-lang-link')) {
            const nextHref = localizeHref(href, locale);
            if (nextHref !== href) node.setAttribute('href', nextHref);
          }
        }
        for (const attr of TRANSLATE_ATTRS) {
          const val = node.getAttribute(attr);
          if (!val) continue;
          const tr = lookupString(val);
          if (tr && tr !== val) node.setAttribute(attr, tr);
        }
      } else if (node.nodeType === 3 && runtimeDict) {
        const val = node.nodeValue;
        if (!val || !/[A-Za-z]{2,}/.test(val)) continue;
        const tr = lookupString(val);
        if (!tr) continue;
        const leading = val.match(/^\s*/)[0];
        const trailing = val.match(/\s*$/)[0];
        const next = `${leading}${tr}${trailing}`;
        if (next !== val) node.nodeValue = next;
      }
    }
  } finally {
    applying = false;
  }
}

export async function initRuntimeI18n() {
  const locale = getLocale();
  if (locale === 'en') return;
  if (!runtimeReadyPromise) {
    runtimePatterns = buildDynamicPatterns(locale);
    runtimeReadyPromise = fetch(`/assets/i18n/${locale}-runtime.json?v=20261224c`)
      .then((res) => (res.ok ? res.json() : {}))
      .then((dict) => {
        runtimeDict = dict || {};
        translateSubtree(document.body);
        startObserver();
      })
      .catch(() => {
        runtimeDict = {};
        startObserver();
      });
  }
  return runtimeReadyPromise;
}

function startObserver() {
  if (observerStarted || typeof MutationObserver === 'undefined' || !document.body) return;
  observerStarted = true;
  const mo = new MutationObserver((mutations) => {
    if (applying) return;
    const targets = new Set();
    for (const m of mutations) {
      if (m.type === 'childList') {
        for (const n of m.addedNodes) {
          if (n.nodeType === 1 && !shouldSkipElement(n)) targets.add(n);
          else if (n.nodeType === 3 && n.parentElement) targets.add(n.parentElement);
        }
      } else if (m.type === 'characterData' && m.target?.parentElement) {
        targets.add(m.target.parentElement);
      }
    }
    for (const t of targets) {
      if (t.isConnected && !t.closest?.('#alPortfolioAssistant, [data-i18n-skip]')) {
        translateSubtree(t);
      }
    }
  });
  mo.observe(document.body, { childList: true, subtree: true, characterData: true });
}
