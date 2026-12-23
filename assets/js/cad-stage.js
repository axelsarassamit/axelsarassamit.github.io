/* ==========================================================================
   <al-cad-stage>: Interactive 60fps 3-Mode Wireframe & Telemetry Canvas
   Inspired by OneQode's live CAD craft:
   - Mode 0: Virtualization & Compute (3D Perspective Rack Aisle + Live Gauge)
   - Mode 1: Multi-Site Networks & Cabling (Live WireGuard / Site Packet Flow)
   - Mode 2: MacOps, Endpoints & AI Automation (3D Rotating Dotted Fleet Globe)
   Now with subtle pointer parallax, offscreen pause, and synced stage controls.
   ========================================================================== */

const REDUCED_MOTION =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const STAGE_META = [
  {
    label: '01 // VIRTUALIZATION & COMPUTE',
    left: '2x PROXMOX VE · VMWARE vSPHERE · FREEIPA',
    right: 'SCALE: 77 → 5,000+ USERS',
    gaugeVal: 77,
    gaugeUnit: 'NODES',
  },
  {
    label: '02 // MULTI-SITE NETWORKS & CABLING',
    left: 'WIREGUARD VPN · PALO ALTO · ARUBA / MERAKI · NETBOX',
    right: 'BKK ↔ HUA HIN ↔ SWEDEN',
    gaugeVal: 99.9,
    gaugeUnit: 'LINK',
  },
  {
    label: '03 // MACOPS, ENDPOINTS & AI AUTOMATION',
    left: 'JAMF PRO ABM · INTUNE · ANSIBLE · ATOMATOR SLM',
    right: '~500 MACS · ZERO-TOUCH',
    gaugeVal: 500,
    gaugeUnit: 'MACS',
  },
];

