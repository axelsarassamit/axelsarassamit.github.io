/* ==========================================================================
   Axel Loosme: OneQode-Inspired 60fps Interactive CAD Graphics Suite
   Lightweight 2D Canvas Blueprints & Telemetry Engines
   - <al-cad-blueprint>: 4-mode interactive full-width CAD drafting board
   - <al-cad-scope>:     Live oscilloscope, packet matrix, SOC radar & elevation
   - <al-cad-matrix>:    Governance SHA-256 pipeline & parallel-SSH fleet mesh
   - <al-cad-ruler>:     Precision CAD drafting coordinate & scale rail
   Auto-pauses offscreen via IntersectionObserver; respects reduced motion.
   ========================================================================== */

import { VENDOR_LOGOS } from './vendor-logos.js';

const REDUCED_MOTION =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PALETTE = {
  bg: '#070d17',
  surface: '#0b1220',
  ink: '#f5f2eb',
  muted: '#9aa7b8',
  teal: '#5faab5',
  tealDim: 'rgba(95, 170, 181, 0.28)',
  red: '#e11d24',
  redBright: '#ff3b42',
  gold: '#dfb044',
  green: '#22c55e',
  grid: 'rgba(95, 170, 181, 0.06)',
  line: 'rgba(245, 242, 235, 0.14)',
};

/**
 * Shared responsive + visibility-aware animation loop helper for CAD canvases.
 * Always observes the outer fixed-height wrapper (never the <canvas> itself)
 * so updating canvas.width/height for DPR can never trigger a resize loop.
 */
function attachCadLoop(hostEl, wrapEl, canvas, drawFn) {
  const ctx = canvas.getContext('2d');
  let raf = 0;
  let visible = true;
  let pointer = { x: 0.5, y: 0.5, active: false };
  let curW = 0;
  let curH = 0;

  const resize = () => {
    const r = wrapEl.getBoundingClientRect();
    const w = Math.max(1, Math.floor(r.width));
    const h = Math.max(1, Math.floor(r.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(w * dpr);
    const targetH = Math.round(h * dpr);
    curW = w;
    curH = h;
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawFn(ctx, curW, curH, performance.now(), pointer);
  };

  const onMove = (e) => {
    const r = wrapEl.getBoundingClientRect();
    if (!r.width || !r.height) return;
    pointer = {
      x: Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)),
      y: Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)),
      active: true,
    };
  };

  const onLeave = () => {
    pointer = { x: 0.5, y: 0.5, active: false };
  };

  const tick = (t) => {
    if (visible && curW && curH) {
      drawFn(ctx, curW, curH, t, pointer);
    }
    if (!REDUCED_MOTION) {
      raf = requestAnimationFrame(tick);
    }
  };

  const io =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          (entries) => {
            visible = entries.some((en) => en.isIntersecting);
          },
          { rootMargin: '120px' }
        )
      : null;
  io?.observe(hostEl);

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  ro?.observe(wrapEl);
  window.addEventListener('resize', resize);
  canvas.addEventListener('pointermove', onMove, { passive: true });
  canvas.addEventListener('pointerleave', onLeave, { passive: true });

  resize();
  tick(0);

  return {
    redraw: () => {
      if (curW && curH) drawFn(ctx, curW, curH, performance.now(), pointer);
    },
    destroy: () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      ro?.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    },
  };
}

function drawGrid(ctx, w, h, step = 28) {
  ctx.strokeStyle = PALETTE.grid;
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(w, y + 0.5);
    ctx.stroke();
  }
}

function drawCrosshair(ctx, x, y, size = 5, color = 'rgba(95,170,181,0.55)') {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x - size, y);
  ctx.lineTo(x + size, y);
  ctx.moveTo(x, y - size);
  ctx.lineTo(x, y + size);
  ctx.stroke();
}

function drawBoxTag(ctx, x, y, w, h, title, sub, accent = PALETTE.teal) {
  ctx.fillStyle = 'rgba(7, 13, 23, 0.90)';
  ctx.strokeStyle = 'rgba(245, 242, 235, 0.18)';
  ctx.lineWidth = 1;
  ctx.fillRect(x, y, w, h);
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = accent;
  ctx.fillRect(x, y, w, 2);

  const maxTextW = Math.max(20, w - 16);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '600 10px "JetBrains Mono", monospace';
  ctx.fillText(title, x + 8, y + 16, maxTextW);

  if (sub) {
    ctx.fillStyle = PALETTE.muted;
    ctx.font = '400 9px "JetBrains Mono", monospace';
    ctx.fillText(sub, x + 8, y + 29, maxTextW);
  }
}

/* ==========================================================================
   1. <al-cad-blueprint>: 4-Mode Interactive Engineering Drafting Board
   ========================================================================== */

const BLUEPRINTS = [
  {
    id: 'proxmox',
    code: 'DWG-01',
    title: 'Proxmox Two-City Core',
    tag: 'VIRTUALIZATION',
    spec: 'BKK 61 NODES ↔ WIREGUARD ↔ HHN 16 NODES · FREEIPA FAILOVER',
    scale: 'SCALE 1:12 // LIVE CLUSTER',
    components: [
      { name: '2x Proxmox VE Hosts', owner: 'Implemented', detail: 'Repurposed PCs running segmented VMs and LXC containers with zero hypervisor licensing cost.' },
      { name: 'WireGuard BKK to HHQ', owner: 'Implemented', detail: 'Encrypted site-to-site VPN tunnel connecting 61 Bangkok and 16 Hua Hin endpoints.' },
      { name: 'Hua Hin FreeIPA Replica', owner: 'Implemented', detail: 'Local branch identity replica keeping logins working when the Bangkok ISP link drops.' },
      { name: 'Zabbix + NetBox', owner: 'Implemented', detail: 'Agent monitoring (~50% faster detection vs. user tickets) and IPAM port documentation.' },
    ],
  },
  {
    id: 'jamf',
    code: 'DWG-02',
    title: 'Jamf Zero-Touch MacOps',
    tag: 'APPLE MDM',
    spec: 'ABM DEP → JAMF PRO ENGINE → ~500 MACS · SWEDEN & BENELUX',
    scale: 'SCALE 1:500 // ZERO-TOUCH',
    components: [
      { name: 'Apple Business Manager', owner: 'Implemented', detail: 'Automated device assignment so new Macs enroll directly into Jamf Pro on first boot.' },
      { name: 'Jamf Pro Server', owner: 'Implemented', detail: 'Built from scratch with profiles, FileVault rules, app packaging, and compliance baselines.' },
      { name: 'MacOps Team (2 to 3)', owner: 'Led', detail: 'Formed and coordinated the team handling ongoing macOS requests and creative deadlines.' },
      { name: '~500 Mac Fleet', owner: 'Led', detail: 'Corporate and creative Macs across Sweden, Belgium, Netherlands, and subsidiaries.' },
    ],
  },
  {
    id: 'rack',
    code: 'DWG-03',
    title: '42U Rack Elevation & Fluke',
    tag: 'PHYSICAL LAYER',
    spec: 'ARUBA / MERAKI CORE · FIBER PATCH · DELL POWEREDGE · SIGNALTEK',
    scale: 'SCALE 1:10 // 42U ELEVATION',
    components: [
      { name: 'Core Switching', owner: 'Implemented', detail: 'Aruba, Meraki, Araknis, and Pakedge VLAN segmentation for staff, guest, and AV traffic.' },
      { name: 'Fiber & Copper Patch', owner: 'Implemented', detail: 'Structured Cat6A/fiber runs terminated, labeled, and documented to match rack port maps.' },
      { name: 'Fluke / SignalTEK', owner: 'Implemented', detail: 'Link certification performed during installation rather than only after handover.' },
      { name: '42U Rack Dressing', owner: 'Implemented', detail: 'Custom 3D-printed cable combs and clean power/data separation for fast troubleshooting.' },
    ],
  },
  {
    id: 'atomator',
    code: 'DWG-04',
    title: 'Atomator Parallel SSH + SLM',
    tag: 'AUTOMATION',
    spec: '60+ BASH MODULES · FLUTTER DIRECT SSH · LOCAL OLLAMA TRIAGE',
    scale: 'FAN-OUT 32x // PARALLEL',
    components: [
      { name: 'Parallel SSH Engine', owner: 'Implemented', detail: 'Runs updates, diagnostics, and maintenance commands across Debian and Ubuntu fleets.' },
      { name: '60+ Fleet Modules', owner: 'Implemented', detail: 'Menu-driven Bash utilities replacing repetitive manual terminal work (~70% faster vs. manual).' },
      { name: 'Flutter Android App', owner: 'Implemented', detail: 'Direct SSH and Wake-on-LAN mobile companion with zero cloud relay server.' },
      { name: 'Local Ollama SLM', owner: 'Prototype', detail: 'Private log triage experiment keeping internal host logs off public clouds.' },
    ],
  },
];

