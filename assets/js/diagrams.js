/* Axel Loosme: Interactive Animated CAD Diagrams (zero external deps) */

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const DIAGRAM_STYLES = `
  .al-diag-shell {
    border: 1px solid var(--line);
    background: #060a12;
    color: #f5f2eb;
    overflow: hidden;
  }
  .al-diag-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.65rem;
    padding: 0.75rem 1rem;
    border-bottom: 1px solid rgba(245, 242, 235, 0.13);
    background: #0b1220;
  }
  .al-diag-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }
  .al-diag-btn {
    min-height: 40px;
    padding: 0.45rem 0.75rem;
    border: 1px solid rgba(245, 242, 235, 0.18);
    background: #060a12;
    color: #9aa7b8;
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    cursor: pointer;
    transition: border-color 150ms ease, color 150ms ease, background-color 150ms ease;
  }
  .al-diag-btn:hover,
  .al-diag-btn:focus-visible {
    border-color: #5faab5;
    color: #f5f2eb;
    outline: none;
  }
  .al-diag-btn[aria-pressed="true"] {
    border-color: #5faab5;
    background: rgba(95, 170, 181, 0.18);
    color: #f5f2eb;
  }
  .al-diag-btn-danger {
    border-color: rgba(255, 59, 66, 0.55);
    color: #ff8e92;
  }
  .al-diag-btn-danger[aria-pressed="true"] {
    border-color: #ff3b42;
    background: rgba(255, 59, 66, 0.22);
    color: #ffffff;
  }
  .al-diag-btn-gold {
    border-color: rgba(223, 176, 68, 0.65);
    color: #dfb044;
    background: rgba(223, 176, 68, 0.1);
  }
  .al-diag-btn-gold:hover,
  .al-diag-btn-gold:focus-visible {
    background: rgba(223, 176, 68, 0.22);
    color: #f5f2eb;
    border-color: #dfb044;
  }
  .al-diag-btn-green {
    border-color: rgba(34, 197, 94, 0.65);
    color: #4ade80;
    background: rgba(34, 197, 94, 0.14);
  }
  .al-diag-btn-green:hover,
  .al-diag-btn-green:focus-visible {
    background: rgba(34, 197, 94, 0.26);
    color: #ffffff;
    border-color: #22c55e;
  }
  .al-topo-layout {
    display: grid;
    grid-template-columns: 1fr;
  }
  @media (min-width: 1024px) {
    .al-topo-layout {
      grid-template-columns: minmax(0, 1.85fr) minmax(290px, 1fr);
    }
  }
  .al-diag-canvas-wrap {
    position: relative;
    background:
      radial-gradient(circle at 20% 25%, rgba(95, 170, 181, 0.11), transparent 45%),
      radial-gradient(circle at 80% 70%, rgba(223, 176, 68, 0.08), transparent 45%),
      #060a12;
    min-width: 0;
    overflow: hidden;
  }
  .al-diag-svg {
    display: block;
    width: 100%;
    height: auto;
  }
  .al-diag-inspector {
    border-top: 1px solid rgba(245, 242, 235, 0.13);
    background: #0b1220;
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1rem;
    min-width: 0;
  }
  @media (min-width: 1024px) {
    .al-diag-inspector {
      border-top: 0;
      border-left: 1px solid rgba(245, 242, 235, 0.13);
    }
  }
  .al-diag-meta-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0.7rem;
    border-top: 1px solid rgba(245, 242, 235, 0.12);
    padding-top: 0.75rem;
  }
  .al-diag-k {
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 10px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #5faab5;
  }
  .al-diag-v {
    font-size: 13px;
    line-height: 1.5;
    color: #cbd5e1;
    margin-top: 0.15rem;
  }
  .al-diag-statusline {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    padding: 0.6rem 1rem;
    border-top: 1px solid rgba(245, 242, 235, 0.12);
    background: #080e1a;
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 11px;
    color: #9aa7b8;
  }
  .al-trace-flow {
    stroke-dasharray: 8 6;
    animation: alDashMove 1.8s linear infinite;
  }
  .al-trace-fast {
    stroke-dasharray: 6 5;
    animation: alDashMove 1.1s linear infinite;
  }
  .al-trace-fault {
    stroke-dasharray: 4 7;
    animation: alDashFault 0.9s linear infinite;
  }
  .al-node-group {
    cursor: pointer;
    transition: opacity 220ms ease;
    outline: none;
  }
  .al-node-group:focus-visible .al-node-box {
    stroke: #f5f2eb;
    stroke-width: 2.2;
  }
  .al-node-pulse {
    animation: alPulseRing 2.6s ease-in-out infinite;
    transform-box: fill-box;
    transform-origin: center;
  }
  .al-stage-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0.75rem;
    padding: 1rem;
    border-top: 1px solid rgba(245, 242, 235, 0.13);
    background: #0b1220;
  }
  @media (min-width: 768px) {
    .al-stage-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  .al-stage-pill {
    padding: 0.75rem;
    border: 1px solid rgba(245, 242, 235, 0.12);
    background: #060a12;
  }
  @keyframes alDashMove {
    from { stroke-dashoffset: 28; }
    to { stroke-dashoffset: 0; }
  }
  @keyframes alDashFault {
    from { stroke-dashoffset: 0; }
    to { stroke-dashoffset: 22; }
  }
  @keyframes alPulseRing {
    0%, 100% { opacity: 0.25; transform: scale(1); }
    50% { opacity: 0.7; transform: scale(1.18); }
  }
  @media (prefers-reduced-motion: reduce) {
    .al-trace-flow,
    .al-trace-fast,
    .al-trace-fault,
    .al-node-pulse {
      animation: none;
    }
  }
`;

