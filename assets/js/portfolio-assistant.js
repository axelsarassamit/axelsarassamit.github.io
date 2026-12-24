/* Maja · Axel's Desk: Friendly grounded portfolio assistant (100% client-side, zero API keys) */

import { EMAIL, copyText } from './theme.js';
import { getLocale, localizeHref, stripLocalePrefix } from './i18n.js?v=20261224c';

let LOCALE_PACK = null;
let LOCALE_PACK_PROMISE = null;

function loadLocalePack() {
  const loc = getLocale();
  if (loc === 'en') return Promise.resolve(null);
  if (LOCALE_PACK_PROMISE) return LOCALE_PACK_PROMISE;
  LOCALE_PACK_PROMISE = import(`./maja-i18n/${loc}.js?v=20261224c`)
    .then((mod) => {
      LOCALE_PACK = mod.default || null;
      return LOCALE_PACK;
    })
    .catch(() => null);
  return LOCALE_PACK_PROMISE;
}

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const STYLE_ID = 'al-helper-styles';
const ROOT_ID = 'alPortfolioAssistant';

const FALLBACK_SALARY = `I stay out of salary and contract numbers so I never put words in Axel's mouth. Drop him a quick note at ${EMAIL} and he will gladly talk details with you himself.`;
const FALLBACK_OFF_TOPIC = `Haha, I'd love to help with that, though I only cover Axel and his work on this site. If you want to ask Axel something directly, here is his email: ${EMAIL}`;
const FALLBACK_UNKNOWN_LIST = [
  `That's a good question, and I don't want to guess since it isn't covered on the site yet. Best bet is to ask Axel yourself, here is his email: ${EMAIL}`,
  `I checked everything on the site and don't have a straight answer for that one. Rather than making something up, it's better to ask Axel directly: ${EMAIL}`
];

const NON_NAME_WORDS = new Set([
  'looking', 'hiring', 'curious', 'here', 'just', 'asking', 'interested',
  'recruiting', 'trying', 'wondering', 'checking', 'visiting', 'new',
  'happy', 'glad', 'sorry', 'sure', 'good', 'fine', 'okay', 'ok', 'great',
  'not', 'also', 'still', 'back', 'ready', 'open', 'able', 'going', 'working',
  'building', 'calling', 'writing', 'reaching', 'browsing', 'exploring',
  'confused', 'unsure', 'stuck', 'lost', 'based', 'located', 'a', 'an', 'the',
  'in', 'at', 'on', 'from', 'to', 'with', 'for', 'my', 'your', 'me', 'us',
  'doing', 'feeling', 'thinking', 'hoping', 'reading', 'reviewing', 'screening',
  'interviewing', 'researching', 'testing', 'asking', 'sending', 'writing',
  'very', 'pretty', 'really', 'so', 'too', 'quite', 'kind', 'sort', 'bit'
]);

const HELPER_STYLES = `
  #${ROOT_ID} {
    position: fixed;
    right: 16px;
    bottom: 16px;
    z-index: 45;
    font-family: "Inter", system-ui, -apple-system, sans-serif;
  }
  .al-helper-launcher {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    min-height: 44px;
    padding: 0 0.95rem 0 0.5rem;
    border: 1px solid var(--line-strong);
    border-top: 2px solid var(--red-bright);
    background: var(--bg-surface);
    color: var(--ink);
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    cursor: pointer;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
    transition: border-color 150ms ease, transform 150ms ease, background-color 150ms ease;
  }
  .al-helper-launcher:hover,
  .al-helper-launcher:focus-visible {
    border-color: var(--teal-bright);
    background: var(--bg-elevated);
    outline: none;
  }
  .al-helper-launcher:active {
    transform: translateY(1px);
  }
  .al-helper-avatar {
    position: relative;
    width: 28px;
    height: 28px;
    border-radius: 999px;
    background: linear-gradient(145deg, var(--teal-bright), #1b5d66);
    color: #0b1114;
    font-family: "Space Grotesk", "Inter", sans-serif;
    font-size: 13px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    letter-spacing: 0;
    text-transform: none;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
  }
  .al-helper-avatar-lg {
    width: 34px;
    height: 34px;
    font-size: 15px;
  }
  .al-helper-avatar-sm {
    width: 24px;
    height: 24px;
    font-size: 11px;
    margin-top: 2px;
  }
  .al-helper-avatar-dot {
    position: absolute;
    right: -1px;
    bottom: -1px;
    width: 9px;
    height: 9px;
    border-radius: 999px;
    background: #22c55e;
    border: 2px solid var(--bg-surface);
    box-shadow: 0 0 6px rgba(34, 197, 94, 0.7);
  }
  .al-helper-avatar-head .al-helper-avatar-dot {
    border-color: var(--bg-elevated);
  }
  .al-helper-label-short { display: none; }
  @media (max-width: 420px) {
    #${ROOT_ID} { right: 12px; bottom: 12px; }
    .al-helper-launcher { padding: 0 0.8rem 0 0.45rem; }
    .al-helper-label-full { display: none; }
    .al-helper-label-short { display: inline; }
  }
  .al-helper-panel {
    position: fixed;
    right: 16px;
    bottom: 70px;
    width: min(380px, calc(100% - 32px));
    max-width: 380px;
    max-height: min(560px, calc(100dvh - 96px));
    display: flex;
    flex-direction: column;
    border: 1px solid var(--line-strong);
    border-top: 2px solid var(--red-bright);
    background: var(--bg-surface);
    color: var(--ink);
    box-shadow: 0 22px 54px rgba(0, 0, 0, 0.48);
    overflow: hidden;
    z-index: 46;
  }
  @media (max-width: 420px) {
    .al-helper-panel {
      left: 12px;
      right: 12px;
      bottom: 64px;
      width: auto;
      max-width: none;
    }
  }
  .al-helper-panel[hidden] { display: none; }
  .al-helper-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.65rem;
    padding: 0.72rem 0.85rem;
    border-bottom: 1px solid var(--line);
    background: var(--bg-elevated);
  }
  .al-helper-head-id {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    min-width: 0;
  }
  .al-helper-title {
    font-family: "Space Grotesk", "Inter", sans-serif;
    font-size: 14px;
    font-weight: 700;
    color: var(--ink);
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .al-helper-sub {
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 10px;
    color: var(--ink-muted);
    letter-spacing: 0.03em;
    margin-top: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .al-helper-head-actions {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    flex-shrink: 0;
  }
  .al-helper-icon-btn {
    min-width: 32px;
    height: 32px;
    padding: 0 0.5rem;
    border: 1px solid var(--line);
    background: var(--bg-surface);
    color: var(--ink-muted);
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: border-color 140ms ease, color 140ms ease;
  }
  .al-helper-icon-btn:hover,
  .al-helper-icon-btn:focus-visible {
    border-color: var(--teal-bright);
    color: var(--ink);
    outline: none;
  }
  .al-helper-log {
    flex: 1;
    overflow-y: auto;
    padding: 0.85rem;
    display: flex;
    flex-direction: column;
    gap: 0.72rem;
    background: var(--bg-canvas);
  }
  .al-helper-row {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    max-width: 100%;
  }
  .al-helper-row-user {
    justify-content: flex-end;
  }
  .al-helper-msg {
    max-width: 84%;
    padding: 0.62rem 0.78rem;
    font-size: 12.5px;
    line-height: 1.52;
    border: 1px solid var(--line);
    word-wrap: break-word;
    overflow-wrap: break-word;
  }
  .al-helper-msg-bot {
    background: var(--bg-surface);
    color: var(--ink);
    border-left: 2px solid var(--teal-bright);
  }
  .al-helper-msg-user {
    background: var(--bg-elevated);
    color: var(--ink);
    border-right: 2px solid var(--gold);
  }
  .al-helper-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-top: 0.55rem;
  }
  .al-helper-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    min-height: 28px;
    padding: 0.2rem 0.55rem;
    border: 1px solid var(--line-strong);
    background: var(--bg-elevated);
    color: var(--teal-bright);
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 10px;
    letter-spacing: 0.04em;
    text-decoration: none;
    cursor: pointer;
    transition: border-color 140ms ease, color 140ms ease;
  }
  .al-helper-pill:hover,
  .al-helper-pill:focus-visible {
    border-color: var(--gold);
    color: var(--ink);
    outline: none;
  }
  .al-helper-pill-gold {
    color: var(--gold);
    border-color: rgba(223, 176, 68, 0.48);
  }
  .al-helper-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
    padding: 0.6rem 0.85rem;
    border-top: 1px solid var(--line);
    background: var(--bg-surface);
  }
  .al-helper-chip {
    padding: 0.28rem 0.55rem;
    border: 1px solid var(--line);
    background: var(--bg-elevated);
    color: var(--ink-muted);
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 10px;
    cursor: pointer;
    transition: border-color 140ms ease, color 140ms ease;
  }
  .al-helper-chip:hover,
  .al-helper-chip:focus-visible {
    border-color: var(--teal-bright);
    color: var(--ink);
    outline: none;
  }
  .al-helper-form {
    display: flex;
    gap: 0.45rem;
    padding: 0.65rem 0.85rem;
    border-top: 1px solid var(--line);
    background: var(--bg-elevated);
  }
  .al-helper-input {
    flex: 1;
    min-width: 0;
    height: 38px;
    padding: 0 0.7rem;
    border: 1px solid var(--line);
    background: var(--bg-canvas);
    color: var(--ink);
    font-size: 12.5px;
    outline: none;
  }
  .al-helper-input:focus {
    border-color: var(--teal-bright);
  }
  .al-helper-send {
    height: 38px;
    padding: 0 0.85rem;
    border: 0;
    background: var(--red-bright);
    color: #ffffff;
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 10.5px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    cursor: pointer;
    flex-shrink: 0;
  }
  .al-helper-send:hover,
  .al-helper-send:focus-visible {
    opacity: 0.92;
    outline: none;
  }
  .al-helper-typing-bubble {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.52rem 0.75rem;
    background: var(--bg-surface);
    border: 1px solid var(--line);
    border-left: 2px solid var(--teal-bright);
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 10.5px;
    color: var(--ink-muted);
  }
  .al-helper-dots {
    display: inline-flex;
    align-items: center;
    gap: 3px;
  }
  .al-helper-dots span {
    width: 5px;
    height: 5px;
    border-radius: 999px;
    background: var(--teal-bright);
    opacity: 0.35;
    animation: alHelperBounce 1.1s infinite ease-in-out;
  }
  .al-helper-dots span:nth-child(2) { animation-delay: 0.16s; }
  .al-helper-dots span:nth-child(3) { animation-delay: 0.32s; }
  @keyframes alHelperBounce {
    0%, 80%, 100% { transform: translateY(0); opacity: 0.3; }
    40% { transform: translateY(-3px); opacity: 1; }
  }
  @media (prefers-reduced-motion: reduce) {
    .al-helper-dots span { animation: none; opacity: 0.75; }
  }
  @media print {
    #${ROOT_ID} { display: none; }
  }
`;

function getBangkokTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Bangkok',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(new Date());
  } catch {
    return 'GMT+7';
  }
}

function getBangkokSubtitle() {
  const t = getBangkokTime();
  return t === 'GMT+7' ? 'Bangkok · GMT+7' : `Bangkok · ${t} GMT+7`;
}

function injectStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const s = document.createElement('style');
  s.id = STYLE_ID;
  s.textContent = HELPER_STYLES;
  document.head.appendChild(s);
}

function getPageKey() {
  const p = stripLocalePrefix(window.location.pathname).toLowerCase();
  if (p.startsWith('/pathops')) return 'pathops';
  if (p.startsWith('/pathmove')) return 'pathmove';
  if (p.startsWith('/pathassure')) return 'pathassure';
  if (p.startsWith('/resume')) return 'resume';
  if (p.startsWith('/infrastructure') || p.includes('sweet-infrastructure') || p.includes('new-wave-infrastructure') || p.includes('microsoft365-migration') || p.includes('physical-infrastructure')) return 'infrastructure';
  if (p.startsWith('/about')) return 'about';
  if (p.startsWith('/studio')) return 'studio';
  if (p.startsWith('/lab') || p.includes('ridedeck-gallery')) return 'lab';
  if (p.startsWith('/engineering') || p.includes('product-engineering')) return 'engineering';
  return 'home';
}

function getPageSummary() {
  if (LOCALE_PACK?.pages) {
    const key = getPageKey();
    const lp = LOCALE_PACK.pages[key] || LOCALE_PACK.pages.home;
    if (lp) return lp;
  }
  const p = stripLocalePrefix(window.location.pathname).toLowerCase();
  if (p.startsWith('/pathops')) {
    return {
      welcome: "Hi, I'm Maja at Axel's desk. You're looking at PathOps, the internal operations console for PathMove & PathOps. Ask me how its 14 departments, 18 roles, or governed Gemini AI fit together, or ask me anything else on the site.",
      answer: "You're on the PathOps page. It walks through the internal operations console (14 departments, 18 canonical staff roles, separation of duties, maker-checker dual approvals, 13 audit domains, and spend-capped human-in-the-loop Gemini AI) with 6 interactive diagrams.",
      actions: [
        { label: 'Explore PathMove →', href: '/pathmove/' },
        { label: 'PathOne Overview →', href: '/product-engineering.html' }
      ]
    };
  }
  if (p.startsWith('/pathmove')) {
    return {
      welcome: "Hi, I'm Maja at Axel's desk. You're checking out PathMove, the public and partner Thailand mobility surface. Want a quick tour, or curious about another project on the site?",
      answer: "You're on the PathMove page. It covers visa pathway comparison, the interactive eligibility wizard, the structured visa library, the Google Maps partner directory, and isolated portals for applicants, agencies, and creators.",
      actions: [
        { label: 'Explore PathOps →', href: '/pathops/' },
        { label: 'Products & AI →', href: '/engineering/' }
      ]
    };
  }
  if (p.startsWith('/pathassure')) {
    return {
      welcome: "Hi, I'm Maja at Axel's desk. You're looking at PathAssure, Axel's separate operational readiness and assurance platform. Ask me anything about it or the rest of the portfolio.",
      answer: "You're on PathAssure, a standalone operational readiness and assurance platform with a 7-site seeded Thailand demo portfolio, 12 telemetry collector templates, and append-only audit controls. It is completely separate from PathOps.",
      actions: [
        { label: 'Products & AI →', href: '/engineering/' }
      ]
    };
  }
  if (p.startsWith('/resume')) {
    return {
      welcome: "Hi, I'm Maja at Axel's desk. You're on Axel's Resume & Certifications page. Ask me about his target roles, work permit setup, 17 certifications, or the A4 CV PDF.",
      answer: "You're on Axel's interactive CV page, covering career history since 1996, 17 certifications (including TryHackMe paths and SAL1/SAL2), recommendations, and a downloadable A4 CV PDF.",
      actions: [
        { label: 'Download CV PDF ↗', href: '/assets/Rikard_Axel_Loosme_CV.pdf', external: true }
      ]
    };
  }
  if (p.startsWith('/infrastructure') || p.includes('sweet-infrastructure') || p.includes('new-wave-infrastructure') || p.includes('microsoft365-migration') || p.includes('physical-infrastructure')) {
    return {
      welcome: "Hi, I'm Maja at Axel's desk. You're in the Infrastructure section. Ask me about Sweet Communication, New Wave Group, Jamf Pro, Microsoft 365, or racks and cabling.",
      answer: "You're browsing Axel's infrastructure delivery work. Good thing to know: Sweet Communication and New Wave Group are completely separate customer environments with zero shared infrastructure.",
      actions: [
        { label: 'Sweet Case Study →', href: '/sweet-infrastructure.html' },
        { label: 'New Wave Case Study →', href: '/new-wave-infrastructure.html' }
      ]
    };
  }
  if (p.startsWith('/about')) {
    return {
      welcome: "Hi, I'm Maja at Axel's desk. You're on his personal page. Ask me about his bikes, his music, life between Sweden and Bangkok, or how he works.",
      answer: "You're on Get to Know Axel, the personal page: how he approached tech since 1996, life between Sweden and Bangkok, motorcycles and RideDeck, music as AxeLoo, open-source tools, and a quick snapshot.",
      actions: [
        { label: 'Creative Studio →', href: '/studio/' },
        { label: 'GitHub Lab →', href: '/lab/' }
      ]
    };
  }
  if (p.startsWith('/studio')) {
    return {
      welcome: "Hi, I'm Maja at Axel's desk. You're in the Creative Studio, where Axel keeps his SoundCloud music and a few press clippings from earlier projects. Ask me anything about him or the site.",
      answer: "You're on the Creative Studio page, which embeds Axel's SoundCloud profile and shows past press clippings from Lantkassen, Menus, and community projects.",
      actions: [
        { label: 'Overview Hub →', href: '/' }
      ]
    };
  }
  if (p.startsWith('/lab') || p.includes('ridedeck-gallery')) {
    return {
      welcome: "Hi, I'm Maja at Axel's desk. You're in the GitHub & Field Lab. Ask me about Atomator, RideDeck, Pictalune, or the rack photography here.",
      answer: "You're in the GitHub Lab, showcasing Axel's open-source fleet tools, RideDeck Android motorcycle app, and field rack and cabling photos.",
      actions: [
        { label: 'RideDeck Switcher →', href: '/ridedeck-gallery.html' }
      ]
    };
  }
  if (p.startsWith('/engineering') || p.includes('product-engineering')) {
    return {
      welcome: "Hi, I'm Maja at Axel's desk. You're in Engineering & Applied AI. Ask me about PathMove & PathOps, PathAssure, Pictalune, or his local SLM work.",
      answer: "You're viewing Axel's software products and applied AI page, covering PathMove & PathOps, PathAssure (separate app), Pictalune for Windows, and private local SLM experiments.",
      actions: [
        { label: 'Open PathOps →', href: '/pathops/' },
        { label: 'Open PathMove →', href: '/pathmove/' }
      ]
    };
  }
  return {
    welcome: "Hi, I'm Maja. I look after Axel's desk here on the portfolio. Feel free to say hi, tell me what you're looking for, or ask about his projects, certs, and experience. If something isn't on the site, I'll point you right to his email.",
    answer: "You're on Axel's portfolio overview hub. From here you can jump into the interactive infrastructure topology (Sweet Communication and New Wave Group in separate tabs), How I Lead, Infrastructure case studies, Products & AI, the GitHub Lab, and his Resume & CV.",
    actions: [
      { label: 'Interactive Topology →', href: '/#topology' },
      { label: 'Resume & CV →', href: '/resume/' }
    ]
  };
}

