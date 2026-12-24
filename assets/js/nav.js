import { EMAIL, copyText, initTheme, isLightMode, toggleTheme } from './theme.js';
import { SUPPORTED_LOCALES, getLocale, getLocaleMeta, localizeHref, stripLocalePrefix, switchLocaleUrl, initRuntimeI18n } from './i18n.js?v=20261224c';
import { initCommandPalette, openCommandPalette } from './command-palette.js?v=20261224c';
import { initPortfolioAssistant, openPortfolioAssistant } from './portfolio-assistant.js?v=20261224c';

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ICONS = {
  search: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  sun: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`,
  moon: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  menu: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  x: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
  globe: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
  arrowUpRight: `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>`
};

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

function ensureContactDialog() {
  let dlg = document.getElementById('alContactDialog');
  if (dlg) return dlg;

  dlg = document.createElement('dialog');
  dlg.id = 'alContactDialog';
  dlg.className = 'cad-dialog w-full max-w-md';
  dlg.innerHTML = `
    <div class="p-6 space-y-5">
      <div class="flex items-start justify-between gap-4">
        <div>
          <div class="font-mono text-[11px] uppercase tracking-[0.14em] text-gold">Direct Contact // GMT+7</div>
          <h3 class="font-display text-2xl font-bold mt-1 text-ink">Rikard Axel Loosme</h3>
        </div>
        <button type="button" data-close-contact class="w-8 h-8 border border-line bg-elevated flex items-center justify-center text-muted hover:text-ink transition cursor-pointer" aria-label="Close contact dialog">
          ${ICONS.x}
        </button>
      </div>
      <p class="text-xs text-muted leading-relaxed">
        Open to IT Manager, Infrastructure Manager, Head of IT, and hands-on Senior Systems or AI Automation roles in Bangkok, APAC, and Sweden. Write directly to discuss a role or project.
      </p>
      <div class="p-3.5 bg-elevated border border-line flex items-center justify-between gap-2">
        <span class="font-mono text-xs sm:text-sm break-all text-ink">${EMAIL}</span>
        <button type="button" id="alCopyEmailDialog" class="px-3 py-1.5 bg-red-brand font-mono text-[11px] uppercase tracking-wider font-semibold shrink-0 hover:opacity-90 transition cursor-pointer">Copy</button>
      </div>
      <div class="grid grid-cols-2 gap-2.5 text-xs font-mono uppercase tracking-wider">
        <a href="mailto:${EMAIL}" class="flex items-center justify-center gap-2 py-2.5 border border-line text-ink hover:border-(--red) transition">Mail App ${ICONS.arrowUpRight}</a>
        <a href="https://mail.google.com/mail/?view=cm&to=${EMAIL}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 py-2.5 border border-line text-ink hover:border-(--red) transition">Gmail ${ICONS.arrowUpRight}</a>
        <a href="https://www.linkedin.com/in/rikardloosme/" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 py-2.5 border border-line text-ink hover:border-(--red) transition">LinkedIn ${ICONS.arrowUpRight}</a>
        <a href="https://github.com/axelsarassamit" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 py-2.5 border border-line text-ink hover:border-(--red) transition">GitHub ${ICONS.arrowUpRight}</a>
      </div>
    </div>
  `;
  document.body.appendChild(dlg);

  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.querySelector('[data-close-contact]')?.addEventListener('click', () => dlg.close());
  dlg.querySelector('#alCopyEmailDialog')?.addEventListener('click', () => copyText(EMAIL, 'Email copied'));
  return dlg;
}

export function openContact() {
  const dlg = ensureContactDialog();
  if (!dlg.open) dlg.showModal();
}

function getActiveSection() {
  const p = stripLocalePrefix(window.location.pathname).toLowerCase();
  if (p === '/' || p === '/index.html') return 'hub';
  if (
    p.startsWith('/infrastructure') ||
    p.includes('sweet-infrastructure') ||
    p.includes('new-wave-infrastructure') ||
    p.includes('microsoft365-migration') ||
    p.includes('physical-infrastructure')
  ) return 'infrastructure';
  if (
    p.startsWith('/engineering') ||
    p.includes('product-engineering') ||
    p.startsWith('/pictalune') ||
    p.startsWith('/pathmove') ||
    p.startsWith('/pathops') ||
    p.startsWith('/pathassure')
  ) return 'engineering';
  if (p.startsWith('/lab') || p.includes('ridedeck-gallery')) return 'lab';
  if (p.startsWith('/resume')) return 'resume';
  if (p.startsWith('/about')) return 'about';
  if (p.startsWith('/studio')) return 'studio';
  return '';
}

class ALSiteHeader extends HTMLElement {
  connectedCallback() {
    initTheme();
    initCommandPalette();
    initPortfolioAssistant();
    initRuntimeI18n();

    const activeLocale = getLocale();
    const localeMeta = getLocaleMeta(activeLocale);
    const active = getActiveSection();
    const navItems = [
      { id: 'hub', label: 'Overview', href: localizeHref('/') },
      { id: 'infrastructure', label: 'Infrastructure', href: localizeHref('/infrastructure/') },
      { id: 'engineering', label: 'Engineering', href: localizeHref('/engineering/') },
      { id: 'lab', label: 'GitHub Lab', href: localizeHref('/lab/') },
      { id: 'resume', label: 'Resume & CV', href: localizeHref('/resume/') },
      { id: 'about', label: 'About', href: localizeHref('/about/') }
    ];

    const langMenuHtml = SUPPORTED_LOCALES.map(
      (loc) =>
        `<a href="${switchLocaleUrl(loc.code)}" data-lang-link hreflang="${loc.code}" class="flex items-center justify-between gap-3 px-3 py-2 text-xs font-mono transition ${
          loc.code === activeLocale
            ? 'bg-elevated text-teal font-semibold'
            : 'text-ink hover:bg-elevated'
        }"><span>${loc.nativeLabel}</span><span class="text-[10px] text-dim">${loc.shortLabel}</span></a>`
    ).join('');

    const langDrawerHtml = SUPPORTED_LOCALES.map(
      (loc) =>
        `<a href="${switchLocaleUrl(loc.code)}" data-lang-link hreflang="${loc.code}" class="min-h-[40px] flex items-center justify-center px-1.5 border font-mono text-[11px] transition ${
          loc.code === activeLocale
            ? 'border-(--teal-bright) bg-elevated text-teal font-semibold'
            : 'border-line bg-elevated text-ink'
        }">${loc.shortLabel}</a>`
    ).join('');

    const navHtml = navItems
      .map(
        (item) =>
          `<a href="${item.href}" class="px-3.5 py-2 text-[13px] font-medium whitespace-nowrap transition ${
            active === item.id
              ? 'text-ink border-b-2 border-(--red) -mb-[2px]'
              : 'text-muted hover:text-ink'
          }">${item.label}</a>`
      )
      .join('');

    this.innerHTML = `
      <header class="site-header sticky top-0 z-40 no-print">
        <div class="cad-page">
          <div class="max-w-[1392px] mx-auto px-4 sm:px-0 h-14 sm:h-[72px] flex items-center justify-between gap-3 sm:gap-4">
            <a href="${localizeHref('/')}" class="flex items-center gap-2.5 sm:gap-3 shrink-0 group">
              <span class="w-8 h-8 rounded-[2px] bg-red-brand font-mono text-xs font-bold flex items-center justify-center tracking-tighter">AL</span>
              <div class="leading-tight">
                <div class="font-display font-bold text-sm sm:text-[15px] tracking-tight text-ink">AXEL LOOSME</div>
                <div class="hidden sm:block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Infrastructure &amp; Operations</div>
              </div>
            </a>

            <nav aria-label="Main navigation" class="hidden lg:flex items-center gap-1">
              ${navHtml}
            </nav>

            <div class="flex items-center gap-2 shrink-0">
              <button type="button" data-open-search class="inline-flex items-center justify-center gap-2 min-w-[40px] h-10 sm:h-9 px-2.5 sm:px-3 border border-line bg-surface hover:border-(--teal-bright) text-xs font-mono text-muted hover:text-ink transition cursor-pointer" aria-label="Open command palette">
                ${ICONS.search}
                <span class="hidden sm:inline">Search</span>
                <kbd class="hidden md:inline text-[10px] px-1 py-0.5 border border-line text-dim">⌘K</kbd>
              </button>

              <div class="relative" data-lang-wrap>
                <button type="button" data-lang-toggle aria-expanded="false" aria-haspopup="menu" class="inline-flex items-center justify-center gap-1.5 h-10 sm:h-9 px-2 sm:px-2.5 border border-line bg-surface hover:border-(--teal-bright) text-xs font-mono text-muted hover:text-ink transition cursor-pointer" aria-label="Change language">
                  ${ICONS.globe}
                  <span class="text-[11px] font-semibold text-ink">${localeMeta.shortLabel}</span>
                </button>
                <div data-lang-menu role="menu" class="hidden absolute right-0 top-full mt-1.5 min-w-[152px] border border-line bg-surface shadow-xl z-50 divide-y divide-(--line)" data-i18n-skip>
                  ${langMenuHtml}
                </div>
              </div>

              <button type="button" data-theme-toggle class="w-10 h-10 sm:w-9 sm:h-9 border border-line bg-surface hover:border-(--teal-bright) flex items-center justify-center text-muted hover:text-ink transition cursor-pointer" aria-label="Toggle Light and Dark theme" title="Toggle Obsidian Dark / Paper Cream Light">
                <span data-theme-icon>${isLightMode() ? ICONS.moon : ICONS.sun}</span>
              </button>

              <button type="button" data-open-contact class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] bg-red-brand font-mono text-[11px] uppercase tracking-wider font-semibold hover:opacity-90 transition cursor-pointer">
                <span>Contact</span>
                <span>+</span>
              </button>

              <button type="button" data-mobile-toggle aria-expanded="false" aria-label="Toggle navigation menu" class="lg:hidden w-10 h-10 border border-line bg-surface flex items-center justify-center text-ink cursor-pointer">
                ${ICONS.menu}
              </button>
            </div>
          </div>
        </div>

        <!-- Mobile Drawer -->
        <div data-mobile-drawer class="hidden lg:hidden border-t border-line bg-surface px-4 py-4 space-y-4 max-h-[82dvh] overflow-y-auto">
          <div class="space-y-2" data-i18n-skip>
            <div class="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">Language</div>
            <div class="grid grid-cols-5 gap-1.5">${langDrawerHtml}</div>
          </div>
          <div class="space-y-2">
            <div class="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">Sections</div>
            <div class="grid grid-cols-2 gap-2 text-xs font-mono uppercase tracking-wider">
              <a href="/" class="min-h-[44px] flex items-center px-3 border border-line bg-elevated text-ink">Overview</a>
              <a href="/infrastructure/" class="min-h-[44px] flex items-center px-3 border border-line bg-elevated text-ink">Infrastructure</a>
              <a href="/engineering/" class="min-h-[44px] flex items-center px-3 border border-line bg-elevated text-gold font-semibold">Engineering &amp; AI</a>
              <a href="/lab/" class="min-h-[44px] flex items-center px-3 border border-line bg-elevated text-ink">GitHub Lab</a>
              <a href="/resume/" class="min-h-[44px] flex items-center px-3 border border-line bg-elevated text-ink">Resume &amp; Certs</a>
              <a href="/studio/" class="min-h-[44px] flex items-center px-3 border border-line bg-elevated text-muted">Creative Studio</a>
              <a href="/about/" class="min-h-[44px] flex items-center px-3 border border-line bg-elevated text-ink">Get to Know Axel</a>
            </div>
          </div>
          <div class="space-y-2">
            <div class="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">On Home</div>
            <div class="grid grid-cols-2 gap-2 text-[11px] font-mono uppercase tracking-wider">
              <a href="/#topology" class="min-h-[44px] flex items-center justify-center px-2 border border-line bg-elevated text-ink">Topology</a>
              <a href="/#how-i-lead" class="min-h-[44px] flex items-center justify-center px-2 border border-line bg-elevated text-gold">How I Lead</a>
            </div>
          </div>
          <div class="space-y-2">
            <div class="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">PathOne Suite</div>
            <div class="grid grid-cols-3 gap-2 text-[11px] font-mono uppercase tracking-wider">
              <a href="/pathmove/" class="min-h-[44px] flex items-center justify-center px-2 border border-line bg-elevated text-teal">PathMove</a>
              <a href="/pathops/" class="min-h-[44px] flex items-center justify-center px-2 border border-line bg-elevated text-teal">PathOps</a>
              <a href="/pathassure/" class="min-h-[44px] flex items-center justify-center px-2 border border-line bg-elevated text-teal">PathAssure</a>
            </div>
          </div>
          <button type="button" data-open-contact class="w-full min-h-[44px] px-3 bg-red-brand font-mono text-xs uppercase tracking-wider font-semibold cursor-pointer">Contact Axel +</button>
        </div>
      </header>
    `;

    const drawer = this.querySelector('[data-mobile-drawer]');
    const mobBtn = this.querySelector('[data-mobile-toggle]');
    const themeIcon = this.querySelector('[data-theme-icon]');
    const langBtn = this.querySelector('[data-lang-toggle]');
    const langMenu = this.querySelector('[data-lang-menu]');

    langBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const hidden = langMenu.classList.toggle('hidden');
      langBtn.setAttribute('aria-expanded', String(!hidden));
    });
    document.addEventListener('click', (e) => {
      if (langMenu && !langMenu.classList.contains('hidden') && !this.querySelector('[data-lang-wrap]')?.contains(e.target)) {
        langMenu.classList.add('hidden');
        langBtn?.setAttribute('aria-expanded', 'false');
      }
    });

    mobBtn?.addEventListener('click', () => {
      const open = drawer.classList.toggle('hidden');
      mobBtn.setAttribute('aria-expanded', String(!open));
    });
    this.querySelector('[data-open-search]')?.addEventListener('click', openCommandPalette);
    this.querySelector('[data-theme-toggle]')?.addEventListener('click', toggleTheme);
    this.querySelectorAll('[data-open-contact]').forEach((b) =>
      b.addEventListener('click', () => {
        drawer?.classList.add('hidden');
        openContact();
      })
    );

    window.addEventListener('al:theme-change', () => {
      if (themeIcon) themeIcon.innerHTML = isLightMode() ? ICONS.moon : ICONS.sun;
    });
  }
}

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
          const alpha = 0.08 + (wave + 1) * 0.06;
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

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(this);
    window.addEventListener('resize', resize);
    resize();
    draw(0);
    this._cleanup = () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener('resize', resize);
    };
  }

  disconnectedCallback() {
    this._cleanup?.();
  }
}