function injectDiagramStyles() {
  if (document.getElementById('al-diagram-styles')) return;
  const style = document.createElement('style');
  style.id = 'al-diagram-styles';
  style.textContent = DIAGRAM_STYLES;
  document.head.appendChild(style);
}

const TOPO_NODES = [
  {
    id: 'proxmox',
    label: 'Proxmox VE',
    sub: '2 Hosts · BKK',
    domain: 'Multi-Site Linux',
    layer: 'sweet',
    color: '#5faab5',
    x: 105,
    y: 120,
    role: 'Built and operated (Sweet Communication, Sep 2025 to Feb 2026)',
    problem: 'Replace ad-hoc servers and deliver segmented core services without commercial hypervisor fees.',
    tradeoff: 'Repurposed hardware has no vendor SLA or SAN cluster. Offset by clear documentation and runbooks.',
    metric: '77 endpoints across BKK + HHQ',
    href: '/sweet-infrastructure.html',
    linkLabel: 'Open Sweet Case Study'
  },
  {
    id: 'freeipa',
    label: 'FreeIPA + SSSD',
    sub: 'Identity · NFS',
    domain: 'Multi-Site Linux',
    layer: 'sweet',
    color: '#5faab5',
    x: 105,
    y: 265,
    role: 'Centralized logins, policies, and Google Workspace lifecycle sync',
    problem: '57 Xubuntu desktops needed central auth and home directories without Windows CAL cost.',
    tradeoff: 'Steeper Linux admin curve than AD, mitigated with bilingual BookStack triage guides.',
    metric: '57 Linux + 4 Windows endpoints',
    href: '/sweet-infrastructure.html',
    linkLabel: 'Open Sweet Case Study'
  },
  {
    id: 'wireguard',
    label: 'WireGuard Mesh',
    sub: 'BKK to HHQ VPN',
    domain: 'Network & Failover',
    layer: 'failover',
    color: '#5faab5',
    x: 315,
    y: 185,
    role: 'Encrypted site-to-site tunnel linking Bangkok and Hua Hin offices',
    problem: 'Keep branch traffic fast and encrypted across consumer/business ISP lines.',
    tradeoff: 'ISP instability affects the tunnel directly. Paired with local Hua Hin replica failover.',
    metric: '2 offices connected continuously',
    href: '/sweet-infrastructure.html',
    linkLabel: 'Open Sweet Case Study'
  },
  {
    id: 'huahin',
    label: 'Hua Hin Failover',
    sub: 'Local Replica',
    domain: 'Network & Failover',
    layer: 'failover',
    color: '#22c55e',
    x: 315,
    y: 350,
    role: 'Branch continuity replica supporting 16 Hua Hin staff endpoints',
    problem: 'Staff could not lose logins or core access if the Bangkok ISP or VPN dropped.',
    tradeoff: 'Extra replica patching and sync checks, paid back whenever the main link drops.',
    metric: '16 branch endpoints stay online',
    href: '/sweet-infrastructure.html',
    linkLabel: 'Open Sweet Case Study'
  },
  {
    id: 'zabbix',
    label: 'Zabbix + NetBox',
    sub: 'BookStack Truth',
    domain: 'Observability & Docs',
    layer: 'sweet',
    color: '#dfb044',
    x: 525,
    y: 115,
    role: 'Monitoring, IPAM port audits, and living bilingual documentation',
    problem: 'Spreadsheet notes went stale and faults showed up only after users reported them.',
    tradeoff: 'Requires discipline to update after every change. Cut incident detection times by 50%.',
    metric: '50% faster fault detection',
    href: '/sweet-infrastructure.html',
    linkLabel: 'Open Sweet Case Study'
  },
  {
    id: 'jamf',
    label: 'Jamf Pro + ABM',
    sub: '~500 Macs',
    domain: 'Enterprise MacOps',
    layer: 'newwave',
    color: '#dfb044',
    x: 730,
    y: 120,
    role: 'Designed and launched platform + 2 to 3 person MacOps team (New Wave Group)',
    problem: 'Manual Mac setup could not keep up with creative teams on fixed catalog deadlines.',
    tradeoff: 'More upfront enrollment design, followed by repeatable zero-touch provisioning.',
    metric: '~500 Macs · Zero-Touch ABM',
    href: '/new-wave-infrastructure.html',
    linkLabel: 'Open New Wave Case Study'
  },
  {
    id: 'm365',
    label: 'M365 & Entra ID',
    sub: '~30 Subsidiaries',
    domain: 'Enterprise Cloud',
    layer: 'newwave',
    color: '#dfb044',
    x: 730,
    y: 265,
    role: 'Led 12-person M365 migration team and 10-person KACE-to-Intune team',
    problem: 'Aging file servers and local AD across ~30 subsidiaries serving 5,000+ users.',
    tradeoff: 'Complex permission cleanup with local IT contacts before moving production files.',
    metric: '5,000+ users · 25+ countries',
    href: '/microsoft365-migration.html',
    linkLabel: 'Open M365 Case Study'
  },
  {
    id: 'cooling',
    label: 'Cooling & DR',
    sub: 'Arcserve + Room',
    domain: 'Incident & Recovery',
    layer: 'failover',
    color: '#ff3b42',
    x: 525,
    y: 350,
    role: '2-person backup team + New Wave emergency team for critical incidents',
    problem: 'Air-conditioning failure hit a server room; recovery had to be documented and tested.',
    tradeoff: 'Responded on site, then revised emergency procedures and added room monitoring.',
    metric: 'Restore drills + room alerts',
    href: '/new-wave-infrastructure.html',
    linkLabel: 'Open Recovery Notes'
  }
];

