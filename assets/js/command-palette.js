import { EMAIL, copyText, isDarkMode, toggleTheme } from './theme.js';

const COMMAND_ITEMS = [
  { title: 'Executive Hub', sub: 'Overview, operational metrics & section portals', url: '/', group: 'Pages', keywords: 'home hub bento overview' },
  { title: 'Enterprise Infrastructure', sub: 'Filterable index of data center, Proxmox, M365 & Jamf delivery', url: '/infrastructure/', group: 'Pages', keywords: 'infrastructure work case studies enterprise' },
  { title: 'Products & AI Systems', sub: 'PathMove, PathOps, PathAssure, Pictalune & Applied AI', url: '/engineering/', group: 'Pages', keywords: 'engineering pathone pathmove pathops pathassure pictalune ai slm' },
  { title: 'Open-Source & Field Lab', sub: 'Atomator, Calculus Pro, TZClock, RideDeck & live GitHub telemetry', url: '/lab/', group: 'Pages', keywords: 'lab github open source tools atomator calculus tzclock' },
  { title: 'Interactive Resume & 17 Certifications', sub: 'Executive vs Technical CV toggle, A4 print view & TryHackMe certs', url: '/resume/', group: 'Pages', keywords: 'resume cv career timeline tryhackme sec0 sec1 sal1 sal2' },
  { title: 'Creative Studio', sub: 'Isolated corner: SoundCloud player (axeloosme) & regional press clippings', url: '/studio/', group: 'Pages', keywords: 'studio music soundcloud axeloosme audio press creative' },
  { title: 'Interactive Infrastructure Topology', sub: 'Clickable multi-site node graph with WireGuard failover simulator', url: '/#topology', group: 'Sections', keywords: 'topology diagram map proxmox wireguard failover jamf m365' },
  { title: 'How I Lead: Teams, Suppliers & Incidents', sub: 'Teams, purchasing, costing, priorities, and New Wave cooling failure', url: '/#how-i-lead', group: 'Sections', keywords: 'leadership teams suppliers purchasing incident cooling new wave' },
  { title: 'Engineering Decisions: Why I Built It This Way', sub: 'Problem, choice, and trade-off breakdown across 6 real decisions', url: '/#decisions', group: 'Sections', keywords: 'decisions tradeoffs architecture proxmox freeipa zabbix rbac' },
  { title: 'AI Governance & Human-in-the-Loop Pipeline', sub: 'Interactive local SLM, RBAC, SHA-256, and approval gate simulator', url: '/engineering/#ai', group: 'Sections', keywords: 'ai governance rbac sha256 pipeline simulation approval' },
  { title: 'Download A4 CV PDF', sub: 'Fresh A4 PDF generated from /resume/', url: '/assets/Rikard_Axel_Loosme_CV.pdf', group: 'Actions', external: true, keywords: 'pdf cv resume download a4' },
  { title: 'Sweet Communication Infrastructure', sub: 'Two Proxmox VE hosts · FreeIPA · WireGuard · Ansible · Zabbix · 77 endpoints', url: '/sweet-infrastructure.html', group: 'Case Studies', keywords: 'proxmox freeipa wireguard ansible zabbix linux bangkok hua hin' },
  { title: 'New Wave Group Infrastructure & MacOps', sub: 'Jamf Pro ABM (~500 Macs) · VMware ESXi · Kosta Hotel · CRAFT Arena', url: '/new-wave-infrastructure.html', group: 'Case Studies', keywords: 'jamf macops apple vmware esxi palo alto aruba kosta new wave' },
  { title: 'Microsoft 365 & SharePoint Migration', sub: '12-person team · ~30 subsidiaries · Active Directory to Entra ID', url: '/microsoft365-migration.html', group: 'Case Studies', keywords: 'microsoft 365 sharepoint onedrive entra id intune migration' },
  { title: 'Physical Infrastructure, Racks & Control4', sub: 'Before/after rack slider · Fluke & SignalTEK · NetBox · Control4 Tech 1', url: '/physical-infrastructure.html', group: 'Case Studies', keywords: 'racks cabling fiber control4 fluke netbox lobic slider' },
  { title: 'PathMove Thailand (Product Page)', sub: 'Objective-first Thailand mobility guidance, Path Finder, Trust Centre & typed contract', url: '/pathmove/', group: 'Lab & Products', keywords: 'pathmove thailand visa path finder trust centre react typescript' },
  { title: 'PathOps Staff Console (Product Page)', sub: 'RBAC authority separation, SHA-256 digests & atomic Firestore release controls', url: '/pathops/', group: 'Lab & Products', keywords: 'pathops staff rbac approvals release firestore sha256 audit' },
  { title: 'PathAssure Assurance Platform (Product Page)', sub: 'Operational readiness, 7-site blocker gates, 12 telemetry collectors & append-only audit', url: '/pathassure/', group: 'Lab & Products', keywords: 'pathassure readiness assurance controls evidence dependency graph firestore' },
  { title: 'PathMove Live Demo (Firebase)', sub: 'Launch https://visa-guide-dd231.web.app/ in a new tab', url: 'https://visa-guide-dd231.web.app/', group: 'Live Demos', external: true, keywords: 'pathmove live demo visa-guide firebase app' },
  { title: 'PathOps Live Console (Firebase)', sub: 'Launch https://visa-guide-dd231.web.app/pathops/ in a new tab', url: 'https://visa-guide-dd231.web.app/pathops/', group: 'Live Demos', external: true, keywords: 'pathops live console demo firebase staff' },
  { title: 'PathAssure Live App (AI Studio)', sub: 'Launch https://pathassure.ai.studio in a new tab', url: 'https://pathassure.ai.studio', group: 'Live Demos', external: true, keywords: 'pathassure live app ai studio readiness assurance firebase' },
  { title: 'PathOne Suite Technical Deep-Dive', sub: 'Combined PathMove, PathOps & PathAssure architecture notes', url: '/product-engineering.html', group: 'Lab & Products', keywords: 'pathone pathmove pathops pathassure firestore rbac react typescript' },
  { title: 'RideDeck Interactive Device Switcher', sub: 'Live phone preview across RideDeck, Yamaha Edition & Dash (33 WebP screens)', url: '/ridedeck-gallery.html', group: 'Lab & Products', keywords: 'ridedeck yamaha dash android ble maplibre switcher' },
  { title: 'Pictalune Windows Photo Uploader', sub: 'PySide6 desktop uploader with SHA-256 cloud verification', url: '/pictalune/', group: 'Lab & Products', keywords: 'pictalune google photos python pyside6 sha256' },
  { title: 'Atomator CLI (GitHub)', sub: '60+ parallel SSH fleet scripts for Debian & Ubuntu', url: 'https://github.com/axelsarassamit/atomator', group: 'GitHub', external: true, keywords: 'atomator ssh bash linux fleet' },
  { title: 'Atomator Android App (GitHub)', sub: 'Direct SSH & Wake-on-LAN mobile fleet manager (Flutter)', url: 'https://github.com/axelsarassamit/atomator-android-app', group: 'GitHub', external: true, keywords: 'atomator android flutter ssh wol' },
  { title: 'Calculus Pro (GitHub)', sub: 'Swedish AMA/MER 26 trench calculation engine & Excel auditor', url: 'https://github.com/axelsarassamit/calculus', group: 'GitHub', external: true, keywords: 'calculus ama mer trench react' },
  { title: 'TZClock Widget (GitHub)', sub: 'Adaptive multi-timezone Android widget with 5 visual themes', url: 'https://github.com/axelsarassamit/tzclock-widget', group: 'GitHub', external: true, keywords: 'tzclock widget kotlin noaa clock' },
  { title: 'Axel AI Writer: Android (GitHub)', sub: 'Personal Android writing assistant & Voice Studio trainer (v2.0.0)', url: 'https://github.com/axelsarassamit/axel-ai-writer', group: 'GitHub', external: true, keywords: 'axel ai writer android gemini voice studio' },
  { title: 'Axel AI Voice: Windows Edition (GitHub)', sub: 'Desktop & web Writer Studio + Voice Pack trainer (Electron/React)', url: 'https://github.com/axelsarassamit/Axel-Ai-Voice-Windows-edition', group: 'GitHub', external: true, keywords: 'axel ai voice windows electron react gemini' },
  { title: 'Toggle Theme (Light / Dark)', sub: 'Switch between crisp Slate Light and balanced Charcoal Dark', action: 'theme', group: 'Actions', keywords: 'theme dark light mode appearance' },
  { title: 'Contact Axel Loosme', sub: 'Direct email, Gmail compose, LinkedIn & GitHub links', action: 'contact', group: 'Actions', keywords: 'contact email hire message' },
  { title: 'Copy Email Address', sub: EMAIL, action: 'copy-email', group: 'Actions', keywords: 'copy email address clipboard' }
];

