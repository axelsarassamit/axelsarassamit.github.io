/* Axel Loosme: PathOps Public-Safe Interactive CAD Diagrams (zero external deps) */

const PO_REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PATHOPS_STYLES = `
  .po-shell {
    border: 1px solid var(--line);
    background: #060a12;
    color: #f5f2eb;
    overflow: hidden;
  }
  .po-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.65rem;
    padding: 0.75rem 1rem;
    border-bottom: 1px solid rgba(245, 242, 235, 0.13);
    background: #0b1220;
  }
  .po-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }
  .po-btn {
    min-height: 38px;
    padding: 0.4rem 0.75rem;
    border: 1px solid rgba(245, 242, 235, 0.18);
    background: #060a12;
    color: #9aa7b8;
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 10.5px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    cursor: pointer;
    transition: border-color 150ms ease, color 150ms ease, background-color 150ms ease;
  }
  .po-btn:hover,
  .po-btn:focus-visible {
    border-color: #5faab5;
    color: #f5f2eb;
    outline: none;
  }
  .po-btn[aria-pressed="true"] {
    border-color: #5faab5;
    background: rgba(95, 170, 181, 0.18);
    color: #f5f2eb;
  }
  .po-btn-gold[aria-pressed="true"] {
    border-color: #dfb044;
    background: rgba(223, 176, 68, 0.16);
    color: #f5f2eb;
  }
  .po-btn-green[aria-pressed="true"] {
    border-color: #22c55e;
    background: rgba(34, 197, 94, 0.16);
    color: #f5f2eb;
  }
  .po-split {
    display: grid;
    grid-template-columns: 1fr;
  }
  @media (min-width: 1024px) {
    .po-split {
      grid-template-columns: minmax(0, 1.85fr) minmax(300px, 1fr);
    }
  }
  .po-canvas-wrap {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background:
      radial-gradient(circle at 18% 22%, rgba(95, 170, 181, 0.11), transparent 46%),
      radial-gradient(circle at 82% 76%, rgba(223, 176, 68, 0.07), transparent 46%),
      #060a12;
    min-width: 0;
    overflow: hidden;
  }
  .po-svg-stage {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.5rem 0.25rem;
  }
  .po-svg {
    display: block;
    width: 100%;
    height: auto;
  }
  .po-inspector {
    border-top: 1px solid rgba(245, 242, 235, 0.13);
    background: #0b1220;
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 0.9rem;
    min-width: 0;
  }
  @media (min-width: 1024px) {
    .po-inspector {
      border-top: 0;
      border-left: 1px solid rgba(245, 242, 235, 0.13);
    }
  }
  .po-legend {
    border-top: 1px solid rgba(245, 242, 235, 0.1);
    background: rgba(8, 14, 26, 0.88);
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
  .po-k {
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 10px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #5faab5;
  }
  .po-v {
    font-size: 13px;
    line-height: 1.5;
    color: #cbd5e1;
  }
  .po-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 9.5px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 2px 7px;
    border: 1px solid rgba(245, 242, 235, 0.2);
    background: rgba(6, 10, 18, 0.9);
    color: #cbd5e1;
    white-space: nowrap;
  }
  .po-pill-teal { border-color: rgba(95, 170, 181, 0.55); color: #7ac7d1; background: rgba(95, 170, 181, 0.1); }
  .po-pill-green { border-color: rgba(34, 197, 94, 0.55); color: #4ade80; background: rgba(34, 197, 94, 0.1); }
  .po-pill-gold { border-color: rgba(223, 176, 68, 0.55); color: #dfb044; background: rgba(223, 176, 68, 0.1); }
  .po-pill-red { border-color: rgba(255, 59, 66, 0.55); color: #ff8e92; background: rgba(255, 59, 66, 0.1); }
  .po-pill-slate { border-color: rgba(148, 163, 184, 0.38); color: #9aa7b8; background: rgba(148, 163, 184, 0.08); }
  .po-mod-grid {
    display: grid;
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 1px;
    background: rgba(245, 242, 235, 0.12);
  }
  @media (min-width: 640px) {
    .po-mod-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (min-width: 1024px) {
    .po-mod-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
  .po-mod-card {
    background: #080f1b;
    padding: 0.95rem 1rem;
    text-align: left;
    border: 0;
    color: #f5f2eb;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 0.55rem;
    min-height: 112px;
    transition: background-color 140ms ease, box-shadow 140ms ease;
  }
  .po-mod-card:hover,
  .po-mod-card:focus-visible {
    background: #0f1a2d;
    outline: none;
  }
  .po-mod-card[aria-pressed="true"] {
    background: #102034;
    box-shadow: inset 0 2px 0 #5faab5, inset 0 0 0 1px rgba(95, 170, 181, 0.45);
  }
  .po-matrix-grid {
    display: grid;
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 0.75rem;
  }
  @media (min-width: 640px) {
    .po-matrix-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (min-width: 1024px) {
    .po-matrix-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
  .po-gate-card {
    border: 1px solid rgba(245, 242, 235, 0.14);
    background: #060a12;
    padding: 0.85rem;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }
  .po-gate-card.is-allow {
    border-color: rgba(34, 197, 94, 0.42);
    background: rgba(34, 197, 94, 0.05);
  }
  .po-gate-card.is-deny {
    border-color: rgba(255, 59, 66, 0.42);
    background: rgba(255, 59, 66, 0.05);
  }
  .po-gate-card.is-limit {
    border-color: rgba(223, 176, 68, 0.42);
    background: rgba(223, 176, 68, 0.05);
  }
  .po-node {
    cursor: pointer;
    outline: none;
  }
  .po-node:focus-visible .po-node-box {
    stroke: #f5f2eb;
    stroke-width: 2.2;
  }
  .po-trace {
    stroke-dasharray: 8 6;
    animation: poDash 1.9s linear infinite;
  }
  .po-trace-fast {
    stroke-dasharray: 6 5;
    animation: poDash 1.15s linear infinite;
  }
  .po-pulse {
    animation: poPulse 2.6s ease-in-out infinite;
    transform-box: fill-box;
    transform-origin: center;
  }
  .po-tl-grid {
    display: grid;
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 0.5rem;
  }
  @media (min-width: 768px) {
    .po-tl-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
  @media (min-width: 1120px) {
    .po-tl-grid { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  }
  .po-tl-btn {
    padding: 0.7rem 0.75rem;
    border: 1px solid rgba(245, 242, 235, 0.14);
    background: #060a12;
    text-align: left;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    transition: border-color 140ms ease, background-color 140ms ease;
  }
  .po-tl-btn:hover,
  .po-tl-btn:focus-visible {
    border-color: #5faab5;
    outline: none;
  }
  .po-tl-btn[aria-pressed="true"] {
    border-color: #dfb044;
    background: rgba(223, 176, 68, 0.1);
  }
  @keyframes poDash {
    from { stroke-dashoffset: 28; }
    to { stroke-dashoffset: 0; }
  }
  @keyframes poPulse {
    0%, 100% { opacity: 0.25; transform: scale(1); }
    50% { opacity: 0.65; transform: scale(1.06); }
  }
  @media (prefers-reduced-motion: reduce) {
    .po-trace, .po-trace-fast, .po-pulse {
      animation: none;
    }
  }
`;

