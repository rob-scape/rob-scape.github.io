/* =========================================================
   scaepe — site header (lockup + socials + nav)
   Needs `const BASE = '';` (root pages) or `'../'` (subfolders)
   set before this script, and <div id="site-header"></div>.
   ========================================================= */


/* ---------- Edit links here ---------- */

var SOCIALS = [
  { title: 'Instagram',  url: 'https://www.instagram.com/robert.heel' },
  { title: 'Bandcamp',   url: 'https://robertheel.bandcamp.com' },
  { title: 'Soundcloud', url: 'https://soundcloud.com/robertheel' },
  { title: 'GitHub',     url: 'https://github.com/rob-scape' }
];

var NAV = [
  { label: 'about', url: 'about.html' }
];

/* show "Robert Heel" above "scaepe" in the lockup? true / false */
var SHOW_NAME = false;

/* desktop: how the logo lines up with "scaepe"
   'xheight'  = logo exactly as tall as the lowercase letters (sits on the baseline)
   'baseline' = logo keeps its size, bottom sits on the baseline, top sticks out */
var LOGO_ALIGN = 'xheight';

/* desktop: where the lockup sits
   'center' = centred on the page, socials + about on the right
   'left'   = left edge, socials + about on the right */
var HEADER_POS = 'center';


/* ---------- Markup ---------- */

document.getElementById('site-header').innerHTML = `
  <header class="site-header site-header--logo-${LOGO_ALIGN} site-header--${HEADER_POS}">
    <a class="lockup" href="${BASE}index.html">
      <span class="lockup-text">
        ${SHOW_NAME ? '<span class="lockup-name">Robert Heel</span>' : ''}
        <span class="lockup-mark">scaepe<span class="lockup-probe"></span></span>
      </span>
      <img class="lockup-logo" src="${BASE}assets/1_rh_instruct-600-600-invert.png" alt="">
    </a>
    <div class="header-meta">
      <div class="socials">
        ${SOCIALS.map(s => `<a href="${s.url}" title="${s.title}" aria-label="${s.title}" target="_blank" rel="noopener noreferrer"></a>`).join('')}
      </div>
      <nav class="header-nav">
        ${NAV.map(n => `<a href="${BASE}${n.url}">${n.label}</a>`).join('')}
      </nav>
    </div>
  </header>
`;


/* ---------- Lockup fitting ----------
   1. "Robert Heel" is spaced so it is exactly as wide as "scaepe".
   2. The logo is made exactly as tall as both text lines.
   3. The lockup shrinks if space is short; on mobile it fills the
      full width (never bigger than the size set in style.css).
   Measured live, because fonts differ per device
   (Helvetica Neue on Mac, Arial on Windows, Roboto on Android). */

function fitLockupInner(lk) {
  var name = lk.querySelector('.lockup-name');
  var mark = lk.querySelector('.lockup-mark');
  var text = lk.querySelector('.lockup-text');
  var logo = lk.querySelector('.lockup-logo');
  if (name) {
    name.style.letterSpacing = '0px';
    name.style.marginRight = '0px';
    var n = name.textContent.length;
    var ls = (mark.getBoundingClientRect().width - name.getBoundingClientRect().width) / (n - 1);
    name.style.letterSpacing = ls + 'px';
    name.style.marginRight = (-ls) + 'px';   /* cancel the spacing after the last letter */
  }
  lk.style.setProperty('--logo-box-h', text.getBoundingClientRect().height + 'px');
}

function fitLockup() {
  var header = document.querySelector('.site-header');
  var lk = document.querySelector('.lockup');
  var meta = document.querySelector('.header-meta');
  if (!header || !lk) return;

  lk.style.fontSize = '';                                   /* back to the CSS size */
  var maxSize = parseFloat(getComputedStyle(lk).fontSize);
  fitLockupInner(lk);

  var mobile = window.matchMedia('(max-width: 700px)').matches;
  var gap = parseFloat(getComputedStyle(header).columnGap) || 0;
  var side = meta.getBoundingClientRect().width + gap;          /* space taken by socials + about */
  if (HEADER_POS === 'center') side *= 2;                        /* centred: keep the same space free on the left */
  var avail = header.clientWidth - (mobile ? 0 : side);

  for (var i = 0; i < 3; i++) {
    var w = lk.getBoundingClientRect().width;
    if (!mobile && w <= avail) break;
    var fs = parseFloat(getComputedStyle(lk).fontSize);
    lk.style.fontSize = Math.min(maxSize, fs * avail / w) + 'px';
    fitLockupInner(lk);
  }
  alignMeta();
}

/* Desktop: put the top of the socials on the x-height line of "scaepe".
   (ABOUT already shares the baseline with "scaepe" via CSS.) */
function alignMeta() {
  var meta = document.querySelector('.header-meta');
  var socials = meta.querySelector('.socials');
  var probe = document.querySelector('.lockup-probe');   /* 1ex tall, sits on the baseline */
  meta.style.rowGap = '';
  if (window.matchMedia('(max-width: 700px)').matches) return;
  var gap = parseFloat(getComputedStyle(meta).rowGap) || 0;
  var diff = socials.getBoundingClientRect().top - probe.getBoundingClientRect().top;
  meta.style.rowGap = Math.max(4, gap + diff) + 'px';
}

fitLockup();
window.addEventListener('load', fitLockup);
window.addEventListener('resize', fitLockup);
if (document.fonts) document.fonts.ready.then(fitLockup);
