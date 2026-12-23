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
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background:
      radial-gradient(circle at 18% 22%, rgba(95, 170, 181, 0.12), transparent 46%),
      radial-gradient(circle at 82% 76%, rgba(223, 176, 68, 0.08), transparent 46%),
      #060a12;
    min-width: 0;
    overflow: hidden;
  }
  .al-diag-svg-stage {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.5rem 0.25rem;
  }
  .al-diag-legend {
    border-top: 1px solid rgba(245, 242, 235, 0.1);
    background: rgba(8, 14, 26, 0.85);
    padding: 0.5rem 0.9rem;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 10px;
    color: #9aa7b8;
  }
  .al-diag-legend-group {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.85rem;
  }
  .al-diag-legend-item {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    letter-spacing: 0.06em;
  }
  .al-diag-swatch {
    width: 14px;
    height: 2px;
    display: inline-block;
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
    domain: 'Sweet Communication',
    zone: 'sweet',
    layer: 'sweet',
    color: '#5faab5',
    x: 112,
    y: 120,
    role: 'Built and operated (Sweet Communication, Sep 2025 to Feb 2026)',
    ownership: 'IMPLEMENTED',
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
    domain: 'Sweet Communication',
    zone: 'sweet',
    layer: 'sweet',
    color: '#5faab5',
    x: 112,
    y: 265,
    role: 'Centralized logins, policies, and Google Workspace lifecycle sync (Sweet)',
    ownership: 'IMPLEMENTED',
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
    domain: 'Sweet Communication',
    zone: 'sweet',
    layer: 'failover',
    color: '#5faab5',
    x: 300,
    y: 185,
    role: 'Encrypted site-to-site tunnel linking Bangkok and Hua Hin offices (Sweet)',
    ownership: 'IMPLEMENTED',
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
    domain: 'Sweet Communication',
    zone: 'sweet',
    layer: 'failover',
    color: '#22c55e',
    x: 300,
    y: 350,
    role: 'Branch continuity replica supporting 16 Hua Hin staff endpoints (Sweet)',
    ownership: 'IMPLEMENTED',
    problem: 'Staff could not lose logins or core access if the Bangkok ISP or VPN dropped.',
    tradeoff: 'Extra replica patching and sync checks, paid back whenever the main link drops.',
    metric: '16 branch endpoints stay online',
    href: '/sweet-infrastructure.html',
    linkLabel: 'Open Sweet Case Study'
  },
  {
    id: 'vmware',
    label: 'VMware & NetBox',
    sub: 'vSphere · Port Audits',
    domain: 'New Wave Group',
    zone: 'newwave',
    layer: 'newwave',
    color: '#dfb044',
    x: 535,
    y: 120,
    role: 'VMware vSphere/ESXi, Dell PowerEdge/SAN/UPS, NetBox port audits, and SysAid (New Wave)',
    ownership: 'SUPPORTED',
    problem: 'Keep central data-center hosts, rack port maps, and change workflows traceable across sites.',
    tradeoff: 'Ongoing documentation discipline required whenever hardware or ports change.',
    metric: 'Sweden, Belgium & Netherlands IT',
    href: '/new-wave-infrastructure.html',
    linkLabel: 'Open New Wave Case Study'
  },
  {
    id: 'jamf',
    label: 'Jamf Pro + ABM',
    sub: '~500 Macs',
    domain: 'New Wave Group',
    zone: 'newwave',
    layer: 'newwave',
    color: '#dfb044',
    x: 725,
    y: 120,
    role: 'Designed and launched platform + 2 to 3 person MacOps team (New Wave Group)',
    ownership: 'LED',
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
    domain: 'New Wave Group',
    zone: 'newwave',
    layer: 'newwave',
    color: '#dfb044',
    x: 725,
    y: 265,
    role: 'Led 12-person M365 migration team and 10-person KACE-to-Intune team (New Wave Group)',
    ownership: 'LED',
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
    domain: 'New Wave Group',
    zone: 'newwave',
    layer: 'failover',
    color: '#ff3b42',
    x: 535,
    y: 350,
    role: '2-person backup team + New Wave emergency team for critical incidents',
    ownership: 'SUPPORTED',
    problem: 'Air-conditioning failure hit a server room; recovery had to be documented and tested.',
    tradeoff: 'Responded on site, then revised emergency procedures and added room monitoring.',
    metric: 'Restore drills + room alerts',
    href: '/new-wave-infrastructure.html',
    linkLabel: 'Open Recovery Notes'
  }
];

