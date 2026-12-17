import { html, useState, useEffect, useRef, useCallback } from '../react.js';
import { SITE, TICKER, SECTIONS } from '../data.js';
import { track, clean } from '../analytics.js';

/* ---------- Icons ---------- */
const I = (d) => html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">${d}</svg>`;
export const IconSearch = () => I(html`<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>`);
export const IconMoon = () => I(html`<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>`);
export const IconSun = () => I(html`<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>`);
export const IconPause = () => I(html`<path d="M8 5v14M16 5v14"/>`);
export const IconPlay = () => I(html`<path d="M7 4.5v15l12-7.5z"/>`);
export const IconArrow = () => I(html`<path d="M5 12h14M13 6l6 6-6 6"/>`);

/* ---------- Hooks ---------- */
export function useTheme() {
  const [theme, setTheme] = useState(document.documentElement.getAttribute('data-theme') || 'dark');
  const toggle = useCallback(() => {
    setTheme((t) => {
      const n = t === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', n);
      const m = document.querySelector('meta[name="theme-color"]');
      if (m) m.setAttribute('content', n === 'dark' ? '#0a0d12' : '#f5f7fa');
      try { localStorage.setItem('theme', n); } catch (e) {}
      track('theme_change', { theme: n });
      return n;
    });
  }, []);
  return [theme, toggle];
}

export function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const pick = () => {
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) { setActive(ids[ids.length - 1]); return; }
      const line = window.innerHeight * 0.35;
      let cur = ids[0];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) cur = id;
      });
      setActive(cur);
    };
    pick();
    window.addEventListener('scroll', pick, { passive: true });
    window.addEventListener('resize', pick);
    return () => { window.removeEventListener('scroll', pick); window.removeEventListener('resize', pick); };
  }, []);
  return active;
}

export function goTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

/* ---------- Ticker banner (pinned with the header) ---------- */
export function Ticker() {
  const [paused, setPaused] = useState(false);
  const items = TICKER.map((t, i) => html`<li key=${i}><span className="dot" aria-hidden="true"></span>${t}</li>`);
  return html`
    <div className=${'ticker' + (paused ? ' is-paused' : '')} role="region" aria-label="Headline banner">
      <p className="sr-only">${TICKER.join(', ')}</p>
      <div className="ticker-view" aria-hidden="true">
        <ul className="ticker-track">${items}</ul>
        <ul className="ticker-track" aria-hidden="true">${items}</ul>
      </div>
      <button type="button" className="ticker-btn" onClick=${() => setPaused(!paused)}
        aria-label=${paused ? 'Play banner animation' : 'Pause banner animation'} aria-pressed=${paused}>
        ${paused ? html`<${IconPlay}/>` : html`<${IconPause}/>`}
      </button>
    </div>`;
}

