/* Massoud Pharma Group — ground test: ice paper cut by navy lacquer panels */

/* ===== Scroll lengths (px of scroll), one per pinned stage. Unchanged from site-base. ===== */
const HERO_PIN_LENGTH = 900;
const IMPORT_TITLE_PIN_LENGTH = 0;   /* company title stages are not pinned (0 = no pin, no pull-up): they scroll naturally, no hold */
const SCENE_B_SHARE = 0.224;    /* dark scene panel hold: share for the shrink at the centre (B) ... */
const SCENE_C_SHARE = 0.388;    /* ...share for the move to the start side and the text entrance (C); the rest leaves (D) */
/* D (the scene leaves): exit windows [start, length] as shares of D; each part slides out toward the start side */
const SCENE_EXIT_LOGO = [0.00, 0.55];
const SCENE_EXIT_SINCE = [0.08, 0.5];
const SCENE_EXIT_TITLE = [0.14, 0.5];
const SCENE_EXIT_BLURB = [0.20, 0.5];
const SCENE_EXIT_CTA = [0.26, 0.5];
const SCENE_LIFT_START = 0.20;   /* share of D where the lower edge starts to rise and pull the light section */
const SCENE_LIFT_FACTOR = 1.0;   /* lift amount: 1.0 = window.innerHeight */
const SCENE_PEAK = 2.3;         /* balloon size at the moment the navy covers the screen */
const SCENE_PULL_SX0 = 0.55;    /* start of the pull: narrow and tall, like a stretched drop (width / height scale) */
const SCENE_PULL_SY0 = 0.9;
const SCENE_HUG_GAP = 14;        /* px between the cut edge and the top of the logo while it is pulled */
const SCENE_SETTLE_FROM = 0.6;  /* the logo hangs under the edge until this share, then settles to the exact centre */
const SCENE_START = 'top 80%';  /* company scenes run while their section scrolls up: start when its top is this far down the screen */
const SCENE_END = 'top 5%';     /* ...and are complete when its top is this far from the screen top */
/* Import scene flight (time-based, below 600px and 800px and wider; 600-799px keeps the scrubbed scene above):
   the logo flies in from off screen on the start side along a curve and lands, then the text parts enter in turn */
const SCENE_FLIGHT_DURATION = 1.25;          /* s: the logo flight */
const SCENE_FLIGHT_SCALE_NARROW = 1.3;       /* logo start scale below 600px */
const SCENE_FLIGHT_SCALE_WIDE = 1.6;         /* logo start scale at 800px and wider */
const SCENE_FLIGHT_VISIBLE = 0.8;            /* the flight starts when this share of the logo's place is on screen */
const SCENE_FLIGHT_DROP = 0.2;               /* logo start: this share of the screen height below its place */
const SCENE_FLIGHT_OFF_PX = 16;              /* logo start: px past the screen edge (scaled logo fully off screen) */
const SCENE_FLIGHT_EASE_X = 'power3.out';    /* different eases for x and y make the path a curve; both end at rest */
const SCENE_FLIGHT_EASE_Y = 'sine.inOut';
const SCENE_FLIGHT_PARTS_AT = 0.9;           /* s: the first text part starts (the logo is nearly at rest) */
const SCENE_FLIGHT_PART_DURATION = 0.6;      /* s: each text part */
const SCENE_FLIGHT_STAGGER = 0.14;           /* s: between text parts */
const SCENE_FLIGHT_RISE = 40;                /* px: below 600px the parts rise from this far below */
const SCENE_FLIGHT_SIDE = 120;               /* px: at 800px and wider the parts come from this far on the far side */
/* Manufacturing scene (light), three phases read from the scroll position:
   1 = the MIS D lift range (the logo enters under the rising edge), 2 + 3 = the title's sticky range (lift end to stage release) */
const MFG_LOGO_SCALE = 1.6;       /* the logo's large size while it enters and holds at the centre (same as the Import start) */
const MFG_ENTER_FROM = 0.5;       /* phase 1: the logo centre starts this share of the screen width from the centre, toward the end side */
const MFG_HUG_SOFT = 0.08;        /* phase 1: share of the screen height over which the logo eases off the edge onto the centre line (no speed jump) */
const MFG_HUG_LOCK = 0.9;         /* phase 1: from this share on, any offset left (short screens) fades, so the logo ends exactly at the centre */
const MFG_HOLD_SHARE = 0.55;      /* phase 2: share of the sticky range where the logo stays alone at the centre, large and still */
const MFG_MOVE = 0.55;            /* phase 3: share of phase 3 for the shrink and the move to the start side (starts at 0) */
const MFG_PARTS = [[0.18, 0.20], [0.30, 0.27], [0.45, 0.27], [0.75, 0.25]];   /* phase 3: since, title, blurb, button [start, length]; the Import pattern rescaled */
/* MSO scene (navy), three phases read from the scroll position (start values copied from the Manufacturing scene):
   1 = the panel enters (its top from the screen bottom to minus the cut): the M and the SO meet at the centre,
   2 + 3 = the sticky hold (--mso-hold) */
const MSO_LOGO_SCALE = 1.6;       /* the logo's large size while it enters and holds at the centre */
const MSO_LOGO_SCALE_NARROW = 1.3;                              /* the same, on screens narrower than 600px */
const MSO_NARROW_SCREEN = window.matchMedia('(max-width: 599px)'); /* same width limit as in hero-lockup.js and the phone rule in style.css */
const MSO_ENTER_FROM = 0.5;       /* phase 1: each part starts this share of the screen width from its place (M toward the start side, SO toward the end side) */
const MSO_HOLD_SHARE = 0.55;      /* phase 2: share of the hold where the complete logo stays alone at the centre, large and still */
const MSO_MOVE = 0.55;            /* phase 3: share of phase 3 for the shrink and the move to the start side (starts at 0) */
const MSO_PARTS = [[0.18, 0.20], [0.30, 0.27], [0.45, 0.27], [0.75, 0.25]];   /* phase 3: label, (unused: MSO has no title), sentence, button [start, length] */
const MSO_REST_SHARE = 0.15;      /* share of the hold at its END where the scene stays complete and still before it leaves (phases 2 + 3 use the rest) */
/* MSO exit (after the hold): the parts slide out with the MIS windows (SCENE_EXIT_*) and the lower edge lifts with the
   MIS lift model (SCENE_LIFT_START, SCENE_LIFT_FACTOR) */
const MSO_EXIT_VH = 0.7;          /* exit phase length in screen heights, added after the hold (--mso-exit) */
/* Contact entry (light, sticky stage with a hold), read from the scroll position. The title hangs under the rising MSO
   edge and lands in its place (no p). Progress p for the other parts: from the scroll where the MSO edge appears at the
   screen bottom to the end of the sticky range minus CONTACT_REST_PX (complete and still). Tuned by eye later. */
const CONTACT_HOLD_VH = 0.2;         /* sticky hold in screen heights (--contact-hold, set in px by JS) */
const CONTACT_REST_PX = 80;
const CONTACT_HUG_SOFT = 0.30;       /* share of the screen height over which the title eases off the edge into its place */
const CONTACT_LAG_PX = 40;           /* spring lag: the title follows the edge as it was this many px of scroll earlier */
const CONTACT_LINE = [0.12, 0.45];   /* [start, end]: the hairline draws from its centre outward */
const CONTACT_RING_AT = 0.24;        /* ring i starts at CONTACT_RING_AT + CONTACT_RING_STEP * i (DOM order) */
const CONTACT_RING_STEP = 0.10;
const CONTACT_RING_LEN = 0.25;
const CONTACT_RING_FROM = 0.6;       /* ring start scale */
const CONTACT_DETAIL_DELAY = 0.05;   /* each detail starts this long after its ring */
const CONTACT_DETAIL_LEN = 0.25;
const CONTACT_DETAIL_RISE = 16;
const CONTACT_FORM = [0.70, 0.85];   /* [start, end]: the form placeholder line fades in */
const MIS_TITLE_PIN_LENGTH = 0;
const MANUFACTURING_TITLE_PIN_LENGTH = 0;

/* How far (px) the next section starts entering before the pinned stage leaves.
   Shared by every stage. Must stay smaller than each pin length. */
const HANDOFF_OVERLAP = 400;

/* ===== Ground test constants. Tune here. ===== */
/* The cut slope itself is CSS variable --cut-slope-vw (CUT_SLOPE_VW = 6) in style.css. */
const CUT_TRAVEL_PX = 160;          /* extra distance a cut edge travels as a panel enters or leaves */
const GLOW_DRIFT_PX = 40;           /* parallax drift of the turquoise glows, each way */
const LOGO_RISE_PX = 24;            /* chapter logos rise this far once */
const LOGO_RISE_DURATION = 0.9;     /* seconds */
const LOGO_RISE_START = 'top 75%';  /* when the title view is this far into the screen */

/* Cut travel trigger ranges (also used by the theme breakpoints, so they stay in sync) */
const TOP_TRAVEL_START = 'top bottom';
const TOP_TRAVEL_END = 'top 35%';
const BOTTOM_TRAVEL_START = 'bottom 70%';
const BOTTOM_TRAVEL_END = 'bottom top';
const HAIRLINE_PARALLAX = 0.6;    /* hero hairlines drift this fraction of the scroll distance (upward) */
const INTRO_FADE_START = 'top 36%';   /* group introduction text starts to dissolve when its top is this far down the screen */
const INTRO_FADE_END = 'top 8px';     /* ...and is gone when its top is this far from the screen top (before the header) */
const HERO_EXIT_EASE = 'none';          /* linear: the cut keeps pace with the logo exit; it starts where the entry ends */
const HERO_EXIT_EXTRA_PX = 2;       /* the hero edge overshoots the top by this much: zero area left */

/* Theme breakpoints: scan step and refinement */
const THEME_SCAN_STEP_PX = 8;
const THEME_REFINE_STEPS = 12;      /* bisection steps: 8px / 2^12 < 0.01px */

const PIN_LENGTHS = {
  hero: HERO_PIN_LENGTH,
  import: IMPORT_TITLE_PIN_LENGTH,
  mis: MIS_TITLE_PIN_LENGTH,
  manufacturing: MANUFACTURING_TITLE_PIN_LENGTH,
};

const root = document.documentElement;
const header = document.getElementById('header');
const progress = document.getElementById('progress');
const hero = document.getElementById('hero');
const segs = Array.from(progress.querySelectorAll('.seg[data-chapter]'));
const chapters = segs.map((s) => document.getElementById(s.dataset.chapter));
const darkPanels = Array.from(document.querySelectorAll('main [data-theme="dark"], footer[data-theme="dark"]'));

/* ===== Footer year from the real date (runs in every mode) ===== */
document.getElementById('year').textContent = String(new Date().getFullYear());

/* ===== Clean address after an in-page link (runs in every mode) =====
   Every #... link still scrolls, lands and moves focus exactly as before (Lenis anchors and the browser's own jump);
   right after that jump the section name is removed from the address, so a reload at the top plays the intro again.
   A section name in an address opened from outside stays until the first in-page click. Ctrl, Shift, Alt, Meta and
   middle clicks open elsewhere and are left alone. */