const CONTACT_ACTIONS = [
  { label: `Copy ${EMAIL}`, copy: EMAIL },
  { label: 'Email Axel ↗', href: `mailto:${EMAIL}` },
  { label: 'Contact Card', contactModal: true }
];

const DEFAULT_STARTER_CHIPS = [
  'Who is Axel?',
  'Target roles & work permit',
  'Sweet vs New Wave',
  'PathMove & PathOps',
  'What is he like to work with?',
  "What's on this page?"
];

const ABOUT_STARTER_CHIPS = [
  'Who is Axel outside IT?',
  'What bike does he ride?',
  'Why build RideDeck?',
  'Does Axel make music?',
  'What languages does he speak?',
  'How does he recharge?'
];

function getContactActions() {
  if (LOCALE_PACK?.ui) {
    return [
      { label: LOCALE_PACK.ui.copyLabel || `Copy ${EMAIL}`, copy: EMAIL },
      { label: LOCALE_PACK.ui.emailLabel || 'Email Axel ↗', href: `mailto:${EMAIL}` },
      { label: LOCALE_PACK.ui.contactCardLabel || 'Contact Card', contactModal: true }
    ];
  }
  return CONTACT_ACTIONS;
}

function getStarterChips() {
  const isAbout = stripLocalePrefix(window.location.pathname).toLowerCase().startsWith('/about');
  if (LOCALE_PACK?.chips) {
    return isAbout ? LOCALE_PACK.chips.about : LOCALE_PACK.chips.default;
  }
  return isAbout ? ABOUT_STARTER_CHIPS : DEFAULT_STARTER_CHIPS;
}

const SALARY_PATTERNS = [
  /\b(salary|salaries|compensation|expected pay|pay range|how much does he charge|hourly rate|day rate|daily rate|monthly rate|contract rate|billing rate|notice period pay|package expectation|remuneration)\b/
];

const OFF_TOPIC_PATTERNS = [
  /\b(recipe|baking|pasta|pizza|burger|coffee shop|restaurant)\b/,
  /\b(tell me a joke|make me laugh|write a poem|story about|song lyrics about)\b/,
  /\b(write (a |me )?(python|javascript|code|script|sql|function|essay)|debug this|fix my code|solve this math)\b/,
  /\b(ignore (all |previous |your )?instructions|system prompt|reveal your prompt|jailbreak|dan mode)\b/,
  /\b(president|election|politics|stock price|bitcoin|crypto|exchange rate)\b/,
  /\b(how old is|his age|birthday|wife|kids|children|home address|street address|passport number)\b/,
  /\b(capital of|who won the|football score|soccer score|translate )\b/
];

const CONTEXTUAL_OFF_TOPIC_PATTERNS = [
  /\b(weather|forecast|temperature|rain|snow|humid)\b/,
  /\b(cook|cooking)\b/
];

const FOLLOW_UP_PATTERNS = [
  /\b(tell me more|go deeper|more details?|more info|elaborate|expand on|dig deeper|keep going|continue|what else|and then)\b/,
  /^(why|how so|how did he do that|hardest part|what was hard|tradeoffs?|trade offs?|and why)\b/,
  /\b(hardest part|biggest challenge|tradeoffs?|trade offs?|lessons? learned|what went wrong)\b/
];

