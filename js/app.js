import { html, ReactDOM, useState, useEffect, useRef, useCallback } from './react.js';
import { SITE, SECTIONS } from './data.js';
import { Header, Palette, useTheme, useScrollSpy, goTo, IconArrow } from './components/chrome.js';
import { Chat } from './components/chat.js';
import { Hero, About, Experience, Projects, LabSection, Research, Skills, Contact } from './components/sections.js';

function App() {
  const [theme, toggleTheme] = useTheme();
  const active = useScrollSpy(SECTIONS.map((s) => s.id));
  const [palette, setPalette] = useState(false);
  const [chat, setChat] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);

  const say = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2200);
  }, []);

  const copyEmail = useCallback(() => {
    const done = () => say('Email copied');
    const fallback = () => {
      const t = document.createElement('textarea');
      t.value = SITE.email; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (e) { say('Press Ctrl+C to copy: ' + SITE.email); }
      t.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(SITE.email).then(done, fallback);
    else fallback();
  }, [say]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((p) => !p); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Always start at the top on load or refresh (no jumping to the last section).
  useEffect(() => {
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo(0, 0);
  }, []);

  const commands = [
    ...SECTIONS.map((s) => ({ id: s.id, label: s.label, hint: 'Go to section', run: () => goTo(s.id) })),
    { id: 'chat', label: 'Ask about Yash', hint: 'Open the chat assistant', run: () => setChat(true) },
    { id: 'resume', label: 'Open resume', hint: 'PDF, new tab', run: () => window.open(SITE.resume, '_blank', 'noopener') },
    { id: 'copy', label: 'Copy email', hint: SITE.email, run: copyEmail },
    { id: 'linkedin', label: 'Open LinkedIn', hint: 'New tab', run: () => window.open(SITE.linkedin, '_blank', 'noopener') },
    { id: 'github', label: 'Open GitHub', hint: 'New tab', run: () => window.open(SITE.github, '_blank', 'noopener') },
    { id: 'theme', label: 'Switch theme', hint: theme === 'dark' ? 'To light' : 'To dark', run: toggleTheme },
  ];

  return html`
    <a className="skip" href="#main">Skip to content</a>
    <${Header} active=${active} theme=${theme} onTheme=${toggleTheme} onPalette=${() => setPalette(true)}/>
    <main id="main">
      <${Hero}/><${About}/><${Experience}/><${Projects}/><${LabSection}/><${Research}/><${Skills}/><${Contact} onCopy=${copyEmail}/>
    </main>
    <footer className="site-footer">
      <a className="to-top" href="#home" onClick=${(e) => { e.preventDefault(); goTo('home'); }}><${IconArrow}/>Back to top</a>
      <span>${SITE.location}</span>
      <small>© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</small>
    </footer>
    <${Palette} open=${palette} onClose=${() => setPalette(false)} commands=${commands}/>
    <${Chat} open=${chat} setOpen=${setChat}/>
    <div className=${'toast' + (toast ? ' show' : '')} id="toast" role="status" aria-live="polite">${toast}</div>`;
}

/* Traffic analytics (GoatCounter: free, no cookies, no consent banner).
   Turned on by setting SITE.goatcounter in js/data.js. Skipped on localhost. */
if (SITE.goatcounter && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${SITE.goatcounter}.goatcounter.com/count`;
  document.head.appendChild(s);
}

/* Google Analytics 4: turned on by setting SITE.googleAnalytics in js/data.js.
   Skipped on localhost so your own testing isn't counted. */
if (SITE.googleAnalytics && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
  const g = document.createElement('script');
  g.async = true;
  g.src = `https://www.googletagmanager.com/gtag/js?id=${SITE.googleAnalytics}`;
  document.head.appendChild(g);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', SITE.googleAnalytics);
}

ReactDOM.createRoot(document.getElementById('root')).render(html`<${App}/>`);