class ALCadBlueprint extends HTMLElement {
  connectedCallback() {
    this.activeIdx = 0;

    this.innerHTML = `
      <div class="bg-[#070d17] border border-line cad-corners overflow-hidden">
        <!-- Blueprint Selector Rail -->
        <div class="grid grid-cols-2 lg:grid-cols-4 border-b border-line bg-(--line) gap-px">
          ${BLUEPRINTS.map(
            (bp, idx) => `
            <button type="button" data-bp-idx="${idx}" aria-pressed="${idx === 0}" class="bp-tab group min-h-[56px] px-3 sm:px-4 py-3 text-left transition cursor-pointer ${
              idx === 0 ? 'bg-[#070d17] border-b-2 border-b-[#e11d24]' : 'bg-[#0b1220] hover:bg-[#111b2e]'
            }">
              <div class="flex items-center justify-between gap-1.5 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.14em]">
                <span class="${idx === 0 ? 'text-[#dfb044]' : 'text-[#5faab5]'}">${bp.code}</span>
                <span class="text-[#67778c] truncate">${bp.tag}</span>
              </div>
              <div class="font-display font-bold text-xs sm:text-sm mt-1 truncate ${
                idx === 0 ? 'text-[#f5f2eb]' : 'text-[#9aa7b8] group-hover:text-[#f5f2eb]'
              }">${bp.title}</div>
            </button>`
          ).join('')}
        </div>

        <!-- Live 60fps Drafting Viewport -->
        <div data-cad-wrap class="relative w-full cad-viewport-blueprint overflow-hidden">
          <canvas class="absolute inset-0 block w-full h-full cursor-crosshair"></canvas>

          <!-- Top-Left Engineering Title Block -->
          <div class="absolute top-3 left-3 sm:top-4 sm:left-4 right-3 sm:right-4 flex items-center justify-between gap-2 pointer-events-none font-mono text-[10px] uppercase tracking-[0.14em]">
            <span data-bp-badge class="max-w-full min-w-0 px-2.5 py-1 bg-[#060a12]/85 border border-[#5faab5]/35 text-[#dfb044] truncate">${BLUEPRINTS[0].code} // ${BLUEPRINTS[0].title}</span>
            <span class="hidden sm:inline-flex items-center gap-2 px-2.5 py-1 bg-[#060a12]/85 border border-white/15 text-[#9aa7b8] shrink-0">
              <span class="status-dot"></span>
              <span>INTERACTIVE CAD // MOVE CURSOR</span>
            </span>
          </div>

          <!-- Bottom Engineering Spec Strip -->
          <div class="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 right-3 sm:right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none font-mono text-[9px] sm:text-[11px]">
            <span data-bp-spec class="max-w-full min-w-0 px-2 py-0.5 bg-[#060a12]/85 border border-white/10 text-[#9aa7b8] truncate">${BLUEPRINTS[0].spec}</span>
            <span data-bp-scale class="px-2 py-0.5 bg-[#060a12]/85 border border-white/10 text-[#ff3b42] shrink-0">${BLUEPRINTS[0].scale}</span>
          </div>
        </div>

        <!-- Interactive Component Explorer Bar -->
        <div class="border-t border-line bg-[#0b1220] p-3 sm:p-4 space-y-3">
          <div data-bp-components class="grid grid-cols-2 lg:grid-cols-4 gap-2" role="group" aria-label="Blueprint components"></div>
          <div data-bp-detail class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-[#060a12] border border-white/10 font-mono text-[11px]" aria-live="polite"></div>
        </div>
      </div>
    `;

    const wrapEl = this.querySelector('[data-cad-wrap]');
    const canvas = this.querySelector('canvas');
    const badgeEl = this.querySelector('[data-bp-badge]');
    const specEl = this.querySelector('[data-bp-spec]');
    const scaleEl = this.querySelector('[data-bp-scale]');
    const tabs = Array.from(this.querySelectorAll('[data-bp-idx]'));

    const drawIsoPrism = (ctx, cx, cy, rx, ry, h, stroke, fill) => {
      // Top diamond
      ctx.beginPath();
      ctx.moveTo(cx, cy - ry);
      ctx.lineTo(cx + rx, cy);
      ctx.lineTo(cx, cy + ry);
      ctx.lineTo(cx - rx, cy);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Left face
      ctx.beginPath();
      ctx.moveTo(cx - rx, cy);
      ctx.lineTo(cx, cy + ry);
      ctx.lineTo(cx, cy + ry + h);
      ctx.lineTo(cx - rx, cy + h);
      ctx.closePath();
      ctx.fillStyle = 'rgba(11, 18, 32, 0.72)';
      ctx.fill();
      ctx.stroke();

      // Right face
      ctx.beginPath();
      ctx.moveTo(cx + rx, cy);
      ctx.lineTo(cx, cy + ry);
      ctx.lineTo(cx, cy + ry + h);
      ctx.lineTo(cx + rx, cy + h);
      ctx.closePath();
      ctx.fillStyle = 'rgba(6, 10, 18, 0.84)';
      ctx.fill();
      ctx.stroke();
    };

    const drawProxmox = (ctx, w, h, t, ptr) => {
      const compact = w < 620;
      const px = (ptr.x - 0.5) * (compact ? 6 : 18);
      const py = (ptr.y - 0.5) * (compact ? 4 : 12);
      const leftX = w * (compact ? 0.25 : 0.24) + px;
      const rightX = w * (compact ? 0.75 : 0.76) + px;
      const baseY = h * (compact ? 0.58 : 0.62) + py;
      const rx = compact ? Math.min(46, w * 0.13) : 76;
      const ry = compact ? 20 : 34;

      // Ground reference plane
      ctx.strokeStyle = 'rgba(95,170,181,0.18)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(leftX, baseY + 56);
      ctx.lineTo(rightX, baseY + 56);
      ctx.stroke();
      ctx.setLineDash([]);

      // WireGuard Encrypted Bridge (multi-lane fiber arc)
      for (let lane = -1; lane <= 1; lane++) {
        const ly = baseY - 22 + lane * 16;
        ctx.strokeStyle = lane === 0 ? 'rgba(225,29,36,0.65)' : 'rgba(95,170,181,0.35)';
        ctx.lineWidth = lane === 0 ? 1.8 : 1;
        ctx.beginPath();
        ctx.moveTo(leftX + rx * 0.8, ly);
        ctx.bezierCurveTo(
          w * 0.44 + px,
          ly - 34 + lane * 12,
          w * 0.56 + px,
          ly - 34 + lane * 12,
          rightX - rx * 0.8,
          ly
        );
        ctx.stroke();

        // Moving encrypted packets in both directions
        const dir = lane === 1 ? -1 : 1;
        const p = (((t * 0.00038 * dir) + (lane + 2) * 0.31) % 1 + 1) % 1;
        const bx = (leftX + rx * 0.8) + ((rightX - rx * 0.8) - (leftX + rx * 0.8)) * p;
        const arcLift = Math.sin(p * Math.PI) * (26 - lane * 9);
        const by = ly - arcLift;
        ctx.fillStyle = lane === 0 ? PALETTE.redBright : lane === -1 ? PALETTE.gold : PALETTE.teal;
        ctx.beginPath();
        ctx.arc(bx, by, lane === 0 ? 3.5 : 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Central WireGuard gateway diamond
      const midX = (leftX + rightX) / 2;
      const midY = baseY - 58;
      ctx.fillStyle = 'rgba(7,13,23,0.92)';
      ctx.strokeStyle = PALETTE.gold;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(midX, midY - 18);
      ctx.lineTo(midX + 26, midY);
      ctx.lineTo(midX, midY + 18);
      ctx.lineTo(midX - 26, midY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.gold;
      ctx.font = '600 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('WG-VPN', midX, midY + 3);
      ctx.textAlign = 'left';

      // Bangkok Stacked Proxmox VE Virtualization Layers (4 slices)
      const bkkLayers = [
        { name: 'PVE-BKK-01 // HARDWARE', color: 'rgba(245,242,235,0.45)', accent: PALETTE.ink },
        { name: 'FREEIPA + SSSD PRIMARY', color: 'rgba(95,170,181,0.55)', accent: PALETTE.teal },
        { name: 'ZABBIX · NETBOX · BOOKSTACK', color: 'rgba(223,176,68,0.55)', accent: PALETTE.gold },
        { name: 'ANSIBLE · SEMAPHORE · 61 NODES', color: 'rgba(225,29,36,0.72)', accent: PALETTE.redBright },
      ];
      bkkLayers.forEach((layer, i) => {
        const lift = Math.sin(t * 0.0014 + i * 0.7) * 3;
        const cy = baseY - i * (compact ? 26 : 34) + lift;
        drawIsoPrism(ctx, leftX, cy, rx, ry, compact ? 12 : 16, layer.color, 'rgba(95,170,181,0.08)');
        if (!compact) {
          ctx.fillStyle = layer.accent;
          ctx.font = '500 9px "JetBrains Mono", monospace';
          ctx.fillText(layer.name, leftX - rx - 10, cy - ry - 4);
        }
      });

      // Hua Hin Edge Failover Proxmox Stack (3 slices)
      const hhnLayers = [
        { name: 'PVE-HHN-02 // EDGE', color: 'rgba(245,242,235,0.42)', accent: PALETTE.ink },
        { name: 'FREEIPA REPLICA FAILOVER', color: 'rgba(34,197,94,0.55)', accent: PALETTE.green },
        { name: 'LOCAL DHCP/DNS · 16 NODES', color: 'rgba(95,170,181,0.65)', accent: PALETTE.teal },
      ];
      hhnLayers.forEach((layer, i) => {
        const lift = Math.sin(t * 0.0014 + i * 0.7 + 1.5) * 3;
        const cy = baseY - i * (compact ? 26 : 34) + lift;
        drawIsoPrism(ctx, rightX, cy, rx * 0.88, ry * 0.88, compact ? 12 : 16, layer.color, 'rgba(34,197,94,0.06)');
        if (!compact) {
          ctx.fillStyle = layer.accent;
          ctx.font = '500 9px "JetBrains Mono", monospace';
          ctx.fillText(layer.name, rightX - rx * 0.88, cy - ry - 4);
        }
      });

      // Live heartbeat waveform along lower center
      const waveW = compact ? w * 0.56 : 240;
      const wx0 = (w - waveW) / 2;
      const wy0 = h - 72;
      ctx.strokeStyle = 'rgba(34,197,94,0.65)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let x = 0; x <= waveW; x += 3) {
        const phase = (x / waveW) * Math.PI * 6 - t * 0.004;
        const pulse = Math.pow(Math.max(0, Math.sin(phase)), 8) * -14;
        const y = wy0 + pulse + Math.sin(phase * 2) * 1.5;
        if (x === 0) ctx.moveTo(wx0 + x, y);
        else ctx.lineTo(wx0 + x, y);
      }
      ctx.stroke();

      const tagW = compact ? Math.min(138, Math.floor((w - 28) / 2)) : 146;
      const tagY = compact ? h - 88 : h - 108;
      drawBoxTag(ctx, compact ? 10 : Math.max(14, leftX - 72), tagY, tagW, 38, 'BANGKOK CORE', compact ? '61 CLIENTS' : '61 CLIENTS · PRIMARY', PALETTE.red);
      drawBoxTag(ctx, compact ? w - tagW - 10 : Math.min(w - 160, rightX - 72), tagY, tagW, 38, 'HUA HIN EDGE', compact ? '16 · FAILOVER' : '16 CLIENTS · AUTO-FAILOVER', PALETTE.green);
    };

    const drawJamf = (ctx, w, h, t, ptr) => {
      const compact = w < 640;

      if (compact) {
        // Dedicated 2-tier mobile vertical layout (zero horizontal crowding on phones)
        const topY = h * 0.28;
        const stages = [
          { x: w * 0.18, label: 'ABM', sub: 'DEP', accent: PALETTE.ink },
          { x: w * 0.50, label: 'JAMF PRO', sub: 'POLICIES', accent: PALETTE.teal },
          { x: w * 0.82, label: 'MACOPS', sub: 'XDR QA', accent: PALETTE.gold },
        ];
        const r = 20;

        for (let i = 0; i < stages.length - 1; i++) {
          const a = stages[i];
          const b = stages[i + 1];
          ctx.strokeStyle = 'rgba(95,170,181,0.5)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(a.x + r + 4, topY);
          ctx.lineTo(b.x - r - 4, topY);
          ctx.stroke();

          const prog = (t * 0.0005 + i * 0.37) % 1;
          const px = a.x + r + 4 + (b.x - a.x - (r + 4) * 2) * prog;
          ctx.fillStyle = i === 0 ? PALETTE.teal : PALETTE.redBright;
          ctx.fillRect(px - 4, topY - 2, 8, 4);
        }

        stages.forEach((st, idx) => {
          ctx.save();
          ctx.translate(st.x, topY);
          ctx.rotate(t * 0.00025 * (idx % 2 === 0 ? 1 : -1));
          ctx.strokeStyle = st.accent;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          for (let k = 0; k < 6; k++) {
            const ang = (Math.PI / 3) * k;
            const x = Math.cos(ang) * r;
            const y = Math.sin(ang) * r;
            if (k === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.stroke();
          ctx.restore();

          ctx.fillStyle = PALETTE.ink;
          ctx.font = '600 9px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(st.label, st.x, topY + r + 15);
          ctx.fillStyle = PALETTE.muted;
          ctx.font = '400 8px "JetBrains Mono", monospace';
          ctx.fillText(st.sub, st.x, topY + r + 26);
          ctx.textAlign = 'left';
        });

        // Vertical drop line into bottom Mac Fleet matrix
        const gx0 = w * 0.12;
        const gridW = w * 0.76;
        const gy0 = h * 0.52;
        const gridH = h * 0.25;
        ctx.strokeStyle = 'rgba(223,176,68,0.35)';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, topY + r + 30);
        ctx.lineTo(w * 0.50, gy0 - 6);
        ctx.stroke();

        const cols = 12;
        const rows = 4;
        const sweep = (t * 0.00045) % 1;
        const cellW = gridW / cols;
        const cellH = gridH / rows;
        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const x = gx0 + col * cellW;
            const y = gy0 + row * cellH;
            const norm = (row * cols + col) / (rows * cols);
            const enrolled = norm <= sweep;
            const activeHead = Math.abs(norm - sweep) < 0.04;
            ctx.fillStyle = activeHead
              ? PALETTE.redBright
              : enrolled
                ? 'rgba(95,170,181,0.75)'
                : 'rgba(245,242,235,0.12)';
            ctx.fillRect(x + 2, y + 2, Math.max(4, cellW - 4), Math.max(4, cellH - 4));
          }
        }

        return;
      }

      const cy = h * 0.50 + (ptr.y - 0.5) * 10;
      const stages = [
        { x: w * 0.14, label: 'APPLE ABM', sub: 'ZERO-TOUCH DEP', accent: PALETTE.ink },
        { x: w * 0.37, label: 'JAMF PRO', sub: 'POLICIES + PKGS', accent: PALETTE.teal },
        { x: w * 0.60, label: 'MACOPS QA', sub: 'COMPLIANCE + XDR', accent: PALETTE.gold },
      ];

      // Connecting pipeline rails
      for (let i = 0; i < stages.length - 1; i++) {
        const a = stages[i];
        const b = stages[i + 1];
        for (let off = -10; off <= 10; off += 10) {
          ctx.strokeStyle = off === 0 ? 'rgba(95,170,181,0.55)' : 'rgba(245,242,235,0.14)';
          ctx.lineWidth = off === 0 ? 1.5 : 1;
          ctx.beginPath();
          ctx.moveTo(a.x + 36, cy + off);
          ctx.lineTo(b.x - 36, cy + off);
          ctx.stroke();
        }
        const prog = (t * 0.0005 + i * 0.37) % 1;
        const px = a.x + 36 + (b.x - a.x - 72) * prog;
        ctx.fillStyle = i === 0 ? PALETTE.teal : PALETTE.redBright;
        ctx.fillRect(px - 6, cy - 2.5, 12, 5);
      }

      // Draw hexagonal blueprint hubs for first 3 stages
      stages.forEach((st, idx) => {
        const r = compact ? 26 : 38;
        ctx.save();
        ctx.translate(st.x, cy);
        ctx.rotate(t * 0.00025 * (idx % 2 === 0 ? 1 : -1));
        ctx.strokeStyle = st.accent;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const ang = (Math.PI / 3) * k;
          const x = Math.cos(ang) * r;
          const y = Math.sin(ang) * r;
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();

        // Inner dashed ring
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        drawBoxTag(
          ctx,
          Math.max(10, st.x - (compact ? 52 : 66)),
          cy + r + 14,
          compact ? 104 : 132,
          36,
          st.label,
          st.sub,
          st.accent
        );
      });

      // Right-hand ~500 Mac Fleet Enrollment Matrix
      const cols = compact ? 6 : 10;
      const rows = compact ? 6 : 8;
      const gridW = compact ? w * 0.24 : w * 0.24;
      const gridH = compact ? 100 : 200;
      const gx0 = w * 0.72;
      const gy0 = cy - gridH / 2 - (compact ? 26 : 0);

      // Fan-out lines from stage 3 to fleet matrix
      for (let r = 0; r < 4; r++) {
        const ty = gy0 + (gridH * (r + 0.5)) / 4;
        ctx.strokeStyle = 'rgba(223,176,68,0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(stages[2].x + 38, cy);
        ctx.lineTo(gx0 - 10, ty);
        ctx.stroke();
      }

      const sweep = (t * 0.00045) % 1;
      const cellW = gridW / cols;
      const cellH = gridH / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = gx0 + c * cellW;
          const y = gy0 + r * cellH;
          const norm = (r * cols + c) / (rows * cols);
          const enrolled = norm <= sweep;
          const activeHead = Math.abs(norm - sweep) < 0.04;
          ctx.fillStyle = activeHead
            ? PALETTE.redBright
            : enrolled
              ? 'rgba(95,170,181,0.72)'
              : 'rgba(245,242,235,0.12)';
          ctx.fillRect(x + 2, y + 2, Math.max(4, cellW - 5), Math.max(4, cellH - 5));
        }
      }

      const enrolledCount = Math.round(410 + sweep * 90);
      if (!compact) {
        drawBoxTag(
          ctx,
          Math.min(w - 154, gx0),
          gy0 + gridH + 14,
          146,
          36,
          `${enrolledCount} / 500 MACS`,
          'ZERO-TOUCH ENROLLED',
          PALETTE.red
        );
      }
    };

    const drawRackElevation = (ctx, w, h, t, ptr) => {
      const compact = w < 620;
      const rackW = compact ? Math.min(230, w - 84) : 280;
      const rackH = h - 114;
      const rx = compact ? Math.max(52, (w - rackW) / 2 + 14) : w * 0.30 + (ptr.x - 0.5) * 14;
      const ry = 54;

      // Outer 42U Cabinet Chassis
      ctx.strokeStyle = 'rgba(245,242,235,0.45)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(rx, ry, rackW, rackH);
      ctx.strokeStyle = 'rgba(95,170,181,0.35)';
      ctx.strokeRect(rx + 10, ry + 8, rackW - 20, rackH - 16);

      // Left U-Height Dimension Rail
      const railX = rx - 20;
      ctx.strokeStyle = 'rgba(223,176,68,0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(railX, ry);
      ctx.lineTo(railX, ry + rackH);
      ctx.stroke();

      const units = 21;
      const unitH = (rackH - 16) / units;
      for (let u = 0; u <= units; u++) {
        const y = ry + 8 + u * unitH;
        const labelU = 42 - u * 2;
        ctx.beginPath();
        ctx.moveTo(railX - (u % 3 === 0 ? 6 : 3), y);
        ctx.lineTo(railX + 3, y);
        ctx.stroke();
        if (u % 3 === 0) {
          ctx.fillStyle = PALETTE.gold;
          ctx.font = '500 8.5px "JetBrains Mono", monospace';
          ctx.fillText(`${String(labelU).padStart(2, '0')}U`, Math.max(6, railX - 28), y + 3);
        }
      }

      // Rack Equipment Modules
      const modules = [
        { start: 0, span: 2, label: compact ? 'FIBER PATCH // OM4' : 'FIBER PATCH // OM4 24-PORT', ports: 12, color: PALETTE.teal },
        { start: 2, span: 2, label: compact ? 'ARUBA / MERAKI CORE' : 'ARUBA / MERAKI CORE SW-01', ports: 16, color: PALETTE.teal },
        { start: 4, span: 2, label: compact ? 'PALO ALTO FW HA' : 'PALO ALTO FIREWALL HA', ports: 8, color: PALETTE.redBright },
        { start: 7, span: 3, label: compact ? 'POWEREDGE // PROXMOX' : 'DELL POWEREDGE // PROXMOX-01', ports: 6, color: PALETTE.ink },
        { start: 10, span: 3, label: compact ? 'POWEREDGE // VMWARE' : 'DELL POWEREDGE // VMWARE-02', ports: 6, color: PALETTE.ink },
        { start: 14, span: 3, label: compact ? 'SAN // ARCSERVE' : 'SAN / ARCSERVE BACKUP ARRAY', ports: 8, color: PALETTE.gold },
        { start: 18, span: 3, label: compact ? 'DUAL UPS + PDU' : 'DUAL-CONVERSION UPS + PDU', ports: 4, color: PALETTE.green },
      ];

      // Fluke / SignalTEK optical sweep scanline
      const scanNorm = 0.5 + 0.5 * Math.sin(t * 0.0012);
      const scanY = ry + 8 + scanNorm * (rackH - 16);

      modules.forEach((m, mIdx) => {
        const my = ry + 8 + m.start * unitH + 1;
        const mh = m.span * unitH - 2;
        const isScanned = scanY >= my && scanY <= my + mh;

        ctx.fillStyle = isScanned ? 'rgba(95,170,181,0.16)' : 'rgba(11,18,32,0.85)';
        ctx.strokeStyle = isScanned ? PALETTE.teal : 'rgba(245,242,235,0.22)';
        ctx.lineWidth = isScanned ? 1.4 : 1;
        ctx.fillRect(rx + 14, my, rackW - 28, mh);
        ctx.strokeRect(rx + 14, my, rackW - 28, mh);

        ctx.fillStyle = isScanned ? PALETTE.ink : PALETTE.muted;
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.fillText(m.label, rx + 22, my + Math.min(14, mh * 0.45));

        // Blinking SFP+ / RJ45 port bank
        const portAreaW = rackW - 44;
        const pStep = portAreaW / m.ports;
        for (let p = 0; p < m.ports; p++) {
          const px = rx + 22 + p * pStep;
          const py = my + mh - 9;
          const blink = Math.sin(t * 0.006 + mIdx * 3.1 + p * 1.7) > 0.15;
          ctx.fillStyle = blink ? m.color : 'rgba(255,255,255,0.12)';
          ctx.fillRect(px, py, Math.max(4, pStep - 4), 4);
        }

        // Right-hand architectural leader callouts (desktop)
        if (!compact) {
          const lx = rx + rackW + 24;
          const ly = my + mh / 2;
          ctx.strokeStyle = isScanned ? PALETTE.redBright : 'rgba(95,170,181,0.28)';
          ctx.beginPath();
          ctx.moveTo(rx + rackW, ly);
          ctx.lineTo(lx + 18, ly);
          ctx.stroke();
          ctx.fillStyle = isScanned ? PALETTE.redBright : PALETTE.teal;
          ctx.beginPath();
          ctx.arc(lx + 18, ly, 2.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = isScanned ? PALETTE.ink : PALETTE.muted;
          ctx.font = '500 10px "JetBrains Mono", monospace';
          const statusTxt = isScanned ? 'FLUKE PASS // 10GbE LINK VERIFIED' : `NETBOX PORT MAP // U${42 - m.start * 2}`;
          ctx.fillText(statusTxt, lx + 28, ly + 3);
        }
      });

      // Laser scanline beam
      ctx.strokeStyle = 'rgba(255,59,66,0.85)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(rx - 8, scanY);
      ctx.lineTo(rx + rackW + 8, scanY);
      ctx.stroke();
    };

    const drawAtomator = (ctx, w, h, t, ptr) => {
      const compact = w < 560;
      const cx = w * 0.5 + (ptr.x - 0.5) * 18;
      const cy = h * 0.48 + (ptr.y - 0.5) * 12;
      const outerR = Math.min(w, h) * (compact ? 0.34 : 0.36);
      const innerR = outerR * 0.52;

      // Concentric radar drafting rings
      [innerR * 0.6, innerR, outerR].forEach((r, idx) => {
        ctx.strokeStyle = idx === 2 ? 'rgba(95,170,181,0.28)' : 'rgba(245,242,235,0.10)';
        ctx.setLineDash(idx === 1 ? [4, 4] : []);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Expanding parallel-SSH shockwave pulse
      const waveR = ((t * 0.085) % outerR);
      const waveAlpha = Math.max(0, 1 - waveR / outerR) * 0.55;
      ctx.strokeStyle = `rgba(225,29,36,${waveAlpha})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
      ctx.stroke();

      // 24 Managed Linux Fleet Nodes in radial orbit
      const count = compact ? 16 : 24;
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + t * 0.00012;
        const r = i % 3 === 0 ? innerR : outerR;
        const nx = cx + Math.cos(ang) * r;
        const ny = cy + Math.sin(ang) * r;

        const isHit = Math.abs(waveR - r) < 16;
        ctx.strokeStyle = isHit ? 'rgba(95,170,181,0.55)' : 'rgba(245,242,235,0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(nx, ny);
        ctx.stroke();

        ctx.fillStyle = isHit ? PALETTE.green : i % 5 === 0 ? PALETTE.gold : PALETTE.teal;
        ctx.beginPath();
        ctx.arc(nx, ny, isHit ? 4.2 : 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Central Atomator Core Hub
      ctx.fillStyle = '#060a12';
      ctx.strokeStyle = PALETTE.redBright;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, compact ? 30 : 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = PALETTE.ink;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('ATOMATOR', cx, cy - 2);
      ctx.fillStyle = PALETTE.gold;
      ctx.font = '500 8px "JetBrains Mono", monospace';
      ctx.fillText('SSH // SLM', cx, cy + 11);
      ctx.textAlign = 'left';

      // Corner Telemetry Cards
      if (!compact) {
        drawBoxTag(ctx, 20, 56, 152, 38, 'PARALLEL SSH', '60+ MODULES · 0 RELAYS', PALETTE.teal);
        drawBoxTag(ctx, w - 172, 56, 152, 38, 'LOCAL SLM TRIAGE', 'OLLAMA // PRIVATE LOGS', PALETTE.gold);
      }
    };

    const draw = (ctx, w, h, t, ptr) => {
      ctx.clearRect(0, 0, w, h);
      drawGrid(ctx, w, h, 32);

      // Corner registration crosshairs
      drawCrosshair(ctx, 16, 48, 6);
      drawCrosshair(ctx, w - 16, 48, 6);
      drawCrosshair(ctx, 16, h - 42, 6);
      drawCrosshair(ctx, w - 16, h - 42, 6);

      if (this.activeIdx === 0) drawProxmox(ctx, w, h, t, ptr);
      else if (this.activeIdx === 1) drawJamf(ctx, w, h, t, ptr);
      else if (this.activeIdx === 2) drawRackElevation(ctx, w, h, t, ptr);
      else drawAtomator(ctx, w, h, t, ptr);

      // Interactive pointer drafting reticle
      if (ptr.active) {
        const px = ptr.x * w;
        const py = ptr.y * h;
        ctx.strokeStyle = 'rgba(95,170,181,0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, h);
        ctx.moveTo(0, py);
        ctx.lineTo(w, py);
        ctx.stroke();
        drawCrosshair(ctx, px, py, 8, PALETTE.redBright);
      }
    };

    const loop = attachCadLoop(this, wrapEl, canvas, draw);

    const compWrap = this.querySelector('[data-bp-components]');
    const detailEl = this.querySelector('[data-bp-detail]');
    this.compIdx = 0;

    const renderComponents = () => {
      const bp = BLUEPRINTS[this.activeIdx] || BLUEPRINTS[0];
      const list = bp.components || [];
      if (!list.length || !compWrap || !detailEl) return;
      const activeComp = list[this.compIdx] || list[0];
      compWrap.innerHTML = list
        .map(
          (c, i) => `
          <button type="button" data-comp-idx="${i}" aria-pressed="${i === this.compIdx}" class="min-h-[38px] px-2.5 py-1.5 border text-left font-mono text-[10px] sm:text-[11px] transition cursor-pointer ${
            i === this.compIdx
              ? 'border-[#5faab5] bg-[#5faab5]/15 text-[#f5f2eb]'
              : 'border-white/15 bg-[#060a12] text-[#9aa7b8] hover:border-[#dfb044] hover:text-[#f5f2eb]'
          }">
            <div class="truncate">${c.name}</div>
            <div class="text-[9px] uppercase tracking-wider ${i === this.compIdx ? 'text-[#dfb044]' : 'text-[#67778c]'}">${c.owner}</div>
          </button>`
        )
        .join('');

      detailEl.innerHTML = `
        <span class="text-[#cbd5e1]"><strong class="text-[#f5f2eb]">${activeComp.name}:</strong> ${activeComp.detail}</span>
        <span class="px-2 py-0.5 border border-[#dfb044]/50 text-[#dfb044] text-[9.5px] uppercase tracking-wider shrink-0">${activeComp.owner}</span>
      `;

      compWrap.querySelectorAll('[data-comp-idx]').forEach((b) =>
        b.addEventListener('click', () => {
          this.compIdx = Number(b.dataset.compIdx || 0);
          renderComponents();
        })
      );
    };

    const selectTab = (idx) => {
      this.activeIdx = idx;
      this.compIdx = 0;
      const bp = BLUEPRINTS[idx] || BLUEPRINTS[0];
      badgeEl.textContent = `${bp.code} // ${bp.title}`;
      specEl.textContent = bp.spec;
      scaleEl.textContent = bp.scale;

      tabs.forEach((btn, i) => {
        const active = i === idx;
        btn.setAttribute('aria-pressed', String(active));
        btn.classList.toggle('bg-[#070d17]', active);
        btn.classList.toggle('bg-[#0b1220]', !active);
        btn.classList.toggle('border-b-2', active);
        btn.classList.toggle('border-b-[#e11d24]', active);
        btn.classList.toggle('hover:bg-[#111b2e]', !active);

        const codeSpan = btn.querySelector('span');
        if (codeSpan) {
          codeSpan.classList.toggle('text-[#dfb044]', active);
          codeSpan.classList.toggle('text-[#5faab5]', !active);
        }
        const titleDiv = btn.querySelector('.font-display');
        if (titleDiv) {
          titleDiv.classList.toggle('text-[#f5f2eb]', active);
          titleDiv.classList.toggle('text-[#9aa7b8]', !active);
        }
      });
      renderComponents();
      loop.redraw();
    };

    renderComponents();

    tabs.forEach((btn) =>
      btn.addEventListener('click', () => selectTab(Number(btn.dataset.bpIdx || 0)))
    );

    this._cleanup = () => loop.destroy();
  }

  disconnectedCallback() {
    this._cleanup?.();
  }
}

