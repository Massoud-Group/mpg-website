/* Massoud Pharma Group: header menu.
   Mode by measurement, not by a fixed screen width: when the tabs do not fit beside the header logo and the language
   button, html.nav-compact hides the tabs and shows the menu button. The logo space and the tab slide (--nav-shift-max)
   are always reserved, so the mode depends on the width only and never changes while scrolling.
   Re-checked on resize, after fonts load and on load. Loaded right after the header markup (before the libraries and
   main.js) so the mode is set before the header is painted, and before the theme code measures the header items.
   The panel floats over the blurred page; it closes by its close button, a tap on the blurred area, Escape, or a link
   (close first, then go). While open: no page scroll, hide at rest suspended (chrome-idle.js), focus kept inside.
   Works with Lenis (main.js hands it over with headerMenu.setLenis), with reduced motion and without libraries. */
(function () {
'use strict';

const CLOSE_MS = 320;            /* the closing transitions in style.css (Header menu) end within this time */

const root = document.documentElement;
const header = document.getElementById('header');
const nav = header && header.querySelector('.site-nav');
const lang = header && header.querySelector('.lang-btn');
const btn = document.getElementById('menu-btn');
const overlay = document.getElementById('site-menu');
if (!header || !nav || !btn || !overlay) return;

const panel = overlay.querySelector('.menu-panel');
const closeBtn = overlay.querySelector('.menu-close');
const links = Array.from(overlay.querySelectorAll('.menu-nav a'));
const focusables = [closeBtn, ...links].filter(Boolean);
const reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)');

let lenis = null;
let isOpen = false;
let locked = false;
let weStoppedLenis = false;
let closeTimer = null;

/* ===== Mode: do the tabs fit? Measured in the tabs layout, whatever the current mode (same frame: no paint) ===== */
function tabsFit() {
  const wasCompact = root.classList.contains('nav-compact');
  if (wasCompact) root.classList.remove('nav-compact');
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;visibility:hidden;height:0;width:var(--nav-shift-max);';
  header.appendChild(probe);
  const shift = probe.getBoundingClientRect().width;            /* header logo width + gap: the tab slide */
  probe.remove();
  const cs = getComputedStyle(header);
  const avail = header.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const gap = parseFloat(cs.columnGap) || 0;
  const tabs = Math.max(nav.scrollWidth, nav.getBoundingClientRect().width);
  const need = shift + tabs + gap + (lang ? lang.getBoundingClientRect().width : 0);
  if (wasCompact) root.classList.add('nav-compact');
  return need <= avail;
}

/* Returns true when the mode changed */
function updateMode() {
  const compact = !tabsFit();
  const changed = compact !== root.classList.contains('nav-compact');
  if (changed) {
    root.classList.toggle('nav-compact', compact);
    /* Until the theme code measures the menu button at its own place, it takes the language button's theme (its neighbour) */
    if (compact && lang && lang.dataset.theme) btn.dataset.theme = lang.dataset.theme;
  }
  if (!compact && isOpen) closeMenu(false);
  return changed;
}

/* A mode change outside a resize: let the page re-measure the header items (theme tracks) the usual way */
function remeasure() {
  if (window.ScrollTrigger && !root.classList.contains('reduced-motion') && window.ScrollTrigger.getAll().length) {
    window.ScrollTrigger.refresh();
  } else {
    window.dispatchEvent(new Event('resize'));
  }
}

/* ===== Scroll lock: no page scroll, no layout shift; Lenis is restarted only if this menu stopped it ===== */
function lockScroll() {
  if (locked) return;
  locked = true;
  const classicScrollbar = window.innerWidth - root.clientWidth > 0;   /* overlay scrollbars take no width */
  root.classList.toggle('menu-lock-gutter', classicScrollbar);
  root.classList.add('menu-lock');
  if (lenis && !lenis.isStopped) { lenis.stop(); weStoppedLenis = true; }
}

function unlockScroll() {
  if (!locked) return;
  locked = false;
  root.classList.remove('menu-lock', 'menu-lock-gutter');
  if (weStoppedLenis) { weStoppedLenis = false; if (lenis) lenis.start(); }
}

/* ===== Open and close ===== */
function openMenu() {
  if (isOpen || !root.classList.contains('nav-compact')) return;
  isOpen = true;
  clearTimeout(closeTimer);
  lockScroll();
  root.classList.add('menu-open');          /* chrome-idle.js: hide at rest is suspended */
  overlay.hidden = false;
  void overlay.offsetWidth;                 /* start the transitions from the closed state */
  overlay.classList.add('is-open');
  btn.setAttribute('aria-expanded', 'true');
  const first = links[0] || closeBtn;
  if (first) first.focus({ preventScroll: true });
}

function closeMenu(restoreFocus, then) {
  if (!isOpen) return;
  isOpen = false;
  overlay.classList.remove('is-open');
  btn.setAttribute('aria-expanded', 'false');
  const done = () => {
    closeTimer = null;
    overlay.hidden = true;
    root.classList.remove('menu-open');
    unlockScroll();
    if (restoreFocus !== false && btn.offsetParent !== null) btn.focus({ preventScroll: true });
    if (then) then();
  };
  clearTimeout(closeTimer);
  if (reducedMQ.matches) done(); else closeTimer = setTimeout(done, CLOSE_MS);
}

btn.addEventListener('click', () => { if (isOpen) closeMenu(); else openMenu(); });
if (closeBtn) closeBtn.addEventListener('click', () => closeMenu());

/* A tap on the blurred area (outside the panel) closes */
overlay.addEventListener('click', (e) => { if (!panel || !panel.contains(e.target)) closeMenu(); });

/* A link: close first, then go to the section exactly as the header tab does (same Lenis or native anchor path) */
links.forEach((a) => {
  a.addEventListener('click', (e) => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    e.stopPropagation();                    /* Lenis's anchor handler must not see this click */
    const href = a.getAttribute('href');
    closeMenu(true, () => {
      const tab = Array.from(nav.querySelectorAll('a')).find((t) => t.getAttribute('href') === href);
      if (tab) tab.click(); else window.location.hash = href;
    });
  });
});

/* Escape closes; Tab stays inside the panel */
document.addEventListener('keydown', (e) => {
  if (!isOpen) return;
  if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); closeMenu(); return; }
  if (e.key === 'Tab' && focusables.length) {
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || !overlay.contains(active))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (active === last || !overlay.contains(active))) { e.preventDefault(); first.focus(); }
  }
});
document.addEventListener('focusin', (e) => {
  if (isOpen && !overlay.contains(e.target) && focusables[0]) focusables[0].focus({ preventScroll: true });
});

/* ===== Re-check the mode ===== */
/* Checked again one frame later: when the viewport changes kind (desktop to mobile emulation), the resize event can
   fire before the layout takes the new width, and no second event follows. A change found then re-measures. */
let resizeRaf = 0;
function onResize() {
  updateMode();
  cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(() => { resizeRaf = 0; if (updateMode()) remeasure(); });
}
window.addEventListener('resize', onResize);     /* registered before main.js, so the theme code re-measures after it */
window.addEventListener('load', updateMode);     /* the scrollbar exists from here on; main.js re-measures on load too */
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => { if (updateMode() && document.readyState === 'complete') remeasure(); });
}
updateMode();

window.headerMenu = {
  setLenis(l) { lenis = l || null; },
  isOpen: () => isOpen,
};
})();