const TOPO_EDGES = [
  // Zone A: Sweet Communication only (strictly intra-zone)
  { id: 'e1', from: 'proxmox', to: 'freeipa', label: 'LDAP / Kerberos', color: '#5faab5', layer: 'sweet' },
  { id: 'e2', from: 'proxmox', to: 'wireguard', label: 'Site Trunk', color: '#5faab5', layer: 'sweet' },
  { id: 'e3', from: 'freeipa', to: 'wireguard', label: 'Auth Sync', color: '#5faab5', layer: 'sweet' },
  { id: 'e4', from: 'wireguard', to: 'huahin', label: 'BKK to HHQ Tunnel', color: '#5faab5', layer: 'failover', droppable: true },
  { id: 'e5', from: 'freeipa', to: 'huahin', label: 'Replica Seed', color: '#22c55e', layer: 'failover', backupPath: true },
  // Zone B: New Wave Group only (strictly intra-zone)
  { id: 'e6', from: 'vmware', to: 'cooling', label: 'Room Alerts & DR', color: '#ff3b42', layer: 'failover' },
  { id: 'e7', from: 'vmware', to: 'm365', label: 'AD / File Migration', color: '#dfb044', layer: 'newwave' },
  { id: 'e8', from: 'jamf', to: 'm365', label: 'Entra SSO / MDM', color: '#dfb044', layer: 'newwave' }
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
    this.env = 'sweet';
    this.selectedId = 'wireguard';
    this.linkDropped = false;
    this.coolingAlert = false;
    this.render();
  }

  render() {
    const isSweet = this.env === 'sweet';
    const nodeW = isSweet ? 196 : 224;
    const nodeH = 76;

    const layoutMap = isSweet
      ? {
          proxmox: { x: 152, y: 138 },
          freeipa: { x: 152, y: 326 },
          wireguard: { x: 420, y: 138 },
          huahin: { x: 688, y: 326 }
        }
      : {
          vmware: { x: 199, y: 142 },
          cooling: { x: 199, y: 322 },
          m365: { x: 641, y: 142 },
          jamf: { x: 641, y: 322 }
        };

    const envNodes = TOPO_NODES
      .filter((n) => n.zone === this.env)
      .map((n) => ({ ...n, ...layoutMap[n.id] }));

    const envNodeIds = new Set(envNodes.map((n) => n.id));
    const envEdges = TOPO_EDGES.filter((e) => envNodeIds.has(e.from) && envNodeIds.has(e.to));

    const envNodeById = (id) => envNodes.find((n) => n.id === id);
    const selected = envNodeById(this.selectedId) || envNodes[0];

    const connectedEdgeIds = new Set(
      envEdges.filter((e) => e.from === selected.id || e.to === selected.id).map((e) => e.id)
    );
    const connectedNames = envEdges
      .filter((e) => connectedEdgeIds.has(e.id))
      .map((e) => {
        const other = e.from === selected.id ? envNodeById(e.to) : envNodeById(e.from);
        return `${other.label} (${e.label})`;
      });

    const accentEnv = isSweet ? '#5faab5' : '#dfb044';
    const dwgId = isSweet
      ? 'DWG-TOPO-A // SWEET COMMUNICATION'
      : 'DWG-TOPO-B // NEW WAVE GROUP';

    const routeMap = isSweet
      ? {
          e1: {
            d: 'M 152 176 L 152 288',
            p1: [152, 176],
            p2: [152, 288],
            lx: 152,
            ly: 232
          },
          e2: {
            d: 'M 250 138 L 322 138',
            p1: [250, 138],
            p2: [322, 138],
            lx: 286,
            ly: 82
          },
          e3: {
            d: 'M 250 308 L 404 308 Q 420 308 420 292 L 420 176',
            p1: [250, 308],
            p2: [420, 176],
            lx: 420,
            ly: 240
          },
          e4: {
            d: 'M 518 154 L 672 154 Q 688 154 688 170 L 688 288',
            p1: [518, 154],
            p2: [688, 288],
            lx: 688,
            ly: 224
          },
          e5: {
            d: 'M 250 342 L 590 342',
            p1: [250, 342],
            p2: [590, 342],
            lx: 420,
            ly: 342
          }
        }
      : {
          e6: {
            d: 'M 199 180 L 199 284',
            p1: [199, 180],
            p2: [199, 284],
            lx: 199,
            ly: 232
          },
          e7: {
            d: 'M 311 142 L 529 142',
            p1: [311, 142],
            p2: [529, 142],
            lx: 420,
            ly: 142
          },
          e8: {
            d: 'M 641 180 L 641 284',
            p1: [641, 180],
            p2: [641, 284],
            lx: 641,
            ly: 232
          }
        };

    const frameSvg = isSweet
      ? `
        <rect x="20" y="16" width="800" height="404" rx="2" fill="rgba(95,170,181,0.02)" stroke="rgba(95,170,181,0.28)" stroke-dasharray="4 4" />
        <text x="36" y="37" fill="#5faab5" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.2">SWEET COMMUNICATION // INDEPENDENT ENVIRONMENT</text>

        <rect x="36" y="50" width="232" height="352" rx="2" fill="rgba(95,170,181,0.035)" stroke="rgba(95,170,181,0.34)" stroke-dasharray="3 3" />
        <text x="48" y="69" fill="#5faab5" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="0.9">BANGKOK HQ // 61 ENDPOINTS</text>

        <rect x="304" y="50" width="232" height="156" rx="2" fill="rgba(95,170,181,0.025)" stroke="rgba(95,170,181,0.28)" />
        <text x="316" y="69" fill="#5faab5" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="0.9">ENCRYPTED WAN</text>

        <rect x="572" y="50" width="232" height="352" rx="2" fill="rgba(34,197,94,0.03)" stroke="${this.linkDropped ? 'rgba(223,176,68,0.48)' : 'rgba(34,197,94,0.34)'}" stroke-dasharray="3 3" />
        <text x="584" y="69" fill="${this.linkDropped ? '#dfb044' : '#4ade80'}" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="0.9">HUA HIN BRANCH // 16 ENDPOINTS</text>

        <rect x="590" y="82" width="196" height="38" rx="2" fill="#0b1220" stroke="${this.linkDropped ? 'rgba(223,176,68,0.55)' : 'rgba(34,197,94,0.38)'}" stroke-width="1" />
        <text x="602" y="97" fill="#67778c" font-family="JetBrains Mono, monospace" font-size="8" letter-spacing="0.9">BRANCH CONTINUITY</text>
        <text x="602" y="111" fill="${this.linkDropped ? '#dfb044' : '#4ade80'}" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="600">${this.linkDropped ? 'FAILOVER ACTIVE · LOCAL REPLICA' : '16 ENDPOINTS · LOCAL REPLICA'}</text>
      `
      : `
        <rect x="20" y="16" width="800" height="404" rx="2" fill="rgba(223,176,68,0.02)" stroke="rgba(223,176,68,0.28)" stroke-dasharray="4 4" />
        <text x="36" y="37" fill="#dfb044" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.2">NEW WAVE GROUP // INDEPENDENT ENVIRONMENT</text>

        <rect x="36" y="50" width="326" height="352" rx="2" fill="rgba(223,176,68,0.032)" stroke="rgba(223,176,68,0.34)" stroke-dasharray="3 3" />
        <text x="50" y="69" fill="#dfb044" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="0.9">DATA CENTER &amp; FACILITY // SE, BE, NL</text>

        <rect x="478" y="50" width="326" height="352" rx="2" fill="rgba(223,176,68,0.032)" stroke="rgba(223,176,68,0.34)" stroke-dasharray="3 3" />
        <text x="492" y="69" fill="#dfb044" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="0.9">CLOUD IDENTITY &amp; FLEET // ~30 SUBSIDIARIES</text>
      `;

    const edgesSvg = envEdges.map((e, idx) => {
      const route = routeMap[e.id];
      const { d, p1, p2, lx, ly } = route;
      const isConnected = connectedEdgeIds.has(e.id);
      const isDropped = isSweet && this.linkDropped && e.droppable;
      const isFailoverActive = isSweet && this.linkDropped && e.backupPath;
      const isCoolingProp = !isSweet && this.coolingAlert && (e.from === 'cooling' || e.to === 'cooling');
      const isActive = isConnected || isDropped || isFailoverActive || isCoolingProp;
      const stroke = (isDropped || isCoolingProp) ? '#ff3b42' : isFailoverActive ? '#22c55e' : e.color;
      const lineOpacity = isActive ? 0.96 : 0.42;
      const labelOpacity = isActive ? 1 : 0.62;
      const cls = (isDropped || isCoolingProp) ? 'al-trace-fault' : isFailoverActive ? 'al-trace-fast' : 'al-trace-flow';
      const width = isActive ? 2.5 : 1.5;

      const packet = !REDUCED_MOTION && !isDropped
        ? `<circle r="${isFailoverActive || isCoolingProp ? 4 : 3}" fill="${stroke}" filter="url(#alGlow)">
            <animateMotion dur="${isFailoverActive || isCoolingProp ? '1.6s' : (2.8 + (idx % 3) * 0.7).toFixed(1) + 's'}" repeatCount="indefinite" path="${d}" />
          </circle>`
        : '';

      const tagText = isDropped ? 'LINK DROPPED' : isFailoverActive ? 'FAILOVER ACTIVE' : isCoolingProp ? 'ALERT PROPAGATED' : e.label;
      const pillW = Math.max(84, Math.round(tagText.length * 6.4 + 18));
      const pillH = 18;
      const leaderLine = e.id === 'e2'
        ? `<line x1="286" y1="91" x2="286" y2="138" stroke="${stroke}" stroke-opacity="${isActive ? 0.5 : 0.25}" stroke-width="1" stroke-dasharray="2 2" />`
        : '';

      return `
        <g>
          <g opacity="${lineOpacity}">
            <path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-opacity="0.24" stroke-linejoin="round" stroke-linecap="round" />
            <path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" class="${cls}" />
            ${leaderLine}
            ${packet}
            <circle cx="${p1[0]}" cy="${p1[1]}" r="3" fill="${stroke}" stroke="#060a12" stroke-width="1" />
            <circle cx="${p2[0]}" cy="${p2[1]}" r="3" fill="${stroke}" stroke="#060a12" stroke-width="1" />
          </g>
          <g opacity="${labelOpacity}">
            <rect x="${lx - pillW / 2}" y="${ly - pillH / 2}" width="${pillW}" height="${pillH}" rx="2" fill="#060a12" stroke="${stroke}" stroke-opacity="${isActive ? 0.78 : 0.36}" stroke-width="${isActive ? 1.1 : 0.8}" />
            <text x="${lx}" y="${ly + 3}" text-anchor="middle" fill="${isDropped || isCoolingProp ? '#ff8e92' : isActive ? '#f5f2eb' : '#9aa7b8'}" font-family="JetBrains Mono, monospace" font-size="8.6">${tagText}</text>
          </g>
        </g>
      `;
    }).join('');

    const nodesSvg = envNodes.map((n) => {
      const isSelected = n.id === selected.id;
      const isFailoverHero = isSweet && this.linkDropped && n.id === 'huahin';
      const isAlertHero = (isSweet && this.linkDropped && n.id === 'wireguard') || (!isSweet && this.coolingAlert && n.id === 'cooling');
      const isAlertSecondary = !isSweet && this.coolingAlert && n.id === 'vmware';
      const accent = isAlertHero ? '#ff3b42' : isAlertSecondary ? '#dfb044' : isFailoverHero ? '#22c55e' : n.color;
      const rx = n.x - nodeW / 2;
      const ry = n.y - nodeH / 2;
      const subText = isFailoverHero
        ? 'REPLICA ONLINE'
        : !isSweet && this.coolingAlert && n.id === 'cooling'
        ? 'COOLING ALERT'
        : isAlertHero
        ? 'TUNNEL FAULT'
        : isAlertSecondary
        ? 'ALERT RECEIVED'
        : n.sub;
      const ownerTag = n.ownership || 'IMPLEMENTED';
      const tagW = Math.round(ownerTag.length * 5.2 + 12);

      return `
        <g class="al-node-group" data-node="${n.id}" tabindex="0" role="button" aria-pressed="${isSelected}" aria-label="${n.label}: ${n.sub}">
          ${(isSelected || isFailoverHero || isAlertHero) ? `
            <rect x="${rx - 5}" y="${ry - 5}" width="${nodeW + 10}" height="${nodeH + 10}" rx="4" fill="none" stroke="${accent}" stroke-width="1.4" class="al-node-pulse" />
          ` : ''}
          <rect class="al-node-box" x="${rx}" y="${ry}" width="${nodeW}" height="${nodeH}" rx="2" fill="#0b1220" stroke="${isSelected || isFailoverHero || isAlertHero || isAlertSecondary ? accent : 'rgba(245,242,235,0.22)'}" stroke-width="${isSelected ? 1.9 : 1.1}" />
          <line x1="${rx + 4}" y1="${ry + 1}" x2="${rx + nodeW - 1}" y2="${ry + 1}" stroke="${accent}" stroke-opacity="${isSelected ? 0.5 : 0.2}" stroke-width="1" />
          <rect x="${rx}" y="${ry}" width="4" height="${nodeH}" fill="${accent}" />
          <rect x="${rx + nodeW - tagW - 10}" y="${ry + 9}" width="${tagW}" height="15" rx="1.5" fill="rgba(6,10,18,0.85)" stroke="${accent}" stroke-opacity="0.45" stroke-width="0.7" />
          <text x="${rx + nodeW - tagW / 2 - 10}" y="${ry + 19.5}" text-anchor="middle" fill="${accent}" font-family="JetBrains Mono, monospace" font-size="7.4" letter-spacing="0.4">${ownerTag}</text>
          <circle cx="${rx + 18}" cy="${ry + 17}" r="3.2" fill="${accent}" filter="url(#alGlow)" />
          <text x="${rx + 15}" y="${ry + 41}" fill="#f5f2eb" font-family="Space Grotesk, sans-serif" font-size="14" font-weight="700">${n.label}</text>
          <text x="${rx + 15}" y="${ry + 60}" fill="${isAlertHero ? '#ff8e92' : isFailoverHero ? '#4ade80' : '#9aa7b8'}" font-family="JetBrains Mono, monospace" font-size="9.8">${subText}</text>
        </g>
      `;
    }).join('');

    const availHtml = isSweet
      ? `
        <div style="padding:7px; background:#060a12; border:1px solid rgba(245,242,235,0.12); font-family:JetBrains Mono,monospace;">
          <div style="font-size:8.5px; color:#67778c;">BKK CORE</div>
          <div style="font-size:10px; color:#4ade80; font-weight:700;">ONLINE</div>
        </div>
        <div style="padding:7px; background:#060a12; border:1px solid rgba(245,242,235,0.12); font-family:JetBrains Mono,monospace;">
          <div style="font-size:8.5px; color:#67778c;">HUA HIN BRANCH</div>
          <div style="font-size:10px; color:${this.linkDropped ? '#dfb044' : '#4ade80'}; font-weight:700;">${this.linkDropped ? 'FAILOVER' : 'ONLINE'}</div>
        </div>
      `
      : `
        <div style="padding:7px; background:#060a12; border:1px solid rgba(245,242,235,0.12); font-family:JetBrains Mono,monospace;">
          <div style="font-size:8.5px; color:#67778c;">DATA CENTER</div>
          <div style="font-size:10px; color:${this.coolingAlert ? '#dfb044' : '#4ade80'}; font-weight:700;">${this.coolingAlert ? 'ALERTED' : 'ONLINE'}</div>
        </div>
        <div style="padding:7px; background:#060a12; border:1px solid rgba(245,242,235,0.12); font-family:JetBrains Mono,monospace;">
          <div style="font-size:8.5px; color:#67778c;">ROOM COOLING</div>
          <div style="font-size:10px; color:${this.coolingAlert ? '#ff8e92' : '#4ade80'}; font-weight:700;">${this.coolingAlert ? 'ALERT' : 'MONITORED'}</div>
        </div>
      `;

    this.innerHTML = `
      <div class="al-diag-shell">
        <div class="al-diag-toolbar">
          <div class="al-diag-tabs" role="group" aria-label="Independent customer environments">
            <button type="button" class="al-diag-btn" data-env="sweet" aria-pressed="${isSweet}">Sweet Communication</button>
            <button type="button" class="al-diag-btn" data-env="newwave" aria-pressed="${!isSweet}">New Wave Group</button>
          </div>
          ${isSweet ? `
            <button type="button" class="al-diag-btn al-diag-btn-danger" data-toggle-drop aria-pressed="${this.linkDropped}">
              ${this.linkDropped ? 'Restore BKK to HHQ Link' : 'Simulate Link Drop'}
            </button>
          ` : `
            <button type="button" class="al-diag-btn al-diag-btn-gold" data-toggle-cool aria-pressed="${this.coolingAlert}">
              ${this.coolingAlert ? 'Clear Cooling Alert' : 'Simulate Cooling Alert'}
            </button>
          `}
        </div>

        <div class="al-topo-layout">
          <div class="al-diag-canvas-wrap">
            <div class="al-diag-svg-stage">
              <svg viewBox="0 0 840 436" class="al-diag-svg" role="img" aria-label="${isSweet ? 'Sweet Communication isolated infrastructure diagram' : 'New Wave Group isolated infrastructure diagram'}">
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
                <rect width="840" height="436" fill="url(#alCadGrid)" />
                ${frameSvg}
                ${edgesSvg}
                ${nodesSvg}
              </svg>
            </div>
            <div class="al-diag-legend">
              <div class="al-diag-legend-group">
                <span class="al-diag-legend-item"><span class="al-diag-swatch" style="background:${accentEnv};"></span>PRIMARY</span>
                <span class="al-diag-legend-item"><span class="al-diag-swatch" style="background:#22c55e;"></span>FAILOVER</span>
                <span class="al-diag-legend-item"><span class="al-diag-swatch" style="background:#ff3b42;"></span>ALERT</span>
              </div>
              <span style="color:${accentEnv}; letter-spacing:0.08em;">${dwgId}</span>
            </div>
          </div>

          <aside class="al-diag-inspector" aria-live="polite">
            <div style="display:flex; flex-direction:column; gap:0.65rem;">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
                <span class="al-diag-k" style="color:${selected.color};">${selected.domain}</span>
                <span style="font-family:JetBrains Mono,monospace; font-size:9.5px; padding:2px 6px; border:1px solid rgba(223,176,68,0.5); color:#dfb044; background:rgba(223,176,68,0.1);">
                  ${selected.ownership || 'IMPLEMENTED'}
                </span>
              </div>
              <h3 style="font-family:Space Grotesk,sans-serif; font-size:1.35rem; font-weight:700; color:#f5f2eb; margin:0;">
                ${selected.label}
              </h3>
              <div style="font-family:JetBrains Mono,monospace; font-size:11px; color:#dfb044;">
                ${selected.metric}
              </div>

              <div style="display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; padding-top:4px;">
                ${availHtml}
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
          <span>Separate customer environment. Never shares infrastructure with other engagements.</span>
          <span style="color:${(!isSweet && this.coolingAlert) ? '#ff8e92' : (isSweet && this.linkDropped) ? '#4ade80' : accentEnv};">
            ${isSweet
              ? (this.linkDropped ? 'SIMULATION: BKK to HHQ tunnel dropped. Hua Hin local replica stays online.' : 'SIMULATION: Sweet Communication only (4 nodes, 5 links).')
              : (this.coolingAlert ? 'SIMULATION: Server room cooling alert active. Emergency response triggered.' : 'SIMULATION: New Wave Group only (4 nodes, 3 links).')}
          </span>
        </div>
      </div>
    `;

    this.querySelectorAll('[data-env]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.env = btn.dataset.env;
        this.linkDropped = false;
        this.coolingAlert = false;
        this.selectedId = this.env === 'sweet' ? 'wireguard' : 'jamf';
        this.render();
      });
    });

    this.querySelector('[data-toggle-drop]')?.addEventListener('click', () => {
      this.linkDropped = !this.linkDropped;
      if (this.linkDropped) this.selectedId = 'huahin';
      this.render();
    });

    this.querySelector('[data-toggle-cool]')?.addEventListener('click', () => {
      this.coolingAlert = !this.coolingAlert;
      if (this.coolingAlert) this.selectedId = 'cooling';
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
    short: 'Local Context',
    sub: 'Private Input',
    zone: 'LOCAL PRIVATE OPS',
    color: '#5faab5',
    x: 82,
    y: 138,
    runs: 'Local documents, logs, and scoped workspace context kept inside the operator environment.',
    boundary: 'Private internal data never leaves to public LLM APIs.',
    link: '/engineering/#ai',
    linkText: 'Applied AI Notes'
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
            Human-in-the-Loop Engineering Workflow (Conceptual Pattern // SIMULATION)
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

/* ==========================================================================
   3. <al-case-sweet>: Sweet Two-City Deployment Sequence & Failover
   ========================================================================== */

const SWEET_STEPS = [
  {
    id: 0,
    code: '01',
    title: 'Repurposed Hosts',
    sub: '2x Proxmox VE',
    color: '#5faab5',
    owner: 'IMPLEMENTED',
    detail: 'Converted two existing computers into Proxmox VE hosts running segmented VMs and LXC containers with zero hypervisor licensing fees.',
    outcome: 'Stable base for Bangkok (61) and Hua Hin (16) services.'
  },
  {
    id: 1,
    code: '02',
    title: 'FreeIPA + SSSD',
    sub: 'Identity & NFS',
    color: '#5faab5',
    owner: 'IMPLEMENTED',
    detail: 'Deployed centralized Linux identity with SSSD caching, NFS home directories, and Google Workspace onboarding/offboarding workflows.',
    outcome: '57 Xubuntu 24.04 LTS desktops + 4 Windows endpoints managed centrally.'
  },
  {
    id: 2,
    code: '03',
    title: 'WireGuard + Replica',
    sub: 'BKK to HHQ Failover',
    color: '#22c55e',
    owner: 'IMPLEMENTED',
    detail: 'Connected Bangkok and Hua Hin over an encrypted WireGuard VPN with a local Hua Hin FreeIPA replica for branch continuity.',
    outcome: '16 Hua Hin endpoints keep working if the Bangkok link drops.'
  },
  {
    id: 3,
    code: '04',
    title: 'Ops & Automation',
    sub: 'Zabbix + Ansible',
    color: '#dfb044',
    owner: 'IMPLEMENTED',
    detail: 'Added Zabbix agents, NetBox IPAM, BookStack bilingual guides, Ansible/Semaphore, Terraform, Jenkins, and custom Atomator scripts.',
    outcome: '~50% faster detection vs. user tickets; ~70% faster repeat setup vs. manual.'
  }
];

class ALCaseSweet extends HTMLElement {
  connectedCallback() {
    injectDiagramStyles();
    this.step = 2;
    this.dropped = false;
    this.render();
  }

  render() {
    const active = SWEET_STEPS[this.step];
    const nodes = SWEET_STEPS.map((s, idx) => {
      const x = 108 + idx * 206;
      const y = 104;
      const isActive = idx === this.step;
      const isFault = this.dropped && idx === 2;
      const accent = isFault ? '#ff3b42' : s.color;
      return `
        ${idx < 3 ? `
          <path d="M ${x + 76} ${y} L ${x + 130} ${y}" stroke="${this.dropped && idx === 1 ? '#ff3b42' : s.color}" stroke-width="2" stroke-opacity="0.32" fill="none" />
          <path d="M ${x + 76} ${y} L ${x + 130} ${y}" stroke="${this.dropped && idx === 1 ? '#ff3b42' : s.color}" stroke-width="2" fill="none" class="${this.dropped && idx === 1 ? 'al-trace-fault' : 'al-trace-flow'}" />
        ` : ''}
        <g class="al-node-group" data-sw-step="${idx}" tabindex="0" role="button" aria-pressed="${isActive}" aria-label="${s.title}">
          ${(isActive || isFault) ? `<rect x="${x - 80}" y="${y - 42}" width="160" height="84" rx="4" fill="none" stroke="${accent}" stroke-width="1.4" class="al-node-pulse" />` : ''}
          <rect class="al-node-box" x="${x - 76}" y="${y - 38}" width="152" height="76" rx="2" fill="#0b1220" stroke="${isActive || isFault ? accent : 'rgba(245,242,235,0.22)'}" stroke-width="${isActive ? 2 : 1.1}" />
          <rect x="${x - 76}" y="${y - 38}" width="152" height="3" fill="${accent}" />
          <text x="${x - 64}" y="${y - 18}" fill="${accent}" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">${isFault ? 'FAILOVER' : s.code}</text>
          <text x="${x}" y="${y + 4}" text-anchor="middle" fill="#f5f2eb" font-family="Space Grotesk, sans-serif" font-size="12" font-weight="700">${s.title}</text>
          <text x="${x}" y="${y + 22}" text-anchor="middle" fill="${isFault ? '#4ade80' : '#9aa7b8'}" font-family="JetBrains Mono, monospace" font-size="9">${isFault ? 'LOCAL REPLICA ON' : s.sub}</text>
        </g>
      `;
    }).join('');

    this.innerHTML = `
      <div class="al-diag-shell">
        <div class="al-diag-toolbar">
          <div style="font-family:JetBrains Mono,monospace; font-size:11px; color:#5faab5; letter-spacing:0.1em; text-transform:uppercase;">
            Sweet Two-City Deployment Sequence // 77 Endpoints
          </div>
          <button type="button" class="al-diag-btn al-diag-btn-danger" data-sw-drop aria-pressed="${this.dropped}">
            ${this.dropped ? 'Restore BKK Link' : 'Simulate BKK Link Drop'}
          </button>
        </div>
        <div class="al-diag-canvas-wrap">
          <svg viewBox="0 0 834 195" class="al-diag-svg" role="img" aria-label="Sweet Communication deployment sequence diagram">
            <rect width="834" height="195" fill="url(#alSwGrid)" />
            <defs>
              <pattern id="alSwGrid" width="22" height="22" patternUnits="userSpaceOnUse">
                <path d="M 22 0 L 0 0 0 22" fill="none" stroke="rgba(95,170,181,0.08)" stroke-width="0.7" />
              </pattern>
            </defs>
            ${nodes}
          </svg>
        </div>
        <div class="al-stage-grid" aria-live="polite">
          <div class="al-stage-pill">
            <div class="al-diag-k" style="color:${active.color};">Stage ${active.code} // ${active.title}</div>
            <div class="al-diag-v">${active.detail}</div>
          </div>
          <div class="al-stage-pill">
            <div class="al-diag-k">Result</div>
            <div class="al-diag-v">${active.outcome}</div>
          </div>
          <div class="al-stage-pill">
            <div class="al-diag-k">Ownership</div>
            <div class="al-diag-v" style="font-family:JetBrains Mono,monospace; color:#dfb044;">${active.owner}</div>
          </div>
        </div>
        <div class="al-diag-statusline">
          <span>Click any stage to inspect build details.</span>
          <span style="color:${this.dropped ? '#4ade80' : '#5faab5'};">${this.dropped ? 'SIMULATION: BKK tunnel dropped. Hua Hin FreeIPA replica keeps 16 staff online.' : 'SIMULATION: Two-city link active.'}</span>
        </div>
      </div>
    `;

    this.querySelector('[data-sw-drop]')?.addEventListener('click', () => {
      this.dropped = !this.dropped;
      if (this.dropped) this.step = 2;
      this.render();
    });
    this.querySelectorAll('[data-sw-step]').forEach((el) => {
      const pick = () => { this.step = Number(el.dataset.swStep); this.render(); };
      el.addEventListener('click', pick);
      el.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(); } });
    });
  }
}