let activeIndex = 0;
let filteredItems = [];

function ensurePalette() {
  let dlg = document.getElementById('alCommandPalette');
  if (dlg) return dlg;

  dlg = document.createElement('dialog');
  dlg.id = 'alCommandPalette';
  dlg.className = 'cad-dialog w-full max-w-xl';
  dlg.style.marginTop = '10vh';
  dlg.innerHTML = `
    <div class="flex items-center gap-3 px-4 py-3.5 border-b border-line">
      <svg class="w-4 h-4 text-teal shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
        <circle cx="11" cy="11" r="7"></circle>
        <path d="m20 20-3.5-3.5"></path>
      </svg>
      <input
        id="alCmdInput"
        type="text"
        autocomplete="off"
        spellcheck="false"
        placeholder="Jump to Atomator, Proxmox, RideDeck, Axel AI, Resume, or Toggle Theme..."
        class="w-full bg-transparent text-sm text-ink placeholder:text-dim focus:outline-none"
      />
      <button type="button" data-close-palette class="px-2 py-1 border border-line text-[10px] font-mono uppercase tracking-widest text-muted hover:text-ink transition cursor-pointer">ESC</button>
    </div>
    <div id="alCmdResults" class="max-h-96 overflow-y-auto divide-y divide-(--line)" role="listbox"></div>
    <div class="px-4 py-2.5 border-t border-line bg-elevated flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-muted">
      <span>↑ ↓ select · Enter open</span>
      <span>Ctrl / ⌘ + K</span>
    </div>
  `;
  document.body.appendChild(dlg);

  const input = dlg.querySelector('#alCmdInput');
  const resultsEl = dlg.querySelector('#alCmdResults');

  const executeItem = (item) => {
    if (!item) return;
    dlg.close();
    if (item.action === 'theme') {
      toggleTheme();
    } else if (item.action === 'copy-email') {
      copyText(EMAIL, 'Email copied to clipboard');
    } else if (item.action === 'contact') {
      window.dispatchEvent(new CustomEvent('al:open-contact'));
    } else if (item.external) {
      const a = document.createElement('a');
      a.href = item.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.click();
    } else if (item.url) {
      window.location.href = item.url;
    }
  };

  const render = (query) => {
    const q = (query || '').trim().toLowerCase();
    const themeTitle = isDarkMode() ? 'Switch to Paper Cream Light Mode' : 'Switch to Obsidian Navy Dark Mode';
    const pool = COMMAND_ITEMS.map((item) =>
      item.action === 'theme' ? { ...item, title: themeTitle } : item
    );

    filteredItems = q
      ? pool.filter((item) =>
          `${item.title} ${item.sub} ${item.group} ${item.keywords || ''}`.toLowerCase().includes(q)
        )
      : pool;

    if (activeIndex >= filteredItems.length) activeIndex = 0;

    if (!filteredItems.length) {
      resultsEl.innerHTML = `<div class="px-4 py-6 font-mono text-xs text-muted text-center">No matches found for "${q.replace(/[<>"]/g, '')}".</div>`;
      return;
    }

    resultsEl.innerHTML = filteredItems
      .map((item, idx) => {
        const selected = idx === activeIndex;
        return `
          <button
            type="button"
            role="option"
            aria-selected="${selected}"
            data-cmd-idx="${idx}"
            class="w-full text-left px-4 py-2.5 flex items-center justify-between gap-3 transition cursor-pointer ${
              selected ? 'bg-elevated text-ink' : 'text-ink hover:bg-elevated/60'
            }"
          >
            <div class="min-w-0">
              <div class="text-sm font-medium truncate">${item.title}</div>
              <div class="font-mono text-[11px] text-muted truncate">${item.sub}</div>
            </div>
            <span class="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 border border-line text-gold shrink-0">${item.group}${item.external ? ' ↗' : ''}</span>
          </button>
        `;
      })
      .join('');

    resultsEl.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
      btn.addEventListener('click', () => executeItem(filteredItems[Number(btn.dataset.cmdIdx)]));
    });
  };

  input.addEventListener('input', () => {
    activeIndex = 0;
    render(input.value);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filteredItems.length) {
        activeIndex = (activeIndex + 1) % filteredItems.length;
        render(input.value);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredItems.length) {
        activeIndex = (activeIndex - 1 + filteredItems.length) % filteredItems.length;
        render(input.value);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeItem(filteredItems[activeIndex]);
    }
  });

  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });

  dlg.querySelector('[data-close-palette]')?.addEventListener('click', () => dlg.close());

  dlg._render = () => {
    activeIndex = 0;
    input.value = '';
    render('');
  };

  return dlg;
}

export function openCommandPalette() {
  const dlg = ensurePalette();
  dlg._render();
  if (!dlg.open) dlg.showModal();
  dlg.querySelector('#alCmdInput')?.focus();
}

export function initCommandPalette() {
  if (window.__alCmdInit) return;
  window.__alCmdInit = true;
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCommandPalette();
    }
  });
}
