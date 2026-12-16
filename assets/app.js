/* ==========================================================================
   Axel Loosme - Chassis v2 Interactive Engine (ES2024+ Native Web Components)
   Zero framework bloat: Custom Elements, 60fps CAD Canvas, Native <dialog>,
   Architectural Mega-Menu, Command Palette (Cmd/Ctrl+K) & Theme Sync.
   ========================================================================== */

const THEME_KEY = 'axel_chassis_theme';
const EMAIL = 'axel.sarassamit@gmail.com';
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ICONS = {
  search: '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  sun: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
  moon: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
  menu: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  x: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  chevDown: '<svg class="w-3.5 h-3.5 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="m6 9 6 6 6-6"/></svg>',
  chevLeft: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="m15 18-6-6 6-6"/></svg>',
  chevRight: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="m9 18 6-6-6-6"/></svg>',
  arrowRight: '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
  arrowUpRight: '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  server: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/><path d="M7 7h.01M7 17h.01"/></svg>',
  globe: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  cloud: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M17.5 19H9a5 5 0 1 1 .9-9.9A6 6 0 0 1 21 12.5 4.5 4.5 0 0 1 17.5 19Z"/></svg>',
  cable: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/><path d="M10 7h5a2 2 0 0 1 2 2v5"/></svg>',
  code: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>',
  smartphone: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 18h.01"/></svg>',
  image: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="1"/><circle cx="9" cy="10" r="1.5"/><path d="m21 16-5-5-8 8"/></svg>',
  terminal: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m4 17 6-5-6-5M12 19h8"/></svg>'
};

const SITE_PAGES = [
  { title: 'Portfolio Overview & Live CAD Stage', sub: 'Main Landing Page', url: 'index.html', tag: 'HOME' },
  { title: 'Sweet Communication Infrastructure', sub: 'Proxmox VE · FreeIPA · WireGuard · 77 Endpoints', url: 'sweet-infrastructure.html', tag: 'CASE' },
  { title: 'New Wave Group Infrastructure & Site IT', sub: 'Jamf Pro MacOps · ~500 Macs · VMware · Hotel & Arena', url: 'new-wave-infrastructure.html', tag: 'CASE' },
  { title: 'Microsoft 365 & SharePoint Migration', sub: '12-Person Team · ~30 Subsidiaries · AD to Entra ID', url: 'microsoft365-migration.html', tag: 'CASE' },
  { title: 'Racks, Cabling, Control4 & Handover', sub: 'LOBIC & New Wave · Fluke / SignalTEK · NetBox', url: 'physical-infrastructure.html', tag: 'CASE' },
  { title: 'TZClock Android Widget (GitHub)', sub: '4×2 World Clock · NOAA Weather · Solar Sky Phases', url: 'https://github.com/axelsarassamit/tzclock-widget', tag: 'GIT' },
  { title: 'Atomator CLI & Android App (GitHub)', sub: '60+ Parallel SSH Scripts · Flutter Fleet Companion', url: 'https://github.com/axelsarassamit/atomator', tag: 'GIT' },
  { title: 'PathMove, PathOps & PathAssure', sub: 'React/TS · Content Contract · RBAC & Firestore Tx', url: 'product-engineering.html', tag: 'LAB' },
  { title: 'RideDeck 3-App Screenshot Gallery', sub: 'RideDeck · Yamaha Edition · Dash (33 Captures + Repos)', url: 'ridedeck-gallery.html', tag: 'LAB' },
  { title: 'Pictalune Windows Photo Uploader', sub: 'PySide6 · Google Photos · SHA-256 Verification', url: 'pictalune/index.html', tag: 'APP' },
  { title: 'Calculus Pro: AMA/MER 26 Engine (GitHub)', sub: 'Vite · React 19 · TS · Tailwind v4 · 5 Trench Modules · Excel Auditor & CAD SVG', url: 'https://github.com/axelsarassamit/calculus', tag: 'GIT' },
  { title: 'Applied AI, Coding Agents & Local SLMs', sub: 'Gemini/OpenAI API · Antigravity/Codex/Claude Code · Ollama · AIOps', url: 'index.html#ai', tag: 'AI' },
  { title: 'Full Integrated Resume (1996 to 2026)', sub: 'Career Timeline · Core Skills Matrix · Print / PDF', url: 'resume.html', tag: 'CV' },
  { title: 'TryHackMe & Certifications (17)', sub: 'SEC0 · SEC1 · SAL1 · SAL2 · AI Security · Defending Azure · SOC L1/L2 · BEC C1 · TOEIC 880', url: 'resume.html#certifications', tag: 'CERTS' },
  { title: 'Build Gallery (21 Field & App Photos)', sub: 'Rack & Cabling · Control4 · Apps · Press Clippings', url: 'lab.html#gallery', tag: 'MEDIA' },
  { title: 'GitHub & Software Lab (12 Builds)', sub: 'TZClock · Atomator · RideDeck · PathOne · Calculus Pro', url: 'lab.html', tag: 'LAB' },
  { title: 'ECHOCLOUD: Original Music & Lyrics', sub: '7 Original Tracks · On-Page Player + Flow Music Album', url: 'lab.html#music', tag: 'MUSIC' },
  { title: 'Endorsements & Direct Contact', sub: 'Thomas Nord · Virpi Andersson · Direct Email', url: 'index.html#endorsements', tag: 'INFO' }
];

/* ==========================================================================
   Theme Management (Default: Obsidian Dark; Optional: Brushed Titanium Light)
   ========================================================================== */

export function isLightMode() {
  return document.documentElement.classList.contains('light');
}

export function setLightMode(light) {
  document.documentElement.classList.toggle('light', light);
  try {
    localStorage.setItem(THEME_KEY, light ? 'light' : 'dark');
  } catch {}
  document.querySelectorAll('[data-theme-icon]').forEach((slot) => {
    slot.innerHTML = light ? ICONS.moon : ICONS.sun;
  });
  window.dispatchEvent(new CustomEvent('al:themechange', { detail: { light } }));
}

export function showToast(msg) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'hidden fixed bottom-5 right-5 z-50 px-4 py-2.5 bg-red-brand font-mono text-xs uppercase tracking-wider shadow-lg';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add('hidden'), 2400);
}

export function copyText(str, msg = 'Copied to clipboard') {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(str).then(() => showToast(msg)).catch(() => fallbackCopy(str, msg));
  } else {
    fallbackCopy(str, msg);
  }
}

function fallbackCopy(str, msg) {
  const ta = document.createElement('textarea');
  ta.value = str;
  ta.style.cssText = 'position:fixed;opacity:0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(msg);
  } catch {
    showToast('Copy failed');
  }
  ta.remove();
}

function getBangkokTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Bangkok',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(new Date());
  } catch {
    return 'GMT+7';
  }
}

/* ==========================================================================
   Shared Native <dialog> Modals (Contact, Command Palette, Lightbox)
   ========================================================================== */

let lbItems = [];
let lbIdx = 0;

