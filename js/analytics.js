/* Google Analytics 4: page views plus the activity on this one-page site.
   Turned on by SITE.googleAnalytics in js/data.js.
   Not loaded on localhost, or in a browser where the owner opened the site
   with ?notrack once (undo with ?track). */
import { SITE } from './data.js';

let debug = false;
const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);

function optedOut() {
  try {
    const q = new URLSearchParams(location.search);
    if (q.has('notrack')) localStorage.setItem('ga-notrack', '1');
    if (q.has('track')) localStorage.removeItem('ga-notrack');
    if (q.has('notrack') || q.has('track')) {
      q.delete('notrack'); q.delete('track');
      history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
    }
    return localStorage.getItem('ga-notrack') === '1';
  } catch (e) { return false; }
}

export function initAnalytics() {
  if (!SITE.googleAnalytics || LOCAL || optedOut()) return;
  const g = document.createElement('script');
  g.async = true;
  g.src = `https://www.googletagmanager.com/gtag/js?id=${SITE.googleAnalytics}`;
  document.head.appendChild(g);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  // ?debug shows this tab's events live in Google Analytics → Admin → DebugView.
  try {
    if (new URLSearchParams(location.search).has('debug')) sessionStorage.setItem('ga-debug', '1');
    debug = sessionStorage.getItem('ga-debug') === '1';
  } catch (e) {}
  // The page view is sent by hand so it can carry the debug flag too.
  window.gtag('config', SITE.googleAnalytics, debug ? { debug_mode: true, send_page_view: false } : {});
  if (debug) track('page_view', { page_location: location.href, page_title: document.title });
  trackClicks();
  trackSections();
}

/* Send one event. Does nothing when analytics is off. */
export function track(name, params = {}) {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', name, debug ? { ...params, debug_mode: true } : params);
}

/* Text a visitor typed: Google doesn't allow personal info, so emails and
   phone-like numbers are removed and it's cut to 100 characters. */
export function clean(text) {
  return String(text || '')
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '[email]')
    .replace(/\+?\d[\d\s().-]{6,}\d/g, '[number]')
    .replace(/\s+/g, ' ').trim().slice(0, 100);
}

/* Which part of the page an element is in. */
function areaOf(el) {
  if (el.closest('.chat-panel, .chat-fab, .chat-bubble')) return 'chat';
  if (el.closest('.palette')) return 'search';
  if (el.closest('dialog')) return 'project_details';
  if (el.closest('.mobile-menu')) return 'mobile_menu';
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  if (el.closest('.ticker')) return 'banner';
  const s = el.closest('section[id]');
  return s ? s.id : 'page';
}

function labelOf(el) {
  const t = el.dataset.track || el.getAttribute('aria-label') ||
    (el.firstChild && el.firstChild.nodeType === 3 && el.firstChild.textContent.trim()) || el.textContent;
  return String(t || '').replace(/\s+/g, ' ').trim().slice(0, 80) || '(no label)';
}

/* Every click on a link or button, with its label and where on the page it is. */
function trackClicks() {
  document.addEventListener('click', (e) => {
    const el = e.target.closest('a, button, summary, [role="option"]');
    if (!el) return;
    const area = areaOf(el);
    const href = el.tagName === 'A' ? el.getAttribute('href') || '' : '';
    const type = !href ? 'button'
      : href.startsWith('mailto:') ? 'email'
      : /\.pdf($|\?)/i.test(href) ? 'file'
      : /^https?:/.test(href) && !href.includes(location.hostname) ? 'outbound' : 'link';
    const p = { click_label: labelOf(el), click_area: area, click_type: type };
    if (href) p.link_url = href;
    track('ui_click', p);
    if (/resume\.pdf/i.test(href)) track('resume_open', { click_area: area });
    if (type === 'email') track('email_click', { click_area: area });
  }, true);
}

/* A section counts as viewed once it reaches the middle of the screen. */
function trackSections() {
  if (!('IntersectionObserver' in window)) return;
  const seen = new Set();
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      const id = en.target.id;
      if (en.isIntersecting && !seen.has(id)) { seen.add(id); track('section_view', { section_name: id }); }
    }
  }, { rootMargin: '-45% 0px -45% 0px' });
  const watch = () => document.querySelectorAll('main section[id], section.hero[id]').forEach((s) => io.observe(s));
  // React renders after this runs, so look again shortly.
  setTimeout(watch, 500); setTimeout(watch, 2000);
}
