/* ==========================================================================
   Axel Loosme — Shared Portfolio Shell, Theme Sync, Search, Contact & Lightbox
   Used across all technical subpages to match index.html 1:1.
   ========================================================================== */

(function () {
  const THEME_KEY = 'axel_titanium_theme';
  const SITE_INDEX = [
    { title: 'Portfolio Overview & Interactive Blueprint', sub: 'Main Landing Page', url: 'index.html' },
    { title: 'Sweet Communication Multi-Site Infrastructure', sub: 'Proxmox VE · FreeIPA · WireGuard · Zabbix', url: 'sweet-infrastructure.html' },
    { title: 'New Wave Group Infrastructure & Site IT', sub: 'Jamf Pro MacOps · VMware · Kosta Hotel & CRAFT Arena', url: 'new-wave-infrastructure.html' },
    { title: 'Microsoft 365 & SharePoint Migration', sub: '12-person team · ~30 subsidiaries · AD to Entra ID', url: 'microsoft365-migration.html' },
    { title: 'Racks, Cabling, Control4 & Handover', sub: 'LOBIC & New Wave · Fluke / SignalTEK · NetBox', url: 'physical-infrastructure.html' },
    { title: 'PathMove, PathOps & PathAssure Engineering', sub: 'React/TS · Content Contract · RBAC & Firestore Tx', url: 'product-engineering.html' },
    { title: 'RideDeck 3-App Screenshot Gallery', sub: 'RideDeck · Yamaha Edition · Dash (Light & Dark)', url: 'ridedeck-gallery.html' },
    { title: 'Pictalune Windows Photo Uploader', sub: 'PySide6 · Google Photos · SHA-256 Verification', url: 'pictalune/index.html' },
    { title: 'Full Integrated Resume (1996 to 2026)', sub: 'Career Timeline · Skills Matrix · Print/PDF', url: 'index.html#resume' },
    { title: 'Personal Software & Hardware Lab', sub: 'Atomator · RideDeck · PathOne · Axel AI Writer · Calculus', url: 'index.html#software' },
    { title: 'Portfolio Build Gallery', sub: 'Rack & Cabling · Control4 · Apps · Press Clippings', url: 'index.html#gallery' },
    { title: 'LinkedIn Endorsements & Direct Contact', sub: 'Thomas Nord · Virpi Andersson · Contact Axel', url: 'index.html#endorsements' }
  ];

  function getSavedDark() {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch (e) {
      return false;
    }
  }

  function applyTheme(isDark) {
    document.documentElement.classList.toggle('dark', isDark);
    const icon = document.getElementById('themeIcon');
    if (icon) icon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
    if (window.lucide) window.lucide.createIcons();
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch (e) {}
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add('hidden'), 2200);
  }

  function copyStr(str, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(() => showToast(msg)).catch(() => fallbackCopy(str, msg));
    } else {
      fallbackCopy(str, msg);
    }
  }

  function fallbackCopy(str, msg) {
    const ta = document.createElement('textarea');
    ta.value = str;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(msg);
    } catch (e) {
      showToast('Copy failed');
    }
    document.body.removeChild(ta);
  }

  function updateBkkClock() {
    const el = document.getElementById('bkkTime');
    if (!el) return;
    try {
      const t = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Bangkok',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date());
      el.textContent = `GMT+7 (${t})`;
    } catch (e) {}
  }

  function renderSubpageChrome() {
    const headerHost = document.getElementById('sharedHeader');
    const footerHost = document.getElementById('sharedFooter');
    const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    if (headerHost) {
      const activeClass = (match) =>
        match ? 'text-[var(--ink)] font-semibold' : 'hover:text-[var(--ink)] transition';

      const isCaseStudy = [
        'sweet-infrastructure.html',
        'new-wave-infrastructure.html',
        'microsoft365-migration.html',
        'physical-infrastructure.html'
      ].includes(currentPage);

      const isSoftware = ['product-engineering.html', 'ridedeck-gallery.html'].includes(currentPage);

      headerHost.innerHTML = `
        <header class="site-header sticky top-0 z-40 border-b hairline no-print">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <a href="index.html" class="flex items-center gap-3">
              <span class="w-8 h-8 rounded bg-red-brand font-mono text-xs font-bold flex items-center justify-center tracking-tighter shadow-sm">AL</span>
              <div class="leading-tight">
                <div class="font-display font-bold text-sm sm:text-base tracking-tight">AXEL LOOSME</div>
                <div class="font-mono text-[10px] uppercase tracking-widest text-muted">Infrastructure &amp; Operations</div>
              </div>
            </a>

            <nav aria-label="Main navigation" class="hidden md:flex items-center gap-6 text-sm font-medium text-muted">
              <a href="index.html#systems" class="${activeClass(isCaseStudy)}">Case Studies</a>
              <a href="index.html#gallery" class="hover:text-[var(--ink)] transition">Build Gallery</a>
              <a href="index.html#resume" class="hover:text-[var(--ink)] transition">Full Resume</a>
              <a href="index.html#software" class="${activeClass(isSoftware)}">Software Lab</a>
              <a href="index.html#endorsements" class="hover:text-[var(--ink)] transition">Endorsements</a>
            </nav>

            <div class="flex items-center gap-2">
              <button id="searchBtn" type="button" aria-label="Search site" class="inline-flex items-center gap-2 px-3 py-1.5 rounded border hairline bg-card text-xs font-mono text-muted hover:border-[#e11d24] transition">
                <i data-lucide="search" class="w-3.5 h-3.5"></i>
                <span class="hidden sm:inline">Search</span>
              </button>
              <button id="themeBtn" type="button" aria-label="Toggle light and dark theme" class="w-9 h-9 rounded border hairline bg-card flex items-center justify-center text-muted hover:border-[#e11d24] hover:text-[var(--ink)] transition">
                <i id="themeIcon" data-lucide="moon" class="w-4 h-4"></i>
              </button>
              <button id="contactTopBtn" type="button" class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded bg-red-brand text-xs font-semibold tracking-wide hover:opacity-90 transition">
                <span>Contact</span>
                <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
              </button>
              <button id="menuBtn" type="button" aria-label="Open menu" class="md:hidden w-9 h-9 rounded border hairline bg-card flex items-center justify-center">
                <i data-lucide="menu" class="w-4 h-4"></i>
              </button>
            </div>
          </div>

          <div id="mobileNav" class="hidden md:hidden border-t hairline bg-card px-4 py-3">
            <div class="flex flex-col gap-2 text-sm font-medium">
              <a href="index.html" class="mobile-link py-1.5">Portfolio Home</a>
              <a href="index.html#systems" class="mobile-link py-1.5">Case Studies</a>
              <a href="index.html#gallery" class="mobile-link py-1.5">Build Gallery</a>
              <a href="index.html#resume" class="mobile-link py-1.5">Full Resume</a>
              <a href="index.html#software" class="mobile-link py-1.5">Software Lab</a>
              <a href="index.html#endorsements" class="mobile-link py-1.5">Endorsements</a>
              <button id="contactMobBtn" type="button" class="mt-1 py-2 px-3 rounded bg-red-brand text-left font-semibold">Contact Axel</button>
            </div>
          </div>
        </header>
      `;
    }

    if (footerHost) {
      const fLink = (href, label) => {
        const isCurrent = href.toLowerCase() === currentPage;
        return `<a href="${href}" class="${isCurrent ? 'text-red-brand font-semibold' : 'hover:text-[var(--ink)] transition'}">${label}</a>`;
      };

      footerHost.innerHTML = `
        <section class="max-w-7xl mx-auto px-4 sm:px-6 pb-12 pt-4 space-y-10 no-print">
          <div class="p-7 sm:p-9 rounded-lg bg-[#181b22] text-[#f3efe6] border border-[#272b35] red-rule-top flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div class="max-w-xl space-y-2">
              <div class="font-mono text-xs uppercase tracking-widest text-[#d49b2a]">Next Role or Project</div>
              <h2 class="font-display text-2xl sm:text-3xl font-bold tracking-tight">Lead from real experience.</h2>
              <p class="text-sm text-[#9da4b0]">
                Open to IT Manager, IT Infrastructure Manager, Head of IT, and Senior Systems / AI Automation roles in Bangkok/APAC and Sweden.
              </p>
            </div>
            <div class="flex flex-wrap gap-3">
              <button id="contactFooterBtn" type="button" class="inline-flex items-center gap-2 px-5 py-3 rounded bg-red-brand text-sm font-bold hover:opacity-90 transition">
                <i data-lucide="mail" class="w-4 h-4"></i>
                <span>Contact Axel</span>
              </button>
              <a href="index.html" class="inline-flex items-center gap-2 px-5 py-3 rounded border border-[#323846] text-[#f3efe6] text-sm font-semibold hover:border-[#e11d24] transition">
                <i data-lucide="arrow-left" class="w-4 h-4"></i>
                <span>Full Portfolio</span>
              </a>
            </div>
          </div>

          <footer class="pt-6 border-t hairline flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-muted">
            <div>Rikard Axel Loosme | Bangkok, Thailand | <span id="bkkTime">GMT+7</span></div>
            <div class="flex flex-wrap items-center gap-4">
              ${fLink('index.html', 'Home')}
              ${fLink('sweet-infrastructure.html', 'Sweet Infra')}
              ${fLink('new-wave-infrastructure.html', 'New Wave')}
              ${fLink('microsoft365-migration.html', 'M365')}
              ${fLink('physical-infrastructure.html', 'Rack Photos')}
              ${fLink('product-engineering.html', 'PathOne')}
              ${fLink('ridedeck-gallery.html', 'RideDeck')}
              ${fLink('pictalune/index.html', 'Pictalune')}
              <a href="https://www.linkedin.com/in/rikardloosme/" target="_blank" rel="noopener noreferrer" class="hover:text-[var(--ink)] transition">LinkedIn</a>
              <a href="https://github.com/axelsarassamit" target="_blank" rel="noopener noreferrer" class="hover:text-[var(--ink)] transition">GitHub</a>
            </div>
          </footer>
        </section>

        <!-- Shared Contact Modal -->
        <div id="contactModal" class="hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div class="w-full max-w-md rounded-lg bg-card border hairline red-rule-top shadow-2xl p-6 space-y-5">
            <div class="flex items-center justify-between">
              <div>
                <div class="font-mono text-[11px] uppercase tracking-widest text-gold">Direct Contact</div>
                <h3 class="font-display text-2xl font-bold mt-0.5">Rikard Axel Loosme</h3>
              </div>
              <button id="closeContact" type="button" aria-label="Close contact modal" class="w-8 h-8 rounded bg-elevated flex items-center justify-center">
                <i data-lucide="x" class="w-4 h-4"></i>
              </button>
            </div>
            <div class="p-3.5 rounded bg-elevated border hairline flex items-center justify-between gap-2">
              <span class="font-mono text-xs sm:text-sm break-all">axel.sarassamit@gmail.com</span>
              <button id="copyEmailModal" type="button" class="px-3 py-1.5 rounded bg-red-brand text-xs font-semibold shrink-0">Copy</button>
            </div>
            <div class="grid grid-cols-2 gap-2.5 text-sm font-medium">
              <a href="mailto:axel.sarassamit@gmail.com" class="flex items-center justify-center gap-2 py-2.5 rounded border hairline hover:border-[#e11d24] transition"><i data-lucide="mail" class="w-4 h-4"></i><span>Mail App</span></a>
              <a href="https://mail.google.com/mail/?view=cm&to=axel.sarassamit@gmail.com" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 py-2.5 rounded border hairline hover:border-[#e11d24] transition"><i data-lucide="external-link" class="w-4 h-4"></i><span>Gmail</span></a>
              <a href="https://www.linkedin.com/in/rikardloosme/" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 py-2.5 rounded border hairline hover:border-[#e11d24] transition"><i data-lucide="linkedin" class="w-4 h-4"></i><span>LinkedIn</span></a>
              <a href="https://github.com/axelsarassamit" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 py-2.5 rounded border hairline hover:border-[#e11d24] transition"><i data-lucide="github" class="w-4 h-4"></i><span>GitHub</span></a>
            </div>
          </div>
        </div>

        <!-- Shared Search Modal -->
        <div id="searchModal" class="hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-start justify-center pt-20 p-4">
          <div class="w-full max-w-lg rounded-lg bg-card border hairline red-rule-top shadow-2xl overflow-hidden">
            <div class="flex items-center gap-3 px-4 py-3 border-b hairline">
              <i data-lucide="search" class="w-4 h-4 text-muted"></i>
              <input id="searchInput" type="text" placeholder="Jump to Proxmox, Jamf, M365, Control4, PathOne, RideDeck..." class="w-full bg-transparent text-sm focus:outline-none" />
              <button id="closeSearch" type="button" class="font-mono text-xs text-muted">ESC</button>
            </div>
            <div id="searchList" class="max-h-80 overflow-y-auto p-2.5 space-y-1"></div>
          </div>
        </div>

        <!-- Shared Image Lightbox Modal -->
        <div id="lightboxModal" class="hidden fixed inset-0 z-50 bg-black/90 backdrop-blur-xs flex items-center justify-center p-4">
          <div class="w-full max-w-5xl rounded-lg bg-[#181b22] border border-[#272b35] red-rule-top overflow-hidden shadow-2xl">
            <div class="flex items-center justify-between px-4 py-3 border-b border-[#222630]">
              <div>
                <span id="lbCat" class="font-mono text-[10px] uppercase tracking-widest text-[#d49b2a]"></span>
                <h3 id="lbTitle" class="font-display font-bold text-base sm:text-lg text-[#f3efe6]"></h3>
              </div>
              <div class="flex items-center gap-2">
                <button id="lbPrev" type="button" aria-label="Previous image" class="w-8 h-8 rounded bg-[#181b22] text-[#f3efe6] flex items-center justify-center hover:bg-[#e11d24] transition"><i data-lucide="chevron-left" class="w-4 h-4"></i></button>
                <button id="lbNext" type="button" aria-label="Next image" class="w-8 h-8 rounded bg-[#181b22] text-[#f3efe6] flex items-center justify-center hover:bg-[#e11d24] transition"><i data-lucide="chevron-right" class="w-4 h-4"></i></button>
                <button id="lbClose" type="button" aria-label="Close image viewer" class="w-8 h-8 rounded bg-[#181b22] text-[#f3efe6] flex items-center justify-center hover:bg-[#e11d24] transition"><i data-lucide="x" class="w-4 h-4"></i></button>
              </div>
            </div>
            <div class="bg-black flex items-center justify-center max-h-[72vh] overflow-hidden p-2">
              <img id="lbImg" src="" alt="" class="max-h-[68vh] max-w-full object-contain rounded" />
            </div>
            <div id="lbCaption" class="px-4 py-3 text-xs sm:text-sm font-mono text-[#c8cdd6] border-t border-[#222630]"></div>
          </div>
        </div>

        <div id="toast" class="hidden fixed bottom-5 right-5 z-50 px-4 py-2 rounded bg-red-brand font-mono text-xs shadow-lg"></div>
      `;
    }
  }

  function wireInteractions() {
    applyTheme(getSavedDark());
    updateBkkClock();
    setInterval(updateBkkClock, 30000);

    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        applyTheme(!document.documentElement.classList.contains('dark'));
      });
    }

    const mob = document.getElementById('mobileNav');
    const menuBtn = document.getElementById('menuBtn');
    if (menuBtn && mob) {
      menuBtn.addEventListener('click', () => mob.classList.toggle('hidden'));
      document.querySelectorAll('.mobile-link').forEach((a) =>
        a.addEventListener('click', () => mob.classList.add('hidden'))
      );
    }

    const cModal = document.getElementById('contactModal');
    if (cModal) {
      ['contactTopBtn', 'contactFooterBtn', 'contactMobBtn'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('click', () => {
            if (mob) mob.classList.add('hidden');
            cModal.classList.remove('hidden');
          });
        }
      });
      const closeContact = document.getElementById('closeContact');
      if (closeContact) closeContact.addEventListener('click', () => cModal.classList.add('hidden'));
      cModal.addEventListener('click', (e) => {
        if (e.target === cModal) cModal.classList.add('hidden');
      });
      const copyBtn = document.getElementById('copyEmailModal');
      if (copyBtn) copyBtn.addEventListener('click', () => copyStr('axel.sarassamit@gmail.com', 'Email copied'));
    }

    // Search Modal
    const sModal = document.getElementById('searchModal');
    const sInput = document.getElementById('searchInput');
    const sList = document.getElementById('searchList');
    if (sModal && sInput && sList) {
      const pageSections = Array.from(document.querySelectorAll('section[id]')).map((sec) => {
        const h2 = sec.querySelector('h2');
        return {
          title: h2 ? h2.textContent.trim() : sec.id,
          sub: 'On this page',
          url: '#' + sec.id
        };
      });
      const combined = [...pageSections, ...SITE_INDEX];

      function drawSearch(q) {
        const term = (q || '').trim().toLowerCase();
        const hits = term
          ? combined.filter((x) => (x.title + ' ' + x.sub).toLowerCase().includes(term)).slice(0, 9)
          : combined.slice(0, 7);
        if (!hits.length) {
          sList.innerHTML = `<div class="p-3 font-mono text-xs text-muted">No results for "${term}"</div>`;
          return;
        }
        sList.innerHTML = hits
          .map(
            (h) => `
          <a href="${h.url}" class="s-hit block w-full text-left px-3 py-2 rounded hover:bg-elevated flex items-center justify-between gap-2">
            <div>
              <div class="text-sm font-medium">${h.title}</div>
              <div class="font-mono text-[11px] text-muted">${h.sub}</div>
            </div>
            <span class="font-mono text-[10px] text-red-brand shrink-0">${h.url.startsWith('#') ? h.url : 'PAGE'}</span>
          </a>
        `
          )
          .join('');
        sList.querySelectorAll('.s-hit').forEach((a) =>
          a.addEventListener('click', () => sModal.classList.add('hidden'))
        );
      }

      const searchBtn = document.getElementById('searchBtn');
      if (searchBtn) {
        searchBtn.addEventListener('click', () => {
          sModal.classList.remove('hidden');
          sInput.value = '';
          drawSearch('');
          sInput.focus();
        });
      }
      const closeSearch = document.getElementById('closeSearch');
      if (closeSearch) closeSearch.addEventListener('click', () => sModal.classList.add('hidden'));
      sModal.addEventListener('click', (e) => {
        if (e.target === sModal) sModal.classList.add('hidden');
      });
      sInput.addEventListener('input', (e) => drawSearch(e.target.value));
    }

    // Lightbox for all .tech-figure images
    const lbModal = document.getElementById('lightboxModal');
    const figureImgs = Array.from(document.querySelectorAll('.tech-figure img'));
    let activeIdx = 0;

    function openLb(idx) {
      if (!lbModal || !figureImgs.length) return;
      activeIdx = (idx + figureImgs.length) % figureImgs.length;
      const img = figureImgs[activeIdx];
      const fig = img.closest('figure');
      const cap = fig && fig.querySelector('figcaption') ? fig.querySelector('figcaption').textContent.trim() : img.alt;
      const sec = img.closest('section');
      const secTitle = sec && sec.querySelector('h2') ? sec.querySelector('h2').textContent.trim() : document.title;
      document.getElementById('lbCat').textContent = `${secTitle} (${activeIdx + 1} / ${figureImgs.length})`;
      document.getElementById('lbTitle').textContent = img.alt || cap;
      document.getElementById('lbImg').src = img.getAttribute('src');
      document.getElementById('lbImg').alt = img.alt || cap;
      document.getElementById('lbCaption').textContent = cap;
      lbModal.classList.remove('hidden');
    }

    if (lbModal && figureImgs.length) {
      figureImgs.forEach((img, idx) => {
        const anchor = img.closest('a');
        if (anchor) {
          anchor.addEventListener('click', (e) => {
            e.preventDefault();
            openLb(idx);
          });
        } else {
          img.addEventListener('click', () => openLb(idx));
        }
      });
      document.getElementById('lbClose').addEventListener('click', () => lbModal.classList.add('hidden'));
      document.getElementById('lbPrev').addEventListener('click', () => openLb(activeIdx - 1));
      document.getElementById('lbNext').addEventListener('click', () => openLb(activeIdx + 1));
      lbModal.addEventListener('click', (e) => {
        if (e.target === lbModal) lbModal.classList.add('hidden');
      });
    }

    // Keyboard shortcuts (ESC closes modals; Left/Right navigate lightbox)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        [cModal, sModal, lbModal].forEach((m) => m && m.classList.add('hidden'));
      } else if (lbModal && !lbModal.classList.contains('hidden')) {
        if (e.key === 'ArrowLeft') openLb(activeIdx - 1);
        if (e.key === 'ArrowRight') openLb(activeIdx + 1);
      }
    });

    // Scroll spy for sticky Table of Contents
    const tocLinks = Array.from(document.querySelectorAll('.toc-link'));
    const sections = tocLinks
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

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

    if (window.lucide) window.lucide.createIcons();
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderSubpageChrome();
    wireInteractions();
  });
})();
