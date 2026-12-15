import { html, useState, useEffect, useRef } from '../react.js';
import { reply, SUGGESTIONS } from '../chat-engine.js';
import { goTo } from './chrome.js';
import { SITE } from '../data.js';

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

  useEffect(() => {
    if (!open) return;
    const k = (e) => { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) setOpen(false); };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [open]);

  useEffect(() => { if (logEnd.current) logEnd.current.scrollIntoView({ block: 'end' }); }, [msgs, typing]);

  const send = (q) => {
    const t = (q || text).trim();
    if (!t || typing) return;
    setText('');
    setMsgs((m) => [...m, { from: 'me', text: t }]);
    setTyping(true);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => {
      setMsgs((m) => [...m, { from: 'bot', ...reply(t) }]);
      setTyping(false);
    }, reduce ? 0 : 450);
  };

  const onAction = (a, e) => {
    if (a.id) { e.preventDefault(); setOpen(false); setTimeout(() => goTo(a.id), 50); }
  };

  const showChips = msgs.length < 3;

  return html`
    <div className="chat">
      ${open ? html`
        <section className="chat-panel" role="dialog" aria-label="Ask about Yash" aria-modal="false"
          onKeyDown=${(e) => { if (e.key === 'Escape') setOpen(false); }}>
          <header className="chat-head">
            <div className="chat-id"><span className=${'avatar' + (typing ? ' is-busy' : '')}><img src=${SITE.avatar} alt="" width="40" height="40"/></span><div><h2>Ask about Yash</h2><p>Answers come from this site</p></div></div>
            <button type="button" className="icon-btn" onClick=${() => setOpen(false)} aria-label="Close chat">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
            </button>
          </header>
          <div className="chat-log" role="log" aria-live="polite" aria-label="Conversation">
            ${msgs.map((m, i) => html`
              <div key=${i} className=${'msg ' + m.from}>
                <p>${m.text}</p>
                ${m.go ? html`<div className="msg-actions">
                  ${m.go.map((a) => a.href
                    ? html`<a key=${a.label} className="chip-link" href=${a.href} target=${a.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener">${a.label}</a>`
                    : html`<a key=${a.label} className="chip-link" href=${'#' + a.id} onClick=${(e) => onAction(a, e)}>${a.label}</a>`)}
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
        onClick=${() => setOpen(!open)}>
        <span className="avatar" aria-hidden="true"><img src=${SITE.avatar} alt="" width="40" height="40"/></span>
        <span>${open ? 'Close' : 'Ask about Yash'}</span>
      </button>
    </div>`;
}
