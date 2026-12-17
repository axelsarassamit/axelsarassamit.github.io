export const EMAIL = 'axel.sarassamit@gmail.com';
const THEME_KEY = 'axel_chassis_theme';

export function isLightMode() {
  return document.documentElement.classList.contains('light');
}

export function isDarkMode() {
  return !isLightMode();
}

export function setLightMode(light) {
  document.documentElement.classList.toggle('light', light);
  try {
    localStorage.setItem(THEME_KEY, light ? 'light' : 'dark');
  } catch {}
  window.dispatchEvent(new CustomEvent('al:theme-change', { detail: { light, dark: !light } }));
}

export function toggleTheme() {
  const nextLight = !isLightMode();
  setLightMode(nextLight);
  showToast(nextLight ? 'Paper Cream Light mode active' : 'Obsidian Navy Dark mode active');
  return nextLight;
}

export function initTheme() {
  try {
    if (localStorage.getItem(THEME_KEY) === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  } catch {}
}

export function showToast(msg) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.className =
      'fixed bottom-5 right-5 z-50 px-4 py-2.5 bg-surface border border-line border-t-2 border-t-(--red) font-mono text-xs text-ink shadow-xl transition-opacity duration-200 opacity-0 pointer-events-none';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.remove('opacity-0');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add('opacity-0'), 2200);
}

export function copyText(text, msg = 'Copied to clipboard') {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => fallbackCopy(text, msg));
  } else {
    fallbackCopy(text, msg);
  }
}

function fallbackCopy(text, msg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(msg);
  } catch {
    showToast('Copy failed');
  }
  ta.remove();
}