/* ==========================================================================
   4. <al-case-newwave>: New Wave Hub & Site Delivery Architecture
   ========================================================================== */

const NW_NODES = [
  { id: 'hub', label: 'Central IT Hub', sub: 'SE / BE / NL', x: 420, y: 74, color: '#dfb044', owner: 'COORDINATED', detail: 'Group IT serving 5,000+ users across 25+ countries with central teams in Sweden, Belgium, and the Netherlands.' },
  { id: 'jamf', label: 'Jamf Pro + ABM', sub: '~500 Macs', x: 138, y: 186, color: '#5faab5', owner: 'IMPLEMENTED & LED', detail: 'Built Jamf Pro + Apple Business Manager zero-touch enrollment from scratch and formed the 2 to 3 person MacOps team.' },
  { id: 'dc', label: 'VMware & DR', sub: 'Arcserve + Tape', x: 420, y: 186, color: '#ff3b42', owner: 'LED & SUPPORTED', detail: 'VMware vSphere/ESXi, Dell PowerEdge/SAN/UPS, 2-person backup team, restore drills, and server-room cooling failure response.' },
  { id: 'm365', label: 'M365 & Intune', sub: '12 & 10 Teams', x: 702, y: 186, color: '#dfb044', owner: 'LED', detail: 'Led the 12-person M365/Entra ID migration team (~30 subsidiaries) and the 10-person KACE-to-Intune Windows MDM team.' },
  { id: 'hotel', label: 'Kosta Art Hotel', sub: 'PMS / Wi-Fi / AV', x: 180, y: 292, color: '#5faab5', owner: 'SUPPORTED', detail: 'Reopening IT: Hotsoft PMS, POS, segmented guest/staff Wi-Fi, key-cards, restaurant displays, spa, and conference AV.' },
  { id: 'arena', label: 'CRAFT Arena', sub: 'Venue Build', x: 420, y: 292, color: '#5faab5', owner: 'SUPPORTED', detail: 'New venue build network, Wi-Fi infrastructure, and visitor-facing POS operations.' },
  { id: 'factory', label: 'Factory & Logistics', sub: 'Zebra / Print', x: 660, y: 292, color: '#22c55e', owner: 'SUPPORTED', detail: 'Glassworks manufacturing, outlet/shops, Zebra mobile computers, label printers, and 3-person print team.' }
];