class ALCadStage extends HTMLElement {
  connectedCallback() {
    this.mode = Number(this.getAttribute('mode') || 0);
    this.targetGauge = 77;
    this.curGauge = 77;

    const initial = STAGE_META[this.mode] || STAGE_META[0];

    this.innerHTML = `
      <div data-cad-wrap class="relative w-full cad-viewport-stage bg-[#070d17] border border-line cad-corners overflow-hidden">
        <canvas class="absolute inset-0 block w-full h-full cursor-crosshair"></canvas>
        <div class="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between gap-2 pointer-events-none font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.14em]">
          <span data-stage-label class="px-2 sm:px-2.5 py-1 bg-black/75 border border-white/15 text-[#dfb044] truncate">${initial.label}</span>
          <div class="flex items-center gap-1.5 pointer-events-auto">
            <div class="flex items-center gap-1 bg-black/80 border border-white/15 p-0.5">
              <button type="button" data-stage-btn="0" class="min-w-[26px] min-h-[24px] px-1.5 py-0.5 text-[9px] text-[#060a12] bg-[#5faab5] font-semibold cursor-pointer">01</button>
              <button type="button" data-stage-btn="1" class="min-w-[26px] min-h-[24px] px-1.5 py-0.5 text-[9px] text-[#9aa7b8] hover:text-white cursor-pointer">02</button>
              <button type="button" data-stage-btn="2" class="min-w-[26px] min-h-[24px] px-1.5 py-0.5 text-[9px] text-[#9aa7b8] hover:text-white cursor-pointer">03</button>
            </div>
            <span class="hidden md:flex px-2.5 py-1 bg-black/75 border border-white/15 text-[#98a0ae] items-center gap-1.5 shrink-0 pointer-events-none">
              <span class="status-dot"></span><span>SIMULATION</span>
            </span>
          </div>
        </div>
        <div data-stage-footer class="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none font-mono text-[9px] sm:text-[11px] text-[#aeb6c4]">
          <span class="truncate">${initial.left}</span>
          <span class="hidden sm:inline text-[#ff3b42]">${initial.right}</span>
        </div>
      </div>
    `;

    const wrapEl = this.querySelector('[data-cad-wrap]');
    const canvas = this.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const labelEl = this.querySelector('[data-stage-label]');
    const footerEl = this.querySelector('[data-stage-footer]');
    const stageBtns = Array.from(this.querySelectorAll('[data-stage-btn]'));
    let raf = 0;
    let visible = true;
    let pointer = { x: 0.5, y: 0.5, active: false };

    const syncButtons = (idx) => {
      stageBtns.forEach((b) => {
        const active = Number(b.dataset.stageBtn) === idx;
        b.classList.toggle('bg-[#5faab5]', active);
        b.classList.toggle('text-[#060a12]', active);
        b.classList.toggle('font-semibold', active);
        b.classList.toggle('text-[#9aa7b8]', !active);
      });
    };

    this.setMode = (idx) => {
      this.mode = idx;
      const m = STAGE_META[idx] || STAGE_META[0];
      labelEl.textContent = m.label;
      footerEl.innerHTML = `<span class="truncate">${m.left}</span><span class="hidden sm:inline text-[#ff3b42]">${m.right}</span>`;
      this.targetGauge = m.gaugeVal;
      syncButtons(idx);
      if (REDUCED_MOTION) {
        drawFrame(performance.now());
      }
    };

    stageBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.stageBtn);
        this.setMode(idx);
        this.dispatchEvent(new CustomEvent('cad-stage-change', { detail: { idx } }));
      });
    });

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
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
      if (REDUCED_MOTION) {
        drawFrame(0);
      }
    };

    const drawRackCorridor = (w, h, t) => {
      // Subtle CAD grid
      ctx.strokeStyle = 'rgba(255,255,255,0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Perspective wireframe server rack corridor (OneQode-inspired CAD craft + pointer shift)
      const shiftX = (pointer.x - 0.5) * 26;
      const shiftY = (pointer.y - 0.5) * 18;
      const vx = w * 0.32 + shiftX;
      const vy = h * 0.52 + shiftY;
      const racks = 12;
      for (let i = 0; i < racks; i++) {
        const depth = ((i / racks) + t * 0.00006) % 1;
        const p = Math.pow(depth, 1.85);
        const x1 = vx + w * 0.66 * p;
        const rackW = 14 + 58 * p;
        const topY = vy - h * 0.44 * p - 14;
        const botY = vy + h * 0.42 * p + 14;
        const alpha = 0.08 + p * 0.52;

        ctx.strokeStyle = `rgba(246,245,240,${alpha})`;
        ctx.lineWidth = 1;
        ctx.strokeRect(x1, topY, rackW, botY - topY);

        // Internal server U-blades
        const blades = 10;
        for (let b = 1; b < blades; b++) {
          const by = topY + ((botY - topY) * b) / blades;
          ctx.beginPath();
          ctx.moveTo(x1 + 3, by);
          ctx.lineTo(x1 + rackW - 3, by);
          ctx.strokeStyle = `rgba(255,255,255,${alpha * 0.45})`;
          ctx.stroke();

          if ((i + b) % 4 === 0 && p > 0.25) {
            ctx.fillStyle =
              b % 3 === 0
                ? `rgba(95,170,181,${alpha})`
                : b % 2 === 0
                  ? `rgba(225,29,36,${alpha})`
                  : `rgba(223,176,68,${alpha * 0.85})`;
            ctx.fillRect(x1 + 5, by - 3, 3, 2);
          }
        }
      }

      // Calibrated Left Telemetry Gauge
      const compact = w < 480;
      const gx = compact ? 20 : Math.max(36, w * 0.09);
      const gy1 = h * 0.24;
      const gy2 = h * 0.76;
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(gx, gy1);
      ctx.lineTo(gx, gy2);
      ctx.stroke();

      for (let k = 0; k <= 10; k++) {
        const ty = gy1 + ((gy2 - gy1) * k) / 10;
        ctx.beginPath();
        ctx.moveTo(gx, ty);
        ctx.lineTo(gx + (k % 5 === 0 ? 12 : 6), ty);
        ctx.stroke();
      }

      const osc = 0.5 + 0.5 * Math.sin(t * 0.0012);
      const needleY = gy2 - (gy2 - gy1) * (0.28 + osc * 0.54);
      ctx.strokeStyle = '#e11d24';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(gx - 6, needleY);
      ctx.lineTo(gx + (compact ? 16 : 22), needleY);
      ctx.stroke();

      ctx.fillStyle = '#f6f5f0';
      ctx.font = compact
        ? '700 20px "Space Grotesk", sans-serif'
        : '700 26px "Space Grotesk", sans-serif';
      const dynamicVal = Math.round(61 + osc * 16);
      ctx.fillText(`${dynamicVal}`, gx + (compact ? 22 : 30), needleY + 7);

      ctx.fillStyle = '#dfb044';
      ctx.font = compact
        ? '500 9px "JetBrains Mono", monospace'
        : '500 10px "JetBrains Mono", monospace';
      ctx.fillText(
        compact ? 'SIM NODES' : 'ENDPOINTS (SIMULATION)',
        gx + (compact ? 52 : 70),
        needleY + 6
      );
    };

    const drawNetworkTopology = (w, h, t) => {
      const compact = w < 480;
      const pxShift = (pointer.x - 0.5) * 14;
      const pyShift = (pointer.y - 0.5) * 10;

      // Subtle isometric floor grid
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(w * 0.5 + i * 44, h * 0.18);
        ctx.lineTo(w * 0.5 + i * 74, h * 0.85);
        ctx.stroke();
      }
      for (let j = 0; j < 7; j++) {
        const y = h * 0.22 + j * (h * 0.1);
        ctx.beginPath();
        ctx.moveTo(w * 0.08, y);
        ctx.lineTo(w * 0.92, y);
        ctx.stroke();
      }

      const nodes = compact
        ? [
            { x: w * 0.26, y: h * 0.30, label: 'BANGKOK CORE', sub: '61 CLIENTS · PROXMOX', accent: '#e11d24' },
            { x: w * 0.74, y: h * 0.30, label: 'WIREGUARD VPN', sub: 'TUNNEL · VLANS', accent: '#dfb044' },
            { x: w * 0.26, y: h * 0.64, label: 'HUA HIN EDGE', sub: '16 CLIENTS · FAILOVER', accent: '#22c55e' },
            { x: w * 0.74, y: h * 0.64, label: 'SWEDEN / EU IT', sub: '5,000+ USERS', accent: '#f6f5f0' },
          ]
        : [
            { x: w * 0.22 + pxShift, y: h * 0.54 + pyShift, label: 'BANGKOK CORE', sub: '61 CLIENTS · 2x PROXMOX', accent: '#e11d24' },
            { x: w * 0.50 + pxShift, y: h * 0.34 + pyShift, label: 'WIREGUARD VPN', sub: 'ENCRYPTED TUNNEL · VLANS', accent: '#dfb044' },
            { x: w * 0.77 + pxShift, y: h * 0.56 + pyShift, label: 'HUA HIN EDGE', sub: '16 CLIENTS · IPA FAILOVER', accent: '#22c55e' },
            { x: w * 0.50 + pxShift, y: h * 0.72 + pyShift, label: 'SWEDEN / EU IT', sub: '5,000+ USERS · PALO ALTO', accent: '#f6f5f0' },
          ];

      const edges = [
        [0, 1],
        [1, 2],
        [0, 2],
        [0, 3],
        [1, 3],
        [2, 3],
      ];

      edges.forEach(([a, b], idx) => {
        const na = nodes[a];
        const nb = nodes[b];
        ctx.strokeStyle = idx < 2 ? 'rgba(225,29,36,0.45)' : 'rgba(255,255,255,0.18)';
        ctx.lineWidth = idx < 2 ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.stroke();

        // Moving packet dot
        const prog = (t * 0.00045 + idx * 0.23) % 1;
        const px = na.x + (nb.x - na.x) * prog;
        const py = na.y + (nb.y - na.y) * prog;
        ctx.fillStyle = idx % 2 === 0 ? '#ff3b42' : '#dfb044';
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      const bw = compact ? Math.min(144, Math.floor((w - 28) / 2)) : 152;
      const bh = compact ? 34 : 38;
      nodes.forEach((n) => {
        ctx.fillStyle = '#0c0e13';
        ctx.strokeStyle = n.accent;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, compact ? 5.5 : 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Frosted tag box
        const bx = Math.min(w - bw - 10, Math.max(10, n.x - bw / 2));
        const by = n.y + (compact ? 10 : 14);
        ctx.fillStyle = 'rgba(10, 12, 18, 0.86)';
        ctx.strokeStyle = 'rgba(255,255,255,0.18)';
        ctx.lineWidth = 1;
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeRect(bx, by, bw, bh);

        ctx.fillStyle = '#f6f5f0';
        ctx.font = compact
          ? '600 9px "JetBrains Mono", monospace'
          : '600 10px "JetBrains Mono", monospace';
        ctx.fillText(n.label, bx + 7, by + (compact ? 14 : 15));

        ctx.fillStyle = '#98a0ae';
        ctx.font = compact
          ? '400 8px "JetBrains Mono", monospace'
          : '400 9px "JetBrains Mono", monospace';
        ctx.fillText(n.sub, bx + 7, by + (compact ? 26 : 29));
      });
    };

    const drawFleetGlobe = (w, h, t) => {
      const compact = w < 480;
      const cx = w * 0.5 + (pointer.x - 0.5) * 14;
      const cy = h * 0.52 + (pointer.y - 0.5) * 10;
      const R = Math.min(w, h) * (compact ? 0.27 : 0.34);
      const rot = t * 0.00035 + (pointer.x - 0.5) * 0.45;

      // Dotted 3D sphere representing global MacOps + Atomator fleet
      const latSteps = 14;
      const lonSteps = 28;
      for (let i = 1; i < latSteps; i++) {
        const phi = (Math.PI * i) / latSteps;
        for (let j = 0; j < lonSteps; j++) {
          const theta = (Math.PI * 2 * j) / lonSteps + rot;
          const x = R * Math.sin(phi) * Math.cos(theta);
          const y = R * Math.cos(phi);
          const z = R * Math.sin(phi) * Math.sin(theta);

          if (z > -R * 0.2) {
            const scale = (z + R) / (2 * R);
            ctx.fillStyle =
              (i + j) % 19 === 0
                ? `rgba(225,29,36,${0.45 + scale * 0.55})`
                : (i + j) % 11 === 0
                  ? `rgba(95,170,181,${0.35 + scale * 0.55})`
                  : `rgba(245,242,235,${0.12 + scale * 0.55})`;
            ctx.beginPath();
            ctx.arc(cx + x, cy + y, 1.1 + scale * 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Orbital ring
      ctx.strokeStyle = 'rgba(223,176,68,0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 1.28, R * 0.36, -0.25 + (pointer.y - 0.5) * 0.12, 0, Math.PI * 2);
      ctx.stroke();

      // Frosted Hub Labels
      const hubW = compact ? 116 : 132;
      const hubs = compact
        ? [
            { x: 12, y: 46, name: 'SWEDEN // KOSTA', val: '~500 MACS' },
            { x: w - hubW - 12, y: 46, name: 'BENELUX // EU', val: '30 MIGRATIONS' },
            { x: (w - hubW) / 2, y: h - 72, name: 'BANGKOK // GMT+7', val: 'ATOMATOR SLM' },
          ]
        : [
            { x: cx - R * 1.15, y: cy - R * 0.45, name: 'SWEDEN // KOSTA', val: '~500 MACS' },
            { x: cx + R * 0.55, y: cy + R * 0.32, name: 'BANGKOK // GMT+7', val: 'ATOMATOR SLM' },
            { x: cx + R * 0.45, y: cy - R * 0.62, name: 'BENELUX // EU', val: '30 MIGRATIONS' },
          ];

      hubs.forEach((hub) => {
        const bx = Math.min(w - hubW - 12, Math.max(12, hub.x));
        const by = Math.min(h - 72, Math.max(46, hub.y));
        ctx.fillStyle = 'rgba(10, 12, 18, 0.84)';
        ctx.strokeStyle = 'rgba(255,255,255,0.18)';
        ctx.lineWidth = 1;
        ctx.fillRect(bx, by, hubW, 34);
        ctx.strokeRect(bx, by, hubW, 34);

        ctx.fillStyle = '#dfb044';
        ctx.font = compact
          ? '600 8px "JetBrains Mono", monospace'
          : '600 9px "JetBrains Mono", monospace';
        ctx.fillText(hub.name, bx + 7, by + 13);

        ctx.fillStyle = '#f6f5f0';
        ctx.font = compact
          ? '500 9px "JetBrains Mono", monospace'
          : '500 10px "JetBrains Mono", monospace';
        ctx.fillText(hub.val, bx + 7, by + 26);
      });
    };

    const drawFrame = (t) => {
      const w = curW;
      const h = curH;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      if (this.mode === 0) drawRackCorridor(w, h, t);
      else if (this.mode === 1) drawNetworkTopology(w, h, t);
      else drawFleetGlobe(w, h, t);

      if (pointer.active) {
        const px = pointer.x * w;
        const py = pointer.y * h;
        ctx.strokeStyle = 'rgba(95,170,181,0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, h);
        ctx.moveTo(0, py);
        ctx.lineTo(w, py);
        ctx.stroke();
      }
    };

    const tick = (t) => {
      if (visible) {
        drawFrame(t);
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
    io?.observe(this);

    window.addEventListener('resize', resize);
    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave, { passive: true });
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(wrapEl);

    resize();
    tick(0);

    this._cleanup = () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      ro?.disconnect();
    };
  }

  disconnectedCallback() {
    this._cleanup?.();
  }
}

if (!customElements.get('al-cad-stage')) {
  customElements.define('al-cad-stage', ALCadStage);
}

/**
 * Wires clickable (and keyboard-accessible) #cadPillars rows to an <al-cad-stage>
 * canvas, synced bidirectionally with the stage's corner mode buttons.
 */
export function initCadPillars(pillarsSelector = '#cadPillars', stageId = 'cadStage') {
  const container = document.querySelector(pillarsSelector);
  const stage = document.getElementById(stageId);
  if (!container || !stage) return;

  const pillarEls = Array.from(container.querySelectorAll('.pillar-item'));
  if (!pillarEls.length) return;

  const syncPillars = (idx) => {
    pillarEls.forEach((p, i) => {
      const active = i === idx;
      p.dataset.active = String(active);
      p.setAttribute('aria-pressed', String(active));
      p.querySelector('h3')?.classList.toggle('text-muted', !active);
      p.querySelector('.pillar-desc')?.classList.toggle('hidden', !active);
      const tag = p.querySelector('[data-pillar-tag]');
      if (tag) {
        tag.classList.toggle('text-teal', active);
        tag.classList.toggle('text-dim', !active);
      }
    });
  };

  const activate = (idx) => {
    syncPillars(idx);
    stage.setMode?.(idx);
  };

  pillarEls.forEach((el) => {
    const idx = Number(el.dataset.stageIdx || 0);
    el.addEventListener('click', () => activate(idx));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate(idx);
      }
    });
  });

  stage.addEventListener('cad-stage-change', (e) => {
    if (typeof e.detail?.idx === 'number') {
      syncPillars(e.detail.idx);
    }
  });
}
