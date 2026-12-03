/* Massoud Pharma Group: hero logo reveal and full lockup (flat 2D vector, GSAP core only).
   Ported from the approved sample in folder hero-lockup-test. Test values, tune by eye.
   1. Two thin lines shoot in from outside the screen like arrows, at slightly random angles.
   2. Each arrow reaches the outline of M and P and turns into a pen that winds along it. G has no lines.
   3. M and P fill as one ribbon; then G fades in from 0 to 100. The outline fades out.
   4. The mark glides left, the vertical line is drawn, the text appears with a diagonal mask.
   Intro order: empty hero, then the logo forms, then the headline, rule, paragraph, header and progress line.
   Scroll exit (setupExit, called from main.js): the lockup comes apart as the hero leaves: text sweeps out, the line
   retracts, the mark glides back to the center, turns into its outline, the outline unwinds into two thin lines that
   fly to the header corner and settle there as the small mark only. Driven by scroll position (a pure function of
   progress), so it plays backwards when scrolling up. The header is taller at the top and shrinks during the exit.
   Called from main.js: initHeroLockup({ lenis }) or initHeroLockup({ reduced: true }). */
(function () {
'use strict';

/* ===== Scroll during the intro (decided by testing: both modes are built) =====
   'jump': the first scroll intent jumps the intro to its end, then scroll works normally.
   'lock': scroll is stopped until the intro ends. */
const INTRO_SCROLL_MODE = 'jump';
const SKIP_IF_SCROLLED_PX = 2;     /* page opened already scrolled further than this: no intro, final state */
const READY_TIMEOUT_MS = 4000;     /* the intro never waits longer than this for load and fonts */

/* ===== Size: the lockup is a share of the longest headline line ===== */
const LOCKUP_WIDTH_RATIO = 0.7;
const LOCKUP_WIDTH_RATIO_NARROW = 0.9;                        /* screens narrower than 600px */
const NARROW_SCREEN = window.matchMedia('(max-width: 599px)'); /* same width limit as the phone rule in style.css, without its landscape part */

/* ===== Arrows =====
   Only M and P are formed by lines. G has no lines: it fades in at the end. */
const ARROW_START_DELAY = 0.35;    /* quiet beat before the first arrow */
const ARROW_STAGGER = 0.09;        /* gap between one arrow and the next */
const ARROW_DURATION = 0.8;        /* flight time of each arrow */
const ARROW_EASE = 'power3.in';    /* speeds up like an arrow */
const ARROW_TRAVEL_PX = 900;       /* start distance from the entry point, in screen px: always starts outside the screen */
const ARROW_TAIL_PX = 170;         /* visible length of an arrow, in screen px */
const HAIRLINE_PX = 1.8;           /* thickness of the arrows and of the traced outline, in screen px */
const ARROW_ANGLE_JITTER = 10;     /* degrees, different on every play */
const ARROW_EXIT = 0.18;           /* the arrow tail catches its head and disappears */

/* ===== Tracing the outline ===== */
const TRACE_SPEED = 1100;          /* logo units per second, same for every pen */
const TRACE_EASE = 'none';

/* ===== Fill ===== */
const FILL_DELAY = 0.55;           /* after the last arrow arrives */
const FILL_MP_DURATION = 1.3;      /* M and P: one continuous ribbon */
const FILL_G_FADE = 0.7;           /* G: fades in from 0 to 100, after P is completely full */
const FILL_EASE = 'power2.inOut';
const FILL_G_EASE = 'power1.inOut';
const OUTLINE_FADE_OUT = 0.25;     /* the traced outline disappears under the fill */

/* ===== Lockup (new). All values are TEST values: tune by eye. ===== */
const GLIDE_START_AFTER_FILL = 0;   /* seconds after the G is fully in. The glide follows the fill with no scale step and no hold */
const GLIDE_DURATION = 0.9;        /* the mark glides left until the lockup is centered */
const GLIDE_EASE = 'power3.inOut';
const LINE_START_FRACTION = 0.65;  /* the line starts when this part of the glide has passed: the G must clear the line first */
const LINE_EASE = 'power2.out';    /* the line finishes exactly when the glide finishes */
const LINE_HIDDEN_OFFSET = 1.1;    /* hides the line pen dash and its round cap before the start (attribute, not CSS) */
const TEXT_DELAY = 0;              /* quiet beat between the end of the glide and the text sweep */
const TEXT_SWEEP_DURATION = 0.8;
const TEXT_SWEEP_EASE = 'power2.out';
const TEXT_STAGGER = 0.12;         /* PHARMA GROUP starts this much after MASSOUD */
const TEXT_ANGLE = 23;             /* mask edge, degrees from vertical, leaning like the legs of the M (Insights: proposal) */

/* Geometry (mark units, same as the approved prototype) */
const MARK_CENTER_X = 441.85;      /* center of the mark: bounding box 26.4 to 857.3 */
const MARK_CENTER_Y = 202.3;       /* center of the mark (used by setSettle, which now only resets to scale 1) */
/* Text geometry (lockup units, the group #lockup) */
const TEXT_LEFT = 17797.97;
const TEXT_RIGHT = 28487.37;
const TEXT_TOP = -300;             /* clip bands reach beyond the letters */
const TEXT_BOTTOM = 4300;
const TEXT_BAND_SPLIT = 1840;      /* between MASSOUD (bottom 1651) and PHARMA (top 2031), measured */
const TEXT_REF_Y = 3071;           /* the edge x is measured at this height (text baseline) */
const CLIP_LEFT = 15000;           /* left side of the clip polygons: far left of the text */


/* ===== Text reveal after the lockup (calm and luxurious: no overshoot, no rotation, no letter by letter) ===== */
const TEXT_IN_AFTER_GLIDE = 0.5;   /* seconds after the glide ends, while the lockup text is still sweeping in */
const WORD_RISE_PERCENT = 60;      /* each word rises this much of its own height from behind a mask while fading in */
const WORD_DURATION = 1.1;
const WORD_STAGGER = 0.09;
const WORD_EASE = 'power3.out';
const RULE_DELAY = 0.55;           /* the turquoise rule under the headline grows from its center */
const RULE_DURATION = 0.9;
const RULE_EASE = 'power2.inOut';
const PARAGRAPH_DELAY = 0.7;
const PARAGRAPH_RISE_PX = 16;
const PARAGRAPH_DURATION = 1.0;
const PARAGRAPH_EASE = 'power2.out';
/* ===== Scroll exit and header flight. All values are TEST values: tune by eye. =====
   Each range is [from, to] as a share of the exit scroll (0 = hero at rest, 1 = mark settled in the header). */
const EXIT_PAST_HANDOFF_PX = 100;  /* the exit ends this far after the hero's lower edge starts to sweep up */
const HEADER_TOP_PX = 88;          /* header height at the top (mirrors --header-top-h); it shrinks to --header-h */
const EX_TEXT_B = [0.00, 0.22];    /* PHARMA GROUP sweeps out first ... */
const EX_TEXT_A = [0.04, 0.26];    /* ... then MASSOUD (reverse of the formation) */
const EX_LINE   = [0.08, 0.26];    /* the vertical line retracts */
const EX_GLIDE  = [0.24, 0.52];    /* the mark glides back to the center */
const EX_FILL   = [0.50, 0.60];    /* the fill gives way to the outline */
const EX_UNRAVEL = [0.58, 0.76];   /* the outline unwinds back to its two entry points */
const EX_FLY    = [0.66, 0.92];    /* the two thin lines fly to the header corner */
const EX_TAIL_GROW = [0.66, 0.74]; /* each line grows its tail as it leaves */
const EX_TAIL_SHRINK = [0.90, 0.97]; /* ... and the tail catches its head on arrival */
const EX_HEADER_IN = [0.88, 1.00]; /* the small mark appears in the header as the lines arrive */
const EX_NAV    = [0.60, 0.90];    /* the header tabs slide aside to make room, ready before the lines arrive */

const HEADER_DELAY = 0.95;         /* header, then the progress line, fade in last */
const PROGRESS_DELAY = 1.15;
const CHROME_FADE = 0.8;

/* Entry points on the logo outline (logo units) and the direction each arrow travels
   (degrees: 0 = right, 90 = down). Each arrow comes from outside the logo.
   Two pens on the M-P outline, each runs forward to the other pen's entry. */
const ENTRIES = [
  { x: 26.4,  y: 312.1, angle: -50 },   /* bottom-left corner of the M, from below left */
  { x: 380.6, y: 94.9,  angle: 55 }     /* start of the P top bar, from above left */
];

const HIDDEN_OFFSET = 1.04;        /* hides the fill pen dash and its round cap before the start (attribute: CSS tweens round it) */

/* Pen start and span on the M-P outline, measured once with the same method as the sample (4000 samples).
   Fixed numbers: no heavy measuring while the page loads. */
const PENS_MEASURED = [
  { start: 0.4215, span: 0.4895, len: 2847.0337 },
  { start: 0.911,  span: 0.5105, len: 2847.0337 }
];

function init(opts) {
opts = opts || {};
const root = document.documentElement;
const logo = document.getElementById('logo');
const header = document.getElementById('header');
const progress = document.getElementById('progress');
const h1 = document.querySelector('#hero .stage-big');
const para = document.querySelector('#hero .stage-small');
const chrome = [header, progress, para].filter(Boolean);

function revealAll() {
  /* Back to the stylesheet: nothing hidden, no inline leftovers */
  root.classList.remove('intro-pending');
  if (window.__introFailsafe) { clearTimeout(window.__introFailsafe); window.__introFailsafe = null; }
  [header, progress, para, h1].forEach((el) => {
    if (!el) return;
    el.style.removeProperty('opacity'); el.style.removeProperty('visibility'); el.style.removeProperty('transform');
  });
  if (h1) h1.style.removeProperty('--ul');
  words.forEach((w) => { w.style.removeProperty('opacity'); w.style.removeProperty('transform'); });
}

/* Headline split into words, each behind its own mask. Text and look are unchanged. */
const words = [];
if (h1) {
  const text = h1.textContent.trim().replace(/\s+/g, ' ');
  h1.setAttribute('aria-label', text);
  h1.textContent = '';
  text.split(' ').forEach((word, i, all) => {
    const mask = document.createElement('span');
    mask.className = 'hero-word';
    mask.setAttribute('aria-hidden', 'true');
    const inner = document.createElement('span');
    inner.className = 'hero-word-in';
    inner.textContent = word;
    mask.appendChild(inner);
    h1.appendChild(mask);
    if (i < all.length - 1) h1.appendChild(document.createTextNode(' '));
    words.push(inner);
  });
}

if (!logo) { revealAll(); return; }

const art = document.getElementById('logo-art');
const contours = document.getElementById('contours');
const arrowsGroup = document.getElementById('arrows');
const arrows = Array.from(document.querySelectorAll('#arrows .arrow'));
const tracers = ['c-mp-a', 'c-mp-b'].map((id) => document.getElementById(id));
const fillMP = document.getElementById('pen-mp');
const fillG = document.getElementById('pen-g');
const glyphG = document.getElementById('fill-g');
const markShift = document.getElementById('mark-shift');
const markSettle = document.getElementById('mark-settle');
const lineArt = document.getElementById('line-art');
const linePen = document.getElementById('line-pen');
const textArt = document.getElementById('text-art');
const clipA = document.getElementById('clip-a');
const clipB = document.getElementById('clip-b');

let tl = null;
let introRunning = false;          /* the exit is paused while the intro plays */
let unitPx = 0;                    /* screen px of one logo unit, set by sizeLockup */

/* The mark starts centered on the stage and glides left by the distance that centers the whole lockup */
const vb = logo.viewBox.baseVal;
const DX_START = (vb.x + vb.width / 2) - MARK_CENTER_X;
const TAN = Math.tan((TEXT_ANGLE * Math.PI) / 180);

function setShift(dx) { markShift.setAttribute('transform', `translate(${dx} 0)`); }
function setSettle(k) {
  markSettle.setAttribute('transform',
    `translate(${MARK_CENTER_X} ${MARK_CENTER_Y}) scale(${k}) translate(${-MARK_CENTER_X} ${-MARK_CENTER_Y})`);
}

/* Slanted band: visible part is left of an edge that leans like '/' (lower points are further left) */
function edgeX(xe, y) { return xe + (TEXT_REF_Y - y) * TAN; }
function setBand(poly, y0, y1, xe) {
  poly.setAttribute('points',
    `${CLIP_LEFT},${y0} ${edgeX(xe, y0)},${y0} ${edgeX(xe, y1)},${y1} ${CLIP_LEFT},${y1}`);
}
const SWEEP_FROM = TEXT_LEFT - (TEXT_REF_Y - TEXT_TOP) * TAN - 60;      /* every point of the band is left of the text */
const SWEEP_TO = TEXT_RIGHT + (TEXT_BOTTOM - TEXT_REF_Y) * TAN + 60;    /* every point of the band is right of the text */
function setTextSweep(a, b) {
  setBand(clipA, TEXT_TOP, TEXT_BAND_SPLIT, a);
  setBand(clipB, TEXT_BAND_SPLIT, TEXT_BOTTOM, b);
}


const pens = PENS_MEASURED.map((m, k) => ({
  el: tracers[k], start: m.start, span: m.span, seconds: (m.span * m.len) / TRACE_SPEED,
}));

/* Width of the longest line of the headline, from the positions of its words */
function longestLine() {
  const lines = new Map();
  words.forEach((w) => {
    const r = w.parentNode.getBoundingClientRect();
    const key = Math.round(r.top);
    const l = lines.get(key) || { left: Infinity, right: -Infinity };
    l.left = Math.min(l.left, r.left); l.right = Math.max(l.right, r.right);
    lines.set(key, l);
  });
  let best = 0;
  lines.forEach((l) => { best = Math.max(best, l.right - l.left); });
  return best;
}

/* The lockup is a share of the longest headline line (a bigger share on narrow screens); thin lines keep their screen thickness */
function sizeLockup() {
  const line = longestLine();
  if (!line) return;
  const width = line * (NARROW_SCREEN.matches ? LOCKUP_WIDTH_RATIO_NARROW : LOCKUP_WIDTH_RATIO);
  unitPx = width / vb.width;
  logo.style.setProperty('--hero-lockup-width', width + 'px');
  logo.style.setProperty('--lockup-hairline', String(HAIRLINE_PX / unitPx));
}

function setPen(pen, d) {
  pen.el.setAttribute('stroke-dasharray', `${d} ${1 - d}`);
  pen.el.setAttribute('stroke-dashoffset', String(-pen.start));
}

function markFinal() {
  /* The mask is removed at the end, so the last frame is the original logo, not a masked copy. */
  art.removeAttribute('mask');
  [contours, arrowsGroup].forEach((el) => { el.style.opacity = '0'; el.style.visibility = 'hidden'; });
  setSettle(1);
}

function showFinal() {
  /* Final state: lockup complete, no masks and no clip left, everything on the page visible. */
  markFinal();
  setShift(0);
  lineArt.removeAttribute('mask');
  textArt.removeAttribute('clip-path');
  logo.classList.remove('is-pending');
  revealAll();
  introRunning = false;
  exitSync();
}

/* ===== Scroll exit and header flight ===== */
const headerLogo = document.getElementById('header-logo');
const headerLogoSvg = headerLogo ? headerLogo.querySelector('svg') : null;
if (headerLogoSvg && art && !headerLogoSvg.firstChild) {
  /* The header gets its own copy of the mark (fill only), no ids and no mask */
  const copy = art.cloneNode(true);
  copy.removeAttribute('id'); copy.removeAttribute('mask'); copy.removeAttribute('style');
  copy.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
  copy.querySelectorAll('[style]').forEach((n) => n.removeAttribute('style'));
  headerLogoSvg.appendChild(copy);
}

let exitST = null;
let exitP = 0;
let exitOn = false;
let exitTargets = null;
let exitCfg = null;
const EASE_CACHE = {};
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
function seg(p, range, ease) {
  const t = clamp01((p - range[0]) / (range[1] - range[0]));
  if (!ease || ease === 'none') return t;
  return (EASE_CACHE[ease] || (EASE_CACHE[ease] = gsap.parseEase(ease)))(t);
}
function finalHeaderH() { return parseFloat(getComputedStyle(root).getPropertyValue('--header-h')) || 64; }

/* Where each thin line lands: the same entry point on the small mark in the header, in mark units */
function getExitTargets() {
  if (exitTargets) return exitTargets;
  const m = logo.getScreenCTM();
  if (!m || !headerLogoSvg) return null;
  const r = headerLogoSvg.getBoundingClientRect();
  const top = finalHeaderH() / 2 - r.height / 2;            /* the header logo is centered in the final header height */
  const inv = m.inverse();
  const vbH = 219.9, vbW = 830.9, vbX = 26.4, vbY = 92.5;
  exitTargets = ENTRIES.map((e) => {
    const sx = r.left + ((e.x - vbX) / vbW) * r.width;
    const sy = top + ((e.y - vbY) / vbH) * r.height;
    const q = new DOMPoint(sx, sy).matrixTransform(inv);
    return { x: q.x - DX_START, y: q.y };                  /* the mark is centered (shift = DX_START) while the lines fly */
  });
  return exitTargets;
}

function exitRest() {
  if (!exitOn) return;
  exitOn = false;
  markFinal();                                             /* final lockup: mark fill, no outline, no lines */
  art.style.removeProperty('opacity');
  setShift(0);
  lineArt.removeAttribute('mask');
  textArt.removeAttribute('clip-path');
  arrows.forEach((a) => { a.style.removeProperty('opacity'); });
  if (headerLogo) { headerLogo.style.removeProperty('opacity'); headerLogo.style.removeProperty('visibility'); }
}

function exitApply(p) {
  if (!exitOn) {
    exitOn = true;
    lineArt.setAttribute('mask', 'url(#line-mask)');
    textArt.setAttribute('clip-path', 'url(#text-clip)');
  }
  /* Text sweeps out, the line retracts */
  setTextSweep(
    lerp(SWEEP_TO, SWEEP_FROM, seg(p, EX_TEXT_A, 'power2.in')),
    lerp(SWEEP_TO, SWEEP_FROM, seg(p, EX_TEXT_B, 'power2.in')));
  linePen.setAttribute('stroke-dashoffset', String(lerp(0, LINE_HIDDEN_OFFSET, seg(p, EX_LINE, 'power2.in'))));
  /* The mark glides back to the center */
  setShift(lerp(0, DX_START, seg(p, EX_GLIDE, 'power3.inOut')));
  /* Fill gives way to the outline, which unwinds */
  const f = seg(p, EX_FILL, 'none');
  const un = seg(p, EX_UNRAVEL, 'power2.inOut');
  art.style.opacity = String(1 - f);
  const showOutline = f > 0 && un < 1;
  contours.style.visibility = showOutline ? 'visible' : 'hidden';
  contours.style.opacity = showOutline ? String(f) : '0';
  pens.forEach((pen) => setPen(pen, pen.span * (1 - un)));
  /* Two thin lines fly to the header corner and land on the same entry points of the small mark */
  const fl = seg(p, EX_FLY, 'power2.inOut');
  const grow = seg(p, EX_TAIL_GROW, 'none');
  const shrink = seg(p, EX_TAIL_SHRINK, 'none');
  const flying = p >= EX_FLY[0] && p < EX_TAIL_SHRINK[1];
  arrowsGroup.style.visibility = flying ? 'visible' : 'hidden';
  arrowsGroup.style.opacity = flying ? '1' : '0';
  const targets = flying ? getExitTargets() : null;
  if (targets) {
    const tail = unitPx ? ARROW_TAIL_PX / unitPx : 150;
    ENTRIES.forEach((e, i) => {
      const t = targets[i];
      const dx = t.x - e.x, dy = t.y - e.y;
      const arrow = arrows[i];
      arrow.setAttribute('transform', `translate(${e.x} ${e.y}) rotate(${(Math.atan2(dy, dx) * 180) / Math.PI})`);
      arrow.style.opacity = '1';
      arrow.querySelector('.arrow-move').setAttribute('transform', `translate(${Math.hypot(dx, dy) * fl} 0)`);
      arrow.querySelector('line').setAttribute('x1', String(-tail * grow * (1 - shrink)));
    });
  }
  /* The small mark appears in the header as the lines arrive */
  if (headerLogo) {
    const h = seg(p, EX_HEADER_IN, 'none');
    headerLogo.style.opacity = String(h);
    headerLogo.style.visibility = h > 0 ? 'visible' : 'hidden';
  }
}

function exitSync() {
  if (!exitST) return;
  /* Header height: taller at the top, shrinking to its final height as the exit runs (also during the intro, so nothing jumps later) */
  root.style.setProperty('--header-live', lerp(HEADER_TOP_PX, finalHeaderH(), clamp01(exitP)) + 'px');
  root.style.setProperty('--nav-t', String(seg(exitP, EX_NAV, 'power2.inOut')));
  if (introRunning) return;
  if (exitP <= 0) exitRest(); else exitApply(exitP);
}

function setupExit(cfg) {
  exitCfg = cfg || {};
  if (exitST || typeof ScrollTrigger === 'undefined' || typeof gsap === 'undefined' || !art) return;
  exitST = ScrollTrigger.create({
    start: 0,
    end: () => (exitCfg.handoffStart ? exitCfg.handoffStart() : 500) + EXIT_PAST_HANDOFF_PX,
    invalidateOnRefresh: true,
    onUpdate: (s) => { exitP = s.progress; exitSync(); },
    onRefresh: (s) => { exitTargets = null; exitP = s.progress; exitSync(); },
  });
  exitP = exitST.progress;
  exitSync();
}

/* Without the exit (reduced motion, no libraries): the header logo simply appears once the hero lockup has left */
function reducedHeaderLogo() {
  const update = () => {
    const r = logo.getBoundingClientRect();
    root.classList.toggle('header-logo-on', r.bottom < finalHeaderH());
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

function play(onDone) {
  introRunning = true;
  if (tl) tl.kill();
  const travel = unitPx ? ARROW_TRAVEL_PX / unitPx : 700;     /* logo units */
  const tail = unitPx ? ARROW_TAIL_PX / unitPx : 150;

  art.setAttribute('mask', 'url(#draw)');
  gsap.set([contours, arrowsGroup], { autoAlpha: 1 });
  gsap.set(fillMP, { attr: { 'stroke-dashoffset': HIDDEN_OFFSET } });
  gsap.set(fillG, { attr: { 'stroke-dashoffset': 0 } });   /* G is fully revealed in the mask; its fade does the work */
  gsap.set(glyphG, { opacity: 0 });
  setSettle(1);
  setShift(DX_START);
  lineArt.setAttribute('mask', 'url(#line-mask)');
  textArt.setAttribute('clip-path', 'url(#text-clip)');
  gsap.set(linePen, { attr: { 'stroke-dashoffset': LINE_HIDDEN_OFFSET } });
  setTextSweep(SWEEP_FROM, SWEEP_FROM);
  pens.forEach((pen) => setPen(pen, 0));

  /* Text and chrome stay hidden until their turn: the first thing on screen is the logo */
  gsap.set(chrome, { autoAlpha: 0 });
  if (para) gsap.set(para, { y: PARAGRAPH_RISE_PX });
  if (h1) gsap.set(h1, { autoAlpha: 1, '--ul': 0 });
  gsap.set(words, { yPercent: WORD_RISE_PERCENT, opacity: 0 });
  root.classList.remove('intro-pending');
  logo.classList.remove('is-pending');

  tl = gsap.timeline({ onComplete: () => { showFinal(); if (onDone) onDone(); } });
  let lastArrival = 0;

  ENTRIES.forEach((e, i) => {
    const angle = e.angle + (Math.random() * 2 - 1) * ARROW_ANGLE_JITTER;
    const arrow = arrows[i];
    const move = arrow.querySelector('.arrow-move');
    const line = arrow.querySelector('line');
    arrow.setAttribute('transform', `translate(${e.x} ${e.y}) rotate(${angle})`);
    gsap.set(line, { attr: { x1: -tail } });
    gsap.set(arrow, { opacity: 0 });

    const at = ARROW_START_DELAY + i * ARROW_STAGGER;
    const arrival = at + ARROW_DURATION;
    lastArrival = Math.max(lastArrival, arrival);

    /* Phase 1: the arrow flies in a straight line to its entry point, from outside the screen */
    tl.fromTo(move, { x: -travel }, { x: 0, duration: ARROW_DURATION, ease: ARROW_EASE }, at);
    tl.to(arrow, { opacity: 1, duration: 0.15, ease: 'none' }, at);
    tl.to(line, { attr: { x1: 0 }, duration: ARROW_EXIT, ease: 'none' }, arrival);

    /* Phase 2: from the entry point the pen winds along the outline */
    const pen = pens[i];
    const proxy = { d: 0 };
    tl.to(proxy, { d: pen.span, duration: pen.seconds, ease: TRACE_EASE, onUpdate: () => setPen(pen, proxy.d) }, arrival);
  });

  /* Phase 3: the logo fills with its colour, following the ribbon */
  const fillAt = lastArrival + FILL_DELAY;
  tl.to(fillMP, { attr: { 'stroke-dashoffset': 0 }, duration: FILL_MP_DURATION, ease: FILL_EASE }, fillAt)
    .to(glyphG, { opacity: 1, duration: FILL_G_FADE, ease: FILL_G_EASE })
    .addLabel('fillEnd');

  tl.to(contours, { autoAlpha: 0, duration: OUTLINE_FADE_OUT, ease: 'none' }, `fillEnd-=${OUTLINE_FADE_OUT}`);

  /* The approved mark animation ends here (without the old settle step). */
  tl.addLabel('glideStart', `fillEnd+=${GLIDE_START_AFTER_FILL}`);
  tl.call(markFinal, null, 'fillEnd');

  /* Phase 4: the mark glides left; the line is drawn as the glide ends; then the text sweeps in */
  const shift = { dx: DX_START };
  tl.to(shift, { dx: 0, duration: GLIDE_DURATION, ease: GLIDE_EASE, onUpdate: () => setShift(shift.dx) }, 'glideStart');
  const lineAt = GLIDE_DURATION * LINE_START_FRACTION;
  tl.to(linePen, { attr: { 'stroke-dashoffset': 0 }, duration: GLIDE_DURATION - lineAt, ease: LINE_EASE }, `glideStart+=${lineAt}`);
  tl.addLabel('glideEnd', `glideStart+=${GLIDE_DURATION}`);
  const sweep = { a: SWEEP_FROM, b: SWEEP_FROM };

  tl.to(sweep, { a: SWEEP_TO, duration: TEXT_SWEEP_DURATION, ease: TEXT_SWEEP_EASE, onUpdate: () => setTextSweep(sweep.a, sweep.b) }, `glideEnd+=${TEXT_DELAY}`);
  tl.to(sweep, { b: SWEEP_TO, duration: TEXT_SWEEP_DURATION, ease: TEXT_SWEEP_EASE, onUpdate: () => setTextSweep(sweep.a, sweep.b) }, `glideEnd+=${TEXT_DELAY + TEXT_STAGGER}`);

  /* Phase 5: headline, rule, paragraph, then header and progress line */
  tl.addLabel('textIn', `glideEnd+=${TEXT_IN_AFTER_GLIDE}`);
  tl.to(words, { yPercent: 0, opacity: 1, duration: WORD_DURATION, ease: WORD_EASE, stagger: WORD_STAGGER }, 'textIn');
  if (h1) tl.to(h1, { '--ul': 1, duration: RULE_DURATION, ease: RULE_EASE }, `textIn+=${RULE_DELAY}`);
  if (para) tl.to(para, { autoAlpha: 1, y: 0, duration: PARAGRAPH_DURATION, ease: PARAGRAPH_EASE }, `textIn+=${PARAGRAPH_DELAY}`);
  if (header) tl.to(header, { autoAlpha: 1, duration: CHROME_FADE, ease: 'power1.out' }, `textIn+=${HEADER_DELAY}`);
  if (progress) tl.to(progress, { autoAlpha: 1, duration: CHROME_FADE, ease: 'power1.out' }, `textIn+=${PROGRESS_DELAY}`);
}

/* The intro starts after load and fonts, never before the first paint: the visitor sees it from its first frame */
function ready() {
  return new Promise((resolve) => {
    let done = false;
    const go = () => { if (!done) { done = true; resolve(); } };
    setTimeout(go, READY_TIMEOUT_MS);
    const afterLoad = () => {
      const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
      fonts.then(() => requestAnimationFrame(() => requestAnimationFrame(go)));
    };
    if (document.readyState === 'complete') afterLoad(); else window.addEventListener('load', afterLoad, { once: true });
  });
}

window.addEventListener('resize', () => requestAnimationFrame(sizeLockup));

const lenis = opts.lenis || null;
let interrupted = false;

function openedScrolled() {
  const hash = window.location.hash;
  return window.scrollY > SKIP_IF_SCROLLED_PX || (hash.length > 1 && hash !== '#hero');
}

/* Reduced motion, no GSAP, or opened already scrolled: no intro, the final state */
if (opts.reduced || typeof gsap === 'undefined' || openedScrolled()) {
  ready().then(() => { sizeLockup(); showFinal(); });
  window.heroLockup = { finish: () => {}, timeline: () => null, setupExit };
  if (opts.reduced || typeof gsap === 'undefined') reducedHeaderLogo();
  return;
}

/* Intro runs by time; scroll behaviour while it runs depends on INTRO_SCROLL_MODE */
const SCROLL_KEYS = [' ', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'End', 'Home'];
const intents = [
  ['wheel', null], ['touchmove', null], ['scroll', null],
  ['keydown', (e) => SCROLL_KEYS.includes(e.key)],
];

function finish() { if (tl) tl.progress(1); }

function stopListening() {
  intents.forEach(([name, , fn]) => window.removeEventListener(name, fn));
}

function onIntro() {
  stopListening();
  interrupted = true;
  if (INTRO_SCROLL_MODE === 'jump') finish();
}

function onDone() {
  stopListening();
  if (INTRO_SCROLL_MODE === 'lock') {
    if (lenis) lenis.start(); else document.documentElement.style.overflow = '';
  }
}

if (INTRO_SCROLL_MODE === 'jump') {
  intents.forEach((it) => {
    const [name, filter] = it;
    const fn = (e) => { if (!filter || filter(e)) onIntro(); };
    it[2] = fn;
    window.addEventListener(name, fn, { passive: true });
  });
} else if (lenis) {
  lenis.stop();
} else {
  document.documentElement.style.overflow = 'hidden';
}

if (window.__introFailsafe) { clearTimeout(window.__introFailsafe); window.__introFailsafe = null; }

ready().then(() => {
  sizeLockup();
  /* Scrolled meanwhile, or the browser restored a scroll position at load: no intro */
  if (interrupted || openedScrolled()) { showFinal(); onDone(); return; }
  play(onDone);
});

window.heroLockup = { finish, timeline: () => tl, setupExit };

}

window.initHeroLockup = init;
})();