function ensureDialogs() {
  if (document.getElementById('alContactDialog')) return;

  const host = document.createElement('div');
  host.innerHTML = `
    <!-- Contact Native Dialog -->
    <dialog id="alContactDialog" class="cad-dialog w-full max-w-md">
      <div class="p-6 space-y-5">
        <div class="flex items-start justify-between gap-4">
          <div>
            <div class="font-mono text-[11px] uppercase tracking-[0.14em] text-gold">Direct Contact // GMT+7</div>
            <h3 class="font-display text-2xl font-bold mt-1">Rikard Axel Loosme</h3>
          </div>
          <button type="button" data-close-dialog class="w-8 h-8 border border-line bg-elevated flex items-center justify-center text-muted hover:text-ink transition" aria-label="Close contact dialog">
            ${ICONS.x}
          </button>
        </div>

        <p class="text-xs text-muted leading-relaxed">
          I'm open to IT Manager, Infrastructure Manager, Head of IT, and hands-on Senior Systems or AI Automation roles in Bangkok, APAC, and Sweden. Write to me directly if you want to talk through a role or project.
        </p>

        <div class="p-3.5 bg-elevated border border-line flex items-center justify-between gap-2">
          <span class="font-mono text-xs sm:text-sm break-all">${EMAIL}</span>
          <button type="button" id="alCopyEmailDialog" class="px-3 py-1.5 bg-red-brand font-mono text-[11px] uppercase tracking-wider font-semibold shrink-0 hover:opacity-90 transition">Copy</button>
        </div>

        <div class="grid grid-cols-2 gap-2.5 text-xs font-mono uppercase tracking-wider">
          <a href="mailto:${EMAIL}" class="flex items-center justify-center gap-2 py-2.5 border border-line hover:border-(--red) transition">Mail App ${ICONS.arrowUpRight}</a>
          <a href="https://mail.google.com/mail/?view=cm&to=${EMAIL}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 py-2.5 border border-line hover:border-(--red) transition">Gmail ${ICONS.arrowUpRight}</a>
          <a href="https://www.linkedin.com/in/rikardloosme/" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 py-2.5 border border-line hover:border-(--red) transition">LinkedIn ${ICONS.arrowUpRight}</a>
          <a href="https://github.com/axelsarassamit" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 py-2.5 border border-line hover:border-(--red) transition">GitHub ${ICONS.arrowUpRight}</a>
        </div>
      </div>
    </dialog>

    <!-- Command Palette Native Dialog (Cmd/Ctrl + K) -->
    <dialog id="alSearchDialog" class="cad-dialog w-full max-w-xl" style="margin-top: 10vh;">
      <div class="flex items-center gap-3 px-4 py-3.5 border-b border-line">
        <span class="text-muted">${ICONS.search}</span>
        <input id="alSearchInput" type="text" autocomplete="off" placeholder="Jump to Proxmox, Jamf, M365, Control4, TZClock, Atomator, RideDeck" class="w-full bg-transparent text-sm text-ink placeholder:text-dim focus:outline-none" />
        <button type="button" data-close-dialog class="font-mono text-[10px] uppercase tracking-widest px-2 py-1 border border-line text-muted hover:text-ink">ESC</button>
      </div>
      <div id="alSearchResults" class="max-h-96 overflow-y-auto divide-y divide-(--line)"></div>
      <div class="px-4 py-2.5 border-t border-line bg-elevated flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-muted">
        <span>Navigate all pages &amp; sections</span>
        <span class="whitespace-nowrap">⌘K / Ctrl+K</span>
      </div>
    </dialog>

    <!-- Carbon Image Lightbox Native Dialog -->
    <dialog id="alLightboxDialog" class="cad-dialog w-full max-w-5xl" style="background:#080a0f;color:#f6f5f0;">
      <div class="flex items-center justify-between gap-4 px-4 py-3 border-b border-white/12">
        <div class="min-w-0">
          <div id="alLbCat" class="font-mono text-[10px] uppercase tracking-[0.14em] text-[#dfb044]"></div>
          <h3 id="alLbTitle" class="font-display font-bold text-sm sm:text-base text-[#f6f5f0] truncate"></h3>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button type="button" id="alLbPrev" aria-label="Previous image" class="w-8 h-8 border border-white/15 bg-white/5 hover:bg-[#e11d24] hover:border-[#e11d24] flex items-center justify-center transition">${ICONS.chevLeft}</button>
          <button type="button" id="alLbNext" aria-label="Next image" class="w-8 h-8 border border-white/15 bg-white/5 hover:bg-[#e11d24] hover:border-[#e11d24] flex items-center justify-center transition">${ICONS.chevRight}</button>
          <button type="button" data-close-dialog aria-label="Close image viewer" class="w-8 h-8 border border-white/15 bg-white/5 hover:bg-[#e11d24] hover:border-[#e11d24] flex items-center justify-center transition">${ICONS.x}</button>
        </div>
      </div>
      <div class="bg-black flex items-center justify-center p-2 sm:p-4" style="min-height: 260px;">
        <img id="alLbImg" src="" alt="" class="max-h-[70vh] max-w-full object-contain" />
      </div>
      <div id="alLbCaption" class="px-4 py-3 text-xs font-mono text-[#aeb6c4] border-t border-white/12"></div>
    </dialog>
  `;
  document.body.appendChild(host);

  document.querySelectorAll('dialog.cad-dialog').forEach((dlg) => {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close();
    });
    dlg.querySelectorAll('[data-close-dialog]').forEach((btn) =>
      btn.addEventListener('click', () => dlg.close())
    );
  });

  document.getElementById('alCopyEmailDialog')?.addEventListener('click', () => copyText(EMAIL, 'Email copied'));

  // Search wiring
  const searchDlg = document.getElementById('alSearchDialog');
  const searchInput = document.getElementById('alSearchInput');
  const searchResults = document.getElementById('alSearchResults');

  const getSearchCorpus = () => {
    const localSections = Array.from(document.querySelectorAll('section[id]')).map((sec) => {
      const h = sec.querySelector('h2, h1');
      return {
        title: h ? h.textContent.trim() : sec.id,
        sub: 'Section on this page',
        url: '#' + sec.id,
        tag: 'SECTION'
      };
    });
    return [...localSections, ...SITE_PAGES];
  };

  const renderHits = (q) => {
    const term = (q || '').trim().toLowerCase();
    const corpus = getSearchCorpus();
    const hits = term
      ? corpus.filter((item) => (item.title + ' ' + item.sub + ' ' + item.tag).toLowerCase().includes(term)).slice(0, 10)
      : corpus.slice(0, 8);

    if (!hits.length) {
      searchResults.innerHTML = `<div class="p-4 font-mono text-xs text-muted">No matching pages or sections for "${term}"</div>`;
      return;
    }

    searchResults.innerHTML = hits
      .map(
        (h) => `
      <a href="${h.url}" ${h.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="flex items-center justify-between gap-3 px-4 py-3 hover:bg-elevated transition">
        <div class="min-w-0">
          <div class="text-sm font-medium text-ink truncate">${h.title}</div>
          <div class="font-mono text-[11px] text-muted truncate">${h.sub}</div>
        </div>
        <span class="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 border border-line text-gold shrink-0">${h.tag}</span>
      </a>`
      )
      .join('');

    searchResults.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => searchDlg.close())
    );
  };

  searchInput?.addEventListener('input', (e) => renderHits(e.target.value));

  // Lightbox controls
  document.getElementById('alLbPrev')?.addEventListener('click', () => showLightboxIndex(lbIdx - 1));
  document.getElementById('alLbNext')?.addEventListener('click', () => showLightboxIndex(lbIdx + 1));

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    }
    const lbDlg = document.getElementById('alLightboxDialog');
    if (lbDlg?.open) {
      if (e.key === 'ArrowLeft') showLightboxIndex(lbIdx - 1);
      if (e.key === 'ArrowRight') showLightboxIndex(lbIdx + 1);
    }
  });

  window.ALPortfolio = {
    openContact,
    openSearch,
    openLightbox,
    copyText,
    showToast
  };

  function openSearch() {
    searchInput.value = '';
    renderHits('');
    if (!searchDlg.open) searchDlg.showModal();
    searchInput.focus();
  }
}

