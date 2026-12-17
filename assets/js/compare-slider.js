const COMPARE_PRESETS = [
  {
    id: 'rack',
    label: 'Cabling Prep → Finished Rack',
    beforeSrc: '/assets/cable-preparation-01-masked.webp',
    beforeLabel: 'Before · Cable Preparation',
    afterSrc: '/assets/rack-build-01-masked.webp',
    afterLabel: 'After · Commissioned Rack',
    caption: 'Raw trunk preparation combed, terminated, Fluke-tested, and dressed into the final equipment rack.'
  },
  {
    id: 'patching',
    label: 'Cabinet Rough-In → Patched Switch',
    beforeSrc: '/assets/cabling-cabinet-01-masked.webp',
    beforeLabel: 'Before · Cabinet Pull',
    afterSrc: '/assets/network-patching-01-masked.webp',
    afterLabel: 'After · Patched & Labelled',
    caption: 'Structured cabinet copper runs mapped to labelled switch ports and recorded in NetBox.'
  },
  {
    id: 'plan',
    label: 'Floor Plan → Completed AV Rack',
    beforeSrc: '/assets/installation-planning-detail.webp',
    beforeLabel: 'Before · Annotated Plan',
    afterSrc: '/assets/lobic-av-rack.webp',
    afterLabel: 'After · LOBIC AV & Network Rack',
    caption: 'Working site drawings translated directly into rack layout, active networking, and Control4 commissioning.'
  }
];

export function initCompareSlider(rootId = 'rackCompareSlider') {
  const root = document.getElementById(rootId);
  if (!root) return;

  let activePreset = COMPARE_PRESETS[0];
  let position = 50;
  let dragging = false;

  function render() {
    root.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="segmented-bar" role="group" aria-label="Comparison set">
            ${COMPARE_PRESETS.map(
              (p) => `
              <button type="button" data-preset="${p.id}" aria-pressed="${activePreset.id === p.id}" class="seg-btn cursor-pointer">${p.label}</button>
            `
            ).join('')}
          </div>
          <span class="font-mono text-xs text-muted tabular-nums">Drag handle or use ← / → keys</span>
        </div>

        <div
          class="compare-slider"
          id="alCompareViewport"
          style="--pos: ${position}%"
          role="slider"
          tabindex="0"
          aria-label="Before and after rack build comparison"
          aria-valuemin="5"
          aria-valuemax="95"
          aria-valuenow="${Math.round(position)}"
        >
          <img src="${activePreset.afterSrc}" alt="${activePreset.afterLabel}" referrerPolicy="no-referrer" />
          <div class="compare-before-wrap">
            <img src="${activePreset.beforeSrc}" alt="${activePreset.beforeLabel}" referrerPolicy="no-referrer" />
          </div>
          <div class="compare-divider" aria-hidden="true"></div>
          <div class="compare-handle" aria-hidden="true">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>
            </svg>
          </div>
          <span class="compare-label left-3">${activePreset.beforeLabel}</span>
          <span class="compare-label right-3">${activePreset.afterLabel}</span>
        </div>

        <p class="text-xs text-muted">${activePreset.caption}</p>
      </div>
    `;

    const viewport = root.querySelector('#alCompareViewport');

    const setPos = (next) => {
      position = Math.min(95, Math.max(5, next));
      viewport.style.setProperty('--pos', `${position}%`);
      viewport.setAttribute('aria-valuenow', String(Math.round(position)));
    };

    const updateFromClientX = (clientX) => {
      const rect = viewport.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setPos(pct);
    };

    viewport.addEventListener('pointerdown', (e) => {
      dragging = true;
      viewport.setPointerCapture?.(e.pointerId);
      updateFromClientX(e.clientX);
    });

    viewport.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    viewport.addEventListener('pointerup', () => {
      dragging = false;
    });
    viewport.addEventListener('pointercancel', () => {
      dragging = false;
    });

    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setPos(position - 5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setPos(position + 5);
      }
    });

    root.querySelectorAll('[data-preset]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const found = COMPARE_PRESETS.find((p) => p.id === btn.dataset.preset);
        if (found) {
          activePreset = found;
          position = 50;
          render();
        }
      })
    );
  }

  render();
}