window.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) return;
  const a = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
  if (!a) return;
  setTimeout(() => {   /* after the click's default action (the browser's jump), not before it */
    if (window.location.href.indexOf('#') !== -1) {
      history.replaceState(history.state, '', window.location.pathname + window.location.search);
    }
  }, 0);
});

/* ===== Helpers ===== */
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

function cutPx() {
  const slope = parseFloat(getComputedStyle(root).getPropertyValue('--cut-slope-vw')) || 0;
  return (window.innerWidth * slope) / 100;
}

/* Points read for the theme: header text line, and the progress line itself */
function themePoints() {
  const track = progress.querySelector('.seg-track').getBoundingClientRect();
  /* Final header height, not the live one: the header is taller at the top and shrinks during the hero exit */
  const finalH = parseFloat(getComputedStyle(root).getPropertyValue('--header-h')) || header.offsetHeight;
  return { headerY: finalH / 2, lineY: track.top + track.height / 2 };
}

function setCurrent(index) {
  segs.forEach((s, i) => s.classList.toggle('is-current', i === index));
}

/* ===== Progress line timing (approved 2026-12-02) =====
   Five boundaries B0..B4: the first scroll position where each thing becomes visible at the bottom edge of the screen:
   B0 the Import logo drawing, B1 the highest point of the MIS top edge, B2 the Manufacturing logo drawing,
   B3 the highest point of the MSO top edge, B4 the Contact title. Segment i fills linearly from 0 at B[i] to 1 at
   B[i+1] (no smoothing) and is current while B[i] <= scroll < B[i+1]; none before B0; all full, none current from B4. */
/* The logo image box (13 / 7, object-fit contain) is larger than the drawing: with the current files the drawing
   starts this share of the rendered box width below the top of the rendered box */
const PROGRESS_ART_TOP_IMPORT = 0.152;
const PROGRESS_ART_TOP_MANUFACTURING = 0.154;
const PROGRESS_SCAN_STEP_PX = 8;      /* boundary search: scan step ... */
const PROGRESS_REFINE_STEPS = 12;     /* ...then bisection steps (8px / 2^12 < 0.01px) */
const progressImportLogo = document.querySelector('#chapter-import-title .scene-logo');
const progressMfgLogo = document.querySelector('#chapter-manufacturing-title .scene-logo');
const progressMisPanel = document.getElementById('chapter-mis-content');
const progressMsoPanel = document.getElementById('chapter-mso-content');
const progressContact = document.getElementById('contact');
const progressContactTitle = progressContact && progressContact.querySelector('.contact-stage h2');

/* First scroll in [0, max] where f(s), a screen y, is above the bottom edge V (max if it never is) */
function firstVisibleAt(f, V, max) {
  if (!(max > 0) || f(0) < V) return 0;
  let prev = 0;
  for (let s = PROGRESS_SCAN_STEP_PX; ; s += PROGRESS_SCAN_STEP_PX) {
    const at = Math.min(s, max);
    if (f(at) < V) {
      let lo = prev;
      let hi = at;
      for (let k = 0; k < PROGRESS_REFINE_STEPS; k++) {
        const mid = (lo + hi) / 2;
        if (f(mid) < V) hi = mid; else lo = mid;
      }
      return hi;
    }
    if (at >= max) return max;
    prev = at;
  }
}

/* Boundaries kept inside [0, max] and in order (a later one never before an earlier one) */
function orderBounds(list, max) {
  const out = [];
  list.forEach((v, i) => {
    const c = Math.min(Math.max(Number.isFinite(v) ? v : max, 0), max);
    out.push(i ? Math.max(c, out[i - 1]) : c);
  });
  return out;
}

/* Fills and the current segment at scroll s; writeFill(i, p) writes only a changed fill */
const progressLastFill = [];
let progressLastCurrent = null;
function applyProgress(bounds, s, writeFill) {
  if (!bounds) return;
  let current = -1;
  const n = Math.min(segs.length, bounds.length - 1);
  for (let i = 0; i < n; i++) {
    const a = bounds[i];
    const b = bounds[i + 1];
    const p = b > a ? clamp01((s - a) / (b - a)) : s >= a ? 1 : 0;
    if (p !== progressLastFill[i]) { progressLastFill[i] = p; writeFill(i, p); }
    if (s >= a && s < b) current = i;
  }
  if (current !== progressLastCurrent) { progressLastCurrent = current; setCurrent(current); }
}

/* ======================================================================
   Theme breakpoints (option C, precomputed)
   Each dark panel is modelled at the center column with the same geometry
   as its clip-path: edges at shift + cut/2, the same pins, the same travel
   ranges and the same ease. The theme at a viewport point is "dark" when a
   dark panel covers it, else "light" (light areas never cover dark ones).
   The scroll positions where the theme flips are found once per refresh;
   each update is a single comparison against the next/previous breakpoint.
   ====================================================================== */
let models = [];              /* filled by buildModels() */
const tracks = {
  header: { bps: [], themes: ['dark'], i: 0, el: header },
  line: { bps: [], themes: ['light'], i: 0, el: progress },
};

/* The panel edges are modelled at the center column; they slope across the screen by one cut
   (lower on the left, higher on the right, like the clip-path). x is the horizontal position of the
   point being tested, so every text item can follow the edge at its own place. */
function themeAt(s, y, x) {
  const k = 0.5 - (x === undefined ? 0.5 : x / window.innerWidth);
  for (const m of models) {
    const vt = m.viewTop(s);
    const top = vt + m.topEdge(s) + m.topCut * k;
    const bottom = vt + m.bottomEdge(s) + m.botCut * k;
    if (y >= top && y < bottom) return 'dark';
  }
  return 'light';
}

function buildTrack(track, y, maxScroll, x) {
  const bps = [];
  const themes = [themeAt(0, y, x)];
  let prev = themes[0];
  for (let s = THEME_SCAN_STEP_PX; s <= maxScroll + THEME_SCAN_STEP_PX; s += THEME_SCAN_STEP_PX) {
    const t = themeAt(s, y, x);
    if (t !== prev) {
      let lo = s - THEME_SCAN_STEP_PX;
      let hi = s;
      for (let k = 0; k < THEME_REFINE_STEPS; k++) {
        const mid = (lo + hi) / 2;
        if (themeAt(mid, y, x) === prev) lo = mid; else hi = mid;
      }
      bps.push(hi);
      themes.push(t);
      prev = t;
    }
  }
  track.bps = bps;
  track.themes = themes;
  track.i = 0;
}

/* Every text item of the header and of the progress line has its own theme track, measured at its own x:
   each tab with its divider, the language button, and each progress segment. */
let itemTracks = [];

function themedItems() {
  return [...header.querySelectorAll('.site-nav a, .site-nav .sep, .btn'), ...segs];
}

function rebuildThemes(maxScroll) {
  const p = themePoints();
  buildTrack(tracks.header, p.headerY, maxScroll, window.innerWidth / 2);
  buildTrack(tracks.line, p.lineY, maxScroll, window.innerWidth / 2);
  /* Measure the tabs where they rest once the logo has settled (tabs slide aside during the hero exit) */
  const items = themedItems();
  const prevNav = root.style.getPropertyValue('--nav-t');
  root.style.setProperty('--nav-t', '1');
  const xs = items.map((el) => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; });
  if (prevNav) root.style.setProperty('--nav-t', prevNav); else root.style.removeProperty('--nav-t');
  itemTracks = items.map((el, n) => {
    const track = { bps: [], themes: ['dark'], i: 0, el };
    buildTrack(track, header.contains(el) ? p.headerY : p.lineY, maxScroll, xs[n]);
    return track;
  });
}

function applyTrack(track, s) {
  let i = track.i;
  while (i < track.bps.length && s >= track.bps[i]) i++;
  while (i > 0 && s < track.bps[i - 1]) i--;
  const theme = track.themes[i];
  track.i = i;
  if (track.el.dataset.theme !== theme) track.el.dataset.theme = theme;
}

function applyThemes(s) {
  applyTrack(tracks.header, s);
  applyTrack(tracks.line, s);
  for (const t of itemTracks) applyTrack(t, s);
}

/* Static model (reduced motion): no pins, no overlap, no travel */
function staticModel(panel) {
  const H = panel.offsetHeight;
  const docTop = panel.getBoundingClientRect().top + window.scrollY;
  const c = cutPx();
  const topCut = panel.classList.contains('cut-top') ? c : 0;
  const botCut = panel.classList.contains('cut-bottom') ? c : 0;
  return {
    topCut, botCut,
    viewTop: (s) => docTop - s,
    topEdge: () => topCut / 2,
    bottomEdge: () => H - botCut / 2,
  };
}

/* Contact fit (short screens). From a clean state each time: --contact-footer-h from the real footer height (the CSS
   calc stays as the fallback), then the stage's natural content height (with its header padding) is compared with
   its normal height (the space above the footer). Fits: no class. Does not fit: contact-compact (spacing only).
   Still does not fit: contact-tall as well (natural height, not sticky, no hold). Runs before anything measures:
   at start, in the motion path at every ScrollTrigger refreshInit (resize and rotation included), in the reduced
   motion measure and, without the libraries, on resize. Returns the state. */
function contactFit() {
  const sec = document.getElementById('contact');
  const stage = sec && sec.querySelector('.contact-stage');
  if (!stage) return 'normal';
  const footer = document.getElementById('footer');
  sec.classList.remove('contact-compact', 'contact-tall');
  if (footer) sec.style.setProperty('--contact-footer-h', footer.getBoundingClientRect().height + 'px');   /* fractional, no rounding */
  const avail = stage.getBoundingClientRect().height;
  const natural = () => {
    stage.style.height = 'auto';
    const h = stage.getBoundingClientRect().height;
    stage.style.height = '';
    return h;
  };
  if (natural() <= avail) return 'normal';
  sec.classList.add('contact-compact');
  if (natural() <= avail) return 'compact';
  sec.classList.add('contact-tall');
  return 'tall';
}

/* ======================================================================
   Reduced motion: no Lenis, no ScrollTrigger, no tween, no transition.
   Fills are set instantly from a plain scroll listener.
   ====================================================================== */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  root.classList.add('reduced-motion');

  let bounds = null;
  let queued = false;

  const measure = () => {
    contactFit();   /* first: the Contact state changes the page height */
    /* The same five rules on the static layout: no transform, no cut travel, no hold, so each boundary is the
       document top of its thing (the drawing for the logos, the panel top for the cut edges) minus the screen height */
    const V = window.innerHeight;
    const max = Math.max(0, root.scrollHeight - V);
    const docTopOf = (el) => el.getBoundingClientRect().top + window.scrollY;
    const at = (el, artShare, fallback) => {
      const t = el || fallback;
      if (!t) return max;
      return docTopOf(t) + (el && artShare ? artShare * el.offsetWidth : 0) - V;
    };
    bounds = orderBounds([
      at(progressImportLogo, PROGRESS_ART_TOP_IMPORT, chapters[0]),
      at(progressMisPanel, 0, chapters[1]),
      at(progressMfgLogo, PROGRESS_ART_TOP_MANUFACTURING, chapters[2]),
      at(progressMsoPanel, 0, chapters[3]),
      at(progressContactTitle, 0, progressContact),
    ], max);
    models = darkPanels.map(staticModel);
    rebuildThemes(Math.max(0, root.scrollHeight - window.innerHeight));
    update();
  };

  const update = () => {
    queued = false;
    const s = window.scrollY;
    applyProgress(bounds, s, (i, p) => segs[i].style.setProperty('--fill', String(p)));
    applyThemes(s);
  };

  window.addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  measure();
  if (window.initHeroLockup) window.initHeroLockup({ reduced: true });   /* static final lockup */
} else {
  initMotion();
}