const TOPO_EDGES = [
  { id: 'e1', from: 'proxmox', to: 'freeipa', label: 'LDAP / Kerberos', color: '#5faab5', layer: 'sweet' },
  { id: 'e2', from: 'proxmox', to: 'wireguard', label: 'Site Trunk', color: '#5faab5', layer: 'sweet' },
  { id: 'e3', from: 'freeipa', to: 'wireguard', label: 'Auth Sync', color: '#5faab5', layer: 'sweet' },
  { id: 'e4', from: 'wireguard', to: 'huahin', label: 'BKK to HHQ Tunnel', color: '#5faab5', layer: 'failover', droppable: true },
  { id: 'e5', from: 'proxmox', to: 'zabbix', label: 'Agent Telemetry', color: '#dfb044', layer: 'sweet' },
  { id: 'e6', from: 'zabbix', to: 'cooling', label: 'Alerts & Runbooks', color: '#ff3b42', layer: 'failover' },
  { id: 'e7', from: 'zabbix', to: 'jamf', label: 'Fleet Visibility', color: '#dfb044', layer: 'newwave' },
  { id: 'e8', from: 'jamf', to: 'm365', label: 'Entra SSO / MDM', color: '#dfb044', layer: 'newwave' },
  { id: 'e9', from: 'm365', to: 'cooling', label: 'Backup & Restore', color: '#ff3b42', layer: 'newwave' },
  { id: 'e10', from: 'freeipa', to: 'huahin', label: 'Replica Seed', color: '#22c55e', layer: 'failover', backupPath: true }
];

function nodeById(id) {
  return TOPO_NODES.find((n) => n.id === id);
}

function edgePath(a, b, curveOffset = 0) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2 + curveOffset;
  return `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`;
}

class ALInfraTopology extends HTMLElement {
  connectedCallback() {
    injectDiagramStyles();
    this.filter = 'all';
    this.selectedId = 'wireguard';
    this.linkDropped = false;
    this.render();
  }

  matchesFilter(itemLayer, id) {
    if (this.filter === 'all') return true;
    if (this.filter === 'sweet') return itemLayer === 'sweet' || id === 'wireguard' || id === 'huahin';
    if (this.filter === 'newwave') return itemLayer === 'newwave' || id === 'jamf' || id === 'm365' || id === 'cooling' || id === 'zabbix';
    if (this.filter === 'failover') return itemLayer === 'failover' || id === 'proxmox' || id === 'zabbix' || id === 'freeipa';
    return true;
  }