class ALAsciiWatermark extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<canvas class="block w-full h-[100px] sm:h-[140px] lg:h-[170px]" aria-hidden="true"></canvas>`;
    const canvas = this.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const text = this.getAttribute('text') || 'AXEL LOOSME';
    let mouseX = -9999;
    let mouseY = -9999;
    let cells = [];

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
        const dist = Math.hypot(cell.x - mouseX, cell.y - mouseY);
        if (dist < 110) {
          const boost = 1 - dist / 110;
          ctx.fillStyle =
            dist < 55
              ? `rgba(225, 29, 36, ${0.55 + boost * 0.45})`
              : `rgba(95, 170, 181, ${0.42 + boost * 0.5})`;
        } else {
          ctx.fillStyle = light
            ? `rgba(11, 27, 50, ${cell.base * 0.65})`
            : `rgba(245, 242, 235, ${cell.base})`;
        }
        ctx.fillText(cell.c, cell.x, cell.y);
      }
    };

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, Math.floor(rect.width));
      const h = Math.max(96, Math.floor(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const octx = off.getContext('2d');
      const fontSize = Math.min(w * 0.14, h * 0.9);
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
    window.addEventListener('al:theme-change', draw);
    setTimeout(buildGrid, 60);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(buildGrid);
    }
  }
}

class ALSiteFooter extends HTMLElement {
  connectedCallback() {
    const showCta = this.getAttribute('data-cta') !== 'false';
    const path = window.location.pathname.toLowerCase();
    const linkCls = (href) =>
      path === href.toLowerCase() ? 'text-red-brand font-semibold' : 'text-muted hover:text-ink transition';

    this.innerHTML = `
      <div class="cad-page no-print">
        <div class="cad-frame">
          ${
            showCta
              ? `
          <div class="cad-hatch"></div>
          <section class="cad-rule concentric-cta py-14 sm:py-20 px-4 sm:px-6 text-center">
            <div class="max-w-2xl mx-auto space-y-6 relative z-10">
              <div class="eyebrow-box mx-auto text-gold">Next Role or Project // GMT+7</div>
              <h2 class="font-display text-3xl sm:text-5xl font-bold leading-[1.06] tracking-tight text-ink">
                Lead from real experience.
              </h2>
              <p class="text-sm sm:text-base text-muted max-w-lg mx-auto leading-relaxed">
                Available immediately for IT Manager, Infrastructure Manager, Head of IT, or hands-on Senior Systems &amp; AI Automation roles in Bangkok, APAC, or Sweden.
              </p>
              <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button type="button" data-open-contact class="btn-primary cursor-pointer">
                  <span>Contact Axel</span>
                  <span class="font-mono">+</span>
                </button>
                <a href="https://github.com/axelsarassamit?tab=repositories" target="_blank" rel="noopener noreferrer" class="btn-ghost">
                  <span>GitHub Repositories</span>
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
                    <span class="font-display font-bold text-base tracking-tight text-ink">AXEL LOOSME</span>
                  </div>
                  <p class="font-display text-xl sm:text-2xl font-bold leading-snug max-w-sm text-ink">
                    No shortcuts.<br /><span class="text-red-brand">Fix the root cause.</span>
                  </p>
                  <button type="button" data-open-contact class="btn-primary text-xs py-2.5 px-4 cursor-pointer">
                    <span>Direct Contact</span>
                    <span class="font-mono">+</span>
                  </button>
                </div>
                <div class="font-mono text-[11px] text-dim">
                  © 2026 Rikard Axel Loosme. Built with Tailwind CSS v4 &amp; native ES modules.
                </div>
              </div>

              <div class="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
                <div class="space-y-3">
                  <div class="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">Infrastructure</div>
                  <ul class="space-y-2.5">
                    <li><a href="/infrastructure/" class="${linkCls('/infrastructure/')}">Enterprise Index</a></li>
                    <li><a href="/sweet-infrastructure.html" class="${linkCls('/sweet-infrastructure.html')}">Sweet Infra</a></li>
                    <li><a href="/new-wave-infrastructure.html" class="${linkCls('/new-wave-infrastructure.html')}">New Wave IT</a></li>
                    <li><a href="/microsoft365-migration.html" class="${linkCls('/microsoft365-migration.html')}">M365 Migration</a></li>
                    <li><a href="/physical-infrastructure.html" class="${linkCls('/physical-infrastructure.html')}">Racks &amp; Cabling</a></li>
                  </ul>
                </div>
                <div class="space-y-3">
                  <div class="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">Software &amp; Lab</div>
                  <ul class="space-y-2.5">
                    <li><a href="/lab/" class="${linkCls('/lab/')}">All GitHub Repos</a></li>
                    <li><a href="/engineering/" class="${linkCls('/engineering/')}">Products &amp; AI</a></li>
                    <li><a href="/pathmove/" class="${linkCls('/pathmove/')}">PathMove Thailand</a></li>
                    <li><a href="/pathops/" class="${linkCls('/pathops/')}">PathOps Console</a></li>
                    <li><a href="/pathassure/" class="${linkCls('/pathassure/')}">PathAssure Platform</a></li>
                    <li><a href="/ridedeck-gallery.html" class="${linkCls('/ridedeck-gallery.html')}">RideDeck Switcher</a></li>
                    <li><a href="/pictalune/" class="${linkCls('/pictalune/')}">Pictalune App</a></li>
                  </ul>
                </div>
                <div class="space-y-3">
                  <div class="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">Portfolio</div>
                  <ul class="space-y-2.5">
                    <li><a href="/" class="${linkCls('/')}">Overview Hub</a></li>
                    <li><a href="/#topology" class="text-muted hover:text-ink transition">Interactive Topology</a></li>
                    <li><a href="/#how-i-lead" class="text-muted hover:text-ink transition">How I Lead</a></li>
                    <li><a href="/resume/" class="${linkCls('/resume/')}">Interactive CV</a></li>
                    <li><a href="/resume/#certifications" class="text-muted hover:text-ink transition">17 Certifications</a></li>
                    <li><a href="/studio/" class="${linkCls('/studio/')}">Creative Studio</a></li>
                    <li><a href="/about/" class="${linkCls('/about/')}">Get to Know Axel</a></li>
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
                <a href="https://github.com/axelsarassamit?tab=repositories" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="w-9 h-9 border border-line bg-elevated flex items-center justify-center font-bold text-ink hover:border-(--red) transition">GH</a>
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

    const clockEl = this.querySelector('[data-bkk-clock]');
    const updateClock = () => {
      if (clockEl) clockEl.textContent = `${getBangkokTime()} GMT+7`;
    };
    updateClock();
    this._timer = setInterval(updateClock, 30000);
  }

  disconnectedCallback() {
    clearInterval(this._timer);
  }
}

window.addEventListener('al:open-contact', openContact);

if (!window.__alGlobalDelegation) {
  window.__alGlobalDelegation = true;
  document.addEventListener('click', (ev) => {
    const contactBtn = ev.target.closest?.('[data-open-contact]');
    if (contactBtn) {
      ev.preventDefault();
      openContact();
      return;
    }
    const majaBtn = ev.target.closest?.('[data-open-maja]');
    if (majaBtn) {
      ev.preventDefault();
      openPortfolioAssistant();
    }
  });
}

if (!customElements.get('al-site-header')) customElements.define('al-site-header', ALSiteHeader);
if (!customElements.get('al-site-footer')) customElements.define('al-site-footer', ALSiteFooter);
if (!customElements.get('al-hero-canvas')) customElements.define('al-hero-canvas', ALHeroCanvas);
if (!customElements.get('al-ascii-watermark')) customElements.define('al-ascii-watermark', ALAsciiWatermark);
