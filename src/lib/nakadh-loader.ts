/**
 * NAKADH LOADER SYSTEM — Vanilla JS Engine
 * Ported from the reference HTML design. Direct DOM manipulation for instant overlays.
 *
 * API:
 *   NakadhLoader.splash.init(readyPromise)   → splash until ready (once per session)
 *   NakadhLoader.splash.replay()             → force replay the splash
 *   NakadhLoader.fullscreen.show(msg)/hide() → full-screen loader (ref-counted, locks scroll)
 *   NakadhLoader.page.show(msg)/hide()       → route-transition loader + top bar
 *   NakadhLoader.inline.on(el)/off(el)       → ₹ loader inside a button
 *   NakadhLoader.inline.cover(el, promise)   → overlay loader on a card/table
 *   NakadhLoader.wrap(promise, opts)          → loader around any promise
 */

let uid = 0;

const cfg = {
  minSplashMs: 3400,
  showDelayMs: 120,
  minShowMs: 350,
  messages: {
    splash: 'Preparing your experience',
    default: 'Please wait...',
    submit: 'Processing your request...',
  } as Record<string, string>,
};

/* ─── Helpers ─── */

function $(html: string): HTMLElement {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstChild as HTMLElement;
}

function rm(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function msgFor(k?: string): string {
  return (k && cfg.messages[k]) || k || cfg.messages.default;
}

/* ─── SVG Markup Generators ─── */

function RUPEE(cls: string[]): string {
  return `
    <path class="${cls[0]}" pathLength="1" d="M20 20H80"/>
    <path class="${cls[1]}" pathLength="1" d="M20 40H80"/>
    <path class="${cls[2]}" pathLength="1" d="M20 20H46C74 20 74 60 40 60H20"/>
    <path class="${cls[3]}" pathLength="1" d="M32 60L72 108"/>`;
}

/** Animated ₹ loader SVG.  size: nk-lg | nk-md | nk-sm.  splash adds stroke-draw intro.  darkTone renders dark navy strokes for light buttons. */
function markup(size = 'nk-md', splash = false, darkTone = false): string {
  const id = 'nk' + (++uid);
  const isSm = size === 'nk-sm';
  const c = splash
    ? ['nk-draw nk-d1', 'nk-draw nk-d2', 'nk-draw nk-d3', 'nk-draw nk-d4']
    : ['', '', '', ''];
  const c1 = darkTone ? '#06172d' : '#FFFFFF';
  const c2 = darkTone ? '#0b2545' : '#E8EBEF';
  const c3 = darkTone ? '#183653' : '#C5CBD3';
  const ringTrack = darkTone ? '#06172d' : '#C5CBD3';
  const shadow = darkTone ? 'none' : 'drop-shadow(0 2px 4px rgba(0,0,0,.55))';
  const rupeeStroke = isSm ? 16 : 11;
  const ringStroke = splash ? 2 : isSm ? 12 : 4.5;
  const trackStroke = isSm ? 8 : 2;
  const rings = splash
    ? `<g transform="rotate(-90 120 120)" fill="none" stroke="url(#${id}s)" stroke-linecap="round">
        <circle class="nk-rr nk-r1" pathLength="1" cx="120" cy="120" r="100" stroke-width="1.4"/>
        <circle class="nk-rr nk-r2" pathLength="1" cx="120" cy="120" r="88" stroke-width="1" opacity=".7"/>
        <circle class="nk-rr nk-r3" pathLength="1" cx="120" cy="120" r="76" stroke-width=".8" opacity=".5"/></g>`
    : `<circle cx="120" cy="120" r="100" fill="none" stroke="${ringTrack}" stroke-opacity="${isSm ? '.35' : '.25'}" stroke-width="${trackStroke}"/>`;
  return `<svg class="nk-svg ${size}" viewBox="0 0 240 240" role="img" aria-hidden="true" style="${darkTone ? 'filter:none' : ''}">
    <defs>
      <linearGradient id="${id}s" gradientUnits="userSpaceOnUse" x1="60" y1="40" x2="180" y2="200"><stop offset="0" stop-color="${c1}"/><stop offset=".5" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></linearGradient>
      <linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".22" stop-color="#fff"/><stop offset=".78" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <mask id="${id}w" maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="240"><g transform="rotate(45 120 120)"><rect class="nk-band" x="20" y="-120" width="200" height="480" fill="url(#${id}g)"/></g></mask>
      <mask id="${id}m"><g transform="translate(78 62) scale(.84)" fill="none" stroke="#fff" stroke-width="${rupeeStroke}" stroke-linecap="round" stroke-linejoin="round">${RUPEE(['', '', '', ''])}</g></mask>
    </defs>
    ${rings}
    <g class="nk-ring"><circle cx="120" cy="120" r="${splash ? 112 : 100}" fill="none" stroke="url(#${id}s)" stroke-width="${ringStroke}" stroke-linecap="round" stroke-dasharray="${splash ? '150 560' : '210 420'}"/></g>
    <g class="${splash || isSm ? '' : 'nk-sym'}" ${isSm ? '' : `mask="url(#${id}w)"`} style="filter:${shadow}">
      <g transform="translate(78 62) scale(.84)" fill="none" stroke="url(#${id}s)" stroke-width="${rupeeStroke}" stroke-linecap="round" stroke-linejoin="round">${RUPEE(c)}</g>
      <g mask="url(#${id}m)"><rect class="nk-shine" x="40" y="50" width="46" height="150" fill="url(#${id}h)" transform="skewX(-18)" opacity=".9"/></g>
    </g></svg>`;
}

/** Full animated emblem for the splash (1254×1254 coordinate space). */
function splashMarkup(): string {
  const id = 'nks' + (++uid);
  const F = 'font-family="Arial Black,Helvetica Neue,Arial,sans-serif" font-weight="900" font-size="196" x="165" y="703" textLength="935" lengthAdjust="spacingAndGlyphs"';
  const BAR1 = 'M462 382H805L766 436H462Z';
  const BAR2 = 'M474 489H805L771 525H474Z';
  const HOOK = 'M668 437H726C732 522 690 566 604 601C650 562 666 522 668 437Z';
  const LEG = 'M598 718H690L780 858H690Z';

  const ring = (r: number, w: number, o: number, c: string) =>
    `<circle class="nk-rr ${c}" pathLength="1" cx="627" cy="627" r="${r}" stroke-width="${w}" opacity="${o}"/>`;

  return `<svg class="nk-svg nk-xl nk-splash-svg" viewBox="0 0 1254 1254" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="${id}s" gradientUnits="userSpaceOnUse" x1="200" y1="300" x2="1050" y2="900"><stop offset="0" stop-color="#F5F6F8"/><stop offset=".55" stop-color="#DCE1E8"/><stop offset="1" stop-color="#929EAE"/></linearGradient>
      <linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <clipPath id="${id}t"><rect class="nk-wipe" x="150" y="540" width="970" height="190"/></clipPath>
      <clipPath id="${id}k"><rect class="nk-wipey" style="animation-delay:calc(900ms/var(--nk-speed))" x="590" y="430" width="150" height="190"/></clipPath>
      <clipPath id="${id}l"><rect class="nk-wipey" style="animation-delay:calc(1500ms/var(--nk-speed))" x="580" y="710" width="220" height="160"/></clipPath>
      <mask id="${id}m"><g fill="#fff" stroke="#fff" stroke-width="14"><path d="${BAR1}" fill="none"/><path d="${BAR2}" fill="none"/><path d="${HOOK}" stroke="none"/><path d="${LEG}" stroke="none"/><text ${F} stroke="none">NAKADH</text></g></mask>
    </defs>
    <g transform="rotate(-90 627 627)" fill="none" stroke="url(#${id}s)">
      ${ring(595, 26, 1, 'nk-r1')}${ring(545, 15, 0.9, 'nk-r2')}${ring(432, 2.6, 0.6, 'nk-r3')}${ring(411, 2.2, 0.5, 'nk-r2')}${ring(390, 2.2, 0.42, 'nk-r3')}${ring(369, 2, 0.36, 'nk-r1')}${ring(348, 2, 0.3, 'nk-r2')}
    </g>
    <g class="nk-late"><circle cx="627" cy="627" r="570" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="330 3250" opacity=".9"/></g>
    <g style="filter:drop-shadow(0 8px 8px rgba(0,0,0,.55))">
      <g fill="none" stroke="url(#${id}s)" stroke-width="14" stroke-linejoin="miter">
        <path class="nk-draw nk-d1" pathLength="1" d="${BAR1}"/><path class="nk-draw nk-d2" pathLength="1" d="${BAR2}"/></g>
      <g fill="url(#${id}s)"><g clip-path="url(#${id}k)"><path d="${HOOK}"/></g><g clip-path="url(#${id}l)"><path d="${LEG}"/></g></g>
      <g clip-path="url(#${id}t)"><text ${F} fill="url(#${id}s)">NAKADH</text></g>
      <g class="nk-shine-g" mask="url(#${id}m)"><rect class="nk-shine" x="150" y="360" width="180" height="520" fill="url(#${id}h)" transform="skewX(-18)" opacity=".8"/></g>
    </g></svg>`;
}

/* ─── Root Element ─── */

let rootEl: HTMLDivElement | null = null;

function getRoot(): HTMLDivElement {
  if (rootEl && rootEl.isConnected) return rootEl;
  rootEl = document.getElementById('nk-root') as HTMLDivElement;
  if (!rootEl) {
    rootEl = document.createElement('div');
    rootEl.id = 'nk-root';
    rootEl.className = 'nk-root';
    document.body.appendChild(rootEl);
  }
  return rootEl;
}

/* ─── Ref-Counted Layer Controller ─── */

function createLayer(kind: 'full' | 'page') {
  let el: HTMLElement | null = null;
  let count = 0;
  let showT: ReturnType<typeof setTimeout> | null = null;
  let hideT: ReturnType<typeof setTimeout> | null = null;
  let shownAt = 0;

  let topBar: HTMLElement | null = null;

  function ensureTopBar(): HTMLElement | null {
    if (kind !== 'page' || typeof document === 'undefined') return null;
    if (!topBar || !topBar.isConnected) {
      topBar = $('<div class="nk-top" aria-hidden="true"></div>');
      getRoot().appendChild(topBar);
    }
    return topBar;
  }

  function build(msg: string) {
    el = $(
      `<div class="nk-layer ${kind === 'full' ? 'nk-full' : 'nk-page'}" role="status" aria-live="polite" aria-label="${msg}">
        ${markup(kind === 'full' ? 'nk-lg' : 'nk-md')}<div class="nk-msg">${msg}</div></div>`
    );
    getRoot().appendChild(el);
  }

  function apply(msg: string) {
    if (hideT) clearTimeout(hideT);
    if (!el) build(msg);
    const msgEl = el!.querySelector('.nk-msg');
    if (msgEl) msgEl.textContent = msg;
    el!.setAttribute('aria-label', msg);
    requestAnimationFrame(() => el!.classList.add('nk-on'));
    const bar = ensureTopBar();
    if (bar) bar.classList.add('nk-on');
    shownAt = performance.now();
    if (kind === 'full') document.documentElement.classList.add('nk-lock');
  }

  return {
    show(m?: string, immediate = false) {
      const msg = msgFor(m || 'default');
      count++;
      if (count > 1) {
        if (el) {
          const msgEl = el.querySelector('.nk-msg');
          if (msgEl) msgEl.textContent = msg;
        }
        return;
      }
      if (showT) clearTimeout(showT);
      const delay = kind === 'full' || immediate ? 0 : cfg.showDelayMs;
      if (delay === 0) {
        apply(msg);
      } else {
        showT = setTimeout(() => apply(msg), delay);
      }
    },
    hide(force?: boolean) {
      count = force ? 0 : Math.max(0, count - 1);
      if (count) return;
      if (showT) clearTimeout(showT);
      if (!el) return;
      const wait = Math.max(0, cfg.minShowMs - (performance.now() - shownAt));
      hideT = setTimeout(() => {
        el!.classList.remove('nk-on');
        if (topBar) topBar.classList.remove('nk-on');
        document.documentElement.classList.remove('nk-lock');
      }, wait);
    },
  };
}

/* ─── Splash ─── */

let splashEl: HTMLElement | null = null;

function initSplash(
  readyPromise?: Promise<unknown>
): Promise<void> {
  if (typeof document === 'undefined') return Promise.resolve();
  if (splashEl) return Promise.resolve();

  splashEl = $(
    `<div class="nk-layer nk-on" style="z-index:10000;gap:20px;background:transparent" role="status" aria-live="polite" aria-label="${msgFor('splash')}">
      <div class="nk-backdrop" style="position:absolute;inset:0;z-index:0;background:radial-gradient(circle at 50% 45%,#0A1C32 0%,#06172B 45%,#020B18 100%);transition:opacity 550ms ease"></div>
      <div class="nk-glow" style="z-index:1"></div>
      <div style="position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:20px">
        ${splashMarkup()}
        <div class="nk-bar" aria-hidden="true"></div>
        <div class="nk-msg nk-up nk-tag">${msgFor('splash')}</div>
      </div>
    </div>`
  );
  getRoot().appendChild(splashEl);
  document.documentElement.classList.add('nk-lock');
  if (document.getElementById('hero-emblem-logo') && !rm()) {
    document.documentElement.classList.add('nk-hero-pre-reveal');
  }

  const ready = Promise.resolve(readyPromise).catch(() => { });
  const minWait = new Promise<void>((r) =>
    setTimeout(r, rm() ? 400 : cfg.minSplashMs)
  );

  return Promise.all([ready, minWait]).then(async () => {
    const el = splashEl!;
    const speed =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('--nk-speed') || '1'
      ) || 1;

    // Step 2: Remove "Preparing your experience", progress bar, and outer spinner BEFORE sliding logo
    const targetLogo = document.getElementById('hero-emblem-logo');
    const splashSvg = el.querySelector<SVGElement>('.nk-splash-svg');
    const backdrop = el.querySelector<HTMLElement>('.nk-backdrop');
    let glided = false;

    if (targetLogo && splashSvg && !rm()) {
      el.querySelectorAll<HTMLElement>('.nk-bar, .nk-tag, .nk-glow, .nk-late').forEach((node) => {
        node.style.animation = 'none';
        node.style.opacity = '1';
        node.style.transition = 'opacity 240ms ease';
        requestAnimationFrame(() => {
          node.style.opacity = '0';
        });
      });

      await new Promise<void>((r) => setTimeout(r, 260));
      el.querySelectorAll('.nk-bar, .nk-tag').forEach((node) => node.remove());

      const tRect = targetLogo.getBoundingClientRect();
      const sRect = splashSvg.getBoundingClientRect();

      if (tRect.width > 0 && sRect.width > 0) {
        const dx = tRect.left + tRect.width / 2 - (sRect.left + sRect.width / 2);
        const dy = tRect.top + tRect.height / 2 - (sRect.top + sRect.height / 2);
        const scale = (tRect.width / sRect.width) * 0.94;

        splashSvg.style.willChange = 'transform';
        splashSvg.style.transition = `transform ${Math.round(850 / speed)}ms cubic-bezier(0.22, 1, 0.36, 1)`;
        requestAnimationFrame(() => {
          splashSvg.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
        });

        await new Promise<void>((r) => setTimeout(r, Math.round(880 / speed)));
        glided = true;
      }
    }

    // Step 3: Fade splash backdrop & cross-fade logo simultaneously as Hero content travels left,
    // so everything completes smoothly with zero jump at the end
    if (glided && document.documentElement.classList.contains('nk-hero-pre-reveal')) {
      el.style.pointerEvents = 'none';
      document.documentElement.classList.add('nk-hero-revealing');
      document.documentElement.classList.remove('nk-hero-pre-reveal');

      if (backdrop) {
        backdrop.style.transition = 'opacity 650ms cubic-bezier(0.22, 1, 0.36, 1)';
        backdrop.style.opacity = '0';
      }

      if (splashSvg) {
        splashSvg.style.transition = 'opacity 400ms ease';
        splashSvg.style.opacity = '0';
      }

      setTimeout(() => {
        document.documentElement.classList.remove('nk-hero-revealing');
      }, 1750);

      return new Promise<void>((resolve) =>
        setTimeout(() => {
          el.remove();
          splashEl = null;
          document.documentElement.classList.remove('nk-lock');
          resolve();
        }, 700)
      );
    }

    // Fallback (subpages or reduced motion)
    document.documentElement.classList.remove('nk-hero-pre-reveal', 'nk-hero-revealing');
    el.classList.remove('nk-on');
    return new Promise<void>((resolve) =>
      setTimeout(() => {
        el.remove();
        splashEl = null;
        document.documentElement.classList.remove('nk-lock');
        resolve();
      }, rm() ? 20 : 450 / speed + 30)
    );
  });
}

