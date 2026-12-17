const RIDEDECK_CATALOG = {
  standard: {
    name: 'RideDeck',
    repo: 'https://github.com/axelsarassamit/RideDeck',
    stack: 'Java · Android · External Map Launchers',
    summary: 'Main motorcycle phone companion combining music controls, readable messages, and external navigation launchers.',
    screens: [
      {
        id: 'main',
        label: 'Main Console',
        variants: {
          'dark-portrait': { src: '/assets/ridedeck/standard-dark-portrait.webp', cap: 'Standard main screen — Dark portrait. Music controls and readable message box.' },
          'dark-landscape': { src: '/assets/ridedeck/standard-dark-landscape.webp', cap: 'Standard main screen — Dark landscape. Wide handlebar layout with readable message box.' },
          'light-portrait': { src: '/assets/ridedeck/standard-light-portrait.webp', cap: 'Standard main screen — Light portrait for direct daylight visibility.' },
          'light-landscape': { src: '/assets/ridedeck/standard-light-landscape.webp', cap: 'Standard main screen — Light landscape for mounted daylight riding.' }
        }
      },
      {
        id: 'appearance',
        label: 'Appearance',
        variants: {
          'dark-portrait': { src: '/assets/ridedeck/standard-appearance-dark-portrait.webp', cap: 'Appearance and colour theme settings (Dark portrait).' }
        }
      },
      {
        id: 'setup',
        label: 'Setup',
        variants: {
          'dark-portrait': { src: '/assets/ridedeck/standard-setup-dark-portrait.webp', cap: 'General setup categories and companion controls (Dark portrait).' }
        }
      }
    ]
  },
  yamaha: {
    name: 'RideDeck for Yamaha',
    repo: 'https://github.com/axelsarassamit/RideDeck-for-Yamaha',
    stack: 'Kotlin · MapLibre · BLE / Y-Connect',
    summary: 'Dedicated Yamaha motorcycle edition with MapLibre turn guidance, flattened bike-display settings, and BLE HCI investigation.',
    screens: [
      {
        id: 'main',
        label: 'Main Console',
        variants: {
          'dark-portrait': { src: '/assets/ridedeck/yamaha-dark-portrait.webp', cap: 'Yamaha main screen — Dark portrait.' },
          'dark-landscape': { src: '/assets/ridedeck/yamaha-dark-landscape.webp', cap: 'Yamaha main screen — Dark landscape.' },
          'light-portrait': { src: '/assets/ridedeck/yamaha-light-portrait.webp', cap: 'Yamaha main screen — Light portrait.' },
          'light-landscape': { src: '/assets/ridedeck/yamaha-light-landscape.webp', cap: 'Yamaha main screen — Light landscape.' }
        }
      },
      {
        id: 'guidance',
        label: 'Turn Guidance',
        variants: {
          'dark-portrait': { src: '/assets/ridedeck/yamaha-fixed-guidance-dark-portrait.webp', cap: 'Fixed-size turn guidance with long sample instruction — auto-shrinking text (Dark portrait).' },
          'dark-landscape': { src: '/assets/ridedeck/yamaha-fixed-guidance-dark-landscape-detail.webp', cap: 'Fixed-size turn guidance detail in Dark landscape.' }
        }
      },
      {
        id: 'bike-preview',
        label: 'Bike Display',
        variants: {
          'dark-landscape': { src: '/assets/ridedeck/yamaha-bike-preview-demo.webp', cap: 'App-rendered motorcycle display preview with sample map and route.' }
        }
      },
      {
        id: 'music',
        label: 'Music Panel',
        variants: {
          'dark-landscape': { src: '/assets/ridedeck/yamaha-dark-landscape-music-demo.webp', cap: 'Landscape music panel with sample metadata and empty message box.' }
        }
      },
      {
        id: 'call',
        label: 'Call & Email',
        variants: {
          'dark-portrait': { src: '/assets/ridedeck/yamaha-call-demo-dark-portrait.webp', cap: 'Incoming call presentation with sample caller (Dark portrait).' },
          'light-portrait': { src: '/assets/ridedeck/yamaha-email-demo-dark-portrait.webp', cap: 'Read-only email reader with Read aloud action (no reply while riding).' }
        }
      },
      {
        id: 'settings',
        label: 'Bike Settings',
        variants: {
          'dark-portrait': { src: '/assets/ridedeck/yamaha-flat-map-settings-dark-portrait.webp', cap: 'Flattened Bike display & maps settings on a single scrolling page.' }
        }
      }
    ]
  },
  dash: {
    name: 'RideDeck Dash',
    repo: 'https://github.com/axelsarassamit/RideDeck-Dash',
    stack: 'Java · Dashcam · Video Editor',
    summary: 'Recording and video-editor companion with clip protection, trimming, framing, audio options, and synced RideDeck themes.',
    screens: [
      {
        id: 'main',
        label: 'Camera & Telemetry',
        variants: {
          'dark-portrait': { src: '/assets/ridedeck/dash-dark-portrait.webp', cap: 'Dash camera view — Dark portrait. Sample road frame and telemetry overlay.' },
          'dark-landscape': { src: '/assets/ridedeck/dash-dark-landscape.webp', cap: 'Dash camera view — Dark landscape. Wide recording HUD.' },
          'light-portrait': { src: '/assets/ridedeck/dash-light-portrait.webp', cap: 'Dash camera view — Light portrait.' },
          'light-landscape': { src: '/assets/ridedeck/dash-light-landscape.webp', cap: 'Dash camera view — Light landscape.' }
        }
      },
      {
        id: 'editor',
        label: 'Video Editor',
        variants: {
          'dark-portrait': { src: '/assets/ridedeck/dash-editor-dark-portrait.webp', cap: 'Dash video editor — Dark portrait. Trim, frame, and telemetry options.' },
          'dark-landscape': { src: '/assets/ridedeck/dash-editor-dark-landscape.webp', cap: 'Dash video editor — Dark landscape.' },
          'light-portrait': { src: '/assets/ridedeck/dash-editor-light-portrait.webp', cap: 'Dash video editor — Light portrait.' },
          'light-landscape': { src: '/assets/ridedeck/dash-editor-light-landscape.webp', cap: 'Dash video editor — Light landscape.' }
        }
      },
      {
        id: 'recordings',
        label: 'Saved Clips',
        variants: {
          'dark-portrait': { src: '/assets/ridedeck/dash-recordings-dark-portrait.webp', cap: 'Saved clips browser with synthetic demo clip (Dark portrait).' },
          'light-portrait': { src: '/assets/ridedeck/dash-recordings-light-portrait.webp', cap: 'Saved clips browser (Light portrait).' }
        }
      },
      {
        id: 'setup',
        label: 'Setup',
        variants: {
          'dark-portrait': { src: '/assets/ridedeck/dash-setup-dark-portrait.webp', cap: 'Dash setup categories (Dark portrait).' },
          'light-portrait': { src: '/assets/ridedeck/dash-setup-light-portrait.webp', cap: 'Dash setup categories (Light portrait).' }
        }
      },
      {
        id: 'appearance',
        label: 'Appearance',
        variants: {
          'dark-portrait': { src: '/assets/ridedeck/dash-appearance-dark-portrait.webp', cap: 'Dash synced appearance & colour settings (Dark portrait).' },
          'light-portrait': { src: '/assets/ridedeck/dash-appearance-light-portrait.webp', cap: 'Dash synced appearance & colour settings (Light portrait).' }
        }
      }
    ]
  }
};

