/* Massoud Pharma Group: hide the fixed header and progress line at rest.
   When the page has not moved for IDLE_DELAY_MS, the header and the progress line fade out.
   They come back on any scroll, wheel, touch, key press, pointer move near the top or bottom edge,
   or keyboard focus inside them. They are never hidden at the very top of the page.
   To switch this off for comparison, add ?idle=0 to the page address. */
(function () {
'use strict';

const IDLE_DELAY_MS = 1600;     /* longer than the smooth-scroll glide after the last wheel tick */
const EDGE_ZONE_PX = 110;       /* pointer this close to the top or bottom edge brings them back */
const TOP_ALWAYS_PX = 30;       /* at the very top of the page they always stay */

const root = document.documentElement;
const params = new URLSearchParams(window.location.search);

if (params.get('idle') === '0') return;

const header = document.getElementById('header');
const progress = document.getElementById('progress');
if (!header || !progress) return;

let timer = null;

function busy() {
  return root.classList.contains('menu-open') ||          /* the header menu panel is open (js/header-menu.js) */
    header.matches(':hover') || progress.matches(':hover') ||
    header.contains(document.activeElement) || progress.contains(document.activeElement);
}

function rest() {
  timer = null;
  if (window.scrollY <= TOP_ALWAYS_PX || busy()) { arm(); return; }
  root.classList.add('idle-on');                       /* the fade transition exists only from here on, never during the intro */
  requestAnimationFrame(() => root.classList.add('is-idle'));
}

function arm() {
  clearTimeout(timer);
  timer = setTimeout(rest, IDLE_DELAY_MS);
}

function wake() {
  root.classList.remove('is-idle');
  arm();
}

window.addEventListener('scroll', wake, { passive: true });
window.addEventListener('wheel', wake, { passive: true });
window.addEventListener('touchstart', wake, { passive: true });
window.addEventListener('touchmove', wake, { passive: true });
window.addEventListener('pointerdown', wake, { passive: true });
window.addEventListener('keydown', wake);
window.addEventListener('pointermove', (e) => {
  if (e.clientY < EDGE_ZONE_PX || e.clientY > window.innerHeight - EDGE_ZONE_PX) wake();
}, { passive: true });
header.addEventListener('focusin', wake);
progress.addEventListener('focusin', wake);

arm();
})();