const NW_LINKS = [
  ['hub', 'jamf'], ['hub', 'dc'], ['hub', 'm365'],
  ['dc', 'hotel'], ['dc', 'arena'], ['dc', 'factory']
];

class ALCaseNewWave extends HTMLElement {
  connectedCallback() {
    injectDiagramStyles();
    this.selected = 'jamf';
    this.render();
  }

  render() {
    const sel = NW_NODES.find((n) => n.id === this.selected) || NW_NODES[0];
    const linksSvg = NW_LINKS.map(([aId, bId]) => {
      const a = NW_NODES.find((n) => n.id === aId);
      const b = NW_NODES.find((n) => n.id === bId);
      const hi = aId === sel.id || bId === sel.id;
      const d = `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
      return `<path d="${d}" stroke="${hi ? sel.color : '#5faab5'}" stroke-width="${hi ? 2.4 : 1.3}" stroke-opacity="${hi ? 0.92 : 0.25}" fill="none" class="${hi ? 'al-trace-fast' : 'al-trace-flow'}" />`;
    }).join('');

    const nodesSvg = NW_NODES.map((n) => {
      const active = n.id === sel.id;
      return `
        <g class="al-node-group" data-nw="${n.id}" tabindex="0" role="button" aria-pressed="${active}" aria-label="${n.label}">
          ${active ? `<rect x="${n.x - 76}" y="${n.y - 31}" width="152" height="62" rx="4" fill="none" stroke="${n.color}" stroke-width="1.4" class="al-node-pulse" />` : ''}
          <rect class="al-node-box" x="${n.x - 72}" y="${n.y - 27}" width="144" height="54" rx="2" fill="#0b1220" stroke="${active ? n.color : 'rgba(245,242,235,0.22)'}" stroke-width="${active ? 2 : 1.1}" />
          <rect x="${n.x - 72}" y="${n.y - 27}" width="4" height="54" fill="${n.color}" />
          <text x="${n.x - 58}" y="${n.y - 4}" fill="#f5f2eb" font-family="Space Grotesk, sans-serif" font-size="11.5" font-weight="700">${n.label}</text>
          <text x="${n.x - 58}" y="${n.y + 14}" fill="#9aa7b8" font-family="JetBrains Mono, monospace" font-size="9">${n.sub}</text>
        </g>
      `;
    }).join('');

    this.innerHTML = `
      <div class="al-diag-shell">
        <div class="al-diag-toolbar">
          <div style="font-family:JetBrains Mono,monospace; font-size:11px; color:#dfb044; letter-spacing:0.1em; text-transform:uppercase;">
            New Wave Group &amp; Kosta Site Delivery Map // SIMULATION
          </div>
          <span style="font-family:JetBrains Mono,monospace; font-size:10px; color:#9aa7b8;">Click any workstream</span>
        </div>
        <div class="al-diag-canvas-wrap">
          <svg viewBox="0 0 840 348" class="al-diag-svg" role="img" aria-label="New Wave Group enterprise and site delivery architecture">
            <rect width="840" height="348" fill="url(#alNwGrid)" />
            <defs>
              <pattern id="alNwGrid" width="22" height="22" patternUnits="userSpaceOnUse">
                <path d="M 22 0 L 0 0 0 22" fill="none" stroke="rgba(223,176,68,0.07)" stroke-width="0.7" />
              </pattern>
            </defs>
            ${linksSvg}
            ${nodesSvg}
          </svg>
        </div>
        <div class="al-stage-grid" aria-live="polite">
          <div class="al-stage-pill" style="grid-column: span 2;">
            <div class="al-diag-k" style="color:${sel.color};">${sel.label} // ${sel.sub}</div>
            <div class="al-diag-v">${sel.detail}</div>
          </div>
          <div class="al-stage-pill">
            <div class="al-diag-k">Role Scope</div>
            <div class="al-diag-v" style="font-family:JetBrains Mono,monospace; color:#dfb044;">${sel.owner}</div>
          </div>
        </div>
      </div>
    `;

    this.querySelectorAll('[data-nw]').forEach((el) => {
      const pick = () => { this.selected = el.dataset.nw; this.render(); };
      el.addEventListener('click', pick);
      el.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(); } });
    });
  }
}

/* ==========================================================================
   5. <al-case-m365>: Staged Microsoft 365 & Entra ID Migration Sequence
   ========================================================================== */

const M365_STAGES = [
  { code: '01', title: 'Discovery & Health', sub: 'AD & File Servers', owner: 'LED', color: '#5faab5', detail: 'Audited aging file servers, data volume, active users, and business deadlines with PMO and local IT contacts.' },
  { code: '02', title: 'Structure & Cleanup', sub: 'SharePoint Design', owner: 'LED & COORDINATED', color: '#dfb044', detail: 'Standardized SharePoint/OneDrive folder structures, migration tooling, and access permissions before copying live data.' },
  { code: '03', title: 'Pilot & Cutover', sub: 'AD to Entra ID', owner: 'LED', color: '#22c55e', detail: 'Ran pilot subsidiary moves, verified user access, handled troubleshooting, and guided staff through the new workflow.' },
  { code: '04', title: '~30 Subsidiaries', sub: '5,000+ Users', owner: 'LED (12-PERSON TEAM)', color: '#ff3b42', detail: 'Scaled the repeatable playbook across ~30 subsidiaries while coordinating parallel KACE-to-Intune Windows MDM migration work.' }
];

class ALCaseM365 extends HTMLElement {
  connectedCallback() {
    injectDiagramStyles();
    this.idx = 0;
    this.render();
  }

  render() {
    const cur = M365_STAGES[this.idx];
    const svgNodes = M365_STAGES.map((s, i) => {
      const x = 108 + i * 206;
      const y = 96;
      const active = i === this.idx;
      return `
        ${i < 3 ? `<path d="M ${x + 76} ${y} L ${x + 130} ${y}" stroke="${i < this.idx ? '#22c55e' : s.color}" stroke-width="2" fill="none" class="al-trace-flow" />` : ''}
        <g class="al-node-group" data-m365="${i}" tabindex="0" role="button" aria-pressed="${active}" aria-label="${s.title}">
          ${active ? `<rect x="${x - 80}" y="${y - 40}" width="160" height="80" rx="4" fill="none" stroke="${s.color}" stroke-width="1.4" class="al-node-pulse" />` : ''}
          <rect class="al-node-box" x="${x - 76}" y="${y - 36}" width="152" height="72" rx="2" fill="#0b1220" stroke="${active ? s.color : 'rgba(245,242,235,0.22)'}" stroke-width="${active ? 2 : 1.1}" />
          <rect x="${x - 76}" y="${y - 36}" width="152" height="3" fill="${s.color}" />
          <text x="${x - 64}" y="${y - 16}" fill="${s.color}" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">${s.code}</text>
          <text x="${x}" y="${y + 4}" text-anchor="middle" fill="#f5f2eb" font-family="Space Grotesk, sans-serif" font-size="12" font-weight="700">${s.title}</text>
          <text x="${x}" y="${y + 22}" text-anchor="middle" fill="#9aa7b8" font-family="JetBrains Mono, monospace" font-size="9">${s.sub}</text>
        </g>
      `;
    }).join('');

    this.innerHTML = `
      <div class="al-diag-shell">
        <div class="al-diag-toolbar">
          <div style="font-family:JetBrains Mono,monospace; font-size:11px; color:#5faab5; letter-spacing:0.1em; text-transform:uppercase;">
            M365 &amp; Entra ID Migration Playbook // 12-Person Team
          </div>
          <span style="font-family:JetBrains Mono,monospace; font-size:10px; color:#dfb044;">~30 Subsidiaries · 5,000+ Users</span>
        </div>
        <div class="al-diag-canvas-wrap">
          <svg viewBox="0 0 834 182" class="al-diag-svg" role="img" aria-label="Microsoft 365 migration sequence">
            <rect width="834" height="182" fill="url(#alM365Grid)" />
            <defs>
              <pattern id="alM365Grid" width="22" height="22" patternUnits="userSpaceOnUse">
                <path d="M 22 0 L 0 0 0 22" fill="none" stroke="rgba(95,170,181,0.08)" stroke-width="0.7" />
              </pattern>
            </defs>
            ${svgNodes}
          </svg>
        </div>
        <div class="al-stage-grid" aria-live="polite">
          <div class="al-stage-pill" style="grid-column: span 2;">
            <div class="al-diag-k" style="color:${cur.color};">Phase ${cur.code} // ${cur.title}</div>
            <div class="al-diag-v">${cur.detail}</div>
          </div>
          <div class="al-stage-pill">
            <div class="al-diag-k">Ownership</div>
            <div class="al-diag-v" style="font-family:JetBrains Mono,monospace; color:#dfb044;">${cur.owner}</div>
          </div>
        </div>
      </div>
    `;

    this.querySelectorAll('[data-m365]').forEach((el) => {
      const pick = () => { this.idx = Number(el.dataset.m365); this.render(); };
      el.addEventListener('click', pick);
      el.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(); } });
    });
  }
}

/* ==========================================================================
   6. <al-pathone-arch>: Unified PathOne Applied AI & Trust Boundary Map
   ========================================================================== */

const PO_NODES = [
  { id: 'ops', label: 'PathOps Console', sub: '31 Views · 14 Depts', status: 'LOCAL / EMULATOR', x: 112, y: 114, color: '#ff3b42', boundary: 'Centralizes 31 workspaces across 14 departments & 18 canonical staff roles; fail-closed Separation of Duties isolates ordinary admin from Finance ledgers, HR PII/compensation, and Privacy DSAR exports.', audit: 'Maker-checker dual approvals, SSRF-safe webhooks & immutable audit logging across 13 domains.', href: '/pathops/', cta: 'Open PathOps' },
  { id: 'contract', label: 'Isolation & AI Gate', sub: '5 Surfaces · Gemini', status: 'SHARED CORE', x: 296, y: 114, color: '#dfb044', boundary: 'Unified React 19, TypeScript, Vite, Tailwind CSS, Express & Firebase codebase enforcing server-authoritative APIs and security rules.', audit: 'Server-side human-in-the-loop Gemini with 6-level authority, kill switches, spend caps & zero autonomous prod execution.', href: '/product-engineering.html', cta: 'Read Overview' },
  { id: 'move', label: 'PathMove Surface', sub: '4 External Portals', status: 'LOCAL / EMULATOR', x: 480, y: 114, color: '#5faab5', boundary: 'Public PathFinder wizard, visa library, Google Maps partner directory & isolated applicant, verified agency, and creator portals.', audit: 'Verified locally across 29 automated unit, Firestore Rules emulator, and authenticated API emulator test suites (232 passing tests) with no production deployment yet.', href: '/pathmove/', cta: 'Open PathMove' },
  { id: 'assure', label: 'PathAssure', sub: '7-Site Readiness', status: 'STANDALONE APP', x: 694, y: 74, color: '#22c55e', boundary: 'Independent assurance platform with control definitions, evidence, expiry dates, and blocker gates.', audit: 'Append-only audit trail across 7 seeded demo sites. Not wired to PathOps.', href: '/pathassure/', cta: 'Open PathAssure' },
  { id: 'slm', label: 'Local SLM Triage', sub: 'Ollama / LM Studio', status: 'STANDALONE LAB', x: 694, y: 162, color: '#dfb044', boundary: 'Independent local log-summarization prototype on private hardware.', audit: 'Human reviews every suggestion before any config change. Not wired to PathOps.', href: '/engineering/#ai', cta: 'Applied AI Notes' }
];

const PO_LINKS = [
  ['ops', 'contract'], ['contract', 'move']
];

class ALPathOneArch extends HTMLElement {
  connectedCallback() {
    injectDiagramStyles();
    this.sel = 'ops';
    this.render();
  }

  render() {
    const cur = PO_NODES.find((n) => n.id === this.sel) || PO_NODES[0];
    const edges = PO_LINKS.map(([aId, bId]) => {
      const a = PO_NODES.find((n) => n.id === aId);
      const b = PO_NODES.find((n) => n.id === bId);
      const hi = aId === cur.id || bId === cur.id;
      const d = `M ${a.x + 68} ${a.y} L ${b.x - 68} ${b.y}`;
      return `<path d="${d}" stroke="${hi ? cur.color : '#5faab5'}" stroke-width="${hi ? 2.4 : 1.5}" stroke-opacity="${hi ? 0.95 : 0.35}" fill="none" class="${hi ? 'al-trace-fast' : 'al-trace-flow'}" />`;
    }).join('');

    const nodes = PO_NODES.map((n) => {
      const active = n.id === cur.id;
      return `
        <g class="al-node-group" data-po="${n.id}" tabindex="0" role="button" aria-pressed="${active}" aria-label="${n.label}: ${n.status}">
          ${active ? `<rect x="${n.x - 72}" y="${n.y - 34}" width="144" height="68" rx="4" fill="none" stroke="${n.color}" stroke-width="1.4" class="al-node-pulse" />` : ''}
          <rect class="al-node-box" x="${n.x - 68}" y="${n.y - 30}" width="136" height="60" rx="2" fill="#0b1220" stroke="${active ? n.color : 'rgba(245,242,235,0.22)'}" stroke-width="${active ? 2 : 1.1}" />
          <rect x="${n.x - 68}" y="${n.y - 30}" width="136" height="3" fill="${n.color}" />
          <text x="${n.x - 58}" y="${n.y - 12}" fill="${n.color}" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="700">${n.status}</text>
          <text x="${n.x}" y="${n.y + 6}" text-anchor="middle" fill="#f5f2eb" font-family="Space Grotesk, sans-serif" font-size="11.5" font-weight="700">${n.label}</text>
          <text x="${n.x}" y="${n.y + 22}" text-anchor="middle" fill="#9aa7b8" font-family="JetBrains Mono, monospace" font-size="8.8">${n.sub}</text>
        </g>
      `;
    }).join('');

    this.innerHTML = `
      <div class="al-diag-shell">
        <div class="al-diag-toolbar">
          <div style="font-family:JetBrains Mono,monospace; font-size:11px; color:#5faab5; letter-spacing:0.1em; text-transform:uppercase;">
            Unified PathOne Suite Architecture &amp; Trust Boundaries
          </div>
          <span style="font-family:JetBrains Mono,monospace; font-size:10px; color:#dfb044;">Local/Emulator Dev · Live App · Lab</span>
        </div>
        <div class="al-diag-canvas-wrap">
          <svg viewBox="0 0 792 228" class="al-diag-svg" role="img" aria-label="Unified PathOne architecture diagram">
            <rect width="792" height="228" fill="url(#alPoGrid)" />
            <defs>
              <pattern id="alPoGrid" width="22" height="22" patternUnits="userSpaceOnUse">
                <path d="M 22 0 L 0 0 0 22" fill="none" stroke="rgba(95,170,181,0.08)" stroke-width="0.7" />
              </pattern>
            </defs>
            <rect x="26" y="34" width="536" height="162" rx="2" fill="rgba(95,170,181,0.035)" stroke="rgba(95,170,181,0.28)" stroke-dasharray="4 4" />
            <text x="38" y="52" fill="#5faab5" font-family="JetBrains Mono, monospace" font-size="8.8" letter-spacing="1">DUAL-SURFACE PLATFORM (UNIFIED CODEBASE): PATHOPS + PATHMOVE</text>
            <line x1="590" y1="34" x2="590" y2="196" stroke="rgba(245,242,235,0.16)" stroke-width="1" stroke-dasharray="3 5" />
            <rect x="562" y="106" width="56" height="16" rx="2" fill="#060a12" stroke="rgba(245,242,235,0.22)" stroke-width="0.8" />
            <text x="590" y="117" text-anchor="middle" fill="#67778c" font-family="JetBrains Mono, monospace" font-size="7" letter-spacing="0.6">SEPARATE</text>
            <rect x="616" y="34" width="156" height="162" rx="2" fill="rgba(223,176,68,0.03)" stroke="rgba(223,176,68,0.26)" stroke-dasharray="4 4" />
            <text x="694" y="28" text-anchor="middle" fill="#dfb044" font-family="JetBrains Mono, monospace" font-size="8.2" letter-spacing="0.9">INDEPENDENT PROJECTS</text>
            ${edges}
            ${nodes}
          </svg>
        </div>
        <div class="al-stage-grid" aria-live="polite">
          <div class="al-stage-pill">
            <div class="al-diag-k" style="color:${cur.color};">${cur.label} // ${cur.status}</div>
            <div class="al-diag-v">${cur.boundary}</div>
          </div>
          <div class="al-stage-pill">
            <div class="al-diag-k">Validation &amp; Audit</div>
            <div class="al-diag-v">${cur.audit}</div>
          </div>
          <div class="al-stage-pill" style="display:flex; flex-direction:column; justify-content:space-between; gap:0.5rem;">
            <div class="al-diag-k">Status Distinction</div>
            <div class="al-diag-v" style="font-family:JetBrains Mono,monospace; font-size:11px; color:#f5f2eb;">${cur.status}</div>
            <a href="${cur.href}" style="font-family:JetBrains Mono,monospace; font-size:11px; color:#dfb044; text-decoration:none;">${cur.cta} →</a>
          </div>
        </div>
      </div>
    `;

    this.querySelectorAll('[data-po]').forEach((el) => {
      const pick = () => { this.sel = el.dataset.po; this.render(); };
      el.addEventListener('click', pick);
      el.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(); } });
    });
  }
}

if (!customElements.get('al-infra-topology')) customElements.define('al-infra-topology', ALInfraTopology);
if (!customElements.get('al-ai-flow')) customElements.define('al-ai-flow', ALAiFlow);
if (!customElements.get('al-case-sweet')) customElements.define('al-case-sweet', ALCaseSweet);
if (!customElements.get('al-case-newwave')) customElements.define('al-case-newwave', ALCaseNewWave);
if (!customElements.get('al-case-m365')) customElements.define('al-case-m365', ALCaseM365);
if (!customElements.get('al-pathone-arch')) customElements.define('al-pathone-arch', ALPathOneArch);