function injectPathOpsStyles() {
  if (document.getElementById('al-pathops-styles')) return;
  const style = document.createElement('style');
  style.id = 'al-pathops-styles';
  style.textContent = PATHOPS_STYLES;
  document.head.appendChild(style);
}

/* 1. PLATFORM ARCHITECTURE (<al-pathops-arch>) */
const ARCH_NODES = [
  {
    id: 'users',
    label: 'Multi-Domain Users',
    sub: 'Guests · Partners · Staff',
    x: 108,
    y: 120,
    w: 174,
    h: 72,
    color: '#5faab5',
    badge: 'DOMAINS',
    scope: 'Separates public guests, applicants, verified agencies, external creators/influencers, and internal staff into distinct identity boundaries.',
    boundary: 'External visitors and collaborators never enter internal operations workspaces or view corporate records.',
    status: 'Emulator Verified',
    statusCls: 'po-pill-green'
  },
  {
    id: 'auth',
    label: 'Firebase Auth',
    sub: 'Verified Session Identity',
    x: 320,
    y: 120,
    w: 168,
    h: 72,
    color: '#5faab5',
    badge: 'IDENTITY',
    scope: 'Handles authenticated sign-in with email verification checks before granting access to protected portals or staff workspaces.',
    boundary: 'Unverified sessions and client-supplied role claims are never trusted as authorization.',
    status: 'Emulator Verified',
    statusCls: 'po-pill-green'
  },
  {
    id: 'authz',
    label: 'Role & Dept Policy',
    sub: '18 Roles · 14 Departments',
    x: 530,
    y: 120,
    w: 168,
    h: 72,
    color: '#dfb044',
    badge: 'RBAC + SOD',
    scope: 'Maps 18 canonical staff roles across 14 departments with separation of duties between administration, Finance, HR, Legal, and Privacy.',
    boundary: 'Ordinary platform administration stays isolated from Finance ledgers, HR PII/compensation, and Privacy DSAR exports.',
    status: 'Emulator Verified',
    statusCls: 'po-pill-green'
  },
  {
    id: 'modules',
    label: 'Dual-Surface UI',
    sub: 'PathMove & PathOps',
    x: 754,
    y: 120,
    w: 186,
    h: 72,
    color: '#5faab5',
    badge: 'REACT 19',
    scope: 'Built with React 19, TypeScript, Vite, and Tailwind CSS to serve both the public/partner mobility surface and the internal operations console.',
    boundary: 'Interface scoping guides operators cleanly, while backend services and declarative data rules enforce actual permissions.',
    status: 'Local Dev',
    statusCls: 'po-pill-teal'
  },
  {
    id: 'api',
    label: 'Express Service Layer',
    sub: 'Privileged Operations',
    x: 204,
    y: 300,
    w: 204,
    h: 74,
    color: '#dfb044',
    badge: 'SERVER',
    scope: 'Server-authoritative Express layer handling privileged workflows, maker-checker dual approvals, and controlled external integrations.',
    boundary: 'Re-evaluates identity and separation-of-duties rules on the server before executing sensitive actions.',
    status: 'Emulator Verified',
    statusCls: 'po-pill-green'
  },
  {
    id: 'firestore',
    label: 'Firestore & Audit Log',
    sub: '13 Immutable Audit Domains',
    x: 500,
    y: 300,
    w: 214,
    h: 74,
    color: '#22c55e',
    badge: 'DATA + AUDIT',
    scope: 'Stores structured records under declarative Firestore security rules paired with immutable audit logging across 13 audit domains.',
    boundary: 'Direct client access stays scoped strictly to authorized domains; sensitive workflows execute server-side.',
    status: 'Rules Tested',
    statusCls: 'po-pill-green'
  },
  {
    id: 'ai',
    label: 'Governed Gemini AI',
    sub: 'Human-in-the-Loop Assist',
    x: 760,
    y: 300,
    w: 180,
    h: 74,
    color: '#ff3b42',
    badge: 'SPEND CAPPED',
    scope: 'Server-side Gemini integration for sales research, case triage, document gap checks, and campaign drafting.',
    boundary: 'Governed by configurable spend caps, administrative kill switches, and zero autonomous production execution.',
    status: 'Human Approved',
    statusCls: 'po-pill-gold'
  }
];

const ARCH_EDGES = [
  { id: 'a1', from: 'users', to: 'auth', d: 'M 195 120 L 236 120', p1: [195, 120], p2: [236, 120], color: '#5faab5' },
  { id: 'a2', from: 'auth', to: 'authz', d: 'M 404 120 L 446 120', p1: [404, 120], p2: [446, 120], color: '#dfb044' },
  { id: 'a3', from: 'authz', to: 'modules', d: 'M 614 120 L 661 120', p1: [614, 120], p2: [661, 120], color: '#5faab5' },
  { id: 'a4a', from: 'modules', to: 'firestore', d: 'M 754 156 L 754 202 L 500 202 L 500 263', p1: [754, 156], p2: [500, 263], color: '#22c55e' },
  { id: 'a4b', from: 'modules', to: 'api', d: 'M 692 156 L 692 222 L 204 222 L 204 263', p1: [692, 156], p2: [204, 263], color: '#dfb044' },
  { id: 'a5', from: 'api', to: 'firestore', d: 'M 306 300 L 393 300', p1: [306, 300], p2: [393, 300], color: '#22c55e' },
  { id: 'a6', from: 'api', to: 'ai', d: 'M 204 337 L 204 372 L 760 372 L 760 337', p1: [204, 337], p2: [760, 337], color: '#ff3b42' }
];

class ALPathOpsArch extends HTMLElement {
  connectedCallback() {
    injectPathOpsStyles();
    this.selectedId = 'authz';
    this.render();
  }