  render() {
    const selected = nodeById(this.selectedId) || TOPO_NODES[0];
    const connectedEdgeIds = new Set(
      TOPO_EDGES.filter((e) => e.from === selected.id || e.to === selected.id).map((e) => e.id)
    );
    const connectedNames = TOPO_EDGES
      .filter((e) => connectedEdgeIds.has(e.id))
      .map((e) => {
        const other = e.from === selected.id ? nodeById(e.to) : nodeById(e.from);
        return `${other.label} (${e.label})`;
      });

    const zonesSvg = `
      <rect x="28" y="48" width="368" height="360" rx="2" fill="rgba(95,170,181,0.035)" stroke="rgba(95,170,181,0.22)" stroke-dasharray="4 4" />
      <text x="42" y="68" fill="#5faab5" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.4">ZONE A // SWEET MULTI-SITE (BKK + HHQ)</text>

      <rect x="422" y="48" width="390" height="360" rx="2" fill="rgba(223,176,68,0.03)" stroke="rgba(223,176,68,0.22)" stroke-dasharray="4 4" />
      <text x="436" y="68" fill="#dfb044" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.4">ZONE B // NEW WAVE ENTERPRISE &amp; OBSERVABILITY</text>
    `;

    const edgesSvg = TOPO_EDGES.map((e, idx) => {
      const a = nodeById(e.from);
      const b = nodeById(e.to);
      const curve = idx % 2 === 0 ? -18 : 22;
      const d = edgePath(a, b, e.backupPath ? 46 : curve);
      const inFilter = this.filter === 'all' || this.matchesFilter(e.layer, e.from) && this.matchesFilter(e.layer, e.to);
      const isConnected = connectedEdgeIds.has(e.id);
      const isDropped = this.linkDropped && e.droppable;
      const isFailoverActive = this.linkDropped && e.backupPath;
      const stroke = isDropped ? '#ff3b42' : isFailoverActive ? '#22c55e' : e.color;
      const opacity = !inFilter ? 0.14 : isConnected || isDropped || isFailoverActive ? 0.96 : 0.42;
      const cls = isDropped ? 'al-trace-fault' : isFailoverActive ? 'al-trace-fast' : 'al-trace-flow';
      const width = isConnected || isDropped || isFailoverActive ? 2.6 : 1.5;

      const packet = !REDUCED_MOTION && opacity > 0.35 && !isDropped
        ? `<circle r="${isFailoverActive ? 4.2 : 3.2}" fill="${stroke}" filter="url(#alGlow)">
            <animateMotion dur="${isFailoverActive ? '1.6s' : (2.8 + (idx % 3) * 0.7).toFixed(1) + 's'}" repeatCount="indefinite" path="${d}" />
          </circle>`
        : '';

      const midX = (a.x + b.x) / 2;
      const midY = (a.y + b.y) / 2 + (e.backupPath ? 28 : curve * 0.55);
      const tagText = isDropped ? 'LINK DROPPED' : isFailoverActive ? 'FAILOVER ACTIVE' : e.label;

      return `
        <g opacity="${opacity}">
          <path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-opacity="0.28" />
          <path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" class="${cls}" />
          ${packet}
          ${(isConnected || isDropped || isFailoverActive) ? `
            <rect x="${midX - 54}" y="${midY - 9}" width="108" height="16" rx="2" fill="#060a12" stroke="${stroke}" stroke-opacity="0.55" stroke-width="0.9" />
            <text x="${midX}" y="${midY + 2}" text-anchor="middle" fill="${isDropped ? '#ff8e92' : '#e2e8f0'}" font-family="JetBrains Mono, monospace" font-size="8.5">${tagText}</text>
          ` : ''}
        </g>
      `;
    }).join('');

    const nodesSvg = TOPO_NODES.map((n) => {
      const isSelected = n.id === selected.id;
      const activeLayer = this.matchesFilter(n.layer, n.id);
      const isFailoverHero = this.linkDropped && n.id === 'huahin';
      const isAlertHero = this.linkDropped && n.id === 'wireguard';
      const accent = isAlertHero ? '#ff3b42' : isFailoverHero ? '#22c55e' : n.color;
      const opacity = activeLayer || isSelected ? 1 : 0.28;
      const w = 138;
      const h = 58;
      const rx = n.x - w / 2;
      const ry = n.y - h / 2;

      return `
        <g class="al-node-group" data-node="${n.id}" tabindex="0" role="button" aria-pressed="${isSelected}" aria-label="${n.label}: ${n.sub}" opacity="${opacity}">
          ${(isSelected || isFailoverHero || isAlertHero) ? `
            <rect x="${rx - 5}" y="${ry - 5}" width="${w + 10}" height="${h + 10}" rx="4" fill="none" stroke="${accent}" stroke-width="1.4" class="al-node-pulse" />
          ` : ''}
          <rect class="al-node-box" x="${rx}" y="${ry}" width="${w}" height="${h}" rx="2" fill="#0b1220" stroke="${isSelected || isFailoverHero || isAlertHero ? accent : 'rgba(245,242,235,0.22)'}" stroke-width="${isSelected ? 1.9 : 1.1}" />
          <rect x="${rx}" y="${ry}" width="4" height="${h}" fill="${accent}" />
          <circle cx="${rx + w - 12}" cy="${ry + 13}" r="3.5" fill="${isAlertHero ? '#ff3b42' : isFailoverHero ? '#22c55e' : accent}" filter="url(#alGlow)" />
          <text x="${rx + 14}" y="${ry + 24}" fill="#f5f2eb" font-family="Space Grotesk, sans-serif" font-size="12.5" font-weight="700">${n.label}</text>
          <text x="${rx + 14}" y="${ry + 42}" fill="#9aa7b8" font-family="JetBrains Mono, monospace" font-size="9.5">${isFailoverHero ? 'REPLICA ONLINE' : isAlertHero ? 'TUNNEL FAULT' : n.sub}</text>
        </g>
      `;
    }).join('');

    this.innerHTML = `
      <div class="al-diag-shell">
        <div class="al-diag-toolbar">
          <div class="al-diag-tabs" role="group" aria-label="Topology layer filters">
            <button type="button" class="al-diag-btn" data-filter="all" aria-pressed="${this.filter === 'all'}">All Systems</button>
            <button type="button" class="al-diag-btn" data-filter="sweet" aria-pressed="${this.filter === 'sweet'}">Sweet Linux</button>
            <button type="button" class="al-diag-btn" data-filter="newwave" aria-pressed="${this.filter === 'newwave'}">New Wave M365</button>
            <button type="button" class="al-diag-btn" data-filter="failover" aria-pressed="${this.filter === 'failover'}">Incident &amp; Failover</button>
          </div>
          <button type="button" class="al-diag-btn al-diag-btn-danger" data-toggle-drop aria-pressed="${this.linkDropped}">
            ${this.linkDropped ? 'Restore BKK to HHQ Link' : 'Simulate Link Drop'}
          </button>
        </div>

        <div class="al-topo-layout">
          <div class="al-diag-canvas-wrap">
            <svg viewBox="0 0 840 440" class="al-diag-svg" role="img" aria-label="Interactive infrastructure topology diagram">
              <defs>
                <pattern id="alCadGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(95,170,181,0.08)" stroke-width="0.7" />
                </pattern>
                <filter id="alGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <rect width="840" height="440" fill="url(#alCadGrid)" />
              ${zonesSvg}
              ${edgesSvg}
              ${nodesSvg}
            </svg>
          </div>

          <aside class="al-diag-inspector" aria-live="polite">
            <div style="display:flex; flex-direction:column; gap:0.65rem;">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem;">
                <span class="al-diag-k" style="color:${selected.color};">${selected.domain}</span>
                <span style="font-family:JetBrains Mono,monospace; font-size:10px; color:${this.linkDropped && selected.id === 'wireguard' ? '#ff8e92' : '#4ade80'};">
                  ${this.linkDropped && selected.id === 'wireguard' ? 'FAULT SIMULATED' : 'INSPECTING'}
                </span>
              </div>
              <h3 style="font-family:Space Grotesk,sans-serif; font-size:1.35rem; font-weight:700; color:#f5f2eb; margin:0;">
                ${selected.label}
              </h3>
              <div style="font-family:JetBrains Mono,monospace; font-size:11px; color:#dfb044;">
                ${selected.metric}
              </div>

              <div class="al-diag-meta-grid">
                <div>
                  <div class="al-diag-k">Ownership</div>
                  <div class="al-diag-v">${selected.role}</div>
                </div>
                <div>
                  <div class="al-diag-k">Problem Solved</div>
                  <div class="al-diag-v">${selected.problem}</div>
                </div>
                <div>
                  <div class="al-diag-k">Trade-Off</div>
                  <div class="al-diag-v">${selected.tradeoff}</div>
                </div>
                <div>
                  <div class="al-diag-k">Connected Links</div>
                  <div class="al-diag-v" style="font-family:JetBrains Mono,monospace; font-size:11px;">${connectedNames.join(' · ')}</div>
                </div>
              </div>
            </div>

            <div style="padding-top:0.75rem; border-top:1px solid rgba(245,242,235,0.12); display:flex; align-items:center; justify-content:space-between; gap:0.75rem;">
              <a href="${selected.href}" class="al-diag-btn al-diag-btn-gold" style="text-decoration:none; display:inline-flex; align-items:center;">
                ${selected.linkLabel} →
              </a>
            </div>
          </aside>
        </div>

        <div class="al-diag-statusline">
          <span>Click or focus any node to trace its links.</span>
          <span style="color:${this.linkDropped ? '#4ade80' : '#5faab5'};">
            ${this.linkDropped ? 'SIMULATION: BKK to HHQ tunnel dropped. Hua Hin local replica stays online.' : 'STATUS: All 8 nodes active. 10 encrypted/monitored traces.'}
          </span>
        </div>
      </div>
    `;

    this.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.filter = btn.dataset.filter;
        this.render();
      });
    });

    this.querySelector('[data-toggle-drop]')?.addEventListener('click', () => {
      this.linkDropped = !this.linkDropped;
      if (this.linkDropped) this.selectedId = 'huahin';
      this.render();
    });

    this.querySelectorAll('[data-node]').forEach((el) => {
      const select = () => {
        this.selectedId = el.dataset.node;
        this.render();
      };
      el.addEventListener('click', select);
      el.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          select();
        }
      });
    });
  }
}

