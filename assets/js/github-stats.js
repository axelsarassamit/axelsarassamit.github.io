const CACHE_KEY = 'axel_gh_telemetry_v2';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
const OWNER = 'axelsarassamit';
const RELEASE_REPOS = ['atomator', 'atomator-android-app', 'axel-ai-writer', 'tzclock-widget'];

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.ts < CACHE_TTL_MS && parsed.data) {
      return parsed.data;
    }
  } catch {}
  return null;
}

function writeCache(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
  } catch {}
}

function formatRelativeDate(iso) {
  if (!iso) return 'Recent';
  const diffDays = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 86400000));
  if (diffDays === 0) return 'Updated today';
  if (diffDays === 1) return 'Updated 1d ago';
  if (diffDays < 30) return `Updated ${diffDays}d ago`;
  const months = Math.floor(diffDays / 30);
  if (months < 12) return `Updated ${months}mo ago`;
  return `Updated ${new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`;
}

async function fetchWithTimeout(url, opts = {}, timeoutMs = 3500) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    return await fetch(url, { ...opts, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchAllTelemetry() {
  const res = await fetchWithTimeout(`https://api.github.com/users/${OWNER}/repos?per_page=100&sort=updated`, {
    headers: { Accept: 'application/vnd.github+json' }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const list = await res.json();
  if (!Array.isArray(list)) return null;

  const map = {};
  for (const r of list) {
    map[r.name] = {
      name: r.name,
      stars: r.stargazers_count ?? 0,
      language: r.language || '',
      pushedAt: r.pushed_at || r.updated_at || '',
      description: r.description || '',
      url: r.html_url,
      releaseCount: 0,
      latestTag: ''
    };
  }

  // Fetch release tags for key published binaries in parallel (low request footprint)
  await Promise.all(
    RELEASE_REPOS.filter((name) => map[name]).map(async (name) => {
      try {
        const relRes = await fetchWithTimeout(`https://api.github.com/repos/${OWNER}/${name}/releases?per_page=10`, {
          headers: { Accept: 'application/vnd.github+json' }
        });
        if (!relRes.ok) return;
        const rels = await relRes.json();
        if (Array.isArray(rels) && rels.length) {
          map[name].releaseCount = rels.length;
          map[name].latestTag = rels[0]?.tag_name || '';
        }
      } catch {}
    })
  );

  return map;
}

export async function hydrateGitHubTelemetry() {
  const slots = document.querySelectorAll('[data-gh-repo]');
  if (!slots.length) return;

  let data = readCache();
  if (!data) {
    try {
      data = await fetchAllTelemetry();
      if (data && Object.keys(data).length > 0) {
        writeCache(data);
      }
    } catch {
      data = null;
    }
  }

  slots.forEach((slot) => {
    const repo = slot.dataset.ghRepo;
    const stats = data?.[repo];
    if (!stats) {
      slot.textContent = 'Public GitHub repo';
      return;
    }

    const parts = [];
    parts.push(`${stats.stars} ★`);
    if (stats.latestTag) {
      parts.push(`${stats.latestTag}${stats.releaseCount > 1 ? ` (${stats.releaseCount})` : ''}`);
    }
    if (stats.pushedAt) {
      parts.push(formatRelativeDate(stats.pushedAt));
    }
    slot.textContent = parts.join(' · ');
  });
}