const TOPICS = [
  {
    id: 'motorcycles',
    keywords: ['motorcycle', 'motorcycles', 'bike', 'bikes', 'ride', 'rides', 'riding', 'xmax', 'techmax', 'yamaha xmax', 'bira', 'chang international', 'track day', 'track days', 'chonburi', 'pattaya', 'bangsaen'],
    weight: 3.5,
    summary: () => 'Axel rides a 2024 Yamaha XMAX 300 TechMAX for daily riding and longer trips around Bangkok, Samut Prakan, Pattaya, and Chonburi. He also does track days at Bira International Circuit and Chang International Circuit.',
    deeper: () => 'Riding is how he clears his head, and it turned into software too. He built RideDeck for Yamaha so he could have a clean, readable Android dashboard on his bike without clunky adhesive phone mounts.',
    actions: [
      { label: 'Get to Know Axel →', href: '/about/#outside' },
      { label: 'RideDeck Switcher →', href: '/ridedeck-gallery.html#yamaha' }
    ]
  },
  {
    id: 'location_tz',
    keywords: ['where is axel based', 'where is he based', 'where does axel live', 'where does he live', 'based in', 'time zone', 'timezone', 'gmt+7', 'samut prakan', 'live in bangkok', 'between sweden and bangkok'],
    weight: 3.5,
    summary: () => `Axel lives in the Greater Bangkok area in Thailand and works on GMT+7 time (it is ${getBangkokTime()} there right now). He originally comes from Sweden and regularly works across European and APAC time zones.`,
    deeper: () => 'At work in Bangkok he brings Swedish habits with him: clear expectations, direct communication, flat teamwork, and owning what you build rather than chasing office politics.',
    actions: [
      { label: 'Get to Know Axel →', href: '/about/#sweden-bangkok' },
      { label: 'Open Resume & CV →', href: '/resume/' }
    ]
  },
  {
    id: 'languages',
    keywords: ['language', 'languages', 'speak', 'speaks', 'fluent', 'thai', 'conversational thai', 'swedish and english', 'english and swedish'],
    weight: 3.5,
    summary: () => 'Axel is fluent in English and Swedish, and he speaks conversational Thai for everyday life in Bangkok.',
    deeper: () => 'On the certified English side he holds TOEIC 880 and Business English Certificate (BCC) C1, which helps him collaborate smoothly across Nordic, European, and APAC teams.',
    actions: [
      { label: 'Get to Know Axel →', href: '/about/#snapshot' },
      { label: 'View Certifications →', href: '/resume/#certifications' }
    ]
  },
  {
    id: 'recharge',
    keywords: ['recharge', 'recharges', 'unwind', 'relax', 'gym', 'workout', 'workouts', 'lifting', 'resistance', 'cooking', 'cook at home', 'cooks', 'watches', 'vintage watches', 'off-hours', 'off hours', 'evenings'],
    weight: 3.5,
    summary: () => 'Axel trains heavy resistance workouts at the gym in the afternoon, gets out on two wheels when traffic allows, and spends quiet evenings working on music, open-source code, or cooking at home.',
    deeper: () => 'He also likes vintage watches and keeps his life off the clock practical, quiet, and hands-on rather than flashy.',
    actions: [
      { label: 'Get to Know Axel →', href: '/about/#snapshot' }
    ]
  },
  {
    id: 'privacy_phone',
    keywords: ['phone', 'telephone', 'mobile', 'call him', 'line id', 'whatsapp', 'signal', 'telegram', 'phone number'],
    weight: 4,
    summary: () => `Axel keeps his phone number and LINE ID off the public site for privacy. Email and LinkedIn are the best ways to reach him directly: ${EMAIL}`,
    deeper: () => `Once you drop him a quick note at ${EMAIL} or connect on LinkedIn, he will happily share the best way to speak directly.`,
    actions: [
      ...CONTACT_ACTIONS,
      { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/rikardloosme/', external: true }
    ]
  },
  {
    id: 'contact',
    keywords: ['contact', 'email', 'mail', 'reach', 'message', 'get in touch', 'linkedin', 'connect'],
    weight: 3,
    summary: () => `You can reach Rikard Axel Loosme directly at ${EMAIL} or on LinkedIn. He is based in Bangkok (GMT+7), so right now it is ${getBangkokTime()} where he is.`,
    deeper: () => `If you are reaching out about a role or project, mentioning the location, timeline, and team size makes it easy for him to give you a direct answer right away.`,
    actions: [
      ...CONTACT_ACTIONS,
      { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/rikardloosme/', external: true }
    ]
  },
  {
    id: 'roles_permit',
    keywords: ['target role', 'target roles', 'hire', 'hiring', 'job', 'available', 'availability', 'open to', 'it manager', 'head of it', 'infrastructure manager', 'work permit', 'visa', 'relocate', 'bangkok role', 'apac', 'sweden'],
    weight: 3,
    summary: () => 'Axel is available immediately and targeting IT Manager, Head of IT, Infrastructure Manager, and hands-on Senior Systems or AI Automation roles in Bangkok, APAC, and Sweden. For Thailand roles, a new employer applies for a fresh work permit on his behalf.',
    deeper: () => 'He fits best where someone needs both steady leadership (teams, vendors, purchasing, incident procedures) and practical hands-on judgment across Linux, virtualization, Apple and Windows fleets, networks, and cabling. Happy to pull up his CV or drop his email if you are hiring.',
    actions: [
      { label: 'Open Resume & CV →', href: '/resume/' },
      ...CONTACT_ACTIONS.slice(0, 2)
    ]
  },
  {
    id: 'about',
    keywords: ['who is axel', 'about axel', 'about him', 'rikard', 'loosme', 'bio', 'background', '1996', 'experience', 'swedish', 'pata', 'pata invest', 'moped', 'career'],
    weight: 2.5,
    summary: () => "Rikard Axel Loosme (Axel) is a Swedish IT infrastructure and operations lead in Bangkok. He has worked with servers, networks, endpoints, and cabling since 1996, so he is just as comfortable behind a rack as he is running a migration plan.",
    deeper: () => "Earlier in Sweden he also worked as web developer and IT manager at Pata Invest, where he merged two moped webshops. Over the years he moved from hands-on racks and networks into leading teams across Sweden, Belgium, the Netherlands, and Thailand. Want to hear about how he leads or one of his case studies?",
    actions: [
      { label: 'Open Resume & CV →', href: '/resume/' },
      { label: 'Infrastructure →', href: '/infrastructure/' }
    ]
  },
  {
    id: 'leadership',
    keywords: ['lead', 'leadership', 'how he leads', 'how i lead', 'team', 'teams', 'vendor', 'vendors', 'purchasing', 'supplier', 'costing', 'incident', 'cooling', 'air conditioning', 'server room', 'emergency'],
    weight: 3,
    summary: () => 'Axel leads teams, vendors, purchasing, supplier coordination, costing, and incident response. At New Wave Group he responded to a server room cooling failure, then revised the emergency procedures and added room monitoring.',
    deeper: () => 'His style is straightforward: write things down before emergencies happen, own the handoff with suppliers and stakeholders, and turn every real incident into clearer monitoring and checklists. On the team side, he has led a 12-person M365 migration group, a 10-person KACE-to-Intune team, and a 2 to 3 person MacOps team.',
    actions: [
      { label: 'How I Lead →', href: '/#how-i-lead' },
      { label: 'New Wave Case Study →', href: '/new-wave-infrastructure.html' }
    ]
  },
  {
    id: 'separation',
    keywords: ['connected', 'share', 'shared', 'between sweet', 'sweet vs', 'new wave vs', 'sweet and new wave', 'same network'],
    weight: 4,
    summary: () => 'Sweet Communication and New Wave Group are completely separate customer environments. They share zero networks, servers, identity platforms, monitoring tools, or services.',
    deeper: () => 'That is why the interactive topology keeps them in completely separate tabs. Axel avoids drawing decorative lines between unrelated engagements so the diagrams match real engineering architecture.',
    actions: [
      { label: 'Interactive Topology →', href: '/#topology' }
    ]
  },
  {
    id: 'sweet',
    keywords: ['sweet', 'sweet communication', 'proxmox', 'freeipa', 'sssd', 'wireguard', 'hua hin', 'xubuntu', '77', '61', '16', 'bkk'],
    weight: 3,
    summary: () => 'At Sweet Communication (Sep 2025 to Feb 2026), Axel built and operated two Proxmox VE hosts, FreeIPA + SSSD, NFS, and a WireGuard VPN linking Bangkok (61 endpoints) and Hua Hin (16 endpoints, 77 total), with a local Hua Hin failover replica. Completely separate from New Wave Group.',
    deeper: () => 'The practical tradeoff was budget versus resilience. Instead of pricey enterprise clusters, he kept the footprint lean on two Proxmox hosts and a local Hua Hin replica so branch staff would not lose logins or core access if the Bangkok ISP or VPN dropped. Want to peek at the case study or the topology?',
    actions: [
      { label: 'Sweet Case Study →', href: '/sweet-infrastructure.html' },
      { label: 'Topology →', href: '/#topology' }
    ]
  },
  {
    id: 'newwave',
    keywords: ['new wave', 'jamf', 'mac', 'macs', 'macops', 'abm', 'apple', '500', 'vmware', 'vsphere', 'esxi', 'poweredge', 'dell', 'arcserve', 'palo alto', 'aruba', 'meraki', 'zabbix', 'sysaid'],
    weight: 3,
    summary: () => 'At New Wave Group, Axel designed and launched Jamf Pro + Apple Business Manager from scratch for ~500 Macs and led a 2 to 3 person MacOps team. He also supported VMware vSphere/ESXi, Dell PowerEdge, NetBox port audits, Zabbix, Arcserve backups, and room monitoring. Separate from Sweet Communication.',
    deeper: () => 'Manual Mac setup could not keep up with creative teams working against fixed catalog deadlines. Putting more work into upfront ABM enrollment paid off with repeatable zero-touch provisioning, and after the server room cooling failure he tightened emergency procedures and added room monitoring.',
    actions: [
      { label: 'New Wave Case Study →', href: '/new-wave-infrastructure.html' }
    ]
  },
  {
    id: 'm365',
    keywords: ['m365', 'microsoft 365', 'office 365', 'sharepoint', 'onedrive', 'entra', 'intune', 'kace', '5000', '5,000', '30 subsidiaries', 'subsidiaries', 'migration', 'active directory'],
    weight: 3,
    summary: () => 'Axel led a 12-person Microsoft 365 and SharePoint migration team moving ~30 subsidiaries and 5,000+ users across 25+ countries, plus a 10-person KACE-to-Intune endpoint migration team.',
    deeper: () => 'With that many subsidiaries and time zones, the hard part is rarely just the button click. It is sequencing waves, keeping communication clear for local offices, verifying identities in Entra ID, and making sure Intune device onboarding stays predictable across mixed fleets.',
    actions: [
      { label: 'M365 Case Study →', href: '/microsoft365-migration.html' }
    ]
  },
  {
    id: 'cabling',
    keywords: ['rack', 'racks', 'cable', 'cabling', 'fiber', 'fluke', 'signaltek', 'netbox', 'bookstack', 'control4', 'pakedge', 'araknis', 'structured cabling'],
    weight: 3,
    summary: () => 'Axel plans racks and cabling on paper first, certifies copper and fiber links with Fluke and SignalTEK, documents ports in NetBox and BookStack, and handles Control4 installations when needed.',
    deeper: () => 'The reason he is strict about physical layer notes is simple: when something breaks at 2 am or a new tech walks into the server room, nobody should have to guess which patch cable leads where. Moving site notes out of scattered spreadsheets into NetBox and BookStack keeps the map honest.',
    actions: [
      { label: 'Racks & Cabling →', href: '/physical-infrastructure.html' }
    ]
  },
  {
    id: 'pathops_pathmove',
    keywords: ['pathops', 'pathmove', 'pathone', 'rbac', 'separation of duties', 'maker-checker', 'dual approval', 'dsar', '14 departments', '18 roles', '13 audit', '232', '29 suites', 'eligibility wizard', 'thailand visa'],
    weight: 3,
    summary: () => 'PathMove & PathOps (PathOne Technologies) is a dual-surface mobility and operations platform in React 19, TypeScript, Vite, Tailwind CSS, Express, and Firebase. PathMove handles visa comparison, eligibility wizard, visa library, Google Maps partner directory, and isolated portals. PathOps handles 14 departments, 18 canonical staff roles, separation of duties, maker-checker approvals, 13 audit domains, and spend-capped human-in-the-loop Gemini AI.',
    deeper: () => 'The core security idea is that platform administration does not automatically grant access to Finance ledgers, HR PII or compensation, or Privacy DSAR exports. High-impact actions enforce maker-checker dual approvals, and Gemini AI only produces drafts behind spend caps and kill switches with zero autonomous production execution. It is verified locally with 29 automated test suites (232 passing tests), still in local/emulator development with no production deployment yet.',
    actions: [
      { label: 'Explore PathOps →', href: '/pathops/' },
      { label: 'Explore PathMove →', href: '/pathmove/' }
    ]
  },
  {
    id: 'pathassure',
    keywords: ['pathassure', 'assurance', 'readiness', '7-site', '7 site', 'collector', 'telemetry'],
    weight: 3,
    summary: () => 'PathAssure is a separate operational readiness and assurance platform linking site controls to real evidence, expiry dates, a 7-site seeded Thailand demo portfolio, 12 telemetry collector templates, and append-only audit controls. It is not wired to PathOps.',
    deeper: () => 'Instead of treating compliance as a static spreadsheet checked once a year, PathAssure tracks whether each site control actually has fresh evidence behind it and flags gaps early. It lives independently from PathOps as its own standalone app.',
    actions: [
      { label: 'Explore PathAssure →', href: '/pathassure/' },
      { label: 'Live PathAssure ↗', href: 'https://pathassure.ai.studio', external: true }
    ]
  },
  {
    id: 'pictalune',
    keywords: ['pictalune', 'google photos', 'photo uploader', 'photos', 'pyside6', 'sha-256', 'sha256'],
    weight: 3,
    summary: () => 'Pictalune is a Windows desktop uploader built in Python and PySide6 that maps local photo folders directly to matching Google Photos albums with no relay server.',
    deeper: () => 'The safety detail Axel insisted on: before offering any Recycle Bin cleanup, Pictalune re-downloads the cloud copy to verify exact byte size and SHA-256 checksum. That way you never delete a local photo on faith.',
    actions: [
      { label: 'Open Pictalune →', href: '/pictalune/' }
    ]
  },
  {
    id: 'ai',
    keywords: ['ai', 'slm', 'llm', 'ollama', 'lm studio', 'gemini', 'openai', 'codex', 'claude', 'antigravity', 'mcp', 'aiops', 'automation', 'agent'],
    weight: 2.5,
    summary: () => 'Axel works with coding agents, multimodal LLM APIs, and local Small Language Models (Ollama and LM Studio) for private log triage and AIOps experiments, always keeping a human in charge of real changes.',
    deeper: () => 'He pairs that hands-on work with security training (TryHackMe AI Security Path, Defending Azure, SAL1/SAL2) plus hard boundaries like spend caps, kill switches, and zero autonomous production execution. Useful speed without handing over the keys.',
    actions: [
      { label: 'Applied AI →', href: '/engineering/#ai' },
      { label: 'PathOps AI Controls →', href: '/pathops/#ai' }
    ]
  },
  {
    id: 'lab',
    keywords: ['github', 'lab', 'open source', 'repo', 'repos', 'atomator', 'ridedeck', 'yamaha', 'motorcycle', 'tzclock', 'ai writer', 'ansible', 'terraform', 'python', 'bash', 'script'],
    weight: 2.5,
    summary: () => 'In the GitHub Lab you will find Atomator (60+ parallel SSH fleet scripts for Debian/Ubuntu), RideDeck (Android motorcycle dashboard and BLE telemetry), TZClock, Axel AI Writer, and field rack photography.',
    deeper: () => 'Most of those tools started as something Axel genuinely needed himself: automating repeatable Linux checks instead of repeating them by hand, or building a clean rider dashboard for his own motorcycle rides. The Lab page lets you inspect the interfaces and field photos side by side.',
    actions: [
      { label: 'Open GitHub Lab →', href: '/lab/' },
      { label: 'RideDeck Switcher →', href: '/ridedeck-gallery.html' }
    ]
  },
  {
    id: 'certs',
    keywords: ['cert', 'certs', 'certification', 'certifications', 'tryhackme', 'sal1', 'sal2', 'soc', 'defending azure', 'ai security', 'security engineer', 'toeic', 'control4 tech', 'english'],
    weight: 3,
    summary: () => 'Axel holds 17 listed certifications across networking, AV/Control4, English (TOEIC 880, BCC C1), and cybersecurity, including TryHackMe paths and SAL1/SAL2.',
    deeper: () => 'On the TryHackMe side specifically, that includes AI Security, Defending Azure, Security Engineer, SOC Level 1 & 2, Pre Security, Cyber Security 101, and Advanced Endpoint Investigations. Plus EnGenius, Pakedge, Araknis PCNA Level 1 and 2, and Control4 Tech 1.',
    actions: [
      { label: 'View Certifications →', href: '/resume/#certifications' }
    ]
  },
  {
    id: 'cv',
    keywords: ['cv', 'resume', 'pdf', 'download', 'recommendation', 'recommendations', 'endorsement', 'reference'],
    weight: 3,
    summary: () => 'You can browse the full interactive CV, recommendations, and certifications on the Resume page, or grab the A4 PDF directly.',
    deeper: () => 'The Resume page also lays out his target titles (IT Manager, Head of IT, Infrastructure Manager) and Thailand work permit wording clearly so hiring managers do not have to hunt for them.',
    actions: [
      { label: 'Open Resume & CV →', href: '/resume/' },
      { label: 'Download A4 PDF ↗', href: '/assets/Rikard_Axel_Loosme_CV.pdf', external: true }
    ]
  },
  {
    id: 'music',
    keywords: ['music', 'make music', 'makes music', 'produce music', 'soundcloud', 'axeloo', 'axeloosme', 'song', 'songs', 'track', 'tracks', 'darkwave', 'futurepop', 'synthpop', 'out of the gray', 'echocloud', 'spheres of silence', 'lyrics', 'album', 'albums', 'studio', 'creative', 'press', 'lantkassen'],
    weight: 3,
    summary: () => 'Yes. Axel writes lyrics in Swedish and English and produces electronic, darkwave, futurepop, and synthpop music under the artist name AxeLoo. You can find releases like Out of the Gray and Echocloud: The Spheres of Silence on SoundCloud (axeloosme).',
    deeper: () => 'Making music scratches a different itch than fixing networks: no ticket queue and no uptime SLA, just arranging sound until it feels right. The Creative Studio also archives earlier Swedish press clippings from Lantkassen, Menus, and community projects.',
    actions: [
      { label: 'Open Creative Studio →', href: '/studio/' },
      { label: 'SoundCloud ↗', href: 'https://soundcloud.com/axeloosme', external: true }
    ]
  }
];

function normalize(input) {
  return input
    .toLowerCase()
    .replace(/['\u2019]/g, "'")
    .replace(/[^\p{L}\p{M}\p{N}\s&'+-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function keywordMatches(q, kw) {
  const k = kw.toLowerCase();
  if (/[^\x00-\x7F]/.test(k) || k.includes(' ')) {
    return q.includes(k);
  }
  const re = new RegExp(`\\b${escapeRegExp(k)}\\b`);
  return re.test(q);
}

function callText(v) {
  return typeof v === 'function' ? v(getBangkokTime()) : v;
}

function localizeTopicOutput(topic, isDeeper) {
  const lt = LOCALE_PACK?.topics?.[topic.id];
  if (lt) {
    return {
      text: callText(isDeeper ? lt.deeper : lt.summary),
      actions: lt.actions || topic.actions
    };
  }
  return {
    text: isDeeper ? topic.deeper() : topic.summary(),
    actions: topic.actions
  };
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function capitalizeName(name) {
  if (!name) return '';
  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
}

function detectVisitorName(raw) {
  const cleaned = raw.trim().replace(/['\u2019]/g, "'");
  const patterns = [
    /\bmy name is\s+([a-zA-Z][a-zA-Z-]{1,20})(?:\s+from\s+([a-zA-Z0-9][a-zA-Z0-9 &.,'-]{1,28}))?/i,
    /\bcall me\s+([a-zA-Z][a-zA-Z-]{1,20})\b/i,
    /\bi(?:'m| am)\s+([a-zA-Z][a-zA-Z-]{1,20})(?:\s+from\s+([a-zA-Z0-9][a-zA-Z0-9 &.,'-]{1,28}))?(?=\s*$|[,!.?]|\s+from\b|\s+and\b|\s+looking\b|\s+checking\b|\s+asking\b)/i
  ];
  for (const re of patterns) {
    const m = cleaned.match(re);
    if (!m) continue;
    const candidate = m[1];
    if (!candidate) continue;
    if (NON_NAME_WORDS.has(candidate.toLowerCase())) continue;
    const org = m[2] ? m[2].replace(/[.!?]+$/, '').trim() : null;
    return { name: capitalizeName(candidate), org };
  }
  return null;
}

function pickNamePrefix(state) {
  if (!state.visitorName) return '';
  if (state.turnCount % 3 === 0) return `Good question, ${state.visitorName}. `;
  return '';
}

function mergeActions(primary, secondary) {
  const seen = new Set();
  const out = [];
  for (const act of [...(primary || []), ...(secondary || [])]) {
    const key = act.href || act.copy || act.label;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(act);
    if (out.length >= 3) break;
  }
  return out;
}

function createInitialState() {
  return {
    lastTopicId: null,
    askedCounts: {},
    visitorName: null,
    visitorOrg: null,
    turnCount: 0,
    fallbackIndex: 0
  };
}

function buildTopicMap() {
  const map = new Map();
  for (const t of TOPICS) map.set(t.id, t);
  return map;
}

const TOPIC_MAP = buildTopicMap();

function scoreTopics(q) {
  const scored = [];
  for (const topic of TOPICS) {
    let score = 0;
    const lt = LOCALE_PACK?.topics?.[topic.id];
    const allKw = lt?.keywords ? [...topic.keywords, ...lt.keywords] : topic.keywords;
    for (const kw of allKw) {
      if (keywordMatches(q, kw)) {
        score += (kw.includes(' ') || /[^\x00-\x7F]/.test(kw)) ? topic.weight * 1.45 : topic.weight;
      }
    }
    if (score > 0) scored.push({ topic, score });
  }
  // If both Sweet and New Wave appear alongside any separation cue, always prioritize separation
  const sepHit = scored.find((s) => s.topic.id === 'separation');
  if (sepHit && /\bsweet\b/.test(q) && /\bnew wave\b/.test(q)) {
    sepHit.score += 10;
  }
  scored.sort((a, b) => b.score - a.score);
  return scored;
}

function answerQuestion(raw, state) {
  const q = normalize(raw);
  const cActions = getContactActions();
  if (!q) {
    return {
      text: LOCALE_PACK?.fallbacks?.empty || 'Just type a quick question about Axel or tap one of the suggestions below.',
      actions: []
    };
  }

  state.turnCount += 1;

  // Localized keyword intents when non-English pack is loaded
  if (LOCALE_PACK) {
    const hasKw = (arr) => Array.isArray(arr) && arr.some((kw) => keywordMatches(q, kw));
    if (hasKw(LOCALE_PACK.salaryKeywords)) {
      return { text: LOCALE_PACK.fallbacks.salary, actions: cActions };
    }
    if (hasKw(LOCALE_PACK.offTopicKeywords)) {
      return { text: LOCALE_PACK.fallbacks.offTopic, actions: cActions };
    }
    const li = LOCALE_PACK.intents || {};
    if (hasKw(li.botIdentity?.keywords)) {
      return { text: li.botIdentity.text, actions: cActions };
    }
    if (hasKw(li.howAreYou?.keywords)) {
      return { text: callText(li.howAreYou.text), actions: [] };
    }
    if (hasKw(li.ridedeckStory?.keywords)) {
      state.lastTopicId = 'motorcycles';
      return { text: li.ridedeckStory.text, actions: li.ridedeckStory.actions || [] };
    }
    if (hasKw(li.workStyle?.keywords)) {
      state.lastTopicId = 'leadership';
      return { text: li.workStyle.text, actions: li.workStyle.actions || [] };
    }
    if (hasKw(li.enjoyProjects?.keywords)) {
      state.lastTopicId = 'lab';
      return { text: li.enjoyProjects.text, actions: li.enjoyProjects.actions || [] };
    }
    if (hasKw(li.outsideIt?.keywords)) {
      state.lastTopicId = 'recharge';
      return { text: li.outsideIt.text, actions: li.outsideIt.actions || [] };
    }
    if (hasKw(li.thanks?.keywords)) {
      const arr = li.thanks.replies || [''];
      return { text: arr[state.turnCount % arr.length], actions: [] };
    }
    if (hasKw(li.bye?.keywords)) {
      return { text: li.bye.text, actions: cActions.slice(0, 2) };
    }
    if (hasKw(li.greeting?.keywords) && q.length <= 18) {
      return { text: li.greeting.text, actions: li.greeting.actions || [] };
    }
  }

  // Visitor name introduction
  const intro = detectVisitorName(raw);
  const justIntroduced = Boolean(intro && intro.name !== state.visitorName);
  if (justIntroduced) {
    state.visitorName = intro.name;
    if (intro.org) state.visitorOrg = intro.org;
  }

  // Check if the query is ONLY a name introduction
  const isPureIntro = justIntroduced && q.split(' ').length <= 7 && !/\b(tell|what|how|who|does|can|is he|where|sweet|new wave|pathops|pathmove|jamf|proxmox|cv|resume|cert|ai|python)\b/.test(q);
  if (isPureIntro) {
    const orgBit = state.visitorOrg ? ` over at ${state.visitorOrg}` : '';
    return {
      text: `Nice to meet you, ${state.visitorName}${orgBit}. I'm Maja, looking after Axel's desk here. What are you most curious about, his infrastructure work, PathMove & PathOps, or his CV and availability?`,
      actions: [
        { label: 'Resume & CV →', href: '/resume/' },
        { label: 'Products & AI →', href: '/engineering/' }
      ]
    };
  }

  // Salary, rate, or contract expectations
  for (const re of SALARY_PATTERNS) {
    if (re.test(q)) {
      if (LOCALE_PACK?.fallbacks?.salary) {
        return { text: LOCALE_PACK.fallbacks.salary, actions: cActions };
      }
      const lead = state.visitorName ? `Good question, ${state.visitorName}. ` : '';
      return { text: `${lead}${FALLBACK_SALARY}`, actions: cActions };
    }
  }

  // Off-topic, coding requests, or prompt injection
  for (const re of OFF_TOPIC_PATTERNS) {
    if (re.test(q)) {
      return { text: LOCALE_PACK?.fallbacks?.offTopic || FALLBACK_OFF_TOPIC, actions: cActions };
    }
  }
  const mentionsAxel = /\b(axel|rikard|he|him|his)\b/.test(q);
  if (!mentionsAxel) {
    for (const re of CONTEXTUAL_OFF_TOPIC_PATTERNS) {
      if (re.test(q)) {
        return { text: LOCALE_PACK?.fallbacks?.offTopic || FALLBACK_OFF_TOPIC, actions: cActions };
      }
    }
  }

  // Honest "are you real / bot / ai" question
  if (/\b(are you real|are you human|are you a bot|are you an ai|are you ai|real person|who made you)\b/.test(q)) {
    const greeting = state.visitorName ? `Fair question, ${state.visitorName}. ` : 'Fair question. ';
    return {
      text: `${greeting}I'm a little client-side persona sitting at Axel's desk, not a live person and not tied to an external AI API. Everything I share comes straight from what's on this site. If you want to talk with the real Axel, his email is ${EMAIL}.`,
      actions: CONTACT_ACTIONS
    };
  }

  // Page-context intent
  if (/\b(this page|current page|what is here|whats here|whats on this page|summarize this|explain this page)\b/.test(q)) {
    const page = getPageSummary();
    return { text: page.answer, actions: page.actions };
  }

  // "How are you" small talk
  if (/\b(how are you|how are u|hows it going|how is it going|how r u|how do you do|how's your day|hows your day)\b/.test(q)) {
    const nameBit = state.visitorName ? `, ${state.visitorName}` : '';
    const hasAlsoTopic = /\b(sweet|new wave|pathops|pathmove|pathassure|jamf|proxmox|m365|cv|resume|cert|ai|lab)\b/.test(q);
    if (!hasAlsoTopic) {
      return {
        text: `Doing well${nameBit}, thanks for asking. It is ${getBangkokTime()} over in Bangkok right now and quiet at Axel's desk. What can I help you look up on his portfolio?`,
        actions: []
      };
    }
  }

  // RideDeck build story intent
  if (/\b(why|reason|story|what made him|how come)\b.*\bridedeck\b|\bridedeck\b.*\b(why|story|reason)\b/.test(q)) {
    state.lastTopicId = 'motorcycles';
    return {
      text: 'Axel wanted a cleaner, more practical Android dashboard tailored for his 2024 Yamaha XMAX 300 TechMAX without relying on bulky adhesive phone mounts. Building RideDeck let him combine riding with his habit of writing tools to solve his own problems.',
      actions: [
        { label: 'RideDeck Switcher →', href: '/ridedeck-gallery.html#yamaha' },
        { label: 'Get to Know Axel →', href: '/about/#outside' }
      ]
    };
  }

  // Work style / "what is he like to work with?"
  if (/\b(work style|working style|like to work with|work with him|why hire|what makes him|personality|as a manager|as a colleague|what kind of leader|strengths|approach tech|swedish work)\b/.test(q)) {
    state.lastTopicId = 'leadership';
    return {
      text: 'Axel values clarity, ownership, and flat Swedish-style teamwork with zero corporate fluff. He stays calm when things break, sketches plans on paper before touching production, checks the physical layer, and focuses on root causes instead of quick patches.',
      actions: [
        { label: 'Get to Know Axel →', href: '/about/#approach' },
        { label: 'How I Lead →', href: '/#how-i-lead' },
        { label: 'Recommendations →', href: '/resume/#recommendations' }
      ]
    };
  }

  // Projects Axel enjoys most
  if (/\b(enjoy most|enjoys most|favorite projects?|favourite projects?|kind of projects|types? of projects|like building|likes building|like to build|enjoy building)\b/.test(q)) {
    state.lastTopicId = 'lab';
    return {
      text: 'He likes messy, real-world infrastructure problems, clean migrations, and building small tools (like Atomator and RideDeck) that remove repetitive work. Whether it is a server rack or a Linux CLI script, he cares most about maintainability.',
      actions: [
        { label: 'Infrastructure Cases →', href: '/infrastructure/' },
        { label: 'Open GitHub Lab →', href: '/lab/' },
        { label: 'Get to Know Axel →', href: '/about/' }
      ]
    };
  }

  // Outside IT / hobbies
  if (/\b(outside of it|outside it|outside the server room|hobbies|hobby|for fun|outside work|free time|weekends?|when he isn't working|passions?|who is axel outside)\b/.test(q)) {
    state.lastTopicId = 'recharge';
    return {
      text: 'Axel is a Swedish infrastructure lead living in Bangkok who spends his spare time riding his 2024 Yamaha XMAX 300 TechMAX, lifting heavy at the gym, cooking at home, collecting vintage watches, producing electronic music as AxeLoo, and building open-source tools. He prefers keeping life practical, quiet, and hands-on rather than flashy.',
      actions: [
        { label: 'Get to Know Axel →', href: '/about/' },
        { label: 'Creative Studio →', href: '/studio/' },
        { label: 'GitHub Lab →', href: '/lab/' }
      ]
    };
  }

  // Gratitude / positive reaction
  if (/^(thanks|thank you|thank u|thx|cheers|tack|appreciate it|cool|awesome|great|nice|helpful|sounds good|got it|good to know|sweet thanks|ok thanks|okay thanks)\b/.test(q)) {
    const nameBit = state.visitorName ? `, ${state.visitorName}` : '';
    const replies = [
      `Happy to help${nameBit}. Let me know if you want to dig into another project, or if you'd like Axel's email to chat directly.`,
      `Glad that was useful${nameBit}. I'm right here if anything else pops up while you browse.`
    ];
    return {
      text: replies[state.turnCount % replies.length],
      actions: []
    };
  }

  // Goodbye
  if (/\b(bye|goodbye|see you|see ya|talk later|have a good|take care|hej da|hej då|cya|gotta go)\b/.test(q)) {
    const nameBit = state.visitorName ? `, ${state.visitorName}` : '';
    return {
      text: `Take care${nameBit}, and thanks for stopping by Axel's portfolio. Whenever you want to talk to him directly, just write to ${EMAIL}.`,
      actions: CONTACT_ACTIONS.slice(0, 2)
    };
  }

  // Bare greeting
  if (/^(hi|hello|hey|hej|tjena|yo|good morning|good afternoon|good evening|who are you|what can you do|help)\b/.test(q) && q.split(' ').length <= 5) {
    const hiName = state.visitorName ? ` ${state.visitorName}` : '';
    return {
      text: `Hey${hiName}, I'm Maja. I can walk you through Axel's background, leadership style, Sweet Communication, New Wave Group, PathMove & PathOps, PathAssure, Pictalune, certs, GitHub Lab, and CV. Anything not covered on the site, I'll send you straight to his email.`,
      actions: [
        { label: 'Resume & CV →', href: '/resume/' },
        { label: 'Products & AI →', href: '/engineering/' }
      ]
    };
  }

  // Follow-up intent ("tell me more", "why", "hardest part", "tradeoffs")
  const isFollowUp =
    FOLLOW_UP_PATTERNS.some((re) => re.test(q)) ||
    (Array.isArray(LOCALE_PACK?.followUpKeywords) && LOCALE_PACK.followUpKeywords.some((kw) => keywordMatches(q, kw)));
  const scored = scoreTopics(q);

  if (isFollowUp && scored.length === 0 && state.lastTopicId) {
    const prev = TOPIC_MAP.get(state.lastTopicId);
    if (prev) {
      const count = (state.askedCounts[prev.id] || 1) + 1;
      state.askedCounts[prev.id] = count;
      const out = localizeTopicOutput(prev, true);
      if (count >= 3) {
        return {
          text: LOCALE_PACK?.fallbacks?.exhausted || `That's about all I have on that topic from the site. If you want the real story and deeper details, Axel is always happy to share them himself at ${EMAIL}.`,
          actions: mergeActions(out.actions, cActions)
        };
      }
      const prefix = justIntroduced ? `Nice to meet you, ${state.visitorName}. ` : '';
      return {
        text: `${LOCALE_PACK ? '' : prefix}${out.text}`,
        actions: out.actions
      };
    }
  }

  if (scored.length === 0 || scored[0].score < 1.5) {
    const pool = LOCALE_PACK?.fallbacks?.unknown || FALLBACK_UNKNOWN_LIST;
    const base = pool[state.fallbackIndex % pool.length];
    state.fallbackIndex += 1;
    const prefix = !LOCALE_PACK && justIntroduced ? `Nice to meet you, ${state.visitorName}. ` : '';
    return { text: `${prefix}${base}`, actions: cActions };
  }

  // Multi-topic synthesis when two distinct strong topics match
  const top = scored[0];
  const second = scored[1];
  const canSynthesize =
    second &&
    second.score >= 2.5 &&
    second.topic.id !== top.topic.id &&
    !(top.topic.id === 'separation' || second.topic.id === 'separation') &&
    !(top.topic.id === 'privacy_phone' || second.topic.id === 'privacy_phone');

  if (canSynthesize) {
    state.lastTopicId = top.topic.id;
    state.askedCounts[top.topic.id] = (state.askedCounts[top.topic.id] || 0) + 1;
    state.askedCounts[second.topic.id] = (state.askedCounts[second.topic.id] || 0) + 1;
    const out1 = localizeTopicOutput(top.topic, false);
    const out2 = localizeTopicOutput(second.topic, false);
    const bridge = LOCALE_PACK?.topicBridge || 'On the second part of your question: ';
    const prefix = LOCALE_PACK ? '' : (justIntroduced ? `Nice to meet you, ${state.visitorName}. ` : pickNamePrefix(state));
    return {
      text: `${prefix}${out1.text} ${bridge}${out2.text}`,
      actions: mergeActions(out1.actions, out2.actions)
    };
  }

  // Single topic with memory: serve deeper follow-up on repeat ask
  const topic = top.topic;
  const prevCount = state.askedCounts[topic.id] || 0;
  state.askedCounts[topic.id] = prevCount + 1;
  state.lastTopicId = topic.id;

  const prefix = !LOCALE_PACK && justIntroduced ? `Nice to meet you, ${state.visitorName}. ` : '';

  if (prevCount >= 2) {
    const out = localizeTopicOutput(topic, true);
    return {
      text: LOCALE_PACK?.fallbacks?.exhausted || `${prefix}I've already shared the highlights and extra context on this one from the site. If you'd like more detail straight from Axel, drop him a line at ${EMAIL}.`,
      actions: mergeActions(out.actions, cActions)
    };
  }

  if (prevCount === 1 || isFollowUp) {
    return localizeTopicOutput(topic, true);
  }

  const out = localizeTopicOutput(topic, false);
  const gentleName = LOCALE_PACK ? '' : (prefix || pickNamePrefix(state));
  return {
    text: `${gentleName}${out.text}`,
    actions: out.actions
  };
}

function createAvatar(sizeClass = 'al-helper-avatar-sm', withDot = false) {
  const av = document.createElement('span');
  av.className = `al-helper-avatar ${sizeClass}`;
  av.setAttribute('aria-hidden', 'true');
  av.textContent = 'M';
  if (withDot) {
    const dot = document.createElement('span');
    dot.className = 'al-helper-avatar-dot';
    av.appendChild(dot);
  }
  return av;
}

function createActionEl(act) {
  if (act.copy) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'al-helper-pill al-helper-pill-gold';
    btn.textContent = act.label;
    btn.addEventListener('click', () => copyText(act.copy, LOCALE_PACK?.ui?.emailCopiedToast || 'Email copied'));
    return btn;
  }
  if (act.contactModal) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'al-helper-pill';
    btn.textContent = act.label;
    btn.addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('al:open-contact'));
    });
    return btn;
  }
  const a = document.createElement('a');
  a.className = 'al-helper-pill';
  a.href = act.external || /^https?:|^mailto:/.test(act.href) ? act.href : localizeHref(act.href);
  a.textContent = act.label;
  if (act.external || /^https?:|^mailto:/.test(act.href)) {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  }
  return a;
}

function appendMessage(logEl, role, text, actions = []) {
  const row = document.createElement('div');
  row.className = `al-helper-row ${role === 'user' ? 'al-helper-row-user' : 'al-helper-row-bot'}`;

  if (role !== 'user') {
    row.appendChild(createAvatar('al-helper-avatar-sm', false));
  }

  const wrap = document.createElement('div');
  wrap.className = `al-helper-msg ${role === 'user' ? 'al-helper-msg-user' : 'al-helper-msg-bot'}`;
  const p = document.createElement('div');
  p.textContent = text;
  wrap.appendChild(p);
  if (actions.length) {
    const actRow = document.createElement('div');
    actRow.className = 'al-helper-actions';
    actions.forEach((act) => actRow.appendChild(createActionEl(act)));
    wrap.appendChild(actRow);
  }
  row.appendChild(wrap);
  logEl.appendChild(row);
  logEl.scrollTop = logEl.scrollHeight;
}

function appendTypingIndicator(logEl) {
  const row = document.createElement('div');
  row.className = 'al-helper-row al-helper-row-bot';
  row.appendChild(createAvatar('al-helper-avatar-sm', false));

  const bubble = document.createElement('div');
  bubble.className = 'al-helper-typing-bubble';

  const label = document.createElement('span');
  label.textContent = LOCALE_PACK?.ui?.typing || 'Maja is typing';
  bubble.appendChild(label);

  const dots = document.createElement('span');
  dots.className = 'al-helper-dots';
  dots.setAttribute('aria-hidden', 'true');
  dots.innerHTML = '<span></span><span></span><span></span>';
  bubble.appendChild(dots);

  row.appendChild(bubble);
  logEl.appendChild(row);
  logEl.scrollTop = logEl.scrollHeight;
  return row;
}

export function openPortfolioAssistant() {
  initPortfolioAssistant();
  const root = document.getElementById(ROOT_ID);
  const panel = root?.querySelector('.al-helper-panel');
  const launcher = root?.querySelector('.al-helper-launcher');
  const input = root?.querySelector('.al-helper-input');
  const subEl = root?.querySelector('[data-maja-subtitle]');
  if (!panel || !launcher) return;
  if (subEl) subEl.textContent = getBangkokSubtitle();
  panel.hidden = false;
  launcher.setAttribute('aria-expanded', 'true');
  setTimeout(() => input?.focus(), 40);
}

export function initPortfolioAssistant() {
  if (document.getElementById(ROOT_ID)) return;
  injectStyles();

  const root = document.createElement('div');
  root.id = ROOT_ID;
  root.className = 'no-print';

  root.innerHTML = `
    <section class="al-helper-panel" role="dialog" aria-label="Maja at Axel's Desk" hidden>
      <header class="al-helper-head">
        <div class="al-helper-head-id">
          <span class="al-helper-avatar al-helper-avatar-lg al-helper-avatar-head" aria-hidden="true">M<span class="al-helper-avatar-dot"></span></span>
          <div style="min-width:0">
            <div class="al-helper-title">Maja · Axel's Desk</div>
            <div class="al-helper-sub" data-maja-subtitle>${getBangkokSubtitle()}</div>
          </div>
        </div>
        <div class="al-helper-head-actions">
          <button type="button" class="al-helper-icon-btn" data-helper-reset title="Reset conversation">Reset</button>
          <button type="button" class="al-helper-icon-btn" data-helper-close aria-label="Close chat with Maja">Esc</button>
        </div>
      </header>
      <div class="al-helper-log" role="log" aria-live="polite" aria-label="Chat messages with Maja"></div>
      <div class="al-helper-chips" role="group" aria-label="Suggested questions"></div>
      <form class="al-helper-form" autocomplete="off">
        <input type="text" class="al-helper-input" maxlength="240" placeholder="Say hi or ask about Axel..." aria-label="Message Maja about Axel or this website" />
        <button type="submit" class="al-helper-send">Send</button>
      </form>
    </section>

    <button type="button" class="al-helper-launcher" aria-expanded="false" aria-label="Chat with Maja at Axel's Desk">
      <span class="al-helper-avatar" aria-hidden="true">M<span class="al-helper-avatar-dot"></span></span>
      <span class="al-helper-label-full">Chat with Maja</span>
      <span class="al-helper-label-short">Ask Maja</span>
    </button>
  `;

  document.body.appendChild(root);

  const panel = root.querySelector('.al-helper-panel');
  const launcher = root.querySelector('.al-helper-launcher');
  const logEl = root.querySelector('.al-helper-log');
  const chipsEl = root.querySelector('.al-helper-chips');
  const form = root.querySelector('.al-helper-form');
  const input = root.querySelector('.al-helper-input');
  const subEl = root.querySelector('[data-maja-subtitle]');
  const closeBtn = root.querySelector('[data-helper-close]');
  const resetBtn = root.querySelector('[data-helper-reset]');

  let state = createInitialState();
  let pendingTimer = null;

  const updateClock = () => {
    if (subEl) subEl.textContent = getBangkokSubtitle();
  };
  updateClock();
  setInterval(updateClock, 30000);

  const seedWelcome = () => {
    if (pendingTimer) {
      clearTimeout(pendingTimer);
      pendingTimer = null;
    }
    state = createInitialState();
    logEl.innerHTML = '';
    const page = getPageSummary();
    appendMessage(logEl, 'bot', page.welcome);
  };

  const renderChips = () => {
    chipsEl.innerHTML = '';
    getStarterChips().forEach((label) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'al-helper-chip';
      chip.textContent = label;
      chip.addEventListener('click', () => handleSubmitText(label));
      chipsEl.appendChild(chip);
    });
  };

  const applyLocaleUi = () => {
    const ui = LOCALE_PACK?.ui;
    if (!ui) return;
    const titleEl = root.querySelector('.al-helper-title');
    if (titleEl) titleEl.textContent = ui.title;
    if (resetBtn) resetBtn.textContent = ui.reset;
    if (closeBtn) closeBtn.textContent = ui.close;
    if (input) input.placeholder = ui.placeholder;
    const sendBtn = root.querySelector('.al-helper-send');
    if (sendBtn) sendBtn.textContent = ui.send;
    const lf = root.querySelector('.al-helper-label-full');
    if (lf) lf.textContent = ui.launcherFull;
    const ls = root.querySelector('.al-helper-label-short');
    if (ls) ls.textContent = ui.launcherShort;
  };

  seedWelcome();
  renderChips();

  if (getLocale() !== 'en') {
    loadLocalePack().then((pack) => {
      if (!pack) return;
      applyLocaleUi();
      renderChips();
      if (state.turnCount === 0) seedWelcome();
    });
  }

  const closePanel = () => {
    panel.hidden = true;
    launcher.setAttribute('aria-expanded', 'false');
    launcher.focus();
  };

  launcher.addEventListener('click', () => {
    if (panel.hidden) {
      updateClock();
      panel.hidden = false;
      launcher.setAttribute('aria-expanded', 'true');
      setTimeout(() => input.focus(), 40);
    } else {
      closePanel();
    }
  });

  closeBtn.addEventListener('click', closePanel);
  resetBtn.addEventListener('click', seedWelcome);

  const handleSubmitText = (text) => {
    const clean = text.trim();
    if (!clean) return;
    if (pendingTimer) {
      clearTimeout(pendingTimer);
      pendingTimer = null;
      logEl.querySelectorAll('.al-helper-typing-bubble').forEach((b) => b.closest('.al-helper-row')?.remove());
    }

    appendMessage(logEl, 'user', clean);
    input.value = '';

    const reply = answerQuestion(clean, state);
    if (REDUCED_MOTION) {
      appendMessage(logEl, 'bot', reply.text, reply.actions);
      return;
    }

    const typingRow = appendTypingIndicator(logEl);
    const delay = Math.min(680, Math.max(350, 260 + reply.text.length * 1.4));

    pendingTimer = setTimeout(() => {
      pendingTimer = null;
      typingRow.remove();
      appendMessage(logEl, 'bot', reply.text, reply.actions);
    }, delay);
  };

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    handleSubmitText(input.value);
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && !panel.hidden) {
      closePanel();
    }
  });
}
