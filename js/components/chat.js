import { html, useState, useEffect, useRef } from '../react.js';
import { reply, SUGGESTIONS } from '../chat-engine.js';
import { goTo } from './chrome.js';
import { SITE } from '../data.js';

/* Robot face for the chat button and header. Eyes blink; the antenna
   light pulses; while the bot is "typing" the mouth animates. */
/* All robots share one pointer listener; each moves its eyes toward the
   cursor (up to 3px inside the visor). Blinking stays on the inner group. */
const robots = new Set();
let pointerHooked = false;
function hookPointer() {
  if (pointerHooked) return;
  pointerHooked = true;
  let x = 0, y = 0, queued = false;
  const update = () => {
    queued = false;
    robots.forEach((g) => {
      const svg = g.ownerSVGElement;
      if (!svg || !svg.isConnected) return;
      const r = svg.getBoundingClientRect();
      if (!r.width) return;
      const dx = x - (r.left + r.width / 2);
      const dy = y - (r.top + r.height * 0.48);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 160);          // closer cursor = smaller offset
      g.style.transform = `translate(${((dx / d) * 3 * k).toFixed(2)}px, ${((dy / d) * 2 * k).toFixed(2)}px)`;
    });
  };
  window.addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY;
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
}

export function Robot({ busy }) {
  const track = useRef(null);
  useEffect(() => {
    const g = track.current;
    if (!g) return;
    robots.add(g); hookPointer();
    return () => robots.delete(g);
  }, []);
  return html`
  <svg className=${'robot' + (busy ? ' is-busy' : '')} viewBox="0 0 48 48" aria-hidden="true">
    <line className="rb-stalk" x1="24" y1="5" x2="24" y2="11"/>
    <circle className="rb-light" cx="24" cy="5" r="3"/>
    <rect className="rb-ear" x="3" y="20" width="5" height="11" rx="2"/>
    <rect className="rb-ear" x="40" y="20" width="5" height="11" rx="2"/>
    <rect className="rb-head" x="7" y="11" width="34" height="29" rx="9"/>
    <rect className="rb-visor" x="11" y="16" width="26" height="14" rx="6"/>
    <g className="rb-track" ref=${track}>
      <g className="rb-eyes">
        <circle className="rb-eye" cx="18" cy="23" r="3"/>
        <circle className="rb-eye" cx="30" cy="23" r="3"/>
      </g>
    </g>
    <rect className="rb-mouth" x="18" y="33" width="12" height="3" rx="1.5"/>
  </svg>`;
}

const GREETING = {
  from: 'bot',
  text: "Hi, I'm the site assistant. Ask me about Yash's experience, projects, skills, or research. I answer from what's on this page.",
};

