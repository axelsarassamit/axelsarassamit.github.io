let lbItems = [];
let lbIdx = 0;

function ensureLightbox() {
  let dlg = document.getElementById('alLightboxDialog');
  if (dlg) return dlg;

  dlg = document.createElement('dialog');
  dlg.id = 'alLightboxDialog';
  dlg.className = 'cad-dialog w-full max-w-5xl';
  dlg.style.background = '#080a0f';
  dlg.style.color = '#f6f5f0';
  dlg.innerHTML = `
    <div class="flex items-center justify-between gap-4 px-4 py-3 border-b border-white/15">
      <div class="min-w-0">
        <div id="alLbMeta" class="font-mono text-[10px] uppercase tracking-[0.14em] text-[#dfb044]"></div>
        <h3 id="alLbTitle" class="font-display font-bold text-sm sm:text-base text-[#f6f5f0] truncate"></h3>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" id="alLbPrev" aria-label="Previous image" class="w-8 h-8 border border-white/15 bg-white/5 hover:bg-[#e11d24] hover:border-[#e11d24] flex items-center justify-center transition cursor-pointer">←</button>
        <button type="button" id="alLbNext" aria-label="Next image" class="w-8 h-8 border border-white/15 bg-white/5 hover:bg-[#e11d24] hover:border-[#e11d24] flex items-center justify-center transition cursor-pointer">→</button>
        <button type="button" data-close-lb aria-label="Close viewer" class="w-8 h-8 border border-white/15 bg-white/5 hover:bg-[#e11d24] hover:border-[#e11d24] flex items-center justify-center transition cursor-pointer">✕</button>
      </div>
    </div>
    <div class="bg-black flex items-center justify-center p-3 sm:p-5 min-h-[260px]">
      <img id="alLbImg" src="" alt="" class="max-h-[72vh] max-w-full object-contain" />
    </div>
    <div id="alLbCaption" class="px-4 py-3 text-xs font-mono text-[#aeb6c4] border-t border-white/15"></div>
  `;
  document.body.appendChild(dlg);

  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.querySelector('[data-close-lb]')?.addEventListener('click', () => dlg.close());
  dlg.querySelector('#alLbPrev')?.addEventListener('click', () => showIndex(lbIdx - 1));
  dlg.querySelector('#alLbNext')?.addEventListener('click', () => showIndex(lbIdx + 1));

  document.addEventListener('keydown', (e) => {
    if (!dlg.open) return;
    if (e.key === 'ArrowLeft') showIndex(lbIdx - 1);
    if (e.key === 'ArrowRight') showIndex(lbIdx + 1);
  });

  return dlg;
}

function showIndex(idx) {
  if (!lbItems.length) return;
  lbIdx = (idx + lbItems.length) % lbItems.length;
  const item = lbItems[lbIdx];
  const dlg = ensureLightbox();
  dlg.querySelector('#alLbMeta').textContent = `${item.cat || 'Figure'} · ${lbIdx + 1} of ${lbItems.length}`;
  dlg.querySelector('#alLbTitle').textContent = item.title || '';
  const img = dlg.querySelector('#alLbImg');
  img.src = item.src;
  img.alt = item.title || '';
  dlg.querySelector('#alLbCaption').textContent = item.caption || item.title || '';
}

export function openLightbox(items, idx = 0) {
  lbItems = items;
  const dlg = ensureLightbox();
  showIndex(idx);
  if (!dlg.open) dlg.showModal();
}

export function bindZoomTriggers() {
  const triggers = Array.from(document.querySelectorAll('[data-zoom-src]'));
  if (!triggers.length) return;
  const items = triggers.map((el) => ({
    src: el.dataset.zoomSrc,
    title: el.dataset.zoomTitle || el.querySelector('img')?.alt || 'App Preview',
    caption: el.dataset.zoomCaption || el.dataset.zoomTitle || '',
    cat: el.dataset.zoomCat || 'Real App UI'
  }));
  triggers.forEach((el, idx) => {
    el.addEventListener('click', () => {
      // Allow dynamic src override (e.g. switched screen/theme preview)
      items[idx].src = el.dataset.zoomSrc;
      items[idx].title = el.dataset.zoomTitle || items[idx].title;
      items[idx].caption = el.dataset.zoomCaption || items[idx].caption;
      openLightbox(items, idx);
    });
  });
}

export function initFiguresAndToc() {
  bindZoomTriggers();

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
}