/* ---------- Header ---------- */
export function Header({ active, theme, onTheme, onPalette }) {
  const linksRef = useRef(null);
  const [menu, setMenu] = useState(false);
  const menuBtn = useRef(null);
  const menuRef = useRef(null);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e) => { if (e.key === 'Escape') { setMenu(false); menuBtn.current && menuBtn.current.focus(); } };
    const onDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target) && !menuBtn.current.contains(e.target)) setMenu(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    const first = menuRef.current && menuRef.current.querySelector('a');
    if (first) first.focus();
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, [menu]);
  const kbd = /Mac|iPhone|iPad/.test(navigator.platform) ? 'Cmd K' : 'Ctrl K';
  // keep the active link in view when the link row scrolls (mobile)
  useEffect(() => {
    const bar = linksRef.current;
    const a = bar && bar.querySelector('[aria-current="true"]');
    if (!bar || !a || bar.scrollWidth <= bar.clientWidth) return;
    bar.scrollTo({ left: a.offsetLeft - bar.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
  }, [active]);

  return html`
    <header className="top">
      <${Ticker}/>
      <nav className="nav" aria-label="Primary">
        <a className="brand" href="#home" onClick=${(e) => { e.preventDefault(); goTo('home'); }} aria-label="Yash Ravindra Charde, back to top">
          <span className="mark" aria-hidden="true"><img src=${SITE.avatar} alt="" width="38" height="38"/></span>
          <span className="brand-name">${SITE.name}</span>
        </a>
        <ul className="nav-links" ref=${linksRef}>
          ${SECTIONS.map((s) => html`
            <li key=${s.id}>
              <a href=${'#' + s.id} aria-current=${active === s.id ? 'true' : undefined}
                 onClick=${(e) => { e.preventDefault(); goTo(s.id); }}>${s.label}</a>
            </li>`)}
        </ul>
        <div className="nav-tools">
          <button type="button" className="icon-btn menu-btn" ref=${menuBtn} onClick=${() => setMenu(!menu)}
            aria-expanded=${menu} aria-controls="mobileMenu" aria-label=${menu ? 'Close menu' : 'Open menu'}>
            ${menu
              ? html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`
              : html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`}
          </button>
          <button type="button" className="tool-btn bar-search" onClick=${onPalette} aria-haspopup="dialog" aria-label="Open command palette">
            <${IconSearch}/><span className="tool-label">Search</span><kbd>${kbd}</kbd>
          </button>
          <button type="button" className="icon-btn bar-theme" onClick=${onTheme}
            aria-label=${theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
            ${theme === 'dark' ? html`<${IconSun}/>` : html`<${IconMoon}/>`}
          </button>
        </div>
      </nav>
      ${menu ? html`
        <nav className="mobile-menu" id="mobileMenu" ref=${menuRef} aria-label="Sections">
          <ul>
            ${SECTIONS.map((s) => html`
              <li key=${s.id}>
                <a href=${'#' + s.id} aria-current=${active === s.id ? 'true' : undefined}
                   onClick=${(e) => { e.preventDefault(); setMenu(false); goTo(s.id); }}>${s.label}</a>
              </li>`)}
          </ul>
          <div className="menu-tools">
            <button type="button" onClick=${() => { setMenu(false); onPalette(); }}><${IconSearch}/>Search</button>
            <button type="button" onClick=${onTheme}>${theme === 'dark' ? html`<${IconSun}/>` : html`<${IconMoon}/>`}${theme === 'dark' ? 'Light theme' : 'Dark theme'}</button>
          </div>
        </nav>` : null}
    </header>`;
}

/* ---------- Command palette ---------- */
export function Palette({ open, onClose, commands }) {
  const dlg = useRef(null);
  const input = useRef(null);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const list = commands.filter((c) => (c.label + ' ' + c.hint).toLowerCase().includes(q.trim().toLowerCase()));

  useEffect(() => {
    const d = dlg.current;
    if (open && !d.open) { setQ(''); setSel(0); d.showModal(); setTimeout(() => input.current && input.current.focus(), 0); }
    if (!open && d.open) d.close();
  }, [open]);

  const run = (c) => { track('search_select', { click_label: c.label, search_term: clean(q) }); onClose(); setTimeout(c.run, 30); };
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, Math.max(list.length - 1, 0))); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === 'Home') { e.preventDefault(); setSel(0); }
    else if (e.key === 'End') { e.preventDefault(); setSel(Math.max(list.length - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); if (list[sel]) run(list[sel]); }
  };

  return html`
    <dialog className="palette" id="palette" ref=${dlg} aria-label="Command palette"
      onClose=${onClose}
      onClick=${(e) => { if (e.target === dlg.current) onClose(); }}>
      <input ref=${input} id="paletteInput" type="text" role="combobox" aria-expanded="true" aria-controls="paletteList"
        aria-autocomplete="list" aria-activedescendant=${list[sel] ? 'pal-' + list[sel].id : undefined}
        aria-label="Search sections and actions" placeholder="Jump to a section or run an action"
        autoComplete="off" spellCheck="false" value=${q}
        onInput=${(e) => { setQ(e.target.value); setSel(0); }} onKeyDown=${onKey}/>
      <ul className="palette-list" id="paletteList" role="listbox" aria-label="Results">
        ${list.map((c, i) => html`
          <li key=${c.id} id=${'pal-' + c.id} role="option" aria-selected=${i === sel}
              onMouseMove=${() => setSel(i)} onClick=${() => run(c)}>
            ${c.label}<small>${c.hint}</small>
          </li>`)}
      </ul>
      ${list.length === 0 ? html`<p className="palette-empty">No match for “${q}”. Try “projects”, “resume” or “email”.</p>` : null}
      <p className="palette-hint">Up and down arrows to move, Enter to run, Esc to close</p>
    </dialog>`;
}
