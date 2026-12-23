const STACK_SPECS = {
  proxmox: {
    name: 'Proxmox VE',
    category: 'Virtualization & Compute',
    summary: 'Production KVM virtual machines and LXC containers deployed on repurposed enterprise hardware with clear service separation.',
    specs: [
      ['Deployment', '2 physical Proxmox VE hosts supporting 77 endpoints across Bangkok & Hua Hin'],
      ['Workloads', 'Separated VMs for FreeIPA, Ansible/Semaphore, Zabbix, WireGuard, NetBox, BookStack & Jenkins'],
      ['Resilience', 'Scheduled snapshots, verified restore checks, and local Hua Hin fallback services']
    ],
    caseStudy: { label: 'Read Sweet Communication Case Study', url: '/sweet-infrastructure.html' }
  },
  zfs: {
    name: 'ZFS / Ceph & Storage',
    category: 'Storage & Recovery',
    summary: 'Storage pools, NAS/SAN volumes, backup administration, and routine restore testing rather than assuming green backup jobs mean recoverable data.',
    specs: [
      ['Backup Verification', 'Arcserve administration, Dell tape hardware, and recurring restore drills'],
      ['Linux Storage', 'ZFS pool hygiene, NFS centralized home directory rollout tied to FreeIPA'],
      ['Lifecycle Planning', 'Storage health audits used to reprioritize urgent server migrations at New Wave']
    ],
    caseStudy: { label: 'Read New Wave Infrastructure Notes', url: '/new-wave-infrastructure.html#recovery' }
  },
  wireguard: {
    name: 'WireGuard VPN',
    category: 'Multi-Site Networking',
    summary: 'Lightweight encrypted site-to-site tunnels and administrative remote access with minimal CPU overhead and clean routing tables.',
    specs: [
      ['Inter-Site Link', 'Encrypted tunnel connecting Bangkok (61 endpoints) and Hua Hin (16 endpoints)'],
      ['Failover Design', 'Local Hua Hin replica ensures authentication and operations continue during WAN drops'],
      ['Segmentation', 'Paired with VLAN separation between workstations, management, and guest traffic']
    ],
    caseStudy: { label: 'Read Sweet Multi-Site Topology', url: '/sweet-infrastructure.html#identity' }
  },
  freeipa: {
    name: 'FreeIPA & SSSD',
    category: 'Linux Identity & Access',
    summary: 'Centralized LDAP, Kerberos, DNS, CA, RBAC, and SSSD integration replacing standalone local accounts across Linux workstation fleets.',
    specs: [
      ['Directory Scale', 'Centralized identity across 57+ Xubuntu 24.04 LTS workstations & servers'],
      ['Replication', 'Primary + replica directory topology for local site survivability'],
      ['Lifecycle', 'Paired with documented onboarding/offboarding checklists and Google Workspace']
    ],
    caseStudy: { label: 'Read FreeIPA Identity Notes', url: '/sweet-infrastructure.html#identity' }
  },
  netbox: {
    name: 'NetBox & Documentation',
    category: 'Source of Truth',
    summary: 'Structured physical-to-logical source of truth mapping cable labels, patch panels, switch ports, racks, and IP ranges.',
    specs: [
      ['Field Workflow', 'Rapid Excel port capture during live rack work, imported and audited in NetBox'],
      ['Knowledge Base', 'Paired with BookStack runbooks, IT policies, and bilingual English/Swedish guides'],
      ['Handover Standard', 'Every cable label matches a switch port and device record so anyone can troubleshoot']
    ],
    caseStudy: { label: 'Read Labels & NetBox Workflow', url: '/physical-infrastructure.html#records' }
  },
  ansible: {
    name: 'Ansible & Semaphore',
    category: 'Fleet Automation',
    summary: 'Repeatable configuration management, provisioning, and patching pipelines that cut manual workstation setup time by ~70%.',
    specs: [
      ['Orchestration', 'Ansible playbooks triggered via Semaphore UI, Terraform IaC, and Jenkins jobs'],
      ['Open-Source Offshoot', 'Internal Bash/SSH fleet scripts evolved into the public Atomator CLI & Android app'],
      ['Goal', 'Eliminate repetitive manual workstation fixes so engineering time goes to root causes']
    ],
    caseStudy: { label: 'Explore Atomator in the Lab', url: '/lab/' }
  },
  jamf: {
    name: 'Jamf Pro & Apple ABM',
    category: 'Apple Fleet Management',
    summary: 'Built New Wave Group’s Apple management platform from scratch with Automated Device Enrollment and formed the MacOps team.',
    specs: [
      ['Fleet Scale', '~500 Mac users & devices across Sweden, Belgium, Netherlands & global subsidiaries'],
      ['Enrollment', 'Zero-touch Apple Business Manager (ABM) provisioning for creative & corporate users'],
      ['Team Leadership', 'Built and mentored the 2 to 3 person MacOps team + 10-person KACE-to-Intune Windows team']
    ],
    caseStudy: { label: 'Read New Wave MacOps Case Study', url: '/new-wave-infrastructure.html#macops' }
  },
  control4: {
    name: 'Control4 & Structured AV',
    category: 'Smart-Building & Cabling',
    summary: 'End-to-end ownership from site survey and digital floor plans through copper/fiber testing, rack dressing, and Control4 Tech 1 programming.',
    specs: [
      ['Certification', 'Control4 Tech 1 (2019), Araknis PCNA L1 & L2 (2021), Pakedge & EnGenius certified'],
      ['Testing Standard', 'Fluke and SignalTEK verification on copper and fabricated fiber terminations'],
      ['Custom Tooling', 'Redesigned a 3D-printed cable comb so bundles stay clean yet individual cables pull free']
    ],
    caseStudy: { label: 'Read Physical Infrastructure Notes', url: '/physical-infrastructure.html#control4' }
  }
};