function replaySplash() {
  return initSplash(new Promise<void>((r) => setTimeout(r, 300)));
}

/* ─── Inline Loaders ─── */

interface InlineEl extends HTMLElement {
  _nk?: HTMLElement;
}

const inline = {
  on(el: InlineEl, msg?: string) {
    if (el._nk) return;
    el._nk = $(
      `<span class="nk-inline" role="status" aria-label="${msgFor(msg || 'default')}">${markup('nk-sm')}</span>`
    );
    el.prepend(el._nk);
    el.setAttribute('disabled', 'true');
    el.setAttribute('aria-busy', 'true');
  },
  off(el: InlineEl) {
    if (!el._nk) return;
    el._nk.remove();
    el._nk = undefined;
    el.removeAttribute('disabled');
    el.removeAttribute('aria-busy');
  },
  async cover<T>(el: HTMLElement, promise: Promise<T>): Promise<T> {
    const c = $(
      `<div class="nk-cover" role="status" aria-label="Loading">${markup('nk-md')}</div>`
    );
    el.classList.add('nk-busy');
    el.appendChild(c);
    try {
      return await promise;
    } finally {
      c.remove();
      el.classList.remove('nk-busy');
    }
  },
};

/* ─── Wrap ─── */

const fullLayer = createLayer('full');
const pageLayer = createLayer('page');

async function wrap<T>(
  promise: Promise<T>,
  opts: { msg?: string; mode?: 'fullscreen' | 'page' } = {}
): Promise<T> {
  const l = opts.mode === 'page' ? pageLayer : fullLayer;
  l.show(opts.msg);
  try {
    return await promise;
  } finally {
    l.hide();
  }
}

/* ─── Public API ─── */

export const NakadhLoader = {
  config: cfg,
  markup,
  splash: { init: initSplash, replay: replaySplash },
  fullscreen: fullLayer,
  page: pageLayer,
  inline,
  wrap,
};

export default NakadhLoader;