export function openContact() {
  ensureDialogs();
  const dlg = document.getElementById('alContactDialog');
  if (dlg && !dlg.open) dlg.showModal();
}

export function openSearch() {
  ensureDialogs();
  window.ALPortfolio.openSearch();
}

function showLightboxIndex(idx) {
  if (!lbItems.length) return;
  lbIdx = (idx + lbItems.length) % lbItems.length;
  const item = lbItems[lbIdx];
  document.getElementById('alLbCat').textContent = `${item.cat} // ${lbIdx + 1} OF ${lbItems.length}`;
  document.getElementById('alLbTitle').textContent = item.title;
  const img = document.getElementById('alLbImg');
  img.src = item.src;
  img.alt = item.title;
  document.getElementById('alLbCaption').textContent = item.caption || item.title;
}

export function openLightbox(items, idx = 0) {
  ensureDialogs();
  lbItems = items;
  showLightboxIndex(idx);
  const dlg = document.getElementById('alLightboxDialog');
  if (dlg && !dlg.open) dlg.showModal();
}

/* ==========================================================================
   <al-site-header> - Architectural Header + Full-Width Mega-Menus
   ========================================================================== */

class ALSiteHeader extends HTMLElement {
  connectedCallback() {
    const current = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const isHome = current === '' || current === 'index.html';
    const homeHref = (hash) => (isHome ? hash : `index.html${hash}`);

    this.innerHTML = `
      <header class="site-header sticky top-0 z-40 no-print">
        <div class="cad-page">
          <div class="max-w-[1392px] mx-auto px-4 sm:px-0 h-14 sm:h-[72px] flex items-center justify-between gap-3 sm:gap-4">
            <a href="${isHome ? '#top' : 'index.html'}" class="flex items-center gap-2.5 sm:gap-3 shrink-0 group">
              <span class="w-8 h-8 rounded-[2px] bg-red-brand font-mono text-xs font-bold flex items-center justify-center tracking-tighter">AL</span>
              <div class="leading-tight">
                <div class="font-display font-bold text-sm sm:text-[15px] tracking-tight text-ink">AXEL LOOSME</div>
                <div class="hidden sm:block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Infrastructure &amp; Operations</div>
              </div>
            </a>

            <nav aria-label="Main navigation" class="hidden lg:flex items-center gap-1 text-[13px] font-medium text-muted">
              <button type="button" data-mega-trigger="cases" aria-expanded="false" class="mega-trigger inline-flex items-center gap-1.5 px-3.5 py-2 hover:text-ink transition">
                <span>Case Studies</span>
                ${ICONS.chevDown}
              </button>
              <button type="button" data-mega-trigger="lab" aria-expanded="false" class="mega-trigger inline-flex items-center gap-1.5 px-3.5 py-2 hover:text-ink transition">
                <span>Software Lab</span>
                ${ICONS.chevDown}
              </button>
              <a href="${homeHref('#ai')}" class="px-3.5 py-2 hover:text-ink transition">Applied AI</a>
              <a href="lab.html" class="px-3.5 py-2 hover:text-ink transition">Lab &amp; Gallery</a>
              <a href="resume.html" class="px-3.5 py-2 hover:text-ink transition">Resume &amp; Certs</a>
              <a href="${homeHref('#endorsements')}" class="px-3.5 py-2 hover:text-ink transition">Endorsements</a>
            </nav>

            <div class="flex items-center gap-2">
              <button type="button" data-open-search aria-label="Search site" class="inline-flex items-center gap-2 h-9 px-3 border border-line bg-surface text-xs font-mono text-muted hover:border-(--line-strong) hover:text-ink transition">
                ${ICONS.search}
                <span class="hidden sm:inline">Search</span>
                <kbd class="hidden md:inline text-[10px] text-dim border border-line px-1">⌘K</kbd>
              </button>
              <button type="button" data-theme-toggle aria-label="Toggle dark and light mode" class="w-9 h-9 border border-line bg-surface flex items-center justify-center text-muted hover:border-(--line-strong) hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-(--teal) transition">
                <span data-theme-icon>${isLightMode() ? ICONS.moon : ICONS.sun}</span>
              </button>
              <button type="button" data-open-contact class="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 bg-(--cta-bg) text-(--cta-ink) text-xs font-semibold tracking-wide rounded-[2px] hover:opacity-90 transition">
                <span>Contact</span>
                <span class="font-mono text-sm leading-none">+</span>
              </button>
              <button type="button" data-mobile-toggle aria-label="Toggle navigation menu" class="lg:hidden w-9 h-9 border border-line bg-surface flex items-center justify-center text-ink">
                ${ICONS.menu}
              </button>
            </div>
          </div>
        </div>

        <!-- Architectural Mega-Menu: Case Studies -->
        <div data-mega-panel="cases" class="hidden border-t border-line bg-canvas/98 backdrop-blur-xl">
          <div class="cad-page">
            <div class="cad-frame grid lg:grid-cols-12">
              <div class="lg:col-span-8 p-6 sm:p-8 grid sm:grid-cols-2 gap-4">
                <div class="sm:col-span-2 font-mono text-[10px] uppercase tracking-[0.16em] text-dim mb-1">Production Infrastructure Deep-Dives</div>
                <a href="sweet-infrastructure.html" class="group flex items-start gap-3.5 p-3.5 border border-line bg-surface hover:border-(--red) transition">
                  <span class="w-9 h-9 border border-line bg-elevated flex items-center justify-center text-red-brand shrink-0">${ICONS.server}</span>
                  <div>
                    <div class="font-display font-bold text-sm text-ink group-hover:text-red-brand transition">Sweet Communication</div>
                    <div class="text-xs text-muted mt-0.5">77 endpoints across Bangkok &amp; Hua Hin on 2x Proxmox VE hosts + FreeIPA &amp; WireGuard.</div>
                  </div>
                </a>
                <a href="new-wave-infrastructure.html" class="group flex items-start gap-3.5 p-3.5 border border-line bg-surface hover:border-(--red) transition">
                  <span class="w-9 h-9 border border-line bg-elevated flex items-center justify-center text-red-brand shrink-0">${ICONS.globe}</span>
                  <div>
                    <div class="font-display font-bold text-sm text-ink group-hover:text-red-brand transition">New Wave Group &amp; Site IT</div>
                    <div class="text-xs text-muted mt-0.5">Jamf Pro MacOps (~500 Macs), VMware DC, Kosta Hotel reopening &amp; CRAFT Arena.</div>
                  </div>
                </a>
                <a href="microsoft365-migration.html" class="group flex items-start gap-3.5 p-3.5 border border-line bg-surface hover:border-(--red) transition">
                  <span class="w-9 h-9 border border-line bg-elevated flex items-center justify-center text-gold shrink-0">${ICONS.cloud}</span>
                  <div>
                    <div class="font-display font-bold text-sm text-ink group-hover:text-red-brand transition">Microsoft 365 Migration</div>
                    <div class="text-xs text-muted mt-0.5">12-person project team moving legacy file servers &amp; AD into SharePoint &amp; Entra ID.</div>
                  </div>
                </a>
                <a href="physical-infrastructure.html" class="group flex items-start gap-3.5 p-3.5 border border-line bg-surface hover:border-(--red) transition">
                  <span class="w-9 h-9 border border-line bg-elevated flex items-center justify-center text-gold shrink-0">${ICONS.cable}</span>
                  <div>
                    <div class="font-display font-bold text-sm text-ink group-hover:text-red-brand transition">Racks, Cabling &amp; Control4</div>
                    <div class="text-xs text-muted mt-0.5">LOBIC &amp; New Wave site plans, Fluke/SignalTEK testing, Control4 &amp; NetBox records.</div>
                  </div>
                </a>
              </div>
              <div class="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-line flex flex-col justify-between">
                <a href="${homeHref('#systems')}" class="group p-6 sm:p-8 flex-1 flex flex-col justify-between bg-surface hover:bg-elevated transition">
                  <div>
                    <span class="eyebrow-box text-gold">Track Record</span>
                    <div class="font-display font-bold text-lg text-ink mt-3">All Production Case Studies</div>
                    <p class="text-xs text-muted mt-1.5 leading-relaxed">Real infrastructure, migration, and cabling work from 1996 to 2026, with clear scope and handover notes.</p>
                  </div>
                  <div class="inline-flex items-center gap-1.5 font-mono text-xs text-red-brand mt-5">
                    <span>Explore Overview</span>${ICONS.arrowRight}
                  </div>
                </a>
                <div class="cad-hatch"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Architectural Mega-Menu: Software Lab -->
        <div data-mega-panel="lab" class="hidden border-t border-line bg-canvas/98 backdrop-blur-xl">
          <div class="cad-page">
            <div class="cad-frame grid lg:grid-cols-12">
              <div class="lg:col-span-8 p-6 sm:p-8 grid sm:grid-cols-2 gap-4">
                <div class="sm:col-span-2 font-mono text-[10px] uppercase tracking-[0.16em] text-dim mb-1">Public GitHub Repositories &amp; Personal Builds</div>
                <a href="https://github.com/axelsarassamit/tzclock-widget" target="_blank" rel="noopener noreferrer" class="group flex items-start gap-3.5 p-3.5 border border-line bg-surface hover:border-(--red) transition">
                  <span class="w-9 h-9 border border-line bg-elevated flex items-center justify-center text-red-brand shrink-0">${ICONS.smartphone}</span>
                  <div>
                    <div class="font-display font-bold text-sm text-ink group-hover:text-red-brand transition">TZClock Android Widget ↗</div>
                    <div class="text-xs text-muted mt-0.5">Native 4×2 world clock widget with NOAA aviation weather, solar sky phases &amp; photo themes.</div>
                  </div>
                </a>
                <a href="https://github.com/axelsarassamit/atomator" target="_blank" rel="noopener noreferrer" class="group flex items-start gap-3.5 p-3.5 border border-line bg-surface hover:border-(--red) transition">
                  <span class="w-9 h-9 border border-line bg-elevated flex items-center justify-center text-red-brand shrink-0">${ICONS.terminal}</span>
                  <div>
                    <div class="font-display font-bold text-sm text-ink group-hover:text-red-brand transition">Atomator CLI &amp; Android ↗</div>
                    <div class="text-xs text-muted mt-0.5">60+ parallel SSH fleet scripts + direct Flutter Android app with zero cloud middleman.</div>
                  </div>
                </a>
                <a href="ridedeck-gallery.html" class="group flex items-start gap-3.5 p-3.5 border border-line bg-surface hover:border-(--red) transition">
                  <span class="w-9 h-9 border border-line bg-elevated flex items-center justify-center text-gold shrink-0">${ICONS.globe}</span>
                  <div>
                    <div class="font-display font-bold text-sm text-ink group-hover:text-red-brand transition">RideDeck 3-App Suite</div>
                    <div class="text-xs text-muted mt-0.5">RideDeck, Yamaha Edition &amp; Dash (3 public repos + 33 Light/Dark screenshots).</div>
                  </div>
                </a>
                <a href="product-engineering.html" class="group flex items-start gap-3.5 p-3.5 border border-line bg-surface hover:border-(--red) transition">
                  <span class="w-9 h-9 border border-line bg-elevated flex items-center justify-center text-gold shrink-0">${ICONS.code}</span>
                  <div>
                    <div class="font-display font-bold text-sm text-ink group-hover:text-red-brand transition">PathOne, Pictalune &amp; Calculus Pro</div>
                    <div class="text-xs text-muted mt-0.5">React 19/TS AMA/MER 26 trench engine &amp; Excel auditor, Firestore RBAC transactions, and PySide6 sync.</div>
                  </div>
                </a>
              </div>
              <div class="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-line flex flex-col justify-between">
                <a href="lab.html" class="group p-6 sm:p-8 flex-1 flex flex-col justify-between bg-surface hover:bg-elevated transition">
                  <div>
                    <span class="eyebrow-box text-red-brand">Full Lab &amp; Gallery</span>
                    <div class="font-display font-bold text-lg text-ink mt-3">Explore All 12 Builds</div>
                    <p class="text-xs text-muted mt-1.5 leading-relaxed">Python, Bash, Flutter/Dart, React/TypeScript, Android CI/CD, and 21 real-world build photos.</p>
                  </div>
                  <div class="inline-flex items-center gap-1.5 font-mono text-xs text-gold mt-5">
                    <span>Open Software Lab</span>${ICONS.arrowRight}
                  </div>
                </a>
                <div class="cad-hatch"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Mobile Drawer -->
        <div data-mobile-drawer class="hidden lg:hidden border-t border-line bg-surface px-4 py-4 space-y-4">
          <div class="space-y-2">
            <div class="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">Navigate</div>
            <div class="grid grid-cols-2 gap-2 text-xs font-mono uppercase tracking-wider">
              <a href="${homeHref('#systems')}" class="py-2.5 px-3 border border-line bg-elevated text-ink">Case Studies</a>
              <a href="${homeHref('#ai')}" class="py-2.5 px-3 border border-line bg-elevated text-gold font-semibold">Applied AI</a>
              <a href="resume.html" class="py-2.5 px-3 border border-line bg-elevated text-ink">Resume &amp; Certs</a>
              <a href="resume.html#certifications" class="py-2.5 px-3 border border-line bg-elevated text-ink">TryHackMe (10)</a>
              <a href="lab.html" class="py-2.5 px-3 border border-line bg-elevated text-ink">GitHub Lab</a>
              <a href="lab.html#gallery" class="py-2.5 px-3 border border-line bg-elevated text-ink">Build Gallery</a>
            </div>
          </div>
          <div class="space-y-2">
            <div class="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">Deep-Dives</div>
            <div class="grid grid-cols-2 gap-2 text-xs font-mono uppercase tracking-wider">
              <a href="sweet-infrastructure.html" class="py-2.5 px-3 border border-line text-muted">Sweet Infra</a>
              <a href="new-wave-infrastructure.html" class="py-2.5 px-3 border border-line text-muted">New Wave IT</a>
              <a href="microsoft365-migration.html" class="py-2.5 px-3 border border-line text-muted">M365 Migration</a>
              <a href="physical-infrastructure.html" class="py-2.5 px-3 border border-line text-muted">Racks &amp; Cabling</a>
              <a href="product-engineering.html" class="py-2.5 px-3 border border-line text-muted">PathOne Suite</a>
              <a href="ridedeck-gallery.html" class="py-2.5 px-3 border border-line text-muted">RideDeck</a>
            </div>
          </div>
          <button type="button" data-open-contact class="w-full py-2.5 px-3 bg-red-brand font-mono text-xs uppercase tracking-wider font-semibold">Contact Axel +</button>
        </div>
      </header>
    `;

    // Wire triggers
    const triggers = this.querySelectorAll('[data-mega-trigger]');
    const panels = this.querySelectorAll('[data-mega-panel]');
    const closeMega = () => {
      panels.forEach((p) => p.classList.add('hidden'));
      triggers.forEach((t) => {
        t.setAttribute('aria-expanded', 'false');
        t.classList.remove('bg-elevated', 'text-ink');
        t.querySelector('svg')?.classList.remove('rotate-180');
      });
    };

    triggers.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = btn.dataset.megaTrigger;
        const panel = this.querySelector(`[data-mega-panel="${key}"]`);
        const isOpen = !panel.classList.contains('hidden');
        closeMega();
        if (!isOpen) {
          panel.classList.remove('hidden');
          btn.setAttribute('aria-expanded', 'true');
          btn.classList.add('bg-elevated', 'text-ink');
          btn.querySelector('svg')?.classList.add('rotate-180');
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!this.contains(e.target)) closeMega();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMega();
    });

    const mobileDrawer = this.querySelector('[data-mobile-drawer]');
    this.querySelector('[data-mobile-toggle]')?.addEventListener('click', () => {
      mobileDrawer.classList.toggle('hidden');
    });
    mobileDrawer?.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => mobileDrawer.classList.add('hidden'))
    );

    this.querySelector('[data-theme-toggle]')?.addEventListener('click', () => setLightMode(!isLightMode()));
    this.querySelector('[data-open-search]')?.addEventListener('click', () => openSearch());
    this.querySelectorAll('[data-open-contact]').forEach((b) =>
      b.addEventListener('click', () => {
        mobileDrawer?.classList.add('hidden');
        closeMega();
        openContact();
      })
    );
  }
}

