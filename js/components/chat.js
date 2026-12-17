import { html, useState, useEffect, useRef } from '../react.js';
import { reply, SUGGESTIONS } from '../chat-engine.js';
import { goTo } from './chrome.js';
import { SITE } from '../data.js';
import { track, clean } from '../analytics.js';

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
      g.style.transform = `translate(${((dx / d) * 5 * k).toFixed(2)}px, ${((dy / d) * 3.5 * k).toFixed(2)}px)`;
    });
  };
  window.addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY;
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
}

/* 3D-style robot, drawn in SVG: gradients shade the helmet and body,
   highlights add gloss. Eyes follow the cursor and blink, the antenna light
   pulses, the mouth moves while the bot is "typing", and the right arm waves
   when `wave` is true. Gradient ids are unique per robot on the page. */
let robotCount = 0;
export function Robot({ busy, wave }) {
  const track = useRef(null);
  const uid = useRef('rb' + (++robotCount)).current;
  useEffect(() => {
    const g = track.current;
    if (!g) return;
    robots.add(g); hookPointer();
    return () => robots.delete(g);
  }, []);
  const u = (n) => `url(#${uid}-${n})`;
  return html`
  <svg className=${'robot' + (busy ? ' is-busy' : '') + (wave ? ' is-waving' : '')} viewBox="0 -6 120 126" aria-hidden="true">
    <defs>
      <radialGradient id=${uid + '-shell'} cx="38%" cy="28%" r="80%"><stop offset="0" className="rb-sh1"/><stop offset=".55" className="rb-sh2"/><stop offset="1" className="rb-sh3"/></radialGradient>
      <radialGradient id=${uid + '-body'} cx="40%" cy="25%" r="85%"><stop offset="0" className="rb-bo1"/><stop offset=".6" className="rb-bo2"/><stop offset="1" className="rb-bo3"/></radialGradient>
      <linearGradient id=${uid + '-visor'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="rb-vi1"/><stop offset="1" className="rb-vi2"/></linearGradient>
      <radialGradient id=${uid + '-eye'} cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#eafff9"/><stop offset=".35" stopColor="#4fd1b5"/><stop offset="1" stopColor="#1b7f6c"/></radialGradient>
      <radialGradient id=${uid + '-ear'} cx="35%" cy="30%" r="75%"><stop offset="0" className="rb-ea1"/><stop offset="1" className="rb-ea2"/></radialGradient>
      <radialGradient id=${uid + '-glow'} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#4fd1b5" stopOpacity=".55"/><stop offset="1" stopColor="#4fd1b5" stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="60" cy="112" rx="30" ry="5" fill="#0b1220" opacity=".18"/>
    <g className="rb-figure">
      <path d="M34 86c0-12 11-20 26-20s26 8 26 20v8c0 9-11 15-26 15s-26-6-26-15z" fill=${u('body')}/>
      <rect x="48" y="82" width="24" height="9" rx="4.5" fill="#141b24"/>
      <circle className="rb-dot d1" cx="54" cy="86.5" r="1.8" fill="#f2a93b"/>
      <circle className="rb-dot d2" cx="60" cy="86.5" r="1.8" fill="#4fd1b5"/>
      <circle className="rb-dot d3" cx="66" cy="86.5" r="1.8" fill="#ffffff"/>
      <ellipse cx="30" cy="92" rx="6.5" ry="11" fill=${u('ear')} transform="rotate(18 30 92)"/>
      <circle className="rb-hand" cx="27" cy="101" r="4"/>
      <rect x="52" y="62" width="16" height="7" rx="3" fill="#2a3442"/>
      <line className="rb-antenna" x1="60" y1="1" x2="60" y2="12" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="60" cy="0" r="8" fill=${u('glow')} className="rb-glow"/>
      <circle cx="60" cy="0" r="3.8" fill="#f2a93b" className="rb-light"/>
      <circle cx="20" cy="42" r="9" fill=${u('ear')}/><circle cx="20" cy="42" r="5" fill="#141b24"/><circle cx="20" cy="42" r="3" fill="none" stroke="#4fd1b5" strokeWidth="1.6"/>
      <circle cx="100" cy="42" r="9" fill=${u('ear')}/><circle cx="100" cy="42" r="5" fill="#141b24"/><circle cx="100" cy="42" r="3" fill="none" stroke="#4fd1b5" strokeWidth="1.6"/>
      <ellipse cx="60" cy="42" rx="38" ry="33" fill=${u('shell')}/>
      <rect x="31" y="27" width="58" height="34" rx="17" fill=${u('visor')}/>
      <path d="M38 33c8-5 32-6 44 0" stroke="#ffffff" strokeOpacity=".22" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <g className="rb-track" ref=${track}>
        <g className="rb-eyes">
          <circle cx="48" cy="43" r="6.5" fill=${u('eye')}/><circle cx="72" cy="43" r="6.5" fill=${u('eye')}/>
          <circle cx="46.2" cy="41" r="1.8" fill="#fff"/><circle cx="70.2" cy="41" r="1.8" fill="#fff"/>
        </g>
      </g>
      <path className="rb-mouth" d="M53 52.5q7 5 14 0" stroke="#e8fbf6" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
      <ellipse className="rb-gloss" cx="44" cy="19" rx="13" ry="5" fill="#fff" transform="rotate(-14 44 19)"/>
      <g className="rb-arm">
        <ellipse cx="90" cy="92" rx="6.5" ry="11" fill=${u('ear')} transform="rotate(-18 90 92)"/>
        <circle className="rb-hand" cx="93" cy="101" r="4"/>
      </g>
    </g>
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
    if (!first.current) track(open ? 'chat_open' : 'chat_close');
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

  // Greeting bubble: appears once per visit ~1.5 s after load, stays ~6 s.
  // The robot waves while it appears.
  const [bubble, setBubble] = useState(false);
  const [wave, setWave] = useState(false);
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem('bubbleSeen') === '1'; } catch (e) {}
    const t1 = setTimeout(() => {
      if (!seen) { setBubble(true); try { sessionStorage.setItem('bubbleSeen', '1'); } catch (e) {} }
    }, 1500);
    const t3 = setTimeout(() => setBubble(false), 7500);
    return () => { clearTimeout(t1); clearTimeout(t3); };
  }, []);

  // Wave every 5 seconds (each wave lasts ~2.6 s) while the chat is closed.
  useEffect(() => {
    if (open) { setWave(false); return; }
    let off;
    const doWave = () => {
      if (document.hidden) return;
      setWave(true);
      off = setTimeout(() => setWave(false), 2700);
    };
    let every;
    const first = setTimeout(() => { doWave(); every = setInterval(doWave, 5000); }, 1500);
    return () => { clearTimeout(first); clearInterval(every); clearTimeout(off); };
  }, [open]);


  // Desktop scroll flight: scrolling down, the robot rides up with the page;
  // scrolling up, it jets up. It rises no higher than the middle of the window, and when scrolling
  // stops it parachutes back to its corner. The robot glides smoothly toward
  // where it should be instead of jumping. Off on phones and for Reduce Motion.
  useEffect(() => {
    const fab = btn.current;
    if (!fab || open) return;
    const ok = window.matchMedia('(min-width: 761px) and (hover: hover)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const SPEED = 150;    // parachute speed, px per second
    const EASE = 0.02;    // glide: share of the remaining distance covered per frame (smaller = smoother)
    let target = 0, y = 0, last = window.scrollY, idle = null, raf = 0, falling = false, prev = 0, mode = 'rest';
    const restTop = () => fab.getBoundingClientRect().top - y;
    // Highest it may go: the middle of the window, so the parachute ride back is short.
    const minY = () => -Math.max(0, restTop() - (window.innerHeight / 2 - fab.offsetHeight / 2));
    const setMode = (m) => {
      if (m === mode) return;
      fab.classList.remove('is-carried', 'is-jet', 'is-para', 'is-land');
      if (m !== 'rest') fab.classList.add('is-' + m);
      mode = m;
    };
    const frame = (now) => {
      const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
      if (falling) target = Math.min(0, Math.max(target, y - 40) + SPEED * dt);
      // Glide slowly while scrolling; follow the parachute closely so the landing isn't delayed.
      y += (target - y) * (1 - Math.pow(1 - (falling ? 0.12 : EASE), dt * 60));
      if (Math.abs(target - y) < 0.3) y = target;
      fab.style.transform = y ? `translateY(${y.toFixed(1)}px)` : '';
      if (falling && target === 0 && y === 0) {
        falling = false; setMode('land');
        setTimeout(() => { if (mode === 'land') setMode('rest'); }, 500);
      }
      if (y !== target || falling) raf = requestAnimationFrame(frame); else raf = 0;
    };
    const run = () => { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } };
    const onScroll = () => {
      const dy = window.scrollY - last; last = window.scrollY;
      if (!dy || !ok.matches || calm.matches) return;
      setBubble(false);
      falling = false;
      target = Math.max(minY(), dy > 0 ? target - dy : target + dy * 0.9);
      setMode(dy > 0 ? 'carried' : 'jet');
      run();
      clearTimeout(idle);
      idle = setTimeout(() => {
        if (y < -30) { falling = true; setMode('para'); run(); }   // far enough up: parachute down
        else { target = 0; setMode('rest'); run(); }              // barely moved: just glide back
      }, 180);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf); clearTimeout(idle);
      fab.style.transform = ''; fab.classList.remove('is-carried', 'is-jet', 'is-para', 'is-land');
    };
  }, [open]);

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
      track('chat_message', {
        chat_question: clean(t),
        chat_topic: r.topic || (preset ? 'section_summary' : 'other'),
        input_type: q ? 'button' : 'typed',
        understood: r.fallback ? 'no' : 'yes',
      });
      if (r.more) ctx.current = { more: r.more, moreGo: r.go };
      else if (!r.fallback) ctx.current = {};
      setMsgs((m) => [...m, { from: 'bot', ...r }]);
      setTyping(false);
    }, reduce ? 0 : 450);
  };

  const newChat = () => {
    track('chat_clear', { messages: msgs.length - 1 });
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
            <div className="chat-id"><span className="bot-badge"><${Robot} busy=${typing}/></span><div><h2>Ask about Yash</h2></div></div>
            <div className="chat-head-tools">
            <button type="button" className="icon-btn has-tip" data-tip="Clear chat" onClick=${newChat} disabled=${msgs.length < 2} aria-label="Clear chat">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>
            </button>
            <button type="button" className="icon-btn has-tip" data-tip="Close chat" onClick=${() => setOpen(false)} aria-label="Close chat">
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
      ${bubble && !open ? html`
        <div className="chat-bubble">
          <button type="button" className="bubble-main" onClick=${() => { setBubble(false); setOpen(true); }}>
            <b>Ask me about Yash!</b>
          </button>
          <button type="button" className="bubble-x" onClick=${() => setBubble(false)} aria-label="Dismiss message">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </div>` : null}
      <button type="button" ref=${btn} className=${'chat-fab' + (open ? ' is-open' : '')} aria-expanded=${open}
        aria-label=${open ? 'Close chat' : 'Ask about Yash, chat assistant'}
        onClick=${() => { setBubble(false); setOpen(!open); }}>
        ${open
          ? html`<span className="fab-x" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></span>`
          : html`
            <svg className="fab-chute" viewBox="0 0 120 110" aria-hidden="true">
              <path d="M6 46 Q60 -18 114 46 Q100 38 87 46 Q74 38 60 46 Q46 38 33 46 Q20 38 6 46Z" className="chute-canopy"/>
              <path d="M33 46 Q46 6 60 2 M87 46 Q74 6 60 2" className="chute-stripe"/>
              <g className="chute-lines"><line x1="8" y1="46" x2="50" y2="104"/><line x1="33" y1="46" x2="54" y2="104"/><line x1="87" y1="46" x2="66" y2="104"/><line x1="112" y1="46" x2="70" y2="104"/></g>
            </svg>
            <${Robot} wave=${wave}/>
            <svg className="fab-jet" viewBox="0 0 44 60" aria-hidden="true">
              <rect x="9" y="0" width="10" height="9" rx="3" className="jet-nozzle"/><rect x="25" y="0" width="10" height="9" rx="3" className="jet-nozzle"/>
              <g className="flame"><path d="M10 8 Q14 40 14 44 Q14 40 18 8Z" fill="#ffb347"/><path d="M12 8 Q14 28 14 30 Q14 28 16 8Z" fill="#fff3c4"/></g>
              <g className="flame f2"><path d="M26 8 Q30 40 30 44 Q30 40 34 8Z" fill="#ffb347"/><path d="M28 8 Q30 28 30 30 Q30 28 32 8Z" fill="#fff3c4"/></g>
            </svg>`}
      </button>
    </div>`;
}