  render() {
    const selected = ARCH_NODES.find((n) => n.id === this.selectedId) || ARCH_NODES[0];
    const edgesSvg = ARCH_EDGES.map((e, i) => {
      const active = e.from === selected.id || e.to === selected.id;
      const packet = !PO_REDUCED_MOTION
        ? `<circle r="${active ? 3.8 : 2.8}" fill="${e.color}">
            <animateMotion dur="${(2.6 + (i % 3) * 0.6).toFixed(1)}s" repeatCount="indefinite" path="${e.d}" />
          </circle>`
        : '';
      return `
        <g opacity="${active ? 0.96 : 0.44}">
          <path d="${e.d}" fill="none" stroke="${e.color}" stroke-width="${active ? 2.4 : 1.5}" stroke-opacity="0.26" stroke-linejoin="round" />
          <path d="${e.d}" fill="none" stroke="${e.color}" stroke-width="${active ? 2.2 : 1.4}" stroke-linejoin="round" class="po-trace" />
          ${packet}
          <circle cx="${e.p1[0]}" cy="${e.p1[1]}" r="2.8" fill="${e.color}" stroke="#060a12" stroke-width="1" />
          <circle cx="${e.p2[0]}" cy="${e.p2[1]}" r="2.8" fill="${e.color}" stroke="#060a12" stroke-width="1" />
        </g>
      `;
    }).join('');

    const nodesSvg = ARCH_NODES.map((n) => {
      const isSel = n.id === selected.id;
      const rx = n.x - n.w / 2;
      const ry = n.y - n.h / 2;
      const tagW = Math.round(n.badge.length * 5.0 + 10);
      return `
        <g class="po-node" data-arch-node="${n.id}" tabindex="0" role="button" aria-pressed="${isSel}" aria-label="${n.label}: ${n.sub}">
          ${isSel ? `<rect x="${rx - 4}" y="${ry - 4}" width="${n.w + 8}" height="${n.h + 8}" rx="3" fill="none" stroke="${n.color}" stroke-width="1.3" class="po-pulse" />` : ''}
          <rect class="po-node-box" x="${rx}" y="${ry}" width="${n.w}" height="${n.h}" rx="2" fill="#0b1220" stroke="${isSel ? n.color : 'rgba(245,242,235,0.22)'}" stroke-width="${isSel ? 1.8 : 1.1}" />
          <rect x="${rx}" y="${ry}" width="3.5" height="${n.h}" fill="${n.color}" />
          <rect x="${rx + n.w - tagW - 8}" y="${ry + 8}" width="${tagW}" height="14" rx="1.5" fill="rgba(6,10,18,0.85)" stroke="${n.color}" stroke-opacity="0.45" stroke-width="0.7" />
          <text x="${rx + n.w - tagW / 2 - 8}" y="${ry + 18}" text-anchor="middle" fill="${n.color}" font-family="JetBrains Mono, monospace" font-size="6.6">${n.badge}</text>
          <text x="${rx + 12}" y="${ry + 39}" fill="#f5f2eb" font-family="Space Grotesk, sans-serif" font-size="12" font-weight="700">${n.label}</text>
          <text x="${rx + 12}" y="${ry + 57}" fill="#9aa7b8" font-family="JetBrains Mono, monospace" font-size="8.4">${n.sub}</text>
        </g>
      `;
    }).join('');

    this.innerHTML = `
      <div class="po-shell">
        <div class="po-toolbar">
          <div class="po-k" style="color:#dfb044;">High-Level Platform Architecture // Click Any Layer</div>
          <span class="po-pill po-pill-teal">React 19 · TypeScript · Vite · Express · Firebase</span>
        </div>
        <div class="po-split">
          <div class="po-canvas-wrap">
            <div class="po-svg-stage">
              <svg viewBox="0 0 880 400" class="po-svg" role="img" aria-label="PathMove and PathOps high-level platform architecture diagram">
                <defs>
                  <pattern id="poArchGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(95,170,181,0.08)" stroke-width="0.7" />
                  </pattern>
                </defs>
                <rect width="880" height="400" fill="url(#poArchGrid)" />
                <rect x="14" y="16" width="852" height="164" rx="2" fill="rgba(95,170,181,0.025)" stroke="rgba(95,170,181,0.26)" stroke-dasharray="4 4" />
                <text x="28" y="36" fill="#5faab5" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1.0">IDENTITY DOMAINS, ROLE POLICY &amp; DUAL-SURFACE FRONTEND</text>

                <rect x="14" y="236" width="852" height="150" rx="2" fill="rgba(223,176,68,0.025)" stroke="rgba(223,176,68,0.26)" stroke-dasharray="4 4" />
                <text x="28" y="255" fill="#dfb044" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1.0">SERVER SERVICES, DATA RULES, AUDIT LOG &amp; GOVERNED AI</text>

                <text x="627" y="196" text-anchor="middle" fill="#4ade80" font-family="JetBrains Mono, monospace" font-size="7.6">SCOPED CLIENT ACCESS (DATA RULES)</text>
                <rect x="220" y="210" width="256" height="13" rx="1.5" fill="#060a12" />
                <text x="348" y="219" text-anchor="middle" fill="#dfb044" font-family="JetBrains Mono, monospace" font-size="7.4">PRIVILEGED SERVER-AUTHORITATIVE REQUESTS</text>
                <text x="350" y="291" text-anchor="middle" fill="#4ade80" font-family="JetBrains Mono, monospace" font-size="7.4">TRUSTED WRITE</text>
                <text x="482" y="365" text-anchor="middle" fill="#ff8e92" font-family="JetBrains Mono, monospace" font-size="7.6">SERVER-SIDE GEMINI · SPEND CAPS &amp; KILL SWITCHES</text>

                ${edgesSvg}
                ${nodesSvg}
              </svg>
            </div>
            <div class="po-legend">
              <span>Conceptual public-safe overview of the unified PathMove &amp; PathOps platform.</span>
              <span style="color:#5faab5;">DWG-PO-ARCH // PATHONE TECHNOLOGIES</span>
            </div>
          </div>

          <aside class="po-inspector" aria-live="polite">
            <div style="display:flex; flex-direction:column; gap:0.75rem;">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
                <span class="po-k" style="color:${selected.color};">${selected.badge}</span>
                <span class="po-pill ${selected.statusCls}">${selected.status}</span>
              </div>
              <h3 style="font-family:Space Grotesk,sans-serif; font-size:1.3rem; font-weight:700; color:#f5f2eb; margin:0;">${selected.label}</h3>
              <div style="border-top:1px solid rgba(245,242,235,0.12); padding-top:0.75rem; display:flex; flex-direction:column; gap:0.65rem;">
                <div>
                  <div class="po-k">Public Scope</div>
                  <div class="po-v" style="margin-top:0.2rem;">${selected.scope}</div>
                </div>
                <div>
                  <div class="po-k">Isolation Principle</div>
                  <div class="po-v" style="margin-top:0.2rem;">${selected.boundary}</div>
                </div>
              </div>
            </div>
            <div style="font-family:JetBrains Mono,monospace; font-size:10px; color:#67778c; border-top:1px solid rgba(245,242,235,0.1); padding-top:0.65rem;">
              Verified locally with 29 automated test suites (232 passing tests). No production deployment yet.
            </div>
          </aside>
        </div>
      </div>
    `;

    this.querySelectorAll('[data-arch-node]').forEach((el) => {
      const select = () => {
        this.selectedId = el.dataset.archNode;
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

/* 2. 12-AREA FUNCTIONAL MAP (<al-pathops-modules>) */
const MODULES_12 = [
  {
    id: 'crm',
    num: '01',
    name: 'CRM & Business Development',
    pill: 'Emulator Verified',
    pillCls: 'po-pill-green',
    scope: 'Customer organizations, contacts, opportunities, conversation history, lead qualification, and suppression tracking inside scoped queues.',
    boundary: 'Commercial records stay separated by role and department assignment.',
    statusNote: 'Verified in local emulator development. Live external CRM sync remains planned.'
  },
  {
    id: 'portals',
    num: '02',
    name: 'Applicant & Partner Portals',
    pill: 'Emulator Verified',
    pillCls: 'po-pill-green',
    scope: 'PathMove visa comparison, interactive eligibility wizard, structured visa library, Google Maps partner directory, and isolated applicant/agency portals.',
    boundary: 'External visitors and partners cannot view internal staff records or other applicants.',
    statusNote: 'Verified locally. Production payment checkout remains planned.'
  },
  {
    id: 'cases',
    num: '03',
    name: 'Cases & Customer Support',
    pill: 'Emulator Verified',
    pillCls: 'po-pill-green',
    scope: 'Case progression, document checklists, support ticket handling, and internal operations notes separated from customer messages.',
    boundary: 'Applicants cannot self-approve case steps or read internal staff notes.',
    statusNote: 'Verified locally. External messaging channel connectors remain planned.'
  },
  {
    id: 'ops',
    num: '04',
    name: 'IT Operations & Projects',
    pill: 'Emulator Verified',
    pillCls: 'po-pill-green',
    scope: 'Department directory across 14 departments, teams, project tasks, internal requests, and operational asset tracking.',
    boundary: 'Department scoping keeps day-to-day execution inside assigned organizational units.',
    statusNote: 'Verified locally with no production deployment yet.'
  },
  {
    id: 'hr',
    num: '05',
    name: 'HR & Workforce',
    pill: 'Emulator Verified',
    pillCls: 'po-pill-green',
    scope: 'Employee records, segregated personal information, leave and attendance workflows, agreements, and dual-approval compensation changes.',
    boundary: 'Ordinary platform administrators and Finance roles stay isolated from HR PII and compensation.',
    statusNote: 'Verified locally. External payroll exports and e-signature integrations remain planned.'
  },
  {
    id: 'finance',
    num: '06',
    name: 'Finance & Procurement',
    pill: 'Emulator Verified',
    pillCls: 'po-pill-green',
    scope: 'Accounting ledgers, invoicing, expenses, vendor records, purchase approvals, and period controls under maker-checker separation.',
    boundary: 'Ordinary platform administration is isolated from Finance ledgers and posting authority.',
    statusNote: 'Verified locally. Live bank feeds and payment settlement remain planned.'
  },
  {
    id: 'salesmkt',
    num: '07',
    name: 'Sales & Marketing',
    pill: 'Emulator Verified',
    pillCls: 'po-pill-green',
    scope: 'Sales research, quotes, campaign proposals, content workflows, and structured knowledge management under approval gates.',
    boundary: 'Drafts and proposals require human sign-off before external publishing.',
    statusNote: 'Verified locally. Live ad-platform OAuth and automated publishing remain planned.'
  },
  {
    id: 'creators',
    num: '08',
    name: 'Creators & Referrals',
    pill: 'Emulator Verified',
    pillCls: 'po-pill-green',
    scope: 'Isolated collaborator and influencer portal for partner profiles, campaign assignments, and referral tracking.',
    boundary: 'External collaborators stay strictly sandboxed away from internal corporate operations.',
    statusNote: 'Verified locally. Automated payout disbursement remains planned.'
  },
  {
    id: 'legal',
    num: '09',
    name: 'Legal & Compliance',
    pill: 'Emulator Verified',
    pillCls: 'po-pill-green',
    scope: 'Controlled policy documents, acknowledgements, risk register, executive decisions, and high-value approval checkpoints.',
    boundary: 'Policy ownership stays separated from ordinary administrative settings.',
    statusNote: 'Verified locally with no production deployment yet.'
  },
  {
    id: 'privacy',
    num: '10',
    name: 'Privacy & DSAR Controls',
    pill: 'Emulator Verified',
    pillCls: 'po-pill-green',
    scope: 'Privacy requests, consent tracking, and scoped data-subject export controls designed for authorized Privacy and Legal roles.',
    boundary: 'Ordinary platform administration stays isolated from Privacy DSAR exports.',
    statusNote: 'Verified locally. Production compliance operations remain planned.'
  },
  {
    id: 'ai',
    num: '11',
    name: 'Governed AI Workflows',
    pill: 'Human-in-the-Loop',
    pillCls: 'po-pill-gold',
    scope: 'Server-side Gemini integration for sales research, case triage, document gap checks, and campaign drafting.',
    boundary: 'Protected by configurable spend caps, kill switches, and zero autonomous production execution.',
    statusNote: 'Verified locally in emulator development.'
  },
  {
    id: 'admin',
    num: '12',
    name: 'Governance & Platform Admin',
    pill: 'Emulator Verified',
    pillCls: 'po-pill-green',
    scope: 'System settings, role assignment governance, administrative audit review across 13 audit domains, and operational health controls.',
    boundary: 'Least-privilege separation keeps platform admin out of Finance ledgers, HR PII/compensation, and DSAR exports.',
    statusNote: 'Verified locally with no production deployment yet.'
  }
];

class ALPathOpsModules extends HTMLElement {
  connectedCallback() {
    injectPathOpsStyles();
    this.selectedId = 'finance';
    this.render();
  }

  render() {
    const sel = MODULES_12.find((m) => m.id === this.selectedId) || MODULES_12[0];
    this.innerHTML = `
      <div class="po-shell">
        <div class="po-toolbar">
          <div class="po-k" style="color:#5faab5;">14 Departments Organized into 12 Capability Areas // Click to Inspect</div>
          <span class="po-pill po-pill-slate">Local &amp; Emulator Dev · No Prod Deploy Yet</span>
        </div>
        <div class="po-mod-grid">
          ${MODULES_12.map((m) => `
            <button type="button" class="po-mod-card" data-mod="${m.id}" aria-pressed="${m.id === sel.id}">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:0.4rem; width:100%;">
                <span style="font-family:JetBrains Mono,monospace; font-size:10px; color:#dfb044;">${m.num}</span>
                <span class="po-pill ${m.pillCls}">${m.pill}</span>
              </div>
              <div style="font-family:Space Grotesk,sans-serif; font-size:13.5px; font-weight:700; color:#f5f2eb; line-height:1.25;">${m.name}</div>
            </button>
          `).join('')}
        </div>
        <div style="padding:1.25rem; background:#0b1220; border-top:1px solid rgba(245,242,235,0.13);" aria-live="polite">
          <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:1rem;">
            <div>
              <div class="po-k">Selected Area (${sel.num} / 12)</div>
              <div style="font-family:Space Grotesk,sans-serif; font-size:1.2rem; font-weight:700; color:#f5f2eb; margin:0.2rem 0;">${sel.name}</div>
              <span class="po-pill ${sel.pillCls}">${sel.pill}</span>
            </div>
            <div>
              <div class="po-k">Overview</div>
              <div class="po-v" style="margin-top:0.25rem;">${sel.scope}</div>
            </div>
            <div>
              <div class="po-k">Access Boundary</div>
              <div class="po-v" style="margin-top:0.25rem;">${sel.boundary}</div>
            </div>
            <div>
              <div class="po-k" style="color:#dfb044;">Status</div>
              <div class="po-v" style="margin-top:0.25rem;">${sel.statusNote}</div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.querySelectorAll('[data-mod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedId = btn.dataset.mod;
        this.render();
      });
    });
  }
}

/* 3. SEPARATION OF DUTIES SIMULATOR (<al-pathops-security>) */
const SOD_ROLES = {
  admin: {
    name: 'Platform Admin',
    domain: 'Internal Staff (Technical Administration)',
    summary: 'Handles system configuration and ordinary administrative governance while staying isolated from sensitive Finance, HR, and Privacy business records.',
    gates: [
      { area: 'Finance Ledgers', state: 'deny', label: 'ISOLATED', note: 'Ordinary platform admin cannot access or post Finance ledgers.' },
      { area: 'HR PII & Compensation', state: 'deny', label: 'ISOLATED', note: 'Employee personal and salary records stay restricted to HR authority.' },
      { area: 'Privacy DSAR Exports', state: 'deny', label: 'ISOLATED', note: 'Data-subject exports stay isolated to Privacy and Legal authority.' },
      { area: 'System Settings & Audit', state: 'allow', label: 'SCOPED', note: 'Manages approved platform settings and operational diagnostics.' },
      { area: 'Dual Approvals', state: 'limit', label: 'SEPARATED', note: 'Maker-checker prevents self-approval on privileged operations.' },
      { area: 'External Domains', state: 'deny', label: 'BOUNDED', note: 'Zero blanket bypass across protected applicant private records.' }
    ]
  },
  finance: {
    name: 'Finance Role',
    domain: 'Internal Staff (Finance Department)',
    summary: 'Works inside Finance and Procurement boundaries under maker-checker dual approvals and immutable audit logging.',
    gates: [
      { area: 'Finance Ledgers', state: 'allow', label: 'SCOPED', note: 'Authorized Finance workflows require maker-checker review.' },
      { area: 'HR PII & Compensation', state: 'deny', label: 'ISOLATED', note: 'HR and Finance domains are kept strictly separated.' },
      { area: 'Privacy DSAR Exports', state: 'deny', label: 'ISOLATED', note: 'Outside Finance authority.' },
      { area: 'System Settings & Audit', state: 'deny', label: 'ISOLATED', note: 'Cannot change platform security configuration.' },
      { area: 'Dual Approvals', state: 'allow', label: 'ENFORCED', note: 'Independent reviewer required before high-impact posting.' },
      { area: 'External Domains', state: 'deny', label: 'ISOLATED', note: 'Only scoped financial information is exposed.' }
    ]
  },
  hr: {
    name: 'HR Role',
    domain: 'Internal Staff (HR Department)',
    summary: 'Manages workforce operations, personal records, and compensation workflows under dual-approval separation.',
    gates: [
      { area: 'Finance Ledgers', state: 'deny', label: 'ISOLATED', note: 'Excluded from accounting ledgers and posting.' },
      { area: 'HR PII & Compensation', state: 'allow', label: 'SCOPED', note: 'Dual approval required for sensitive compensation changes.' },
      { area: 'Privacy DSAR Exports', state: 'deny', label: 'ISOLATED', note: 'Privacy and Legal control DSAR exports.' },
      { area: 'System Settings & Audit', state: 'deny', label: 'ISOLATED', note: 'Cannot alter platform RBAC or security rules.' },
      { area: 'Dual Approvals', state: 'allow', label: 'ENFORCED', note: 'Prevents single-actor changes to compensation.' },
      { area: 'External Domains', state: 'deny', label: 'ISOLATED', note: 'No access to applicant or partner portals.' }
    ]
  },
  privacy: {
    name: 'Privacy / Legal Role',
    domain: 'Internal Staff (Compliance & Oversight)',
    summary: 'Handles legal governance, controlled policies, and audited Privacy DSAR exports without unrestricted access to Finance or HR compensation.',
    gates: [
      { area: 'Finance Ledgers', state: 'deny', label: 'ISOLATED', note: 'Cannot post or modify accounting entries.' },
      { area: 'HR PII & Compensation', state: 'deny', label: 'ISOLATED', note: 'Excluded from ordinary HR compensation workflows.' },
      { area: 'Privacy DSAR Exports', state: 'allow', label: 'AUDITED', note: 'Logged export path restricted to authorized compliance roles.' },
      { area: 'System Settings & Audit', state: 'deny', label: 'ISOLATED', note: 'Cannot alter platform infrastructure settings.' },
      { area: 'Dual Approvals', state: 'limit', label: 'POLICY GATE', note: 'Participates in high-impact policy and compliance approvals.' },
      { area: 'External Domains', state: 'limit', label: 'LOGGED ONLY', note: 'Accessed strictly through audited privacy workflows.' }
    ]
  },
  external: {
    name: 'Agency / Collaborator',
    domain: 'External Domains (Isolated Portals)',
    summary: 'Applicants, verified agencies, and external creators/influencers operate in isolated portals with zero visibility into internal staff operations.',
    gates: [
      { area: 'Finance Ledgers', state: 'deny', label: 'DENIED', note: 'Blocked from all internal staff finance surfaces.' },
      { area: 'HR PII & Compensation', state: 'deny', label: 'DENIED', note: 'Blocked from all internal workforce data.' },
      { area: 'Privacy DSAR Exports', state: 'deny', label: 'DENIED', note: 'Blocked from internal compliance tools.' },
      { area: 'System Settings & Audit', state: 'deny', label: 'DENIED', note: 'Blocked from platform administration.' },
      { area: 'Dual Approvals', state: 'deny', label: 'DENIED', note: 'Cannot approve internal workflows.' },
      { area: 'External Domains', state: 'limit', label: 'OWN PORTAL', note: 'Scoped strictly to their own assigned portal records.' }
    ]
  }
};

class ALPathOpsSecurity extends HTMLElement {
  connectedCallback() {
    injectPathOpsStyles();
    this.view = 'sod';
    this.roleKey = 'admin';
    this.render();
  }

  render() {
    const r = SOD_ROLES[this.roleKey] || SOD_ROLES.admin;
    this.innerHTML = `
      <div class="po-shell">
        <div class="po-toolbar">
          <div class="po-tabs" role="group" aria-label="Security architecture view">
            <button type="button" class="po-btn" data-sec-view="sod" aria-pressed="${this.view === 'sod'}">Separation of Duties</button>
            <button type="button" class="po-btn" data-sec-view="domains" aria-pressed="${this.view === 'domains'}">Multi-Domain Isolation</button>
          </div>
          <span class="po-pill po-pill-red">18 Canonical Roles · 13 Audit Domains</span>
        </div>

        ${this.view === 'sod' ? `
          <div style="padding:1rem; background:#0b1220; border-bottom:1px solid rgba(245,242,235,0.12);">
            <div class="po-k" style="margin-bottom:0.55rem;">Select a Role Category to Inspect Public-Safe Access Boundaries</div>
            <div class="po-tabs" role="group" aria-label="Select role category">
              ${Object.entries(SOD_ROLES).map(([k, val]) => `
                <button type="button" class="po-btn po-btn-gold" data-sod-role="${k}" aria-pressed="${k === this.roleKey}">${val.name}</button>
              `).join('')}
            </div>
          </div>

          <div style="padding:1.25rem; display:flex; flex-direction:column; gap:1rem;" aria-live="polite">
            <div style="display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:0.75rem;">
              <div style="max-width:680px;">
                <div class="po-k" style="color:#dfb044;">${r.domain}</div>
                <h3 style="font-family:Space Grotesk,sans-serif; font-size:1.35rem; font-weight:700; color:#f5f2eb; margin:0.2rem 0;">${r.name}</h3>
                <p class="po-v" style="margin:0;">${r.summary}</p>
              </div>
              <span class="po-pill po-pill-teal">Maker-Checker Dual Approvals</span>
            </div>

            <div class="po-matrix-grid">
              ${r.gates.map((g) => `
                <div class="po-gate-card ${g.state === 'allow' ? 'is-allow' : g.state === 'deny' ? 'is-deny' : 'is-limit'}">
                  <div style="display:flex; align-items:center; justify-content:space-between; gap:0.4rem;">
                    <span style="font-family:Space Grotesk,sans-serif; font-size:13px; font-weight:700; color:#f5f2eb;">${g.area}</span>
                    <span class="po-pill ${g.state === 'allow' ? 'po-pill-green' : g.state === 'deny' ? 'po-pill-red' : 'po-pill-gold'}">${g.label}</span>
                  </div>
                  <div style="font-size:12px; line-height:1.45; color:#9aa7b8;">${g.note}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : `
          <div style="padding:1.25rem; display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:0.9rem;">
            <div class="po-gate-card">
              <div class="po-k">External &amp; Public Domains</div>
              <ul style="margin:0.4rem 0 0; padding-left:1rem; font-size:12.5px; color:#cbd5e1; line-height:1.65;">
                <li>Public Guests (comparison, wizard &amp; visa library)</li>
                <li>Applicants (personal portal isolation)</li>
                <li>Verified Agencies (partner portal isolation)</li>
                <li>External Collaborators &amp; Influencers</li>
              </ul>
            </div>
            <div class="po-gate-card">
              <div class="po-k" style="color:#dfb044;">Internal Staff Scope</div>
              <p class="po-v" style="margin:0.4rem 0 0;">
                18 canonical staff roles scoped across 14 departments (CRM, Sales, Marketing, HR, Finance, Procurement, Legal, Privacy, Governance, and IT Operations).
              </p>
            </div>
            <div class="po-gate-card">
              <div class="po-k" style="color:#4ade80;">Audit &amp; Controls</div>
              <ul style="margin:0.4rem 0 0; padding-left:1rem; font-size:12.5px; color:#cbd5e1; line-height:1.65;">
                <li>Separation of duties across sensitive domains</li>
                <li>Maker-checker dual approvals</li>
                <li>Immutable audit logging across 13 audit domains</li>
                <li>Zero internal credentials or rule internals exposed here</li>
              </ul>
            </div>
          </div>
        `}

        <div class="po-legend">
          <span>Public-safe architectural summary only. No internal rule syntax or private identifiers published.</span>
          <span style="color:#ff8e92;">DWG-PO-SEC // LEAST PRIVILEGE</span>
        </div>
      </div>
    `;

    this.querySelectorAll('[data-sec-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.view = btn.dataset.secView;
        this.render();
      });
    });

    this.querySelectorAll('[data-sod-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.roleKey = btn.dataset.sodRole;
        this.render();
      });
    });
  }
}

/* 4. GOVERNED AI CONTROLS (<al-pathops-ai>) */
const AI_LEVELS = [
  { lvl: 'L0', title: 'Blocked', cls: 'po-pill-red', desc: 'AI access is disabled for sensitive or unauthorized operations.' },
  { lvl: 'L1', title: 'Read & Summarize', cls: 'po-pill-teal', desc: 'Reads scoped context and returns summaries with zero state changes.' },
  { lvl: 'L2', title: 'Draft Assist', cls: 'po-pill-teal', desc: 'Drafts research notes, triage guidance, or campaign proposals for human review.' },
  { lvl: 'L3', title: 'Scoped Internal Assist', cls: 'po-pill-gold', desc: 'Supports structured internal workflows under configurable spend caps.' },
  { lvl: 'L4', title: 'Human-Approved Action', cls: 'po-pill-gold', desc: 'Any downstream action requires explicit sign-off from an authorized person.' },
  { lvl: 'L5', title: 'Autonomous Prod', cls: 'po-pill-slate', desc: 'Disabled. Zero autonomous production AI execution exists.' }
];

class ALPathOpsAi extends HTMLElement {
  connectedCallback() {
    injectPathOpsStyles();
    this.activeLvl = 2;
    this.render();
  }

  render() {
    const cur = AI_LEVELS[this.activeLvl];
    this.innerHTML = `
      <div class="po-shell">
        <div class="po-toolbar">
          <div class="po-k" style="color:#5faab5;">Server-Side Gemini Governance // 6-Level Authority Model</div>
          <span class="po-pill po-pill-red">Zero Autonomous Production Execution</span>
        </div>

        <div style="padding:1rem; background:#0b1220; border-bottom:1px solid rgba(245,242,235,0.12);">
          <div class="po-tl-grid" role="group" aria-label="AI governance levels">
            ${AI_LEVELS.map((l, idx) => `
              <button type="button" class="po-tl-btn" data-ai-lvl="${idx}" aria-pressed="${idx === this.activeLvl}">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:0.35rem;">
                  <span style="font-family:JetBrains Mono,monospace; font-size:11px; color:#dfb044; font-weight:700;">${l.lvl}</span>
                  <span class="po-pill ${l.cls}">${idx === 5 ? 'Not Enabled' : idx <= 2 ? 'Assist Scope' : 'Gated'}</span>
                </div>
                <span style="font-family:Space Grotesk,sans-serif; font-size:13px; font-weight:700; color:#f5f2eb;">${l.title}</span>
              </button>
            `).join('')}
          </div>
          <div style="margin-top:0.85rem; padding:0.8rem 1rem; border:1px solid rgba(245,242,235,0.14); background:#060a12;" aria-live="polite">
            <div class="po-v"><strong style="color:#f5f2eb;">${cur.lvl} (${cur.title}):</strong> ${cur.desc}</div>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(290px,1fr)); gap:1px; background:rgba(245,242,235,0.12);">
          <div style="padding:1.25rem; background:#080f1b; display:flex; flex-direction:column; gap:0.65rem;">
            <span class="po-k" style="color:#4ade80;">Human-in-the-Loop Capabilities</span>
            <ul style="margin:0; padding-left:1rem; font-size:13px; color:#cbd5e1; line-height:1.65;">
              <li>Sales research assistance</li>
              <li>Case triage support</li>
              <li>Document gap checks</li>
              <li>Campaign drafting for review</li>
            </ul>
            <div style="font-family:JetBrains Mono,monospace; font-size:10px; color:#9aa7b8;">
              Invoked server-side with configurable spend caps and kill switches.
            </div>
          </div>

          <div style="padding:1.25rem; background:#080f1b; display:flex; flex-direction:column; gap:0.65rem;">
            <span class="po-k" style="color:#ff8e92;">Explicit Non-Autonomous Boundaries</span>
            <ul style="margin:0; padding-left:1rem; font-size:13px; color:#9aa7b8; line-height:1.65;">
              <li>No autonomous production execution</li>
              <li>No unattended external messaging or publishing</li>
              <li>No automatic Finance approvals or ledger postings</li>
              <li>No self-modifying role or policy overrides</li>
            </ul>
            <div style="font-family:JetBrains Mono,monospace; font-size:10px; color:#67778c;">
              People keep final authority on every decision and release.
            </div>
          </div>
        </div>
      </div>
    `;

    this.querySelectorAll('[data-ai-lvl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeLvl = Number(btn.dataset.aiLvl);
        this.render();
      });
    });
  }
}

/* 5. AUTHORIZATION & AUDIT FLOW (<al-pathops-dataflow>) */
class ALPathOpsDataflow extends HTMLElement {
  connectedCallback() {
    injectPathOpsStyles();
    this.mode = 'privileged';
    this.render();
  }

  render() {
    const isStd = this.mode === 'standard';
    const steps = isStd
      ? [
          { x: 118, title: 'Authenticated User', sub: 'Verified Session', color: '#5faab5' },
          { x: 332, title: 'Domain Boundary', sub: 'Role & Dept Scope', color: '#5faab5' },
          { x: 548, title: 'Declarative Rules', sub: 'Policy Enforcement', color: '#22c55e' },
          { x: 758, title: 'Scoped Operation', sub: 'Isolated Data Access', color: '#22c55e' }
        ]
      : [
          { x: 96, title: 'Client Request', sub: 'Authenticated Call', color: '#5faab5' },
          { x: 266, title: 'Server Identity', sub: 'Role Re-Check', color: '#5faab5' },
          { x: 438, title: 'SoD & Maker Gate', sub: 'Dual Approval Rule', color: '#dfb044' },
          { x: 610, title: 'Atomic Action', sub: 'Server Write', color: '#22c55e' },
          { x: 782, title: 'Immutable Audit', sub: '13 Audit Domains', color: '#22c55e' }
        ];

    const w = isStd ? 168 : 142;
    const links = steps.slice(0, -1).map((s, i) => {
      const next = steps[i + 1];
      const x1 = s.x + w / 2;
      const x2 = next.x - w / 2;
      const d = `M ${x1} 126 L ${x2} 126`;
      const col = next.color;
      const packet = !PO_REDUCED_MOTION
        ? `<circle r="3.4" fill="${col}"><animateMotion dur="1.8s" repeatCount="indefinite" path="${d}" /></circle>`
        : '';
      return `
        <path d="${d}" fill="none" stroke="${col}" stroke-width="2" stroke-opacity="0.28" />
        <path d="${d}" fill="none" stroke="${col}" stroke-width="2" class="po-trace-fast" />
        ${packet}
      `;
    }).join('');

    const nodes = steps.map((s) => {
      const h = 74;
      const rx = s.x - w / 2;
      const ry = 126 - h / 2;
      return `
        <rect x="${rx}" y="${ry}" width="${w}" height="${h}" rx="2" fill="#0b1220" stroke="${s.color}" stroke-width="1.3" />
        <rect x="${rx}" y="${ry}" width="3.5" height="${h}" fill="${s.color}" />
        <text x="${rx + 12}" y="${ry + 33}" fill="#f5f2eb" font-family="Space Grotesk, sans-serif" font-size="12.5" font-weight="700">${s.title}</text>
        <text x="${rx + 12}" y="${ry + 53}" fill="#9aa7b8" font-family="JetBrains Mono, monospace" font-size="8.6">${s.sub}</text>
      `;
    }).join('');

    this.innerHTML = `
      <div class="po-shell">
        <div class="po-toolbar">
          <div class="po-tabs" role="group" aria-label="Authorization flow view">
            <button type="button" class="po-btn po-btn-green" data-df-mode="standard" aria-pressed="${isStd}">Standard Scoped Operations</button>
            <button type="button" class="po-btn" data-df-mode="privileged" aria-pressed="${!isStd}">Privileged Dual-Approval Path</button>
          </div>
          <span class="po-pill po-pill-teal">${isStd ? 'Multi-Domain Isolation' : '13 Immutable Audit Domains'}</span>
        </div>
        <div class="po-canvas-wrap">
          <div class="po-svg-stage">
            <svg viewBox="0 0 880 240" class="po-svg" role="img" aria-label="PathOps authorization and audit flow">
              <defs>
                <pattern id="poDfGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(95,170,181,0.08)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="880" height="240" fill="url(#poDfGrid)" />
              <text x="26" y="42" fill="#4ade80" font-family="JetBrains Mono, monospace" font-size="9.3" letter-spacing="1.0">
                ${isStd ? 'STANDARD SCOPED WORKSPACES // DECLARATIVE ROLE &amp; DEPARTMENT BOUNDARIES' : 'PRIVILEGED OPERATIONS // SERVER-SIDE AUTHORITY, MAKER-CHECKER &amp; AUDIT LOG'}
              </text>
              ${links}
              ${nodes}
              <rect x="26" y="182" width="828" height="36" rx="2" fill="#0b1220" stroke="rgba(245,242,235,0.14)" />
              <text x="42" y="204" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="9">
                ${isStd
                  ? 'Applicants, agencies, collaborators, and staff remain isolated inside their own permitted data boundaries.'
                  : 'Sensitive Finance, HR, Privacy, and AI actions stay server-authoritative with immutable audit records.'}
              </text>
            </svg>
          </div>
          <div class="po-legend">
            <span>High-level conceptual flow. No internal route paths or rule definitions published.</span>
            <span style="color:#dfb044;">DWG-PO-FLOW // ${isStd ? 'SCOPED' : 'DUAL-APPROVAL'}</span>
          </div>
        </div>
      </div>
    `;

    this.querySelectorAll('[data-df-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.mode = btn.dataset.dfMode;
        this.render();
      });
    });
  }
}

/* 6. MILESTONES & VERIFICATION (<al-pathops-timeline>) */
const TIMELINE_PHASES = [
  {
    id: 'core',
    tag: '01 CORE',
    title: 'Dual-Surface Design',
    status: 'Local Dev',
    cls: 'po-pill-teal',
    summary: 'Combined the public/partner mobility surface (PathMove) and internal operations console (PathOps) in one React 19, TypeScript, Vite, Tailwind CSS, Express, and Firebase codebase.'
  },
  {
    id: 'identity',
    tag: '02 IDENTITY',
    title: 'Multi-Domain & 18 Roles',
    status: 'Emulator Verified',
    cls: 'po-pill-green',
    summary: 'Isolated public guests, applicants, verified agencies, external collaborators/influencers, and 18 canonical staff roles with department scoping.'
  },
  {
    id: 'sod',
    tag: '03 BOUNDARIES',
    title: '14-Dept Separation',
    status: 'Emulator Verified',
    cls: 'po-pill-green',
    summary: 'Kept ordinary platform administration isolated from Finance ledgers, HR PII/compensation, and Privacy DSAR exports across 14 departments.'
  },
  {
    id: 'audit',
    tag: '04 ASSURANCE',
    title: 'Dual Approvals & Audit',
    status: 'Emulator Verified',
    cls: 'po-pill-green',
    summary: 'Implemented maker-checker dual approvals for sensitive actions alongside immutable audit logging across 13 audit domains.'
  },
  {
    id: 'ai',
    tag: '05 AI',
    title: 'Governed Gemini Assist',
    status: 'Human-in-the-Loop',
    cls: 'po-pill-gold',
    summary: 'Added server-side Gemini assistance for sales research, case triage, document gap checks, and campaign drafting with spend caps and kill switches.'
  },
  {
    id: 'tests',
    tag: '06 TESTING',
    title: '29 Suites / 232 Tests',
    status: 'Passing Locally',
    cls: 'po-pill-green',
    summary: 'Verified locally with 29 automated unit, Firestore Rules emulator, and authenticated API emulator test suites (232 passing tests), plus strict TypeScript and security-rules linting. No production deployment yet.'
  }
];

class ALPathOpsTimeline extends HTMLElement {
  connectedCallback() {
    injectPathOpsStyles();
    this.activeIdx = 5;
    this.render();
  }

  render() {
    const p = TIMELINE_PHASES[this.activeIdx];
    this.innerHTML = `
      <div class="po-shell">
        <div class="po-toolbar">
          <div class="po-k" style="color:#dfb044;">Architecture &amp; Verification Milestones // Select a Stage</div>
          <span class="po-pill po-pill-green">29 Suites · 232 Passing Tests</span>
        </div>
        <div style="padding:1rem; background:#0b1220; border-bottom:1px solid rgba(245,242,235,0.12);">
          <div class="po-tl-grid" role="group" aria-label="Platform milestones">
            ${TIMELINE_PHASES.map((item, idx) => `
              <button type="button" class="po-tl-btn" data-tl-idx="${idx}" aria-pressed="${idx === this.activeIdx}">
                <span style="font-family:JetBrains Mono,monospace; font-size:9.5px; color:#dfb044;">${item.tag}</span>
                <span style="font-family:Space Grotesk,sans-serif; font-size:12.5px; font-weight:700; color:#f5f2eb; line-height:1.25;">${item.title}</span>
              </button>
            `).join('')}
          </div>
        </div>
        <div style="padding:1.25rem; display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:1rem;" aria-live="polite">
          <div style="min-width:200px;">
            <div class="po-k">${p.tag}</div>
            <div style="font-family:Space Grotesk,sans-serif; font-size:1.25rem; font-weight:700; color:#f5f2eb; margin:0.2rem 0 0.45rem;">${p.title}</div>
            <span class="po-pill ${p.cls}">${p.status}</span>
          </div>
          <div style="flex:1; min-width:260px;">
            <div class="po-k">Public-Safe Summary</div>
            <div class="po-v" style="margin-top:0.25rem;">${p.summary}</div>
          </div>
        </div>
      </div>
    `;

    this.querySelectorAll('[data-tl-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeIdx = Number(btn.dataset.tlIdx);
        this.render();
      });
    });
  }
}

if (!customElements.get('al-pathops-arch')) customElements.define('al-pathops-arch', ALPathOpsArch);
if (!customElements.get('al-pathops-modules')) customElements.define('al-pathops-modules', ALPathOpsModules);
if (!customElements.get('al-pathops-security')) customElements.define('al-pathops-security', ALPathOpsSecurity);
if (!customElements.get('al-pathops-ai')) customElements.define('al-pathops-ai', ALPathOpsAi);
if (!customElements.get('al-pathops-dataflow')) customElements.define('al-pathops-dataflow', ALPathOpsDataflow);
if (!customElements.get('al-pathops-timeline')) customElements.define('al-pathops-timeline', ALPathOpsTimeline);