/* ==========================================================================
   <al-ascii-watermark> - Interactive Cropped ASCII / Dot-Matrix Footer Brand
   ========================================================================== */

class ALAsciiWatermark extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<canvas class="block w-full h-[110px] sm:h-[150px] lg:h-[180px]" aria-hidden="true"></canvas>`;
    const canvas = this.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const text = this.getAttribute('text') || 'AXEL LOOSME';
    let mouseX = -9999;
    let mouseY = -9999;
    let cells = [];

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, Math.floor(rect.width));
      const h = Math.max(100, Math.floor(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Rasterize typography onto offscreen canvas
      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const octx = off.getContext('2d');
      const fontSize = Math.min(w * 0.145, h * 0.92);
      octx.fillStyle = '#fff';
      octx.font = `700 ${fontSize}px "Space Grotesk", sans-serif`;
      octx.textBaseline = 'alphabetic';
      octx.textAlign = 'center';
      octx.fillText(text, w / 2, h * 0.86);

      const img = octx.getImageData(0, 0, w, h).data;
      const step = w < 640 ? 6 : 8;
      const chars = ['·', ':', '=', '+', 'x', '#'];
      cells = [];
      for (let y = 2; y < h; y += step) {
        for (let x = 2; x < w; x += step) {
          const alpha = img[(y * w + x) * 4 + 3];
          if (alpha > 45) {
            const c = chars[Math.min(chars.length - 1, Math.floor((alpha / 255) * chars.length))];
            cells.push({ x, y, c, base: 0.18 + (alpha / 255) * 0.34 });
          }
        }
      }
      draw();
    };

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const light = isLightMode();
      ctx.font = `600 ${w < 640 ? 6 : 7.5}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const dx = cell.x - mouseX;
        const dy = cell.y - mouseY;
        const dist = Math.hypot(dx, dy);
        if (dist < 110) {
          const boost = 1 - dist / 110;
          ctx.fillStyle = dist < 55
            ? `rgba(225, 29, 36, ${0.55 + boost * 0.45})`
            : `rgba(95, 170, 181, ${0.42 + boost * 0.50})`;
        } else {
          ctx.fillStyle = light
            ? `rgba(11, 27, 50, ${cell.base * 0.65})`
            : `rgba(245, 242, 235, ${cell.base})`;
        }
        ctx.fillText(cell.c, cell.x, cell.y);
      }
    };

    canvas.addEventListener('mousemove', (e) => {
      const r = canvas.getBoundingClientRect();
      mouseX = e.clientX - r.left;
      mouseY = e.clientY - r.top;
      draw();
    });
    canvas.addEventListener('mouseleave', () => {
      mouseX = -9999;
      mouseY = -9999;
      draw();
    });

    window.addEventListener('resize', buildGrid);
    window.addEventListener('al:themechange', draw);
    if (document.fonts?.ready) {
      document.fonts.ready.then(buildGrid);
    } else {
      buildGrid();
    }
  }
}