/* ==========================================================================
   2. <al-cad-scope>: Live Oscilloscope, Elevation & Security Radar Canvas
   Variants: "latency" | "elevation" | "radar"
   ========================================================================== */

class ALCadScope extends HTMLElement {
  connectedCallback() {
    const variant = this.getAttribute('variant') || 'latency';
    const heightClass =
      variant === 'elevation'
        ? 'cad-viewport-scope-elevation'
        : variant === 'radar'
          ? 'cad-viewport-scope-radar'
          : 'cad-viewport-scope-latency';

    const labelMap = {
      latency: 'ZABBIX + WIREGUARD SIGNAL SIMULATION // BKK ↔ HUA HIN',
      elevation: 'CAD ELEVATION // STRUCTURED CABLING + 42U RACK TOPOLOGY',
      radar: 'TRYHACKME SOC + AZURE DEFENSE // 17 CREDENTIALS SWEEP',
    };

    this.innerHTML = `
      <div data-cad-wrap class="relative w-full ${heightClass} bg-[#070d17] border border-line overflow-hidden">
        <canvas class="absolute inset-0 block w-full h-full"></canvas>
        <div class="absolute top-2.5 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em]">
          <span class="px-2 py-0.5 bg-[#060a12]/85 border border-white/10 text-[#5faab5] truncate">${labelMap[variant] || labelMap.latency}</span>
          <span class="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#060a12]/85 border border-white/10 text-[#dfb044]">
            <span class="status-dot"></span><span>SIMULATION</span>
          </span>
        </div>
      </div>
    `;

    const wrapEl = this.querySelector('[data-cad-wrap]');
    const canvas = this.querySelector('canvas');

    const drawLatency = (ctx, w, h, t) => {
      drawGrid(ctx, w, h, 24);

      // Horizontal baseline
      const midY = h * 0.58;
      ctx.strokeStyle = 'rgba(245,242,235,0.12)';
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(w, midY);
      ctx.stroke();

      // Channel A: Steel-Teal throughput wave
      ctx.strokeStyle = PALETTE.teal;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const y =
          midY +
          Math.sin(x * 0.022 - t * 0.0024) * 14 +
          Math.sin(x * 0.055 + t * 0.0018) * 6;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Channel B: Ducati Red packet spike trace
      ctx.strokeStyle = PALETTE.redBright;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const p = (x * 0.018 - t * 0.0032);
        const spike = Math.pow(Math.max(0, Math.sin(p)), 14) * -26;
        const y = midY + 8 + spike + Math.cos(x * 0.04) * 3;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Moving vertical cursor scan
      const scanX = ((t * 0.09) % w);
      ctx.strokeStyle = 'rgba(223,176,68,0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(scanX, 0);
      ctx.lineTo(scanX, h);
      ctx.stroke();

      // Bottom live telemetry readouts (compact-safe on 360px phones)
      const rtt = (11.2 + Math.sin(t * 0.002) * 0.8).toFixed(1);
      ctx.fillStyle = PALETTE.muted;
      ctx.font = w < 460 ? '500 9px "JetBrains Mono", monospace' : '500 10px "JetBrains Mono", monospace';
      const readout =
        w < 460
          ? `WG-RTT: ${rtt}ms // SLA 99.94% // 0% LOSS`
          : `WG-RTT: ${rtt}ms  //  UPTIME: 99.94%  //  PACKETS: 0.00% LOSS`;
      ctx.fillText(readout, 12, h - 10);
    };

    const drawElevation = (ctx, w, h, t) => {
      drawGrid(ctx, w, h, 26);

      // Horizontal 3-rack perspective elevation lineup
      const count = w < 520 ? 3 : 5;
      const gap = 16;
      const boxW = Math.min(130, (w - 48 - gap * (count - 1)) / count);
      const startX = (w - (boxW * count + gap * (count - 1))) / 2;
      const topY = 44;
      const boxH = h - 72;
      const labels = ['SW-CORE', 'PVE-01', 'VMW-02', 'JAMF-MDM', 'CTRL4-AV'];

      for (let i = 0; i < count; i++) {
        const x = startX + i * (boxW + gap);
        ctx.strokeStyle = 'rgba(95,170,181,0.42)';
        ctx.lineWidth = 1;
        ctx.strokeRect(x, topY, boxW, boxH);

        // Internal U-slots
        for (let s = 1; s < 9; s++) {
          const sy = topY + (boxH * s) / 9;
          ctx.strokeStyle = 'rgba(245,242,235,0.12)';
          ctx.beginPath();
          ctx.moveTo(x + 6, sy);
          ctx.lineTo(x + boxW - 6, sy);
          ctx.stroke();

          // Blinking port LEDs
          if ((i + s) % 2 === 0) {
            const on = Math.sin(t * 0.005 + i * 2 + s) > 0;
            ctx.fillStyle = on
              ? s % 3 === 0
                ? PALETTE.redBright
                : PALETTE.teal
              : 'rgba(255,255,255,0.15)';
            ctx.fillRect(x + 9, sy - 6, 4, 2.5);
          }
        }

        // Overhead cable tray bus connecting racks
        if (i < count - 1) {
          ctx.strokeStyle = 'rgba(223,176,68,0.45)';
          ctx.beginPath();
          ctx.moveTo(x + boxW / 2, topY);
          ctx.lineTo(x + boxW / 2, topY - 10);
          ctx.lineTo(x + boxW + gap + boxW / 2, topY - 10);
          ctx.lineTo(x + boxW + gap + boxW / 2, topY);
          ctx.stroke();
        }

        ctx.fillStyle = PALETTE.gold;
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.fillText(labels[i] || `RACK-0${i + 1}`, x + 6, h - 10);
      }

      // Moving fiber signal pulse along overhead bus
      const busStart = startX + boxW / 2;
      const busEnd = startX + (count - 1) * (boxW + gap) + boxW / 2;
      const p = (t * 0.00055) % 1;
      const px = busStart + (busEnd - busStart) * p;
      ctx.fillStyle = PALETTE.redBright;
      ctx.beginPath();
      ctx.arc(px, topY - 10, 3.2, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawRadar = (ctx, w, h, t) => {
      drawGrid(ctx, w, h, 24);
      const cx = w * 0.5;
      const cy = h * 0.54;
      const R = Math.min(w * 0.36, h * 0.38);

      // Concentric rings
      [0.33, 0.66, 1].forEach((m) => {
        ctx.strokeStyle = 'rgba(95,170,181,0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, R * m, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Cross axes
      ctx.strokeStyle = 'rgba(245,242,235,0.12)';
      ctx.beginPath();
      ctx.moveTo(cx - R - 10, cy);
      ctx.lineTo(cx + R + 10, cy);
      ctx.moveTo(cx, cy - R - 10);
      ctx.lineTo(cx, cy + R + 10);
      ctx.stroke();

      // Rotating radar sweep wedge
      const angle = (t * 0.0011) % (Math.PI * 2);
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, R);
      grad.addColorStop(0, 'rgba(95,170,181,0.38)');
      grad.addColorStop(1, 'rgba(95,170,181,0.02)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R, angle - 0.55, angle);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = PALETTE.teal;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * R, cy + Math.sin(angle) * R);
      ctx.stroke();

      // 17 Credential Blips plotted around radar
      const domains = [
        { a: 0.4, r: 0.72, c: PALETTE.redBright, lbl: 'SAL2' },
        { a: 1.1, r: 0.52, c: PALETTE.redBright, lbl: 'SAL1' },
        { a: 1.9, r: 0.84, c: PALETTE.gold, lbl: 'AI SEC' },
        { a: 2.6, r: 0.65, c: PALETTE.teal, lbl: 'AZURE' },
        { a: 3.5, r: 0.78, c: PALETTE.teal, lbl: 'SEC1' },
        { a: 4.3, r: 0.58, c: PALETTE.green, lbl: 'CTRL4' },
        { a: 5.2, r: 0.82, c: PALETTE.gold, lbl: 'CCNP' },
      ];

      domains.forEach((d) => {
        const bx = cx + Math.cos(d.a) * R * d.r;
        const by = cy + Math.sin(d.a) * R * d.r;
        const delta = ((angle - d.a) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        const ping = delta < 0.7 ? 1 - delta / 0.7 : 0;

        ctx.fillStyle = d.c;
        ctx.beginPath();
        ctx.arc(bx, by, 2.5 + ping * 2.5, 0, Math.PI * 2);
        ctx.fill();

        if (w > 340) {
          ctx.fillStyle = ping > 0.2 ? PALETTE.ink : PALETTE.muted;
          ctx.font = '600 8px "JetBrains Mono", monospace';
          ctx.fillText(d.lbl, bx + 6, by + 3);
        }
      });
    };

    const draw = (ctx, w, h, t) => {
      ctx.clearRect(0, 0, w, h);
      if (variant === 'elevation') drawElevation(ctx, w, h, t);
      else if (variant === 'radar') drawRadar(ctx, w, h, t);
      else drawLatency(ctx, w, h, t);
    };

    const loop = attachCadLoop(this, wrapEl, canvas, draw);
    this._cleanup = () => loop.destroy();
  }

  disconnectedCallback() {
    this._cleanup?.();
  }
}

/* ==========================================================================
   3. <al-cad-matrix>: Governance SHA-256 Pipeline & Parallel Fleet Mesh
   Variants: "pipeline" | "fleet"
   ========================================================================== */

class ALCadMatrix extends HTMLElement {
  connectedCallback() {
    const variant = this.getAttribute('variant') || 'pipeline';

    this.innerHTML = `
      <div data-cad-wrap class="relative w-full cad-viewport-matrix bg-[#070d17] border border-line cad-corners overflow-hidden">
        <canvas class="absolute inset-0 block w-full h-full"></canvas>
        <div class="absolute top-2.5 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em]">
          <span class="px-2 py-0.5 bg-[#060a12]/85 border border-white/10 text-[#dfb044] truncate">${
            variant === 'pipeline'
              ? 'RELEASE GOVERNANCE CONTRACT // PATHOPS → SHA-256 → PATHMOVE'
              : 'GITHUB FLEET TELEMETRY // 11 PUBLIC REPOSITORIES'
          }</span>
          <span class="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#060a12]/85 border border-white/10 text-[#9aa7b8]">
            <span class="status-dot"></span><span>SIMULATION</span>
          </span>
        </div>
      </div>
    `;

    const wrapEl = this.querySelector('[data-cad-wrap]');
    const canvas = this.querySelector('canvas');

    const drawPipeline = (ctx, w, h, t) => {
      drawGrid(ctx, w, h, 28);
      const compact = w < 640;

      if (compact) {
        // Clean 2x2 serpentine CAD circuit for phone screens
        const bw = Math.min(144, Math.floor((w - 40) / 2));
        const bh = 40;
        const leftX = w * 0.27;
        const rightX = w * 0.73;
        const topY = h * 0.36;
        const botY = h * 0.74;
        const nodes = [
          { x: leftX, y: topY, title: 'PATHOPS RBAC', sub: 'SCOPED APPROVAL', color: PALETTE.redBright },
          { x: rightX, y: topY, title: 'SHA-256 GATE', sub: 'CONTENT DIGEST', color: PALETTE.gold },
          { x: rightX, y: botY, title: 'HUMAN SIGN-OFF', sub: 'RELEASE AUDIT', color: PALETTE.green },
          { x: leftX, y: botY, title: 'PATHMOVE', sub: 'OBJECTIVE INTAKE', color: PALETTE.teal },
        ];

        for (let i = 0; i < nodes.length - 1; i++) {
          const a = nodes[i];
          const b = nodes[i + 1];
          ctx.strokeStyle = 'rgba(95,170,181,0.45)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          const p = (t * 0.00045 + i * 0.33) % 1;
          const px = a.x + (b.x - a.x) * p;
          const py = a.y + (b.y - a.y) * p;
          ctx.fillStyle = i === 1 ? PALETTE.redBright : PALETTE.gold;
          ctx.fillRect(px - 3.5, py - 3.5, 7, 7);
        }

        nodes.forEach((n) => {
          drawBoxTag(
            ctx,
            Math.max(8, Math.min(w - bw - 8, n.x - bw / 2)),
            n.y - bh / 2,
            bw,
            bh,
            n.title,
            n.sub,
            n.color
          );
        });
        return;
      }

      const cy = h * 0.54;
      const nodes = [
        { x: w * 0.14, title: 'PATHOPS RBAC', sub: 'SCOPED APPROVAL', color: PALETTE.redBright },
        { x: w * 0.38, title: 'SHA-256 GATE', sub: 'CONTENT DIGEST', color: PALETTE.gold },
        { x: w * 0.62, title: 'HUMAN SIGN-OFF', sub: 'RELEASE AUDIT', color: PALETTE.green },
        { x: w * 0.86, title: 'PATHMOVE', sub: 'OBJECTIVE INTAKE', color: PALETTE.teal },
      ];

      // Data rails
      for (let i = 0; i < nodes.length - 1; i++) {
        const a = nodes[i];
        const b = nodes[i + 1];
        ctx.strokeStyle = 'rgba(95,170,181,0.40)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(a.x, cy);
        ctx.lineTo(b.x, cy);
        ctx.stroke();

        // Twin moving verification blocks
        for (let k = 0; k < 2; k++) {
          const p = (t * 0.00042 + i * 0.25 + k * 0.5) % 1;
          const px = a.x + (b.x - a.x) * p;
          ctx.fillStyle = k === 0 ? PALETTE.gold : PALETTE.redBright;
          ctx.fillRect(px - 4, cy - 3, 8, 6);
        }
      }

      const bw = 138;
      const bh = 42;
      nodes.forEach((n, idx) => {
        // Rotating reticle behind each gate
        ctx.save();
        ctx.translate(n.x, cy);
        ctx.rotate(t * 0.0005 * (idx % 2 === 0 ? 1 : -1));
        ctx.strokeStyle = n.color;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, 32, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        drawBoxTag(ctx, Math.max(8, Math.min(w - bw - 8, n.x - bw / 2)), cy - bh / 2, bw, bh, n.title, n.sub, n.color);
      });
    };

    const drawFleet = (ctx, w, h, t, ptr) => {
      drawGrid(ctx, w, h, 28);
      const compact = w < 520;
      const repos = [
        'atomator',
        'atomator-android',
        'calculus',
        'tzclock-widget',
        'RideDeck-Yamaha',
        'RideDeck',
        'RideDeck-Dash',
        'axel-ai-writer',
        'Axel-AI-Win',
        'awx-playbooks',
        'portfolio',
      ];

      const cx = w * 0.5 + (ptr.x - 0.5) * (compact ? 8 : 20);
      const cy = h * 0.55 + (ptr.y - 0.5) * (compact ? 6 : 14);
      const rx = w * (compact ? 0.31 : 0.39);
      const ry = h * 0.28;

      const pts = repos.map((name, idx) => {
        const ang = (Math.PI * 2 * idx) / repos.length + t * 0.00024;
        const z = Math.sin(ang);
        return {
          name,
          x: cx + Math.cos(ang) * rx,
          y: cy + Math.sin(ang) * ry,
          z,
        };
      });

      // Mesh lines between adjacent + opposite nodes
      ctx.lineWidth = 1;
      pts.forEach((p, i) => {
        const next = pts[(i + 1) % pts.length];
        const opp = pts[(i + 4) % pts.length];
        ctx.strokeStyle = 'rgba(95,170,181,0.28)';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(next.x, next.y);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(245,242,235,0.06)';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(opp.x, opp.y);
        ctx.stroke();
      });

      // Render nodes sorted back-to-front
      pts
        .slice()
        .sort((a, b) => a.z - b.z)
        .forEach((p, idx) => {
          const front = (p.z + 1) / 2;
          ctx.fillStyle = idx % 3 === 0 ? PALETTE.redBright : idx % 2 === 0 ? PALETTE.gold : PALETTE.teal;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.5 + front * 3, 0, Math.PI * 2);
          ctx.fill();

          if (!compact || front > 0.45) {
            ctx.fillStyle = `rgba(245,242,235,${0.4 + front * 0.58})`;
            ctx.font = compact ? '500 8px "JetBrains Mono", monospace' : '500 9px "JetBrains Mono", monospace';
            const alignRight = p.x > w * 0.66;
            ctx.textAlign = alignRight ? 'right' : 'left';
            ctx.fillText(p.name, alignRight ? p.x - 8 : p.x + 8, p.y + 3);
            ctx.textAlign = 'left';
          }
        });
    };

    const draw = (ctx, w, h, t, ptr) => {
      ctx.clearRect(0, 0, w, h);
      if (variant === 'fleet') drawFleet(ctx, w, h, t, ptr);
      else drawPipeline(ctx, w, h, t);
    };

    const loop = attachCadLoop(this, wrapEl, canvas, draw);
    this._cleanup = () => loop.destroy();
  }

  disconnectedCallback() {
    this._cleanup?.();
  }
}

/* ==========================================================================
   4. <al-cad-ruler>: Precision Architectural Coordinate & Scale Divider
   ========================================================================== */

class ALCadRuler extends HTMLElement {
  connectedCallback() {
    const code = this.getAttribute('code') || 'SEC-00';
    const label = this.getAttribute('label') || 'ARCHITECTURAL BLUEPRINT';
    const coords = this.getAttribute('coords') || '13.7563° N · 100.5018° E // GMT+7';

    this.innerHTML = `
      <div class="cad-rule bg-elevated/60 px-4 sm:px-8 py-2 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.14em] text-dim overflow-hidden">
        <div class="flex items-center gap-3 min-w-0">
          <span class="text-red-brand font-semibold shrink-0">${code}</span>
          <span class="text-teal truncate">${label}</span>
        </div>
        <div class="hidden md:flex items-center gap-1 opacity-45" aria-hidden="true">
          ${Array.from({ length: 24 })
            .map(
              (_, i) =>
                `<span class="inline-block w-px ${i % 4 === 0 ? 'h-3 bg-(--teal-bright)' : 'h-1.5 bg-(--ink-dim)'}"></span>`
            )
            .join('')}
        </div>
        <span class="hidden sm:inline text-muted shrink-0">${coords}</span>
      </div>
    `;
  }
}

/* ==========================================================================
   5. <al-cad-ecosystem>: Official Enterprise Brand Marks (Pure Logos, Zero Text)
   16 verified official brand SVGs arranged in a 4x4 (mobile) / 8x2 (desktop) CAD grid
   ========================================================================== */

class ALCadEcosystem extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="cad-rule px-4 sm:px-10 lg:px-12 py-10 sm:py-14 space-y-6 bg-canvas">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <span class="eyebrow-box">Production Ecosystem</span>
          <a href="/infrastructure/" class="font-mono text-[11px] uppercase tracking-[0.14em] text-gold hover:underline">Inspect Stack →</a>
        </div>

        <div class="border border-line bg-(--line) grid grid-cols-4 lg:grid-cols-8 gap-px">
          ${VENDOR_LOGOS.map(
            (v) => `
            <a href="${v.href}" aria-label="${v.name}" title="${v.name}" class="group bg-surface hover:bg-elevated h-20 sm:h-24 flex items-center justify-center p-4 sm:p-5 transition">
              <span class="w-8 h-8 sm:w-9 sm:h-9 text-ink opacity-85 group-hover:opacity-100 group-hover:scale-110 transition duration-200 flex items-center justify-center">${v.svg}</span>
            </a>`
          ).join('')}
        </div>
      </section>
    `;
  }
}

if (!customElements.get('al-cad-blueprint')) customElements.define('al-cad-blueprint', ALCadBlueprint);
if (!customElements.get('al-cad-scope')) customElements.define('al-cad-scope', ALCadScope);
if (!customElements.get('al-cad-matrix')) customElements.define('al-cad-matrix', ALCadMatrix);
if (!customElements.get('al-cad-ruler')) customElements.define('al-cad-ruler', ALCadRuler);
if (!customElements.get('al-cad-ecosystem')) customElements.define('al-cad-ecosystem', ALCadEcosystem);