export function initRideDeckSwitcher(rootId = 'ridedeckSwitcher') {
  const root = document.getElementById(rootId);
  if (!root) return;

  const state = {
    mode: 'yamaha',
    theme: 'dark',
    orient: 'landscape',
    screenId: 'main'
  };

  function resolveVariant() {
    const app = RIDEDECK_CATALOG[state.mode];
    const screen = app.screens.find((s) => s.id === state.screenId) || app.screens[0];
    state.screenId = screen.id;

    const exactKey = `${state.theme}-${state.orient}`;
    if (screen.variants[exactKey]) {
      return { app, screen, key: exactKey, variant: screen.variants[exactKey], fallbackNote: '' };
    }

    // Fallback to matching orientation, then matching theme, then first available
    const keys = Object.keys(screen.variants);
    const sameOrient = keys.find((k) => k.endsWith(`-${state.orient}`));
    const sameTheme = keys.find((k) => k.startsWith(`${state.theme}-`));
    const bestKey = sameOrient || sameTheme || keys[0];
    const [actualTheme, actualOrient] = bestKey.split('-');
    return {
      app,
      screen,
      key: bestKey,
      variant: screen.variants[bestKey],
      actualTheme,
      actualOrient,
      fallbackNote: `Showing ${actualTheme} ${actualOrient} capture (only captured variant for this sub-screen).`
    };
  }

  function render() {
    const { app, screen, variant, actualOrient, fallbackNote } = resolveVariant();
    const effectiveOrient = actualOrient || state.orient;

    root.innerHTML = `
      <div class="space-y-6">
        <div class="grid lg:grid-cols-12 gap-4 items-center">
          <div class="lg:col-span-5 flex flex-wrap items-center gap-2">
            <span class="text-xs font-medium text-muted mr-1">Edition</span>
            <div class="segmented-bar" role="group" aria-label="RideDeck Edition">
              ${Object.entries(RIDEDECK_CATALOG)
                .map(
                  ([key, item]) => `
                <button type="button" data-rd-mode="${key}" aria-pressed="${state.mode === key}" class="seg-btn cursor-pointer">${item.name.replace('RideDeck ', '')}</button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="lg:col-span-7 flex flex-wrap items-center lg:justify-end gap-3">
            <div class="flex items-center gap-2">
              <span class="text-xs font-medium text-muted">Theme</span>
              <div class="segmented-bar" role="group" aria-label="Device Theme">
                <button type="button" data-rd-theme="dark" aria-pressed="${state.theme === 'dark'}" class="seg-btn cursor-pointer">Dark</button>
                <button type="button" data-rd-theme="light" aria-pressed="${state.theme === 'light'}" class="seg-btn cursor-pointer">Light</button>
              </div>
            </div>

            <div class="flex items-center gap-2">
              <span class="text-xs font-medium text-muted">Orientation</span>
              <div class="segmented-bar" role="group" aria-label="Device Orientation">
                <button type="button" data-rd-orient="portrait" aria-pressed="${state.orient === 'portrait'}" class="seg-btn cursor-pointer">Portrait</button>
                <button type="button" data-rd-orient="landscape" aria-pressed="${state.orient === 'landscape'}" class="seg-btn cursor-pointer">Landscape</button>
              </div>
            </div>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-medium text-muted mr-1">Screen</span>
          <div class="segmented-bar" role="group" aria-label="Screen View">
            ${app.screens
              .map(
                (s) => `
              <button type="button" data-rd-screen="${s.id}" aria-pressed="${screen.id === s.id}" class="seg-btn cursor-pointer">${s.label}</button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="device-stage">
          <div class="device-bezel" data-orient="${effectiveOrient}">
            <div class="device-screen">
              <img src="${variant.src}" alt="${variant.cap}" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-line">
          <div class="space-y-1 max-w-2xl">
            <div class="flex flex-wrap items-center gap-2 text-xs text-muted">
              <span class="font-semibold text-ink">${app.name}</span>
              <span aria-hidden="true">·</span>
              <span class="font-mono">${app.stack}</span>
            </div>
            <p class="text-sm text-muted">${variant.cap}</p>
            ${fallbackNote ? `<p class="text-xs font-mono text-amber">${fallbackNote}</p>` : ''}
          </div>
          <a href="${app.repo}" target="_blank" rel="noopener noreferrer" class="btn-secondary text-xs">
            View Repository ↗
          </a>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-rd-mode]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.rdMode;
        state.screenId = 'main';
        render();
      })
    );
    root.querySelectorAll('[data-rd-theme]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.theme = btn.dataset.rdTheme;
        render();
      })
    );
    root.querySelectorAll('[data-rd-orient]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.orient = btn.dataset.rdOrient;
        render();
      })
    );
    root.querySelectorAll('[data-rd-screen]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.screenId = btn.dataset.rdScreen;
        render();
      })
    );
  }

  // Respect hash deep links (#standard, #yamaha, #dash)
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (RIDEDECK_CATALOG[hash]) state.mode = hash;

  render();
}