/* ==========================================================================
   <al-site-footer> - Concentric-Rail CTA Chamber + Architectural Footer
   ========================================================================== */

class ALSiteFooter extends HTMLElement {
  connectedCallback() {
    const showCta = this.getAttribute('data-cta') !== 'false';
    const current = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const linkCls = (href) =>
      href.toLowerCase() === current ? 'text-red-brand font-semibold' : 'text-muted hover:text-ink transition';

    this.innerHTML = `
      <div class="cad-page no-print">
        <div class="cad-frame">
          ${
            showCta
              ? `
          <div class="cad-hatch"></div>
          <section class="cad-rule concentric-cta py-14 sm:py-24 px-4 sm:px-6 text-center">
            <div class="max-w-2xl mx-auto space-y-6 relative z-10">
              <div class="eyebrow-box mx-auto text-gold">Next Role or Project // GMT+7</div>
              <h2 class="font-display text-3xl sm:text-5xl lg:text-[56px] font-bold leading-[1.04] tracking-tight text-ink">
                Lead from real experience.
              </h2>
              <p class="text-sm sm:text-base text-muted max-w-lg mx-auto leading-relaxed">
                I'm looking for my next IT Manager, Infrastructure Manager, Head of IT, or hands-on Senior Systems / AI Automation role in Bangkok, APAC, or Sweden.
              </p>
              <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button type="button" data-open-contact class="btn-primary">
                  <span>Contact Axel</span>
                  <span class="font-mono">+</span>
                </button>
                <a href="https://github.com/axelsarassamit" target="_blank" rel="noopener noreferrer" class="btn-ghost">
                  <span>GitHub Profile</span>
                  ${ICONS.arrowUpRight}
                </a>
              </div>
            </div>
          </section>`
              : ''
          }

          <footer class="cad-rule bg-surface">
            <div class="grid lg:grid-cols-12 gap-8 sm:gap-10 p-5 sm:p-10 lg:p-12">
              <div class="lg:col-span-5 flex flex-col justify-between gap-6">
                <div class="space-y-4">
                  <div class="flex items-center gap-2.5">
                    <span class="w-7 h-7 rounded-[2px] bg-red-brand font-mono text-[11px] font-bold flex items-center justify-center">AL</span>
                    <span class="font-display font-bold text-base tracking-tight">AXEL LOOSME</span>
                  </div>
                  <p class="font-display text-xl sm:text-2xl font-bold leading-snug max-w-sm">
                    No shortcuts.<br /><span class="text-red-brand">Fix the root cause.</span>
                  </p>
                  <button type="button" data-open-contact class="btn-primary text-xs py-2.5 px-4">
                    <span>Direct Contact</span>
                    <span class="font-mono">+</span>
                  </button>
                </div>
                <div class="font-mono text-[11px] text-dim">
                  © 2026 Rikard Axel Loosme. Built with Tailwind CSS v4 &amp; native Web Components.
                </div>
              </div>

              <div class="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
                <div class="space-y-3">
                  <div class="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">Infrastructure</div>
                  <ul class="space-y-2.5">
                    <li><a href="sweet-infrastructure.html" class="${linkCls('sweet-infrastructure.html')}">Sweet Infra</a></li>
                    <li><a href="new-wave-infrastructure.html" class="${linkCls('new-wave-infrastructure.html')}">New Wave IT</a></li>
                    <li><a href="microsoft365-migration.html" class="${linkCls('microsoft365-migration.html')}">M365 Migration</a></li>
                    <li><a href="physical-infrastructure.html" class="${linkCls('physical-infrastructure.html')}">Racks &amp; Cabling</a></li>
                  </ul>
                </div>
                <div class="space-y-3">
                  <div class="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">Software &amp; Lab</div>
                  <ul class="space-y-2.5">
                    <li><a href="https://github.com/axelsarassamit/tzclock-widget" target="_blank" rel="noopener noreferrer" class="text-muted hover:text-ink transition">TZClock Widget ↗</a></li>
                    <li><a href="https://github.com/axelsarassamit/atomator" target="_blank" rel="noopener noreferrer" class="text-muted hover:text-ink transition">Atomator CLI ↗</a></li>
                    <li><a href="ridedeck-gallery.html" class="${linkCls('ridedeck-gallery.html')}">RideDeck Gallery</a></li>
                    <li><a href="product-engineering.html" class="${linkCls('product-engineering.html')}">PathOne Suite</a></li>
                    <li><a href="pictalune/index.html" class="${linkCls('pictalune/index.html')}">Pictalune App</a></li>
                    <li><a href="lab.html#music" class="text-muted hover:text-ink transition">ECHOCLOUD Music</a></li>
                  </ul>
                </div>
                <div class="space-y-3">
                  <div class="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">Portfolio</div>
                  <ul class="space-y-2.5">
                    <li><a href="index.html" class="${linkCls('index.html')}">Overview</a></li>
                    <li><a href="index.html#ai" class="text-muted hover:text-ink transition">Applied AI</a></li>
                    <li><a href="lab.html" class="${linkCls('lab.html')}">Lab &amp; Gallery</a></li>
                    <li><a href="resume.html" class="${linkCls('resume.html')}">Resume &amp; Certs</a></li>
                    <li><a href="index.html#endorsements" class="text-muted hover:text-ink transition">Endorsements</a></li>
                  </ul>
                </div>
              </div>
            </div>

            <!-- Utility Bar -->
            <div class="border-t border-line px-4 sm:px-10 py-4 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-muted">
              <div class="flex items-center gap-2.5">
                <span class="status-dot"></span>
                <span>Available Immediately · Bangkok <span data-bkk-clock>GMT+7</span></span>
              </div>
              <div class="flex items-center gap-2">
                <a href="https://www.linkedin.com/in/rikardloosme/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="w-9 h-9 border border-line bg-elevated flex items-center justify-center font-bold text-ink hover:border-(--red) transition">in</a>
                <a href="https://github.com/axelsarassamit" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="w-9 h-9 border border-line bg-elevated flex items-center justify-center font-bold text-ink hover:border-(--red) transition">GH</a>
              </div>
            </div>

            <!-- Iconic Cropped ASCII Watermark -->
            <div class="border-t border-line overflow-hidden bg-canvas">
              <al-ascii-watermark text="AXEL LOOSME"></al-ascii-watermark>
            </div>
          </footer>
        </div>
      </div>
    `;

    this.querySelectorAll('[data-open-contact]').forEach((b) => b.addEventListener('click', openContact));

    const updateClock = () => {
      const t = getBangkokTime();
      this.querySelectorAll('[data-bkk-clock]').forEach((el) => {
        el.textContent = `GMT+7 (${t})`;
      });
    };
    updateClock();
    setInterval(updateClock, 30000);
  }
}