function initMotion() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || typeof Lenis === 'undefined') {
    if (window.initHeroLockup) window.initHeroLockup({ reduced: true });   /* static final lockup */
    contactFit();
    window.addEventListener('resize', contactFit);
    return; /* Libraries missing: page still works as a normal scrolling page. */
  }

  gsap.registerPlugin(ScrollTrigger);
  contactFit();   /* before the triggers below first measure (again at every refreshInit, in the Contact block) */

  /* --- Lenis smooth scroll, driven by the GSAP ticker --- */
  const lenis = new Lenis({ anchors: true, syncTouch: true, syncTouchLerp: 0.04, touchInertiaExponent: 1.9 });   /* syncTouch: touch scrolling driven by Lenis, so JS-held elements move in the same frame (iOS jitter trial) */
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  if (window.headerMenu) window.headerMenu.setLenis(lenis);   /* the menu stops and restarts it while open (js/header-menu.js) */

  /* --- Hero logo reveal and lockup (intro by time; see js/hero-lockup.js) --- */
  if (window.initHeroLockup) window.initHeroLockup({ lenis });

  /* --- Pinned stages (hold only; nothing inside them moves) --- */
  const pins = {};
  let heroNext = null;   /* the section after the hero (kept here: once pinned, the hero sits in a pin-spacer) */
  document.querySelectorAll('.stage[data-stage]').forEach((stage) => {
    const length = PIN_LENGTHS[stage.dataset.stage];
    if (!length) return;

    /* The next section is pulled up by HANDOFF_OVERLAP so it starts entering
       while the stage is still pinned. After the hero it is pulled up by the hero's
       full height, so it meets the hero's lower edge as that edge sweeps up. */
    const next = stage.nextElementSibling;
    if (next && stage === hero) heroNext = next;
    if (next) next.style.marginTop = -(stage === hero ? hero.offsetHeight : HANDOFF_OVERLAP) + 'px';

    pins[stage.dataset.stage] = ScrollTrigger.create({
      trigger: stage,
      start: 'top top',
      end: '+=' + length,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
    });
  });

  /* The hero height follows the viewport, so the pull-up is set again before every refresh measures.
     At refreshInit a pinned hero can still carry its old inline height (seen when the window shrinks),
     so after the refresh the accurate height is checked once more and, only if it differs, the margin
     is corrected and one more refresh runs. That refresh finds them equal, so it cannot loop. */
  if (heroNext) {
    const heroPull = () => -hero.offsetHeight + 'px';
    ScrollTrigger.addEventListener('refreshInit', () => { heroNext.style.marginTop = heroPull(); });
    ScrollTrigger.addEventListener('refresh', () => {
      const want = heroPull();
      if (heroNext.style.marginTop !== want) {
        heroNext.style.marginTop = want;
        ScrollTrigger.refresh();
      }
    });
  }

  /* --- Cut travel --- */
  const heroPin = pins.hero;
  const heroEase = gsap.parseEase(HERO_EXIT_EASE);
  const heroExitShift = () => hero.offsetHeight + cutPx() + HERO_EXIT_EXTRA_PX;
  let heroExitST = null;
  /* Entry: at rest the hero's lower edge (and its line and leak) sits fully below the panel,
     so the hero is a plain dark rectangle; it rises into place over the first CUT_TRAVEL_PX of scroll. */
  const heroEntryShift = () => cutPx() + (parseFloat(getComputedStyle(hero).getPropertyValue('--leak-depth')) || 0);
  let heroEntryST = null;

  if (hero && heroPin) {
    const tw = gsap.fromTo(hero, { '--bot-shift': () => -heroEntryShift() + 'px' }, {
      '--bot-shift': '0px',
      ease: 'none',
      immediateRender: true,
      scrollTrigger: {
        start: 0,
        end: CUT_TRAVEL_PX,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    heroEntryST = tw.scrollTrigger;
  }

  /* Hero: over the last HANDOFF_OVERLAP px of the pin its lower edge sweeps up
     past the top of the panel, so at the end of the handoff the clip-path has
     zero area and its line and leak are gone with it. */
  if (hero && heroPin) {
    const tw = gsap.fromTo(hero, { '--bot-shift': '0px' }, {
      '--bot-shift': () => heroExitShift() + 'px',
      ease: HERO_EXIT_EASE,
      immediateRender: false,
      scrollTrigger: {
        start: () => (heroEntryST ? heroEntryST.end : CUT_TRAVEL_PX),
        end: () => heroPin.end,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    heroExitST = tw.scrollTrigger;
    /* Logo exit and header flight follow the same scroll (see js/hero-lockup.js) */
    if (window.heroLockup && window.heroLockup.setupExit) window.heroLockup.setupExit({ handoffStart: () => heroPin.end - HANDOFF_OVERLAP });
  }

  /* The entry and handoff tweens share --bot-shift on ranges that never overlap
     (0..CUT_TRAVEL_PX and the last HANDOFF_OVERLAP px of the pin). A trigger that leaves its range
     in the same update, or a refresh, can still leave the other range's value written last.
     This re-renders the tween that owns the current scroll, only when the written value is wrong. */
  function heroShiftGuard() {
    if (!heroEntryST || !heroExitST) return;
    const exitOwns = heroExitST.progress > 0;
    const st = exitOwns ? heroExitST : heroEntryST;
    const v = parseFloat(hero.style.getPropertyValue('--bot-shift')) || 0;
    const ok = exitOwns ? v > 0 : heroEntryST.progress < 1 ? v < 0 : v === 0;
    if (ok) return;
    const p = st.progress;
    st.animation.progress(p === 1 ? 0 : 1, true).progress(p, true);
  }
  gsap.ticker.add(heroShiftGuard);

  /* Hero hairlines drift upward with the scroll (hairline motion, phase A).
     The lines are periodic, so the offset wraps by one line period (measured vertically) and the
     wrap cannot be seen. Slower than the cut (HAIRLINE_PARALLAX), so they read as a deeper layer.
     Only transform on the ::before layer changes; the clipped hero is not repainted. */
  if (hero && heroPin) {
    const rootCS = getComputedStyle(document.documentElement);
    const hlPeriod = () => {
      const gap = parseFloat(rootCS.getPropertyValue('--hairline-gap')) || 28;
      const slope = (parseFloat(rootCS.getPropertyValue('--cut-slope-vw')) || 6) / 100;
      return gap / Math.cos(Math.atan(slope));
    };
    let hlP = hlPeriod();
    const hlSet = (scroll) => {
      const y = -((Math.min(scroll, heroPin.end) * HAIRLINE_PARALLAX) % hlP);
      hero.style.setProperty('--hl-y', y.toFixed(2) + 'px');
    };
    ScrollTrigger.create({
      start: 0,
      end: () => heroPin.end,
      onUpdate: (self) => hlSet(self.scroll()),
      onRefresh: (self) => { hlP = hlPeriod(); hlSet(self.scroll()); },
    });
  }

  /* The hero clip-path is also written inline, already resolved, whenever its geometry changes:
     on a real Chrome a change of --bot-shift alone left stale navy paint below the slanted edge.
     Same polygon as the .lacquer rule (the hero has --top-cut 0, --top-shift 0, --bot-cut = cutPx()).
     It runs on the ticker after heroShiftGuard, so it sees the value the guard settled; it does
     nothing unless --bot-shift or the viewport width changed, and writes only a changed string. */
  let heroClipKey = '';
  let heroClipLast = '';
  function heroClipSync(force) {
    if (!hero) return;
    const shift = hero.style.getPropertyValue('--bot-shift');
    const key = shift + '|' + window.innerWidth;
    if (key === heroClipKey && force !== true) return;
    heroClipKey = key;
    const s = parseFloat(shift) || 0;
    const clip = 'polygon(0px 0px, 100% 0px, 100% calc(100% - ' + (cutPx() + s) + 'px), 0px calc(100% - ' + s + 'px))';
    if (clip === heroClipLast && force !== true) return;
    heroClipLast = clip;
    hero.style.clipPath = clip;
  }
  gsap.ticker.add(heroClipSync);
  heroClipSync(true);

  /* Panels with a top cut (chapter content): the edge starts
     CUT_TRAVEL_PX lower and catches up as the panel enters. */
  const topTravel = new Map();
  document.querySelectorAll('.lacquer.cut-top').forEach((panel) => {
    const tw = gsap.fromTo(panel, { '--top-shift': CUT_TRAVEL_PX + 'px' }, {
      '--top-shift': '0px',
      ease: 'none',
      scrollTrigger: { trigger: panel, start: TOP_TRAVEL_START, end: TOP_TRAVEL_END, scrub: true },
    });
    topTravel.set(panel, tw.scrollTrigger);
  });

  /* Chapter content panels: the lower edge rises ahead of the panel as it leaves. */
  const bottomTravel = new Map();
  document.querySelectorAll('.chapter-content.cut-bottom:not(.scene-panel):not(#chapter-mso-content)').forEach((panel) => {   /* scene panels and MSO: lift below */
    const tw = gsap.fromTo(panel, { '--bot-shift': '0px' }, {
      '--bot-shift': CUT_TRAVEL_PX + 'px',
      ease: 'none',
      scrollTrigger: { trigger: panel, start: BOTTOM_TRAVEL_START, end: BOTTOM_TRAVEL_END, scrub: true },
    });
    bottomTravel.set(panel, tw.scrollTrigger);
  });

  /* --- Calm handoff: group introduction text dissolves while the Import title fades in ---
     Both follow the scroll only. The text is gone before it reaches the header (it ends
     INTRO_FADE_END px from the top). --intro-fade drives the text, its drift and the small line above it. */
  const introSection = document.getElementById('group-intro');
  const introText = introSection && introSection.querySelector('.intro-text');
  if (introSection && introText) {
    gsap.fromTo(introSection, { '--intro-fade': 1 }, {
      '--intro-fade': 0,
      ease: 'none',
      scrollTrigger: { trigger: introText, start: INTRO_FADE_START, end: INTRO_FADE_END, scrub: true },
    });
  }
  /* --- Company scene entrance (Import on a light view; MIS, Manufacturing and MSO have their own scenes below).
     Below 600px and 800px and wider: a time-based flight (no pin, no scrub): the logo flies in from off screen on
     the start side (mirrored in RTL) and lands, then the parts enter one after another (rising below 600px, from
     the far side at 800px and wider). 600-799px: scroll-driven (scrub), the logo grows from the scene centre and the
     parts rise from below. A part that is not in the scene is skipped. --- */
  /* Width modes (gsap.matchMedia, GSAP core): crossing 600px or 800px reverts the old mode (its triggers, tweens and
     inline transforms/opacity) before the new one is built. Below 600px and 800px and wider: the time-based flight.
     600-799px: the scrubbed scene, unchanged. importSceneFlight tells importArtTopFn which mode is live. */
  let importSceneFlight = false;
  document.querySelectorAll('.scene').forEach((scene) => {
    if (scene.closest('.scene-panel')) return;   /* dark scene panels have their own choreography below */
    if (scene.closest('#chapter-manufacturing-title')) return;   /* Manufacturing has its own scene below (visual position) */
    if (scene.closest('#chapter-mso-content')) return;   /* MSO has its own scene below */
    const host = scene.closest('.stage, .chapter-content');
    const logo = scene.querySelector('.scene-logo');
    if (!host || !logo) return;
    const parts = ['.scene-since', '.scene-title', '.scene-blurb', '.scene-tags', '.scene-cta'].map((q) => scene.querySelector(q));
    const sign = () => (document.documentElement.dir === 'rtl' ? -1 : 1);
    /* layout positions (offset chains): right on any size and untouched by the transforms */
    const logoTopInHost = () => { let t = 0; for (let e = logo; e && e !== host; e = e.offsetParent) t += e.offsetTop; return t; };
    const docTop = (el) => { let t = 0; for (let e = el; e; e = e.offsetParent) t += e.offsetTop; return t; };
    const docLeft = (el) => { let l = 0; for (let e = el; e; e = e.offsetParent) l += e.offsetLeft; return l; };
    gsap.matchMedia().add({ narrow: MSO_NARROW_SCREEN.media, wide: '(min-width: 800px)', all: 'all' }, (ctx) => {
      const { narrow, wide } = ctx.conditions;
      importSceneFlight = !!(narrow || wide);

      if (!importSceneFlight) {
        /* 600-799px: the scrubbed scene with its previous values (column layout, the logo grows from the scene
           centre, the parts rise from below) */
        const logoStartY = () => scene.offsetHeight / 2 - (logo.offsetTop + logo.offsetHeight / 2);
        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: { trigger: host, start: SCENE_START, end: SCENE_END, scrub: true, invalidateOnRefresh: true },
        });
        tl.fromTo(logo, { x: 0, y: logoStartY, scale: 1.6 }, { x: 0, y: 0, scale: 1, ease: 'power2.inOut', duration: 0.28 }, 0.1);
        /* the parts follow one another; each starts before the previous one has fully landed */
        [[0.26, 0.18], [0.36, 0.24], [0.5, 0.24], [0.64, 0.2], [0.76, 0.22]].forEach(([at, d], i) => {
          if (parts[i]) tl.fromTo(parts[i], { x: 0, y: 40, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: d }, at);
        });
        tl.set({}, {}, 1);   /* the scene fills the whole range, so the last part lands at the end of it */
        return;
      }

      /* Flight: paused timeline, its first frame (set here by JS) hides everything: the scaled logo is past the
         screen edge on the start side (clipped by #chapter-import-title) and lower, the parts are transparent */
      const k0 = narrow ? SCENE_FLIGHT_SCALE_NARROW : SCENE_FLIGHT_SCALE_WIDE;
      const flyX = () => {
        const w = logo.offsetWidth;
        const cx = docLeft(logo) + w / 2;
        const half = (k0 * w) / 2;   /* scale works around the box centre */
        return sign() > 0 ? -(cx + half + SCENE_FLIGHT_OFF_PX)
          : document.documentElement.clientWidth - cx + half + SCENE_FLIGHT_OFF_PX;
      };
      const flyY = () => SCENE_FLIGHT_DROP * window.innerHeight;
      const partX = () => (narrow ? 0 : sign() * SCENE_FLIGHT_SIDE);
      const partY = () => (narrow ? SCENE_FLIGHT_RISE : 0);
      const D = SCENE_FLIGHT_DURATION;
      const flight = gsap.timeline({ paused: true });
      flight.fromTo(logo, { x: flyX }, { x: 0, duration: D, ease: SCENE_FLIGHT_EASE_X }, 0);
      flight.fromTo(logo, { y: flyY }, { y: 0, duration: D, ease: SCENE_FLIGHT_EASE_Y }, 0);
      flight.fromTo(logo, { scale: k0 }, { scale: 1, duration: D, ease: 'power2.out' }, 0);
      flight.fromTo(parts.filter(Boolean), { x: partX, y: partY, opacity: 0 },
        { x: 0, y: 0, opacity: 1, duration: SCENE_FLIGHT_PART_DURATION, ease: 'power2.out', stagger: SCENE_FLIGHT_STAGGER },
        SCENE_FLIGHT_PARTS_AT);

      /* Trigger range: start = the logo's place top at the screen bottom (scrolling back up past it = the place has
         left through the bottom: reset); end = SCENE_FLIGHT_VISIBLE of the place on screen (scrolling down past it: play) */
      let played = false;
      let fresh = true;   /* until the first refresh in this mode (reload, jump, width change): no flight, final state */
      const reset = () => { played = false; flight.pause(0); };
      const land = () => {
        if (played) return;
        played = true;
        const gone = docTop(logo) + logo.offsetHeight <= window.scrollY;   /* the place is already above the screen */
        if (fresh || gone) flight.progress(1).pause(); else flight.restart();
      };
      const st = ScrollTrigger.create({
        trigger: host,
        start: () => `top+=${logoTopInHost()} bottom`,
        end: () => `top+=${logoTopInHost() + SCENE_FLIGHT_VISIBLE * logo.offsetHeight} bottom`,
        onLeave: land,
        onLeaveBack: reset,
      });
      const sync = () => {
        if (!played) flight.invalidate().progress(1).progress(0).pause();   /* hidden: start values for the new size */
        const s = window.scrollY;
        if (s >= st.end) land(); else if (s < st.start) reset();
        fresh = false;
      };
      ScrollTrigger.addEventListener('refresh', sync);
      return () => ScrollTrigger.removeEventListener('refresh', sync);   /* on a width mode change (the context reverts the rest) */
    });
  });

  /* --- Dark scene panel (MIS): the cut edge pulls the logo up from below like a drop, stretched, growing like a
     balloon; when the navy covers the whole screen the logo settles at the exact centre and shrinks to its size;
     then it moves to the start side while the text and the button come in; then the scene leaves, speeding up
     smoothly. Everything is a function of the scroll position (transform only), so it is the same in both
     directions. Scroll length: SCENE_PULL_PX is the edge crossing the screen (screen height + cut), the rest is
     the panel's sticky hold (--scene-hold), split B / C / D below. Speeds are continuous at every joint. --- */
  const easeOut2 = (u) => 1 - (1 - u) * (1 - u);
  const easeInOut2 = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
  const smooth = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeIn2 = (u) => u * u;
  /* D lift: the lower edge rises and pulls the light section after it (the quiet strip and the next section) */
  const sceneLift = new Map();   /* panel -> { st: the scene ScrollTrigger, liftAt }, read by the theme models */
  const sceneRenders = [];       /* called at the end of the 'refresh' listener, after the theme models are built */
  const liftQuiet = document.getElementById('chapter-mis-quiet');
  const liftNext = document.getElementById('chapter-manufacturing');
  document.querySelectorAll('.scene-panel').forEach((panel) => {
    const stage = panel.querySelector('.scene-stage');
    const scene = stage && stage.querySelector('.scene');
    const logo = scene && scene.querySelector('.scene-logo');
    if (!logo) return;
    const parts = ['.scene-since', '.scene-title', '.scene-blurb', '.scene-tags', '.scene-cta'].map((q) => scene.querySelector(q));
    const entrance = [[0.12, 0.2], [0.22, 0.26], [0.36, 0.26], [0.5, 0.22], [0.62, 0.26]];
    const wide = () => window.innerWidth >= 800;
    const sign = () => (document.documentElement.dir === 'rtl' ? -1 : 1);
    const holdPx = () => panel.offsetHeight - stage.offsetHeight;
    const pullPx = () => window.innerHeight + cutPx();
    const SPLIT = [SCENE_B_SHARE, SCENE_C_SHARE];   /* the rest of the hold is D */
    /* exit windows in the order of parts; .scene-tags has no window in this task (the MIS scene has no tags) */
    const exits = [SCENE_EXIT_SINCE, SCENE_EXIT_TITLE, SCENE_EXIT_BLURB, null, SCENE_EXIT_CTA];
    const liftM = () => (holdPx() === 0 ? 0 : window.innerHeight * SCENE_LIFT_FACTOR);
    /* sLocal = scroll - the scene trigger's start (start 'top bottom', so it equals s in render) */
    const liftAt = (sLocal) => {
      const H = holdPx();
      if (H <= 0) return 0;
      const dLen = H - H * SPLIT[0] - H * SPLIT[1];
      const d = clamp01((sLocal - pullPx() - H * SPLIT[0] - H * SPLIT[1]) / dLen);
      return liftM() * smooth(clamp01((d - SCENE_LIFT_START) / (1 - SCENE_LIFT_START)));
    };

    const render = () => {
      const V = window.innerHeight;
      const C = cutPx();
      const rect = panel.getBoundingClientRect();
      const stageRect = stage.getBoundingClientRect();
      /* s: scroll distance since the panel's top entered at the bottom of the screen */
      const s = V - rect.top;
      const A = pullPx();
      const H = holdPx();
      const bLen = H * SPLIT[0];
      const cLen = H * SPLIT[1];
      const dLen = H - bLen - cLen;

      /* natural (layout) centre of the logo, untouched by transforms, and the centre of the stage */
      const natX = stageRect.left + scene.offsetLeft + logo.offsetLeft + logo.offsetWidth / 2;
      const natY = stageRect.top + scene.offsetTop + logo.offsetTop + logo.offsetHeight / 2;
      const midX = stageRect.left + stageRect.width / 2;
      const midY = stageRect.top + stageRect.height / 2;
      const cx = midX - natX;
      const cy = midY - natY;

      let lx; let ly; let sx; let sy;
      let tText = 0;        /* progress of the text entrance (C) */
      let d = 0;            /* progress of D: the scene leaves */
      if (s <= A) {
        /* A: pulled by the edge. u runs 0..1 while the edge crosses the screen. */
        const u = clamp01(s / A);
        const g = easeOut2(u);
        sx = lerp(SCENE_PULL_SX0, SCENE_PEAK, g);
        sy = lerp(SCENE_PULL_SY0, SCENE_PEAK, g);
        /* Centre of the logo while it hangs under the cut edge. The edge rises to the right, so it is lowest at the
           logo's left side: the logo's flat top hangs below the edge there, with a gap, and never crosses the line.
           Written as a function of u only (the edge position and its travel are known from the scroll), so its slope
           can be taken for the settling curve. */
        const hugAt = (uu) => {
          const ss = uu * A;
          const gg = easeOut2(uu);
          const sxx = lerp(SCENE_PULL_SX0, SCENE_PEAK, gg);
          const syy = lerp(SCENE_PULL_SY0, SCENE_PEAK, gg);
          const top = V - ss;
          const shift = CUT_TRAVEL_PX * (1 - clamp01(ss / (0.65 * V)));   /* the same travel as the top-travel trigger */
          const xLeft = midX - (logo.offsetWidth * sxx) / 2;
          return top + shift + C * (1 - clamp01(xLeft / stageRect.width)) + SCENE_HUG_GAP + (logo.offsetHeight * syy) / 2;
        };
        /* Hangs under the edge until u0, then a cubic curve (same position and slope at u0, speed 0 at the exact middle).
           The edge keeps rising faster than the logo, so the gap only grows after u0. */
        const u0 = SCENE_SETTLE_FROM;
        let wantY;
        if (u <= u0) {
          wantY = hugAt(u);
        } else {
          const dl = 0.002;
          const p0 = hugAt(u0);
          const m0 = (hugAt(u0 + dl) - hugAt(u0 - dl)) / (2 * dl);
          const span = 1 - u0;
          const t = (u - u0) / span;
          const t2 = t * t; const t3 = t2 * t;
          wantY = (2 * t3 - 3 * t2 + 1) * p0 + (t3 - 2 * t2 + t) * span * m0 + (-2 * t3 + 3 * t2) * (V / 2);
        }
        lx = cx;
        ly = wantY - natY;
      } else if (s <= A + bLen) {
        /* B: shrink in place at the centre, symmetric ease */
        const k = easeInOut2(clamp01((s - A) / bLen));
        sx = sy = lerp(SCENE_PEAK, 1, k);
        lx = cx; ly = cy;
      } else {
        /* C: move to the start side, text and button come in; D: the scene leaves */
        sx = sy = 1;
        tText = clamp01((s - A - bLen) / cLen);
        const m = easeInOut2(clamp01(tText / 0.34));
        lx = cx * (1 - m); ly = cy * (1 - m);
        d = clamp01((s - A - bLen - cLen) / dLen);
      }

      /* D: each part slides out toward the start side (ease-in over its own window; sign() mirrors RTL) */
      const exitDX = -sign() * window.innerWidth * 1.1;
      const exitAt = (w) => (w ? exitDX * easeIn2(clamp01((d - w[0]) / w[1])) : 0);
      gsap.set(logo, { x: lx + exitAt(SCENE_EXIT_LOGO), y: ly, scaleX: sx, scaleY: sy, transformOrigin: '50% 50%' });
      const fromX = wide() ? sign() * 120 : 0;
      const fromY = wide() ? 0 : 40;
      entrance.forEach(([at, dur], i) => {
        if (!parts[i]) return;
        const e = easeOut2(clamp01((tText - at) / dur));
        gsap.set(parts[i], { x: fromX * (1 - e) + exitAt(exits[i]), y: fromY * (1 - e), opacity: e });
      });

      /* D: the lower edge rises and the light section follows it (transform only) */
      const lift = liftAt(s);
      gsap.set(panel, { '--bot-shift': lift + 'px' });
      if (liftQuiet && liftNext) gsap.set([liftQuiet, liftNext], { y: liftM() - lift });
    };

    const st = ScrollTrigger.create({
      trigger: panel,
      start: 'top bottom',
      end: () => '+=' + (pullPx() + holdPx()),
      invalidateOnRefresh: true,
      /* not while GSAP refreshes: the 'refresh' listener renders after the theme models are built */
      onUpdate: () => { if (!ScrollTrigger.isRefreshing) render(); },
    });
    sceneLift.set(panel, { st, liftAt });
    sceneRenders.push(render);

    /* Before ScrollTrigger measures: the margin that pulls the light section up, and no transform on it */
    ScrollTrigger.addEventListener('refreshInit', () => {
      panel.style.setProperty('--scene-lift', liftM() + 'px');
      if (liftQuiet && liftNext) gsap.set([liftQuiet, liftNext], { y: 0 });
    });
  });

  /* --- Manufacturing scene (light, sticky stage with a hold), three phases, all from the scroll position:
     1. the MIS D lift range: the logo, large, comes in horizontally from the end side in the light space under the
        rising cut edge (it hangs under the edge with SCENE_HUG_GAP, like the MIS logo) and reaches the exact screen
        centre when the lift ends, i.e. when the edge leaves the top of the screen;
     2. the start of the title's sticky range: the logo stays alone at the centre, large and still;
     3. the rest of it: the logo shrinks to its size and moves to the start side while the text parts come in from the
        far side (mirrored in RTL). Narrow screens: the column layout, as in Import.
     The lift range start is recomputed here from the same constants as the MIS liftAt (the MIS code is untouched);
     the scene ScrollTrigger and liftAt come from sceneLift. Rendered on every scroll update and after each refresh
     (after the MIS render). Without JS or with reduced motion the CSS is the final composition. --- */
  const mfgHost = document.getElementById('chapter-manufacturing-title');
  const mfgStage = mfgHost && mfgHost.querySelector('.scene-stage');
  const mfgScene = mfgStage && mfgStage.querySelector('.scene');
  const mfgLogo = mfgScene && mfgScene.querySelector('.scene-logo');
  const misPanel = document.getElementById('chapter-mis-content');
  const misStage = misPanel && misPanel.querySelector('.scene-stage');
  if (mfgLogo) {
    const parts = ['.scene-since', '.scene-title', '.scene-blurb', '.scene-cta'].map((q) => mfgScene.querySelector(q));
    const wide = () => window.innerWidth >= 800;
    const sign = () => (document.documentElement.dir === 'rtl' ? -1 : 1);
    /* layout position in the document (offsetTop/Left ignore transforms, so the lift does not change it) */
    const docTop = (el) => { let t = 0; for (let e = el; e; e = e.offsetParent) t += e.offsetTop; return t; };
    const docLeft = (el) => { let l = 0; for (let e = el; e; e = e.offsetParent) l += e.offsetLeft; return l; };

    const mfgRender = () => {
      const s = window.scrollY;
      const V = window.innerHeight;
      const C = cutPx();
      const SC = MFG_LOGO_SCALE;
      const w = mfgLogo.offsetWidth;
      const h = mfgLogo.offsetHeight;
      const hostTop = docTop(mfgHost);
      const hostLeft = docLeft(mfgHost) - window.scrollX;
      const W = mfgHost.offsetWidth;
      const holdT = mfgHost.offsetHeight - mfgStage.offsetHeight;   /* --mfg-hold in px */

      /* MIS lift: its scroll range and the lower edge (same formulas as liftAt and the panel CSS) */
      const ent = misPanel && misStage ? sceneLift.get(misPanel) : null;
      let liftEndS = hostTop;     /* no MIS scene: phase 1 is skipped */
      let u1 = 1;
      let lift = 0;
      let liftMax = 0;
      let edgeLeftY = 0;          /* the edge's lowest point (the left end; it rises to the right by C) on the screen */
      if (ent) {
        const holdM = misPanel.offsetHeight - misStage.offsetHeight;
        const st0 = ent.st.start;
        liftEndS = st0 + V + C + holdM;   /* end of D = end of the scene trigger */
        const liftStartS = st0 + V + C + holdM * (SCENE_B_SHARE + SCENE_C_SHARE) +
          holdM * (1 - SCENE_B_SHARE - SCENE_C_SHARE) * SCENE_LIFT_START;
        u1 = holdM > 0 ? clamp01((s - liftStartS) / Math.max(1, liftEndS - liftStartS)) : 1;
        lift = ent.liftAt(s - st0);
        liftMax = holdM > 0 ? V * SCENE_LIFT_FACTOR : 0;
        edgeLeftY = st0 + V + misPanel.offsetHeight - lift - s;
      }

      /* where the logo sits without a transform: the sticky stage (layout) plus the lift transform on the section.
         The stage is the host's first child and the host has no padding, so its unstuck top is the host top. */
      const tLayout = hostTop - s;
      const stageTop = Math.min(Math.max(tLayout, 0), tLayout + holdT) + (liftMax - lift);
      const natX = hostLeft + mfgScene.offsetLeft + mfgLogo.offsetLeft + w / 2;
      const natY = stageTop + mfgScene.offsetTop + mfgLogo.offsetTop + h / 2;
      const midX = hostLeft + W / 2;   /* the exact screen centre */
      const midY = V / 2;

      /* phases 2 and 3: from the lift end to the stage release */
      const relS = hostTop + holdT;
      const v = clamp01((s - liftEndS) / Math.max(1, relS - liftEndS));
      const t3 = clamp01((v - MFG_HOLD_SHARE) / (1 - MFG_HOLD_SHARE));

      let x; let y; let sc;
      if (ent && s < liftEndS) {
        /* phase 1: horizontal entry, hanging under the rising edge, easing onto the centre line */
        const cx = midX + sign() * MFG_ENTER_FROM * W * (1 - easeOut2(u1));
        const xLeft = cx - (w * SC) / 2;   /* the edge is lowest at the left, so the logo's left side meets it first */
        const edgeY = edgeLeftY - C * clamp01((xLeft - hostLeft) / W);
        const dy = edgeY + SCENE_HUG_GAP + (h * SC) / 2 - midY;
        const K = MFG_HUG_SOFT * V;
        let off = dy >= K ? dy : dy <= -K ? 0 : ((dy + K) * (dy + K)) / (4 * K);   /* smooth max(dy, 0) */
        off *= 1 - smooth(clamp01((u1 - MFG_HUG_LOCK) / (1 - MFG_HUG_LOCK)));
        x = cx - natX;
        y = midY + off - natY;
        sc = SC;
      } else {
        /* phase 2 (t3 = 0): held at the centre; phase 3: shrinks and moves to its place */
        const k = easeInOut2(clamp01(t3 / MFG_MOVE));
        x = lerp(midX - natX, 0, k);
        y = lerp(midY - natY, 0, k);
        sc = lerp(SC, 1, k);
      }
      gsap.set(mfgLogo, { x, y, scale: sc, transformOrigin: '50% 50%' });

      /* phase 3: the text parts, one after another from the far side (narrow: from below) */
      const fromX = wide() ? sign() * 120 : 0;
      const fromY = wide() ? 0 : 40;
      MFG_PARTS.forEach(([at, dur], i) => {
        if (!parts[i]) return;
        const e = easeOut2(clamp01((t3 - at) / dur));
        gsap.set(parts[i], { x: fromX * (1 - e), y: fromY * (1 - e), opacity: e });
      });
    };
    /* after ScrollTrigger.update (registered first on the same Lenis event), so the MIS lift is already set */
    lenis.on('scroll', () => { if (!ScrollTrigger.isRefreshing) mfgRender(); });
    sceneRenders.push(mfgRender);   /* after the MIS render in the 'refresh' listener */
    mfgRender();
  }

  /* --- MSO scene (navy, sticky stage inside the panel), three phases and an exit, all from the scroll position
     (window.scrollY and the panel's own range):
     1. the panel enters, from its top at the screen bottom to its top at minus the cut (the cut edge has left the
        top, and the sticky stage engages at that same moment): the M comes in horizontally from the start side and
        the SO from the end side (mirrored in RTL); they hang under the rising cut edge with SCENE_HUG_GAP and settle
        onto the centre line as in the MIS scene (SCENE_SETTLE_FROM), and meet as the complete logo, large
        (MSO_LOGO_SCALE), at the exact screen centre at the end;
     2. the start of the hold: the complete logo stays alone at the centre, large and still;
     3. the rest of it: the logo shrinks to its size and moves to the start side while the label, the sentence and the
        button come in from the far side, then a rest (MSO_REST_SHARE). Narrow screens: the column layout of the
        shared .scene CSS.
     Exit (--mso-exit, after the hold, the stage still sticky): the logo, the label, the sentence and the button slide
     out toward the start side (SCENE_EXIT_* windows, ease-in, mirrored in RTL) while the lower cut edge rises by one
     screen height (the MIS lift formula, written again here so the MIS block stays untouched) and pulls the quiet
     strip and Contact after it (transform); --scene-lift on the panel keeps the page height right.
     The svg has no offsetLeft/offsetTop, so its layout place is derived from the text block next to it in the shared
     .scene flex layout. The MIS hug curve is local to the MIS render, so its rule is written again here (MSO-local).
     Without JS or with reduced motion the CSS is the final composition. --- */
  const msoPanel = document.getElementById('chapter-mso-content');
  const msoStage = msoPanel && msoPanel.querySelector('.scene-stage');
  const msoScene = msoStage && msoStage.querySelector('.scene');
  const msoLogo = msoScene && msoScene.querySelector('#mso-logo');
  const msoM = msoLogo && msoLogo.querySelector('.mso-m');
  const msoSO = msoLogo && msoLogo.querySelector('.mso-so');
  const msoText = msoScene && msoScene.querySelector('.scene-text');
  const msoQuiet = document.getElementById('chapter-mso-quiet');
  const msoNext = document.getElementById('contact');
  if (msoLogo && msoM && msoSO && msoText) {
    const parts = ['.scene-label', null, '.scene-blurb', '.scene-cta'].map((q) => (q ? msoScene.querySelector(q) : null));
    const exits = [SCENE_EXIT_SINCE, null, SCENE_EXIT_BLURB, SCENE_EXIT_CTA];   /* the label takes the MIS «Since» window */
    const msoExitPx = () => window.innerHeight * MSO_EXIT_VH;
    const msoLiftM = () => window.innerHeight * SCENE_LIFT_FACTOR;
    /* exit progress at scroll s (0 until the hold ends); holdT = --mso-hold in px */
    const msoExitD = (s, holdT) => clamp01((s - (docTop(msoPanel) + cutPx() + holdT)) / Math.max(1, msoExitPx()));
    const msoHoldT = () => msoPanel.offsetHeight - msoStage.offsetHeight - msoExitPx();
    /* the MIS lift formula (liftAt), on the MSO exit phase; s is the absolute scroll position */
    const msoLiftAt = (s) =>
      msoLiftM() * smooth(clamp01((msoExitD(s, msoHoldT()) - SCENE_LIFT_START) / (1 - SCENE_LIFT_START)));
    const wide = () => window.innerWidth >= 800;
    const sign = () => (document.documentElement.dir === 'rtl' ? -1 : 1);
    /* layout position in the document (offsetTop/Left ignore transforms) */
    const docTop = (el) => { let t = 0; for (let e = el; e; e = e.offsetParent) t += e.offsetTop; return t; };
    const docLeft = (el) => { let l = 0; for (let e = el; e; e = e.offsetParent) l += e.offsetLeft; return l; };
    /* untransformed centre of the svg inside the scene. Row (wide): the logo is the first flex item, then the text,
       both centred on the cross axis (in RTL the row starts on the right). Column (narrow): the logo sits above the
       text, centred horizontally. */
    const logoNat = (w, h) => {
      const cs = getComputedStyle(msoScene);
      if (wide()) {
        const gap = parseFloat(cs.columnGap) || 0;
        const left = sign() > 0 ? msoText.offsetLeft - gap - w : msoText.offsetLeft + msoText.offsetWidth + gap;
        return { x: left + w / 2, y: msoScene.clientHeight / 2 };
      }
      const gap = parseFloat(cs.rowGap) || 0;
      return { x: msoScene.clientWidth / 2, y: msoText.offsetTop - gap - h / 2 };
    };

    const msoRender = () => {
      const w = msoLogo.clientWidth;
      const h = msoLogo.clientHeight;
      if (!w || !h) return;                 /* not laid out (hidden): nothing to place */
      const s = window.scrollY;
      const V = window.innerHeight;
      const C = cutPx();
      const SC = MSO_NARROW_SCREEN.matches ? MSO_LOGO_SCALE_NARROW : MSO_LOGO_SCALE;
      const vb = msoLogo.viewBox.baseVal;
      const k = Math.min(w / vb.width, h / vb.height);   /* px per svg unit at scale 1 (the svg fits its box, centred) */
      const wd = vb.width * k;              /* drawn size at scale 1 */
      const hd = vb.height * k;
      const top0 = docTop(msoPanel);
      const panelLeft = docLeft(msoPanel) - window.scrollX;
      const W = msoPanel.offsetWidth;
      const holdT = msoHoldT();             /* --mso-hold in px (the exit phase comes after it) */
      const stickyT = holdT + msoExitPx();  /* the stage stays sticky through the hold and the exit */

      /* phase 1 range: the panel top from the screen bottom (sA) to minus the cut (sB) */
      const sA = top0 - V;
      const sB = top0 + C;
      /* where the stage sits without a transform: sticky at minus the cut during the hold. The stage is the panel's
         first in-flow child and the panel has no padding, so its unstuck top is the panel top. */
      const tLayout = top0 - s;
      const stageTop = Math.min(Math.max(tLayout, -C), tLayout + stickyT);
      const nat = logoNat(w, h);
      const natX = panelLeft + msoScene.offsetLeft + nat.x;
      const natY = stageTop + msoScene.offsetTop + nat.y;
      const midX = panelLeft + W / 2;       /* the exact screen centre */
      const midY = V / 2;

      /* each part's distance (screen px) from its place in the complete logo; 0 at the end of phase 1, no overshoot */
      const dxAt = (uu) => MSO_ENTER_FROM * W * (1 - easeOut2(uu));
      /* the logo centre while it hangs under the cut edge, as a function of u only (so its slope can be taken).
         The edge rises to the right, so it is lowest at the leftmost drawn point: the part coming in from the left.
         The edge starts CUT_TRAVEL_PX lower and catches up as the panel enters (the top-travel trigger). */
      const hugAt = (uu) => {
        const top = V - uu * (sB - sA);
        const shift = CUT_TRAVEL_PX * (1 - clamp01((V - top) / (0.65 * V)));
        const xLeft = midX - (wd * SC) / 2 - dxAt(uu);
        return top + shift + C * (1 - clamp01((xLeft - panelLeft) / W)) + SCENE_HUG_GAP + (hd * SC) / 2;
      };

      let x; let y; let sc;
      let dx = 0;           /* phase 1: the parts' distance from their place */
      let t3 = 0;           /* progress of phase 3 */
      if (s < sB) {
        /* phase 1: hangs under the edge until SCENE_SETTLE_FROM, then a cubic curve (same position and slope there,
           speed 0 at the exact middle), as in the MIS scene */
        const u = clamp01((s - sA) / Math.max(1, sB - sA));
        const u0 = SCENE_SETTLE_FROM;
        let wantY;
        if (u <= u0) {
          wantY = hugAt(u);
        } else {
          const dl = 0.002;
          const p0 = hugAt(u0);
          const m0 = (hugAt(u0 + dl) - hugAt(u0 - dl)) / (2 * dl);
          const span = 1 - u0;
          const t = (u - u0) / span;
          const t2 = t * t; const tt3 = t2 * t;
          wantY = (2 * tt3 - 3 * t2 + 1) * p0 + (tt3 - 2 * t2 + t) * span * m0 + (-2 * tt3 + 3 * t2) * midY;
        }
        dx = dxAt(u);
        x = midX - natX;
        y = wantY - natY;
        sc = SC;
      } else {
        /* phase 2 (t3 = 0): held at the centre; phase 3: shrinks and moves to its place. Both fit in the first
           (1 - MSO_REST_SHARE) of the hold, so the entry is complete before the stage releases; the rest is still. */
        const v = clamp01((s - sB) / Math.max(1, holdT * (1 - MSO_REST_SHARE)));
        t3 = clamp01((v - MSO_HOLD_SHARE) / (1 - MSO_HOLD_SHARE));
        const m = easeInOut2(clamp01(t3 / MSO_MOVE));
        x = lerp(midX - natX, 0, m);
        y = lerp(midY - natY, 0, m);
        sc = lerp(SC, 1, m);
      }
      /* exit: each part slides out toward the start side (ease-in over its own window; sign() mirrors RTL) */
      const d = msoExitD(s, holdT);
      const exitDX = -sign() * window.innerWidth * 1.1;
      const exitAt = (wnd) => (wnd ? exitDX * easeIn2(clamp01((d - wnd[0]) / wnd[1])) : 0);
      gsap.set(msoLogo, { x: x + exitAt(SCENE_EXIT_LOGO), y, scale: sc, transformOrigin: '50% 50%' });
      /* the parts move inside the svg, in svg units: one unit is k * sc screen px. The graphic is not mirrored, so
         the parts keep fixed sides in both directions: the M from the left, the SO from the right (no sign()). */
      const du = dx / (k * sc);
      gsap.set(msoM, { x: -du });
      gsap.set(msoSO, { x: du });

      /* phase 3: the text parts, one after another from the far side (narrow: from below) */
      const fromX = wide() ? sign() * 120 : 0;
      const fromY = wide() ? 0 : 40;
      MSO_PARTS.forEach(([at, dur], i) => {
        if (!parts[i]) return;
        const e = easeOut2(clamp01((t3 - at) / dur));
        gsap.set(parts[i], { x: fromX * (1 - e) + exitAt(exits[i]), y: fromY * (1 - e), opacity: e });
      });

      /* exit: the lower edge rises and the light section follows it (transform only) */
      const lift = msoLiftAt(s);
      gsap.set(msoPanel, { '--bot-shift': lift + 'px' });
      if (msoQuiet && msoNext) gsap.set([msoQuiet, msoNext], { y: msoLiftM() - lift });
    };

    /* the theme models read the lift (same hook as MIS); liftAt takes the absolute scroll, so start is 0 */
    sceneLift.set(msoPanel, { st: { start: 0 }, liftAt: msoLiftAt });

    /* exit length and lift margin in px (layout), no transform on the quiet strip and Contact */
    const msoSetLengths = () => {
      msoPanel.style.setProperty('--mso-exit', msoExitPx() + 'px');
      msoPanel.style.setProperty('--scene-lift', msoLiftM() + 'px');
      if (msoQuiet && msoNext) gsap.set([msoQuiet, msoNext], { y: 0 });
    };
    msoSetLengths();

    /* Before ScrollTrigger measures: the lengths above, and no transform on the logo, its parts, the text, the quiet
       strip or Contact (nothing extends the page) */
    ScrollTrigger.addEventListener('refreshInit', () => {
      msoSetLengths();
      gsap.set(msoLogo, { x: 0, y: 0, scale: 1 });
      gsap.set([msoM, msoSO], { x: 0 });
      gsap.set(parts.filter(Boolean), { x: 0, y: 0 });
    });
    /* after ScrollTrigger.update and the Manufacturing render (registered earlier on the same Lenis event) */
    lenis.on('scroll', () => { if (!ScrollTrigger.isRefreshing) msoRender(); });
    sceneRenders.push(msoRender);   /* last in the 'refresh' listener, after the MIS and Manufacturing renders */
    msoRender();
  }

  /* --- Contact entry (light, sticky stage .contact-stage with a hold --contact-hold), all from the scroll position:
     - the title hangs under the lower cut edge of the MSO panel with SCENE_HUG_GAP while the edge rises, and lands in
       its final place without stopping. Its top is a smooth max of (edge + gap) and its place in the stuck stage (the
       Manufacturing hug: never above edge + gap, no speed jump). The sign is reversed from Manufacturing: the 26vh
       quiet strip lies between the edge and Contact, so the title is pulled up to the edge, not pushed down by it.
       Once the edge has passed, the offset is exactly 0.
     - p, from the scroll where the MSO edge appears at the screen bottom to the end of the sticky range minus
       CONTACT_REST_PX: the hairline, the rings with their details (DOM order, so RTL starts on the right) and the
       form placeholder line.
     Transform and opacity only, on the inner elements: the section keeps the MSO lift transform. The geometry is
     measured at refresh; the render reads only the scroll, the cached values and the MSO lift function (sceneLift).
     Without JS, with reduced motion or without the libraries: hold 0 (the CSS default) and nothing hidden. --- */
  const contactSec = document.getElementById('contact');
  const contactStage = contactSec && contactSec.querySelector('.contact-stage');
  const contactTitle = contactStage && contactStage.querySelector('h2');
  const contactLine = contactStage && contactStage.querySelector('.contact-line');
  const contactForm = contactStage && contactStage.querySelector('.placeholder-line');
  const contactItems = contactStage ? Array.from(contactStage.querySelectorAll('.contact-item')) : [];
  if (contactStage && contactTitle && contactLine && contactItems.length) {
    const rings = contactItems.map((it) => it.querySelector('.contact-ring'));
    const details = contactItems.map((it) => it.querySelector('.contact-detail'));
    const animated = [contactTitle, contactLine, contactForm, ...rings, ...details].filter(Boolean);
    /* layout position in the document (offsetTop/Left ignore transforms, so the lift does not change it) */
    const layoutTop = (el) => { let t = 0; for (let e = el; e; e = e.offsetParent) t += e.offsetTop; return t; };
    const layoutLeft = (el) => { let l = 0; for (let e = el; e; e = e.offsetParent) l += e.offsetLeft; return l; };
    const msoLift = () => (msoPanel ? sceneLift.get(msoPanel) : null);
    /* values measured at refresh */
    const G = { win: false, s0: 0, s1: 0, top0: 0, hold: 0, titleTop: 0, mBot: 0, edgeRise: 0 };
    /* no hold in the tall state (contactFit) */
    const setHold = () => contactSec.style.setProperty('--contact-hold',
      (contactSec.classList.contains('contact-tall') ? 0 : window.innerHeight * CONTACT_HOLD_VH) + 'px');

    const contactMeasure = () => {
      const V = window.innerHeight;
      const C = cutPx();
      const L = msoLift();
      const max = ScrollTrigger.maxScroll(window);
      G.top0 = layoutTop(contactSec);
      G.hold = contactSec.offsetHeight - contactStage.offsetHeight;   /* --contact-hold in px */
      G.titleTop = contactTitle.offsetTop;   /* inside the stage (the sticky stage is its offsetParent) */
      /* end: the end of the sticky range (or the page end if it comes first) minus the rest */
      G.s1 = Math.min(G.top0 + G.hold, max) - CONTACT_REST_PX;
      if (L) {
        /* the MSO lower edge on the screen at scroll s: lowest at the left (mBot - lift - s), rising to the right by C */
        G.mBot = layoutTop(msoPanel) + msoPanel.offsetHeight;
        G.edgeRise = C * clamp01((layoutLeft(contactTitle) - layoutLeft(msoPanel)) / Math.max(1, msoPanel.offsetWidth));
        /* start: the edge's highest point (its right end) reaches the screen bottom. The edge only moves up as the
           scroll grows, so a bisection finds it. */
        const edgeHighAt = (s) => G.mBot - L.liftAt(s - L.st.start) - s - C;
        let lo = 0;
        let hi = Math.max(0, max);
        if (edgeHighAt(lo) <= V) hi = lo;
        for (let k = 0; k < 40 && hi - lo > 0.5; k++) {
          const mid = (lo + hi) / 2;
          if (edgeHighAt(mid) > V) lo = mid; else hi = mid;
        }
        G.s0 = hi;
      } else {
        G.s0 = Math.max(0, G.top0 - V);   /* no MSO scene: Contact's top at the screen bottom */
      }
      G.win = G.s1 - G.s0 >= 1;           /* no usable range (very short page): the panel shows complete */
    };

    const contactRender = () => {
      const s = window.scrollY;
      const V = window.innerHeight;
      const L = msoLift();

      /* title: hangs under the rising edge, lands in its place in the stage */
      let y = 0;
      if (L) {
        const lift = L.liftAt(s - L.st.start);
        const liftM = V * SCENE_LIFT_FACTOR;   /* the MSO lift amount (same formula as msoLiftM) */
        /* the title's top without its own transform: the sticky stage (layout) plus the lift transform on the section */
        const natTop = Math.min(Math.max(G.top0 - s, 0), G.top0 - s + G.hold) + (liftM - lift) + G.titleTop;
        /* its final place: the stage as if already stuck (at 0 until the stage releases, then it moves with it) */
        const place = Math.min(0, G.top0 + G.hold - s) + G.titleTop;
        /* edge + gap above the title's left end (the lowest edge point over the title), at scroll x */
        const edgeAt = (x) => G.mBot - L.liftAt(x - L.st.start) - x - G.edgeRise + SCENE_HUG_GAP;
        /* spring lag: the edge as it was CONTACT_LAG_PX of scroll earlier (clamped at the range start G.s0). The edge
           only rises as the scroll grows, so the lagged edge is at or below the real one; the max keeps the title
           at or below edge(s) + gap also before G.s0, where the clamp would point ahead of s. */
        const sLag = Math.max(s - CONTACT_LAG_PX, G.s0);
        const want = Math.max(edgeAt(sLag), G.mBot - lift - s - G.edgeRise + SCENE_HUG_GAP);
        const dy = want - place;
        const K = CONTACT_HUG_SOFT * V;
        const off = dy >= K ? dy : dy <= -K ? 0 : ((dy + K) * (dy + K)) / (4 * K);   /* smooth max(dy, 0) */
        y = place + off - natTop;
      }
      gsap.set(contactTitle, { y });

      /* the other parts, from p */
      const p = G.win ? clamp01((s - G.s0) / (G.s1 - G.s0)) : 1;
      const span = (a, b, ease) => ease(clamp01((p - a) / (b - a)));   /* [start, end] */
      const part = (at, len, ease) => ease(clamp01((p - at) / len));   /* [start, length] */
      /* the hairline: horizontal on wide screens, vertical below 800px (the .contact-line CSS) */
      const l = span(CONTACT_LINE[0], CONTACT_LINE[1], smooth);
      const wide = window.innerWidth >= 800;
      gsap.set(contactLine, { scaleX: wide ? l : 1, scaleY: wide ? 1 : l, transformOrigin: '50% 50%' });
      rings.forEach((ring, i) => {
        const at = CONTACT_RING_AT + CONTACT_RING_STEP * i;
        const r = part(at, CONTACT_RING_LEN, easeOut2);
        if (ring) gsap.set(ring, { scale: lerp(CONTACT_RING_FROM, 1, r), opacity: r });
        const d = part(at + CONTACT_DETAIL_DELAY, CONTACT_DETAIL_LEN, easeOut2);
        if (details[i]) gsap.set(details[i], { y: CONTACT_DETAIL_RISE * (1 - d), opacity: d });
      });
      if (contactForm) gsap.set(contactForm, { opacity: span(CONTACT_FORM[0], CONTACT_FORM[1], easeOut2) });
    };

    /* Before ScrollTrigger measures: the hold in px, and no inline transform or opacity on the inner elements */
    ScrollTrigger.addEventListener('refreshInit', () => {
      contactFit();   /* clean state, before the hold and before anything measures */
      setHold();
      gsap.set(animated, { clearProps: 'transform,opacity' });
    });
    /* Registered before the main 'refresh' listener, so it runs while the lift transforms are still cleared
       (maxScroll is then the real page end) and before sceneRenders */
    ScrollTrigger.addEventListener('refresh', contactMeasure);
    lenis.on('scroll', () => { if (!ScrollTrigger.isRefreshing) contactRender(); });
    sceneRenders.push(contactRender);   /* last in the 'refresh' listener, after msoRender */
    setHold();
    contactMeasure();
    contactRender();
  }

  /* --- Slow parallax drift of the turquoise glows, against the scroll --- */
  document.querySelectorAll('.lacquer').forEach((panel) => {
    const isHero = panel === hero && heroPin;
    gsap.fromTo(panel, { '--glow-shift': -GLOW_DRIFT_PX + 'px' }, {
      '--glow-shift': GLOW_DRIFT_PX + 'px',
      ease: 'none',
      scrollTrigger: isHero
        ? { start: 0, end: () => heroPin.end + window.innerHeight, scrub: true, invalidateOnRefresh: true }
        : { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  /* --- Chapter logos rise and fade in once as their title view enters --- */
  document.querySelectorAll('.chapter-title:not(#chapter-import-title):not(#chapter-manufacturing-title) .stage-logo').forEach((logo) => {
    gsap.fromTo(logo, { y: LOGO_RISE_PX, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: LOGO_RISE_DURATION,
      ease: 'power2.out',
      scrollTrigger: { trigger: logo.closest('.chapter-title'), start: LOGO_RISE_START, once: true },
    });
  });

  /* --- Progress line: four exact, unsmoothed fills between the boundaries B0..B4 (see firstVisibleAt).
     Each boundary is searched on a function "screen y of its thing at scroll s", written from the same geometry
     and motion formulas as the scenes (they are read here; the scene blocks are untouched). Measured in the
     'refresh' listener after the triggers, lifts and scene lengths are known, before sceneRenders (the lift
     transforms are still cleared, so maxScroll is the real page end). Positions come from offsetTop/offsetLeft,
     which ignore transforms. --- */
  const progressFills = segs.map((sg) => sg.querySelector('.seg-fill'));
  gsap.set(progressFills.filter(Boolean), { scaleX: 0 });
  const writeFill = (i, p) => { if (progressFills[i]) gsap.set(progressFills[i], { scaleX: p }); };
  let progressBounds = null;   /* null until the first refresh: nothing is written before it */
  const layoutTopOf = (el) => { let t = 0; for (let e = el; e; e = e.offsetParent) t += e.offsetTop; return t; };
  const layoutLeftOf = (el) => { let l = 0; for (let e = el; e; e = e.offsetParent) l += e.offsetLeft; return l; };
  const smoothMax0 = (dy, K) => (dy >= K ? dy : dy <= -K ? 0 : ((dy + K) * (dy + K)) / (4 * K));   /* smooth max(dy, 0), as the scenes */

  /* B0: the Import logo drawing. The logo moves with the company scene timeline (scrubbed, no smoothing): its
     trigger range, the logo tween's place in the timeline, its ease and its from/to y and scale are read from the
     live timeline. The scale works around the box centre. */
  function importArtTopFn() {
    const logo = progressImportLogo;
    const host = logo && logo.closest('.stage, .chapter-content');
    if (!host) return null;
    const w = logo.offsetWidth;
    const h = logo.offsetHeight;
    const cyDoc = layoutTopOf(logo) + h / 2;
    const art = PROGRESS_ART_TOP_IMPORT * w - h / 2;   /* drawing top from the box centre, at scale 1 */
    if (importSceneFlight) return (s) => cyDoc - s + art;   /* flight widths: the final layout place, never the flying one */
    const st = ScrollTrigger.getAll().find((t) => t.trigger === host && t.animation && typeof t.animation.getChildren === 'function');
    const tl = st && st.animation;
    const tw = tl && tl.getChildren(false, true, false).find((t) => t.targets()[0] === logo);
    if (!tw) return (s) => cyDoc - s + art;
    const from = tw.vars.startAt || {};
    const num = (v, d) => (typeof v === 'function' ? v(0, logo, [logo]) : v === undefined ? d : parseFloat(v));
    const y0 = num(from.y, 0);
    const y1 = num(tw.vars.y, 0);
    const k0 = num(from.scale, 1);
    const k1 = num(tw.vars.scale, 1);
    const ease = gsap.parseEase(tw.vars.ease || (tl.vars.defaults && tl.vars.defaults.ease) || 'none');
    const t0 = tw.startTime();
    const dur = Math.max(1e-6, tw.duration());
    const tlDur = tl.duration();
    const a = st.start;
    const len = Math.max(1, st.end - st.start);
    return (s) => {
      const e = ease(clamp01((clamp01((s - a) / len) * tlDur - t0) / dur));
      return cyDoc - s + lerp(y0, y1, e) + lerp(k0, k1, e) * art;
    };
  }

  /* B1, B3: the highest point of a panel's slanted top edge is its right end, at the panel top plus the cut travel
     shift (the top-travel trigger, as in the clip-path and the theme models) */
  function panelEdgeTopFn(panel) {
    if (!panel) return null;
    const top = layoutTopOf(panel);
    const tST = topTravel.get(panel);
    return (s) => top - s +
      (tST ? CUT_TRAVEL_PX * (1 - clamp01((s - tST.start) / Math.max(1, tST.end - tST.start))) : 0);
  }

  /* B2: the Manufacturing logo drawing: its centre and scale as in the Manufacturing render (phase 1 under the
     rising MIS edge, then phases 2 and 3), with the MIS lift from sceneLift */
  function mfgArtTopFn() {
    if (!mfgLogo || !mfgStage || !mfgScene || !mfgHost) return null;
    const V = window.innerHeight;
    const C = cutPx();
    const SC = MFG_LOGO_SCALE;
    const sgn = document.documentElement.dir === 'rtl' ? -1 : 1;
    const w = mfgLogo.offsetWidth;
    const h = mfgLogo.offsetHeight;
    const art = PROGRESS_ART_TOP_MANUFACTURING * w - h / 2;   /* drawing top from the box centre, at scale 1 */
    const hostTop = layoutTopOf(mfgHost);
    const hostLeft = layoutLeftOf(mfgHost) - window.scrollX;
    const W = mfgHost.offsetWidth;
    const holdT = mfgHost.offsetHeight - mfgStage.offsetHeight;
    const innerTop = mfgScene.offsetTop + mfgLogo.offsetTop;
    const ent = misPanel && misStage ? sceneLift.get(misPanel) : null;
    const holdM = ent ? misPanel.offsetHeight - misStage.offsetHeight : 0;
    const misH = ent ? misPanel.offsetHeight : 0;
    const midX = hostLeft + W / 2;
    const midY = V / 2;
    const K = MFG_HUG_SOFT * V;
    return (s) => {
      let liftEndS = hostTop;
      let u1 = 1;
      let lift = 0;
      let liftMax = 0;
      let edgeLeftY = 0;
      if (ent) {
        const st0 = ent.st.start;
        liftEndS = st0 + V + C + holdM;
        const liftStartS = st0 + V + C + holdM * (SCENE_B_SHARE + SCENE_C_SHARE) +
          holdM * (1 - SCENE_B_SHARE - SCENE_C_SHARE) * SCENE_LIFT_START;
        u1 = holdM > 0 ? clamp01((s - liftStartS) / Math.max(1, liftEndS - liftStartS)) : 1;
        lift = ent.liftAt(s - st0);
        liftMax = holdM > 0 ? V * SCENE_LIFT_FACTOR : 0;
        edgeLeftY = st0 + V + misH - lift - s;
      }
      if (ent && s < liftEndS) {
        const cx = midX + sgn * MFG_ENTER_FROM * W * (1 - easeOut2(u1));
        const xLeft = cx - (w * SC) / 2;
        const edgeY = edgeLeftY - C * clamp01((xLeft - hostLeft) / W);
        let off = smoothMax0(edgeY + SCENE_HUG_GAP + (h * SC) / 2 - midY, K);
        off *= 1 - smooth(clamp01((u1 - MFG_HUG_LOCK) / (1 - MFG_HUG_LOCK)));
        return midY + off + SC * art;
      }
      const tLayout = hostTop - s;
      const stageTop = Math.min(Math.max(tLayout, 0), tLayout + holdT) + (liftMax - lift);
      const natY = stageTop + innerTop + h / 2;
      const v = clamp01((s - liftEndS) / Math.max(1, hostTop + holdT - liftEndS));
      const t3 = clamp01((v - MFG_HOLD_SHARE) / (1 - MFG_HOLD_SHARE));
      const k = easeInOut2(clamp01(t3 / MFG_MOVE));
      return lerp(midY, natY, k) + lerp(SC, 1, k) * art;
    };
  }

  /* B4: the Contact title top as in the Contact render (it hangs under the rising MSO lower edge, with the spring
     lag clamped at the scroll where that edge appears, then lands in its place in the sticky stage) */
  function contactTitleTopFn() {
    if (!contactSec || !contactStage || !contactTitle) return null;
    const V = window.innerHeight;
    const top0 = layoutTopOf(contactSec);
    const hold = contactSec.offsetHeight - contactStage.offsetHeight;
    const titleTop = contactTitle.offsetTop;
    const L = msoPanel ? sceneLift.get(msoPanel) : null;
    if (!L) return (s) => Math.min(Math.max(top0 - s, 0), top0 - s + hold) + titleTop;
    const C = cutPx();
    const mBot = layoutTopOf(msoPanel) + msoPanel.offsetHeight;
    const edgeRise = C * clamp01((layoutLeftOf(contactTitle) - layoutLeftOf(msoPanel)) / Math.max(1, msoPanel.offsetWidth));
    const edgeHighAt = (s) => mBot - L.liftAt(s - L.st.start) - s - C;
    let lo = 0;
    let hi = Math.max(0, ScrollTrigger.maxScroll(window));
    if (edgeHighAt(lo) <= V) hi = lo;
    for (let k = 0; k < 40 && hi - lo > 0.5; k++) {
      const mid = (lo + hi) / 2;
      if (edgeHighAt(mid) > V) lo = mid; else hi = mid;
    }
    const s0 = hi;
    const K = CONTACT_HUG_SOFT * V;
    const edgeAt = (x) => mBot - L.liftAt(x - L.st.start) - x - edgeRise + SCENE_HUG_GAP;
    return (s) => {
      const place = Math.min(0, top0 + hold - s) + titleTop;
      const want = Math.max(edgeAt(Math.max(s - CONTACT_LAG_PX, s0)), edgeAt(s));
      return place + smoothMax0(want - place, K);
    };
  }

  function measureProgress() {
    const V = window.innerHeight;
    const max = ScrollTrigger.maxScroll(window);
    /* fallback if a thing is missing: the section top at the screen bottom */
    const plain = (el) => { const t = el ? layoutTopOf(el) : max + V; return (s) => t - s; };
    const fns = [
      importArtTopFn() || plain(chapters[0]),
      panelEdgeTopFn(misPanel) || plain(chapters[1]),
      mfgArtTopFn() || plain(chapters[2]),
      panelEdgeTopFn(msoPanel) || plain(chapters[3]),
      contactTitleTopFn() || plain(progressContact),
    ];
    return orderBounds(fns.map((f) => firstVisibleAt(f, V, max)), max);
  }
  lenis.on('scroll', () => { if (!ScrollTrigger.isRefreshing) applyProgress(progressBounds, window.scrollY, writeFill); });

  /* --- Theme models from the real ScrollTrigger ranges --- */
  function buildMotionModels() {
    const c = cutPx();
    return darkPanels.map((panel) => {
      const H = panel.offsetHeight;
      const topCut = panel.classList.contains('cut-top') ? c : 0;
      const botCut = panel.classList.contains('cut-bottom') ? c : 0;

      if (panel === hero && heroPin) {
        const pS = heroPin.start;
        const pE = heroPin.end;
        const docTop = pS;  /* start 'top top' */
        const exit = heroExitShift();
        const eS = heroExitST ? heroExitST.start : pE - HANDOFF_OVERLAP;
        const eE = heroExitST ? heroExitST.end : pE;
        const entry = heroEntryShift();
        const nS = heroEntryST ? heroEntryST.start : 0;
        const nE = heroEntryST ? heroEntryST.end : CUT_TRAVEL_PX;
        return {
          topCut: 0, botCut,
          viewTop: (s) => (s < pS ? docTop - s : s <= pE ? docTop - pS : docTop - s + (pE - pS)),
          topEdge: () => 0,
          bottomEdge: (s) => H - botCut / 2 +
            (1 - clamp01((s - nS) / Math.max(1, nE - nS))) * entry -
            heroEase(clamp01((s - eS) / Math.max(1, eE - eS))) * exit,
        };
      }

      const docTop = panel.getBoundingClientRect().top + window.scrollY;
      const tST = topTravel.get(panel);
      const bST = bottomTravel.get(panel);
      const L = sceneLift.get(panel);   /* scene panels: the lower edge follows the D lift */
      return {
        topCut, botCut,
        viewTop: (s) => docTop - s,
        topEdge: (s) => topCut / 2 +
          (tST ? CUT_TRAVEL_PX * (1 - clamp01((s - tST.start) / Math.max(1, tST.end - tST.start))) : 0),
        bottomEdge: (s) => H - botCut / 2 -
          (L ? L.liftAt(s - L.st.start)
            : bST ? CUT_TRAVEL_PX * clamp01((s - bST.start) / Math.max(1, bST.end - bST.start)) : 0),
      };
    });
  }

  ScrollTrigger.addEventListener('refresh', () => {
    heroShiftGuard();
    heroClipSync(true);
    models = buildMotionModels();
    rebuildThemes(ScrollTrigger.maxScroll(window));
    applyThemes(lenis.scroll);
    progressBounds = measureProgress();
    applyProgress(progressBounds, window.scrollY, writeFill);
    sceneRenders.forEach((r) => r());   /* last: puts the lift transforms back after everything is measured */
  });

  /* One cheap comparison per scroll update, no layout reads */
  lenis.on('scroll', (l) => applyThemes(l.scroll));

  /* Logos load after layout: recompute positions once everything is loaded. */
  ScrollTrigger.sort();
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