const AI_STAGES = [
  {
    id: 0,
    short: 'Host Logs',
    sub: 'Zabbix + Local',
    zone: 'LOCAL PRIVATE OPS',
    color: '#5faab5',
    x: 82,
    y: 138,
    runs: 'Server telemetry, Zabbix alerts, and workstation logs captured inside the internal network.',
    boundary: 'Private internal data never leaves to public LLM APIs.',
    link: '/sweet-infrastructure.html',
    linkText: 'Sweet Monitoring Notes'
  },
  {
    id: 1,
    short: 'Local SLMs',
    sub: 'Ollama / LM Studio',
    zone: 'LOCAL PRIVATE OPS',
    color: '#5faab5',
    x: 224,
    y: 138,
    runs: 'Small language models summarize noisy logs and draft triage hypotheses in Atomator SLM tests.',
    boundary: 'Read-only analysis. Outputs cannot modify live configs directly.',
    link: '/lab/',
    linkText: 'Open GitHub Lab'
  },
  {
    id: 2,
    short: 'Coding Agents',
    sub: 'MCP + Tests',
    zone: 'LOCAL PRIVATE OPS',
    color: '#dfb044',
    x: 366,
    y: 138,
    runs: 'Antigravity, Codex, and Claude Code draft code and scripts over scoped MCP tool connections.',
    boundary: 'Least-privilege permissions. Every proposed diff goes to automated checks first.',
    link: '/engineering/',
    linkText: 'Open /engineering/'
  },
  {
    id: 3,
    short: 'PathOps RBAC',
    sub: 'Role Separation',
    zone: 'GOVERNANCE GATE',
    color: '#dfb044',
    x: 508,
    y: 138,
    runs: 'Server-resolved role grants keep authoring, review, and release authority strictly separated.',
    boundary: 'The writer cannot approve or ship the same change.',
    link: '/pathops/',
    linkText: 'Open PathOps Page'
  },
  {
    id: 4,
    short: 'SHA-256 Gate',
    sub: 'Emulator Checks',
    zone: 'GOVERNANCE GATE',
    color: '#22c55e',
    x: 650,
    y: 138,
    runs: 'Exact byte/digest verification and automated Firebase Emulator tests validate behavior before staging.',
    boundary: 'Failed checksum or test halts promotion automatically.',
    link: '/pathassure/',
    linkText: 'Open PathAssure Page'
  },
  {
    id: 5,
    short: 'Human Sign-Off',
    sub: 'Final Authority',
    zone: 'HUMAN APPROVAL',
    color: '#ff3b42',
    x: 792,
    y: 138,
    runs: 'A named operator reviews the evidence, risk summary, and rollback plan before approving.',
    boundary: 'Production changes and site handovers always wait for a human click.',
    link: '/pathops/',
    linkText: 'See Approval Model'
  }
];