/* ==========================================================================
   <al-hero-canvas> - Subtle 60fps Dot-Matrix Blueprint Telemetry Field
   ========================================================================== */

class ALHeroCanvas extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<canvas class="block w-full h-full" aria-hidden="true"></canvas>`;
    const canvas = this.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    let raf = 0;
    let mx = -999;
    let my = -999;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, r.width * dpr);
      canvas.height = Math.max(1, r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const gap = 26;
      const time = t * 0.0007;

      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const wave = Math.sin(x * 0.012 + time) * Math.cos(y * 0.012 - time * 0.8);
          const dist = Math.hypot(x - mx, y - my);
          let alpha = 0.08 + (wave + 1) * 0.06;
          let color = `rgba(246, 245, 240, ${alpha})`;

          if (dist < 130) {
            const k = 1 - dist / 130;
            color = `rgba(95, 170, 181, ${0.28 + k * 0.62})`;
          } else if (wave > 0.88) {
            color = `rgba(223, 176, 68, 0.34)`;
          } else if (wave < -0.92) {
            color = `rgba(225, 29, 36, 0.36)`;
          }

          ctx.fillStyle = color;
          ctx.fillRect(x, y, 1.5, 1.5);
        }
      }

      if (!REDUCED_MOTION) {
        raf = requestAnimationFrame(draw);
      }
    };

    const parent = this.parentElement || this;
    parent.addEventListener('mousemove', (e) => {
      const r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    });
    parent.addEventListener('mouseleave', () => {
      mx = -999;
      my = -999;
    });

    window.addEventListener('resize', resize);
    resize();
    draw(0);
    this._cleanup = () => cancelAnimationFrame(raf);
  }

  disconnectedCallback() {
    this._cleanup?.();
  }
}

/* ==========================================================================
   <al-cad-stage> - Interactive 60fps 3-Mode Wireframe & Telemetry Canvas
   Mode 0: Virtualization & Compute (3D Wireframe Rack Aisle + Scale Gauge)
   Mode 1: Multi-Site Networks & Cabling (Live WireGuard/Site Topology)
   Mode 2: MacOps, Endpoints & AI Automation (3D Dotted Fleet Sphere)
   ========================================================================== */

class ALCadStage extends HTMLElement {
  connectedCallback() {
    this.mode = 0;
    this.targetGauge = 77;
    this.curGauge = 77;

    this.innerHTML = `
      <div class="relative w-full h-[280px] sm:h-[440px] lg:h-[520px] bg-[#070d17] border border-line overflow-hidden">
        <canvas class="block w-full h-full"></canvas>
        <div class="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between gap-2 pointer-events-none font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.14em]">
          <span data-stage-label class="px-2 sm:px-2.5 py-1 bg-black/75 border border-white/15 text-[#dfb044] truncate">01 // VIRTUALIZATION &amp; COMPUTE</span>
          <span class="hidden sm:flex px-2.5 py-1 bg-black/75 border border-white/15 text-[#98a0ae] items-center gap-1.5 shrink-0">
            <span class="status-dot"></span><span>TELEMETRY ACTIVE</span>
          </span>
        </div>
        <div data-stage-footer class="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none font-mono text-[9px] sm:text-[11px] text-[#aeb6c4]">
          <span class="truncate">2x PROXMOX VE · VMWARE vSPHERE · FREEIPA</span>
          <span class="hidden sm:inline text-[#ff3b42]">SCALE: 77 → 5,000+ USERS</span>
        </div>
      </div>
    `;

    const canvas = this.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const labelEl = this.querySelector('[data-stage-label]');
    const footerEl = this.querySelector('[data-stage-footer]');
    let raf = 0;

    const META = [
      {
        label: '01 // VIRTUALIZATION & BARE METAL',
        left: '2x PROXMOX VE · VMWARE vSPHERE · DELL POWEREDGE',
        right: 'UPTIME-FIRST ARCHITECTURE',
        gaugeVal: 77,
        gaugeUnit: 'NODES'
      },
      {
        label: '02 // MULTI-SITE NETWORKS & CABLING',
        left: 'WIREGUARD VPN · PALO ALTO · ARUBA / MERAKI · NETBOX',
        right: 'BKK ↔ HUA HIN ↔ SWEDEN',
        gaugeVal: 99.9,
        gaugeUnit: 'LINK'
      },
      {
        label: '03 // MACOPS, ENDPOINTS & AI AUTOMATION',
        left: 'JAMF PRO ABM · INTUNE · ANSIBLE · ATOMATOR SLM',
        right: '~500 MACS · ZERO-TOUCH',
        gaugeVal: 500,
        gaugeUnit: 'MACS'
      }
    ];

    this.setMode = (idx) => {
      this.mode = idx;
      const m = META[idx] || META[0];
      labelEl.textContent = m.label;
      footerEl.innerHTML = `<span class="truncate">${m.left}</span><span class="hidden sm:inline text-[#ff3b42]">${m.right}</span>`;
      this.targetGauge = m.gaugeVal;
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, r.width * dpr);
      canvas.height = Math.max(1, r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawRackCorridor = (w, h, t) => {
      // Subtle CAD grid
      ctx.strokeStyle = 'rgba(255,255,255,0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 32) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 32) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Perspective wireframe server rack corridor (OneQode-inspired CAD craft)
      const vx = w * 0.32;
      const vy = h * 0.52;
      const racks = 12;
      for (let i = 0; i < racks; i++) {
        const depth = ((i / racks) + (t * 0.00006)) % 1;
        const p = Math.pow(depth, 1.85);
        const x1 = vx + (w * 0.66) * p;
        const rackW = 14 + 58 * p;
        const topY = vy - (h * 0.44) * p - 14;
        const botY = vy + (h * 0.42) * p + 14;
        const alpha = 0.08 + p * 0.52;

        ctx.strokeStyle = `rgba(246,245,240,${alpha})`;
        ctx.lineWidth = 1;
        ctx.strokeRect(x1, topY, rackW, botY - topY);

        // Internal server U-blades
        const blades = 10;
        for (let b = 1; b < blades; b++) {
          const by = topY + ((botY - topY) * b) / blades;
          ctx.beginPath();
          ctx.moveTo(x1 + 3, by);
          ctx.lineTo(x1 + rackW - 3, by);
          ctx.strokeStyle = `rgba(255,255,255,${alpha * 0.45})`;
          ctx.stroke();

          if ((i + b) % 4 === 0 && p > 0.25) {
            ctx.fillStyle = b % 3 === 0
              ? `rgba(95,170,181,${alpha})`
              : b % 2 === 0
                ? `rgba(225,29,36,${alpha})`
                : `rgba(223,176,68,${alpha * 0.85})`;
            ctx.fillRect(x1 + 5, by - 3, 3, 2);
          }
        }
      }

      // Calibrated Left Telemetry Gauge
      const compact = w < 480;
      const gx = compact ? 20 : Math.max(36, w * 0.09);
      const gy1 = h * 0.24;
      const gy2 = h * 0.76;
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath(); ctx.moveTo(gx, gy1); ctx.lineTo(gx, gy2); ctx.stroke();

      for (let k = 0; k <= 10; k++) {
        const ty = gy1 + ((gy2 - gy1) * k) / 10;
        ctx.beginPath();
        ctx.moveTo(gx, ty);
        ctx.lineTo(gx + (k % 5 === 0 ? 12 : 6), ty);
        ctx.stroke();
      }

      const osc = 0.5 + 0.5 * Math.sin(t * 0.0012);
      const needleY = gy2 - (gy2 - gy1) * (0.28 + osc * 0.54);
      ctx.strokeStyle = '#e11d24';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(gx - 6, needleY); ctx.lineTo(gx + (compact ? 16 : 22), needleY); ctx.stroke();

      ctx.fillStyle = '#f6f5f0';
      ctx.font = compact ? '700 20px "Space Grotesk", sans-serif' : '700 26px "Space Grotesk", sans-serif';
      const dynamicVal = Math.round(61 + osc * 16);
      ctx.fillText(`${dynamicVal}`, gx + (compact ? 22 : 30), needleY + 7);
      ctx.fillStyle = '#dfb044';
      ctx.font = compact ? '500 9px "JetBrains Mono", monospace' : '500 10px "JetBrains Mono", monospace';
      ctx.fillText(compact ? 'NODES' : 'LIVE ENDPOINTS', gx + (compact ? 52 : 70), needleY + 6);
    };

    const drawNetworkTopology = (w, h, t) => {
      const compact = w < 480;
      // Subtle isometric floor grid
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(w * 0.5 + i * 44, h * 0.18);
        ctx.lineTo(w * 0.5 + i * 74, h * 0.85);
        ctx.stroke();
      }
      for (let j = 0; j < 7; j++) {
        const y = h * 0.22 + j * (h * 0.1);
        ctx.beginPath(); ctx.moveTo(w * 0.08, y); ctx.lineTo(w * 0.92, y); ctx.stroke();
      }

      const nodes = compact
        ? [
            { x: w * 0.26, y: h * 0.30, label: 'BANGKOK CORE', sub: '61 CLIENTS · PROXMOX', accent: '#e11d24' },
            { x: w * 0.74, y: h * 0.30, label: 'WIREGUARD VPN', sub: 'TUNNEL · VLANS', accent: '#dfb044' },
            { x: w * 0.26, y: h * 0.64, label: 'HUA HIN EDGE', sub: '16 CLIENTS · FAILOVER', accent: '#22c55e' },
            { x: w * 0.74, y: h * 0.64, label: 'SWEDEN / EU IT', sub: '5,000+ USERS', accent: '#f6f5f0' }
          ]
        : [
            { x: w * 0.22, y: h * 0.54, label: 'BANGKOK CORE', sub: '61 CLIENTS · 2x PROXMOX', accent: '#e11d24' },
            { x: w * 0.50, y: h * 0.34, label: 'WIREGUARD VPN', sub: 'ENCRYPTED TUNNEL · VLANS', accent: '#dfb044' },
            { x: w * 0.77, y: h * 0.56, label: 'HUA HIN EDGE', sub: '16 CLIENTS · IPA FAILOVER', accent: '#22c55e' },
            { x: w * 0.50, y: h * 0.72, label: 'SWEDEN / EU IT', sub: '5,000+ USERS · PALO ALTO', accent: '#f6f5f0' }
          ];

      const edges = [[0, 1], [1, 2], [0, 2], [0, 3], [1, 3], [2, 3]];
      edges.forEach(([a, b], idx) => {
        const na = nodes[a];
        const nb = nodes[b];
        ctx.strokeStyle = idx < 2 ? 'rgba(225,29,36,0.45)' : 'rgba(255,255,255,0.18)';
        ctx.lineWidth = idx < 2 ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.stroke();

        // Moving packet dot
        const prog = ((t * 0.00045) + idx * 0.23) % 1;
        const px = na.x + (nb.x - na.x) * prog;
        const py = na.y + (nb.y - na.y) * prog;
        ctx.fillStyle = idx % 2 === 0 ? '#ff3b42' : '#dfb044';
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      const bw = compact ? Math.min(144, Math.floor(w * 0.44)) : 152;
      const bh = compact ? 34 : 38;
      nodes.forEach((n) => {
        ctx.fillStyle = '#0c0e13';
        ctx.strokeStyle = n.accent;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, compact ? 5.5 : 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Frosted tag box
        const bx = Math.min(w - bw - 10, Math.max(10, n.x - bw / 2));
        const by = n.y + (compact ? 10 : 14);
        ctx.fillStyle = 'rgba(10, 12, 18, 0.86)';
        ctx.strokeStyle = 'rgba(255,255,255,0.18)';
        ctx.lineWidth = 1;
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeRect(bx, by, bw, bh);

        ctx.fillStyle = '#f6f5f0';
        ctx.font = compact ? '600 9px "JetBrains Mono", monospace' : '600 10px "JetBrains Mono", monospace';
        ctx.fillText(n.label, bx + 7, by + (compact ? 14 : 15));
        ctx.fillStyle = '#98a0ae';
        ctx.font = compact ? '400 8px "JetBrains Mono", monospace' : '400 9px "JetBrains Mono", monospace';
        ctx.fillText(n.sub, bx + 7, by + (compact ? 26 : 29));
      });
    };

    const drawFleetGlobe = (w, h, t) => {
      const compact = w < 480;
      const cx = w * 0.5;
      const cy = h * 0.52;
      const R = Math.min(w, h) * (compact ? 0.27 : 0.34);
      const rot = t * 0.00035;

      // Dotted 3D sphere representing global MacOps + Atomator fleet
      const latSteps = 14;
      const lonSteps = 28;
      for (let i = 1; i < latSteps; i++) {
        const phi = (Math.PI * i) / latSteps;
        for (let j = 0; j < lonSteps; j++) {
          const theta = (Math.PI * 2 * j) / lonSteps + rot;
          const x = R * Math.sin(phi) * Math.cos(theta);
          const y = R * Math.cos(phi);
          const z = R * Math.sin(phi) * Math.sin(theta);
          if (z > -R * 0.2) {
            const scale = (z + R) / (2 * R);
            ctx.fillStyle =
              (i + j) % 19 === 0
                ? `rgba(225,29,36,${0.45 + scale * 0.55})`
                : (i + j) % 11 === 0
                  ? `rgba(95,170,181,${0.35 + scale * 0.55})`
                  : `rgba(245,242,235,${0.12 + scale * 0.55})`;
            ctx.beginPath();
            ctx.arc(cx + x, cy + y, 1.1 + scale * 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Orbital ring
      ctx.strokeStyle = 'rgba(223,176,68,0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 1.28, R * 0.36, -0.25, 0, Math.PI * 2);
      ctx.stroke();

      // Frosted Hub Labels
      const hubW = compact ? 116 : 132;
      const hubs = compact
        ? [
            { x: 12, y: 46, name: 'SWEDEN // KOSTA', val: '~500 MACS' },
            { x: w - hubW - 12, y: 46, name: 'BENELUX // EU', val: '30 MIGRATIONS' },
            { x: (w - hubW) / 2, y: h - 72, name: 'BANGKOK // GMT+7', val: 'ATOMATOR SLM' }
          ]
        : [
            { x: cx - R * 1.15, y: cy - R * 0.45, name: 'SWEDEN // KOSTA', val: '~500 MACS' },
            { x: cx + R * 0.55, y: cy + R * 0.32, name: 'BANGKOK // GMT+7', val: 'ATOMATOR SLM' },
            { x: cx + R * 0.45, y: cy - R * 0.62, name: 'BENELUX // EU', val: '30 MIGRATIONS' }
          ];
      hubs.forEach((hub) => {
        const bx = Math.min(w - hubW - 12, Math.max(12, hub.x));
        const by = Math.min(h - 72, Math.max(46, hub.y));
        ctx.fillStyle = 'rgba(10, 12, 18, 0.84)';
        ctx.strokeStyle = 'rgba(255,255,255,0.18)';
        ctx.fillRect(bx, by, hubW, 34);
        ctx.strokeRect(bx, by, hubW, 34);
        ctx.fillStyle = '#dfb044';
        ctx.font = compact ? '600 8px "JetBrains Mono", monospace' : '600 9px "JetBrains Mono", monospace';
        ctx.fillText(hub.name, bx + 7, by + 13);
        ctx.fillStyle = '#f6f5f0';
        ctx.font = compact ? '500 9px "JetBrains Mono", monospace' : '500 10px "JetBrains Mono", monospace';
        ctx.fillText(hub.val, bx + 7, by + 26);
      });
    };

    const tick = (t) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      if (this.mode === 0) drawRackCorridor(w, h, t);
      else if (this.mode === 1) drawNetworkTopology(w, h, t);
      else drawFleetGlobe(w, h, t);

      if (!REDUCED_MOTION) {
        raf = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('resize', resize);
    resize();
    tick(0);
    this._cleanup = () => cancelAnimationFrame(raf);
  }

  disconnectedCallback() {
    this._cleanup?.();
  }
}

/* ==========================================================================
   Register Custom Elements & Auto-Wire Subpage Lightbox / TOC Scroll Spy
   ========================================================================== */

if (!customElements.get('al-site-header')) customElements.define('al-site-header', ALSiteHeader);
if (!customElements.get('al-ascii-watermark')) customElements.define('al-ascii-watermark', ALAsciiWatermark);
if (!customElements.get('al-site-footer')) customElements.define('al-site-footer', ALSiteFooter);
if (!customElements.get('al-hero-canvas')) customElements.define('al-hero-canvas', ALHeroCanvas);
if (!customElements.get('al-cad-stage')) customElements.define('al-cad-stage', ALCadStage);

document.addEventListener('DOMContentLoaded', () => {
  ensureDialogs();

  // Auto-bind .tech-figure images on technical subpages to the native <dialog> lightbox
  const figs = Array.from(document.querySelectorAll('.tech-figure img'));
  if (figs.length) {
    const items = figs.map((img) => {
      const fig = img.closest('figure');
      const sec = img.closest('section');
      return {
        src: img.getAttribute('src'),
        title: img.alt || 'Technical Figure',
        caption: fig?.querySelector('figcaption')?.textContent?.trim() || img.alt || '',
        cat: sec?.querySelector('h2')?.textContent?.trim() || document.title
      };
    });

    figs.forEach((img, idx) => {
      const a = img.closest('a');
      if (a) {
        a.addEventListener('click', (e) => {
          e.preventDefault();
          openLightbox(items, idx);
        });
      } else {
        img.addEventListener('click', () => openLightbox(items, idx));
      }
    });
  }

  // TOC Scroll Spy
  const tocLinks = Array.from(document.querySelectorAll('.toc-link'));
  const sections = tocLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (tocLinks.length && sections.length && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = '#' + entry.target.id;
            tocLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
          }
        });
      },
      { rootMargin: '-20% 0px -65% 0px' }
    );
    sections.forEach((s) => obs.observe(s));
  }
});