function ensureDrawer() {
  let dlg = document.getElementById('alSpecDrawer');
  if (dlg) return dlg;

  dlg = document.createElement('dialog');
  dlg.id = 'alSpecDrawer';
  dlg.className = 'al-drawer';
  dlg.innerHTML = `
    <div class="h-full flex flex-col justify-between">
      <div class="p-6 space-y-6 overflow-y-auto">
        <div class="flex items-start justify-between gap-4 pb-4 border-b border-line">
          <div>
            <p id="alSpecCat" class="font-mono text-xs text-accent"></p>
            <h3 id="alSpecTitle" class="text-2xl font-bold mt-1"></h3>
          </div>
          <button type="button" data-close-drawer aria-label="Close specification drawer" class="w-9 h-9 rounded-lg border border-line bg-elevated flex items-center justify-center text-muted hover:text-ink transition cursor-pointer">✕</button>
        </div>

        <p id="alSpecSummary" class="text-sm text-muted leading-relaxed"></p>

        <dl id="alSpecList" class="space-y-4 pt-2"></dl>
      </div>

      <div class="p-5 border-t border-line bg-elevated flex items-center justify-between gap-3">
        <a id="alSpecLink" href="#" class="btn-primary text-xs w-full justify-center">Read Case Study →</a>
      </div>
    </div>
  `;
  document.body.appendChild(dlg);

  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.querySelector('[data-close-drawer]')?.addEventListener('click', () => dlg.close());

  return dlg;
}

export function openSpecDrawer(key) {
  const spec = STACK_SPECS[key];
  if (!spec) return;
  const dlg = ensureDrawer();
  dlg.querySelector('#alSpecCat').textContent = spec.category;
  dlg.querySelector('#alSpecTitle').textContent = spec.name;
  dlg.querySelector('#alSpecSummary').textContent = spec.summary;
  dlg.querySelector('#alSpecList').innerHTML = spec.specs
    .map(
      ([k, v]) => `
      <div class="p-3.5 rounded-lg bg-elevated border border-line space-y-1">
        <dt class="font-mono text-[11px] text-accent">${k}</dt>
        <dd class="text-sm text-ink leading-relaxed">${v}</dd>
      </div>
    `
    )
    .join('');

  const link = dlg.querySelector('#alSpecLink');
  link.href = spec.caseStudy.url;
  link.textContent = `${spec.caseStudy.label} →`;

  if (!dlg.open) dlg.showModal();
}

export function initSpecDrawers() {
  document.querySelectorAll('[data-spec]').forEach((btn) => {
    btn.addEventListener('click', () => openSpecDrawer(btn.dataset.spec));
  });
}