class ALAiFlow extends HTMLElement {
  connectedCallback() {
    injectDiagramStyles();
    this.activeStage = 3;
    this.simState = 'idle'; // idle | running | awaiting | approved | rejected
    this.simStep = -1;
    this._timer = null;
    this.render();
  }

  disconnectedCallback() {
    if (this._timer) clearInterval(this._timer);
  }

  startSimulation() {
    if (this._timer) clearInterval(this._timer);
    this.simState = 'running';
    this.simStep = 0;
    this.activeStage = 0;
    this.render();

    const stepMs = REDUCED_MOTION ? 120 : 520;
    this._timer = setInterval(() => {
      this.simStep += 1;
      this.activeStage = Math.min(this.simStep, 5);
      if (this.simStep >= 5) {
        clearInterval(this._timer);
        this._timer = null;
        this.simState = 'awaiting';
      }
      this.render();
    }, stepMs);
  }

  render() {
    const stage = AI_STAGES[this.activeStage];

    const busSvg = AI_STAGES.slice(0, 5).map((s, idx) => {
      const next = AI_STAGES[idx + 1];
      const passed = this.simStep > idx || this.simState === 'approved';
      const rejected = this.simState === 'rejected' && idx === 4;
      const stroke = rejected ? '#ff3b42' : passed ? '#22c55e' : s.color;
      const d = `M ${s.x + 56} ${s.y} L ${next.x - 56} ${next.y}`;
      return `
        <g>
          <path d="${d}" stroke="${stroke}" stroke-opacity="0.26" stroke-width="3" fill="none" />
          <path d="${d}" stroke="${stroke}" stroke-width="2" fill="none" class="${this.simState === 'running' && this.simStep === idx ? 'al-trace-fast' : 'al-trace-flow'}" />
        </g>
      `;
    }).join('');

    const nodesSvg = AI_STAGES.map((s) => {
      const isSelected = s.id === this.activeStage;
      const isDone = (this.simState === 'running' || this.simState === 'awaiting' || this.simState === 'approved') && s.id < this.simStep;
      const isAwaiting = this.simState === 'awaiting' && s.id === 5;
      const isApproved = this.simState === 'approved' && s.id === 5;
      const isRejected = this.simState === 'rejected' && s.id === 5;
      const accent = isApproved || isDone ? '#22c55e' : isAwaiting ? '#dfb044' : isRejected ? '#ff3b42' : s.color;

      const badge = isDone
        ? 'OK'
        : isAwaiting
        ? 'HOLD'
        : isApproved
        ? 'PASS'
        : isRejected
        ? 'STOP'
        : `0${s.id + 1}`;

      return `
        <g class="al-node-group" data-stage="${s.id}" tabindex="0" role="button" aria-pressed="${isSelected}" aria-label="${s.short}: ${s.sub}">
          ${(isSelected || isAwaiting) ? `
            <rect x="${s.x - 60}" y="${s.y - 43}" width="120" height="86" rx="4" fill="none" stroke="${accent}" stroke-width="1.5" class="al-node-pulse" />
          ` : ''}
          <rect class="al-node-box" x="${s.x - 56}" y="${s.y - 38}" width="112" height="76" rx="2" fill="#0b1220" stroke="${isSelected || isDone || isAwaiting || isApproved || isRejected ? accent : 'rgba(245,242,235,0.2)'}" stroke-width="${isSelected || isAwaiting ? 2 : 1.1}" />
          <rect x="${s.x - 56}" y="${s.y - 38}" width="112" height="3" fill="${accent}" />
          <text x="${s.x - 46}" y="${s.y - 18}" fill="${accent}" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">${badge}</text>
          <circle cx="${s.x + 44}" cy="${s.y - 21}" r="3.2" fill="${accent}" filter="url(#alAiGlow)" />
          <text x="${s.x}" y="${s.y + 6}" text-anchor="middle" fill="#f5f2eb" font-family="Space Grotesk, sans-serif" font-size="11.5" font-weight="700">${s.short}</text>
          <text x="${s.x}" y="${s.y + 24}" text-anchor="middle" fill="#9aa7b8" font-family="JetBrains Mono, monospace" font-size="8.8">${s.sub}</text>
        </g>
      `;
    }).join('');

    const statusText =
      this.simState === 'running'
        ? `STEP 0${this.simStep + 1} // Verifying ${AI_STAGES[this.simStep].short}...`
        : this.simState === 'awaiting'
        ? 'AWAITING HUMAN APPROVAL // Checks passed. Choose Approve or Reject.'
        : this.simState === 'approved'
        ? 'CHANGE APPROVED // Audit receipt recorded with human sign-off.'
        : this.simState === 'rejected'
        ? 'CHANGE REJECTED // Blocked safely at Stage 06. Nothing deployed.'
        : 'Click any stage to inspect boundaries, or run a simulated change request.';

    this.innerHTML = `
      <div class="al-diag-shell">
        <div class="al-diag-toolbar">
          <div style="font-family:JetBrains Mono,monospace; font-size:11px; color:#dfb044; letter-spacing:0.1em; text-transform:uppercase;">
            Interactive AI Governance &amp; Control Pipeline
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:0.45rem;">
            ${this.simState === 'awaiting' ? `
              <button type="button" class="al-diag-btn al-diag-btn-green" data-ai-approve>Approve Change</button>
              <button type="button" class="al-diag-btn al-diag-btn-danger" data-ai-reject>Reject Change</button>
            ` : `
              <button type="button" class="al-diag-btn al-diag-btn-gold" data-ai-sim>
                ${this.simState === 'idle' ? 'Simulate Change Request' : 'Run Again'}
              </button>
            `}
          </div>
        </div>

        <div class="al-diag-canvas-wrap">
          <svg viewBox="0 0 874 235" class="al-diag-svg" role="img" aria-label="Interactive Applied AI human-in-the-loop control pipeline">
            <defs>
              <pattern id="alAiGrid" width="22" height="22" patternUnits="userSpaceOnUse">
                <path d="M 22 0 L 0 0 0 22" fill="none" stroke="rgba(223,176,68,0.07)" stroke-width="0.7" />
              </pattern>
              <filter id="alAiGlow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="2.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="874" height="235" fill="url(#alAiGrid)" />

            <rect x="18" y="30" width="414" height="174" rx="2" fill="rgba(95,170,181,0.035)" stroke="rgba(95,170,181,0.22)" stroke-dasharray="4 4" />
            <text x="30" y="50" fill="#5faab5" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="1.2">1. LOCAL PRIVATE OPS &amp; AGENT DRAFTING</text>

            <rect x="444" y="30" width="270" height="174" rx="2" fill="rgba(34,197,94,0.03)" stroke="rgba(34,197,94,0.24)" stroke-dasharray="4 4" />
            <text x="456" y="50" fill="#4ade80" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="1.2">2. RBAC &amp; SHA-256 GATES</text>

            <rect x="726" y="30" width="132" height="174" rx="2" fill="rgba(255,59,66,0.04)" stroke="rgba(255,59,66,0.34)" stroke-dasharray="4 4" />
            <text x="792" y="50" text-anchor="middle" fill="#ff8e92" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="1">3. HUMAN GATE</text>

            ${busSvg}
            ${nodesSvg}
          </svg>
        </div>

        <div class="al-stage-grid" aria-live="polite">
          <div class="al-stage-pill">
            <div class="al-diag-k" style="color:${stage.color};">Stage 0${stage.id + 1} // ${stage.short}</div>
            <div class="al-diag-v">${stage.runs}</div>
          </div>
          <div class="al-stage-pill">
            <div class="al-diag-k">Control Boundary</div>
            <div class="al-diag-v">${stage.boundary}</div>
          </div>
          <div class="al-stage-pill" style="display:flex; flex-direction:column; justify-content:space-between; gap:0.5rem;">
            <div>
              <div class="al-diag-k">Zone</div>
              <div class="al-diag-v" style="font-family:JetBrains Mono,monospace; font-size:11px; color:#f5f2eb;">${stage.zone}</div>
            </div>
            <a href="${stage.link}" style="font-family:JetBrains Mono,monospace; font-size:11px; color:#dfb044; text-decoration:none;">${stage.linkText} →</a>
          </div>
        </div>

        <div class="al-diag-statusline">
          <span style="color:${this.simState === 'awaiting' ? '#dfb044' : this.simState === 'approved' ? '#4ade80' : this.simState === 'rejected' ? '#ff8e92' : '#9aa7b8'};">
            ${statusText}
          </span>
          <span>Reduced-motion ready</span>
        </div>
      </div>
    `;

    this.querySelector('[data-ai-sim]')?.addEventListener('click', () => this.startSimulation());
    this.querySelector('[data-ai-approve]')?.addEventListener('click', () => {
      this.simState = 'approved';
      this.activeStage = 5;
      this.render();
    });
    this.querySelector('[data-ai-reject]')?.addEventListener('click', () => {
      this.simState = 'rejected';
      this.activeStage = 5;
      this.render();
    });

    this.querySelectorAll('[data-stage]').forEach((el) => {
      const pick = () => {
        this.activeStage = Number(el.dataset.stage);
        this.render();
      };
      el.addEventListener('click', pick);
      el.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          pick();
        }
      });
    });
  }
}

if (!customElements.get('al-infra-topology')) customElements.define('al-infra-topology', ALInfraTopology);
if (!customElements.get('al-ai-flow')) customElements.define('al-ai-flow', ALAiFlow);