export function Chat({ open, setOpen }) {
  const [msgs, setMsgs] = useState([GREETING]);
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const input = useRef(null);
  const btn = useRef(null);
  const logEnd = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    if (open) setTimeout(() => input.current && input.current.focus(), 50);
    else if (!first.current && btn.current) btn.current.focus();
    first.current = false;
  }, [open]);

  // On phones the chat takes over the screen: lock the page behind it.
  const [phone, setPhone] = useState(() => window.matchMedia('(max-width:560px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width:560px)');
    const on = () => setPhone(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('chat-open', open);
    const behind = [document.querySelector('.skip'), document.querySelector('.top'), document.getElementById('main'), document.querySelector('.site-footer')];
    behind.forEach((el) => el && (open && phone ? el.setAttribute('inert', '') : el.removeAttribute('inert')));
    return () => { document.documentElement.classList.remove('chat-open'); behind.forEach((el) => el && el.removeAttribute('inert')); };
  }, [open, phone]);

  useEffect(() => {
    if (!open) return;
    const k = (e) => { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) setOpen(false); };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [open]);

  useEffect(() => { if (logEnd.current) logEnd.current.scrollIntoView({ block: 'end' }); }, [msgs, typing]);

  // What the bot remembers for "tell me more".
  const ctx = useRef({});

  // preset: a reply prepared in advance (e.g. the "No" answer to a jump question).
  const send = (q, preset) => {
    const t = (q || text).trim();
    if (!t || typing) return;
    setText('');
    setMsgs((m) => [...m, { from: 'me', text: t }]);
    setTyping(true);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => {
      const r = preset || reply(t, ctx.current);
      if (r.more) ctx.current = { more: r.more, moreGo: r.go };
      else if (!r.fallback) ctx.current = {};
      setMsgs((m) => [...m, { from: 'bot', ...r }]);
      setTyping(false);
    }, reduce ? 0 : 450);
  };

  const newChat = () => {
    ctx.current = {};
    setMsgs([GREETING]);
    setText('');
    setTimeout(() => input.current && input.current.focus(), 30);
  };

  const onOption = (o) => {
    if (o.action === 'goto') {
      setMsgs((m) => [...m, { from: 'me', text: o.label }, { from: 'bot', text: 'Taking you there now.' }]);
      setOpen(false); setTimeout(() => goTo(o.id), 60);
    } else if (o.action === 'contact') {
      setOpen(false);
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('prefill-contact', { detail: { subject: 'Question from your portfolio', message: `Hi Yash,\n\n${o.question}\n\nThanks,\n` } }));
        goTo('contact');
      }, 60);
    } else send(o.send, o.preset);
  };

  const onAction = (a, e) => {
    if (a.id) { e.preventDefault(); setOpen(false); setTimeout(() => goTo(a.id), 50); }
  };

  const showChips = msgs.length < 3;

  return html`
    <div className=${'chat' + (open ? ' is-open' : '')}>
      ${open ? html`
        <section className="chat-panel" role="dialog" aria-label="Ask about Yash" aria-modal=${phone ? "true" : "false"}
          onKeyDown=${(e) => { if (e.key === 'Escape') setOpen(false); }}>
          <div className="chat-head">
            <div className="chat-id"><span className="bot-badge"><${Robot} busy=${typing}/></span><div><h2>Ask about Yash</h2><p>Answers come from this site</p></div></div>
            <div className="chat-head-tools">
            <button type="button" className="new-chat" onClick=${newChat} disabled=${msgs.length < 2}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>New chat
            </button>
            <button type="button" className="icon-btn" onClick=${() => setOpen(false)} aria-label="Close chat">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
            </button>
            </div>
          </div>
          <div className="chat-log" role="log" aria-live="polite" aria-label="Conversation">
            ${msgs.map((m, i) => html`
              <div key=${i} className=${'msg ' + m.from}>
                <p>${m.text}</p>
                ${m.go ? html`<div className="msg-actions">
                  ${m.go.map((a) => a.href
                    ? html`<a key=${a.label} className="chip-link" href=${a.href} target=${a.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener">${a.label}</a>`
                    : html`<a key=${a.label} className="chip-link" href=${'#' + a.id} onClick=${(e) => onAction(a, e)}>${a.label}</a>`)}
                </div>` : null}
                ${m.options && i === msgs.length - 1 && !typing ? html`<div className="msg-options" role="group" aria-label="Choose one">
                  ${m.options.map((o) => html`<button key=${o.label} type="button" className=${o.action === 'contact' ? 'is-contact' : ''} onClick=${() => onOption(o)}>${o.label}</button>`)}
                </div>` : null}
              </div>`)}
            ${typing ? html`<div className="msg bot typing" aria-label="Assistant is typing"><span></span><span></span><span></span></div>` : null}
            <div ref=${logEnd}></div>
          </div>
          ${showChips ? html`
            <div className="chat-chips" aria-label="Suggested questions">
              ${SUGGESTIONS.map((s) => html`<button key=${s} type="button" onClick=${() => send(s)}>${s}</button>`)}
            </div>` : null}
          <form className="chat-form" onSubmit=${(e) => { e.preventDefault(); send(); }}>
            <label className="sr-only" htmlFor="chatInput">Your question</label>
            <input id="chatInput" ref=${input} type="text" value=${text} placeholder="Ask a question…" autoComplete="off" maxLength="200"
              onInput=${(e) => setText(e.target.value)}/>
            <button type="submit" className="btn btn-primary" disabled=${!text.trim() || typing}>Send</button>
          </form>
        </section>` : null}
      <button type="button" ref=${btn} className=${'chat-fab' + (open ? ' is-open' : '')} aria-expanded=${open}
        aria-label=${open ? 'Close chat' : 'Ask about Yash, chat assistant'}
        onClick=${() => setOpen(!open)}>
        ${open
          ? html`<span className="fab-x" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></span>`
          : html`<span className="bot-badge" aria-hidden="true"><${Robot}/></span>`}
        <span>${open ? 'Close chat' : 'Ask about Yash'}</span>
      </button>
    </div>`;
}
