import { html, useRef, useReducer, useEffect, useState } from '../react.js';

/* Lab: a toy at-least-once delivery simulator.
   Producer -> event bus -> three consumers. A failed attempt goes to a retry
   queue and is sent again until the consumer is back. Simplified on purpose. */

const RETRY_MS = 2200;
const AUTO_MS = 2600;
const MAX_WAITING = 9;
const NS = 'http://www.w3.org/2000/svg';
const CONSUMERS = [
  { key: 'rest', name: 'REST' },
  { key: 'mq', name: 'IBM MQ' },
  { key: 'kafka', name: 'Kafka' },
];
const pad = (n) => ('000' + n).slice(-3);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const fresh = () => ({
  gen: 0, seq: 0,
  stats: { sent: 0, delivered: 0, retries: 0 },
  up: { rest: true, mq: true, kafka: true },
  per: { rest: 0, mq: 0, kafka: 0 },
  waiting: {},
  hit: {},
  log: [],
});

export function Lab() {
  // All simulation state lives in a ref; `bump` re-renders after changes.
  const sim = useRef(null);
  if (!sim.current) sim.current = fresh();
  const [, bump] = useReducer((x) => x + 1, 0);
  const [auto, setAuto] = useState(false);
  const rootRef = useRef(null);
  const packets = useRef(null);
  const paths = useRef({});
  const visible = useRef(false);
  const timer = useRef(null);
  const S = sim.current;
  const waitingCount = () => Object.keys(S.waiting).length;

  const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const log = (text, kind) => {
    S.log.unshift({ text, kind, id: Math.random() });
    S.log.length = Math.min(S.log.length, 8);
  };
  const flash = (k) => {
    S.hit[k] = true; bump();
    setTimeout(() => { S.hit[k] = false; bump(); }, 380);
  };

  const travel = (path, from, to, ms, cls) => {
    const g = S.gen;
    return new Promise((resolve) => {
      if (reduce() || !path || !packets.current) { resolve(); return; }
      const len = path.getTotalLength();
      const dot = document.createElementNS(NS, 'circle');
      dot.setAttribute('r', '5');
      dot.setAttribute('class', 'lab-packet' + (cls ? ' ' + cls : ''));
      packets.current.appendChild(dot);
      const place = (t) => {
        const p = path.getPointAtLength(len * t);
        dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y);
      };
      place(from);
      const t0 = performance.now();
      const frame = (now) => {
        if (g !== S.gen) { dot.remove(); resolve(); return; }
        const k = Math.min(1, (now - t0) / ms);
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        place(from + (to - from) * e);
        if (k < 1) requestAnimationFrame(frame); else { dot.remove(); resolve(); }
      };
      requestAnimationFrame(frame);
    });
  };

  const deliver = (id, c, g) => {
    const key = id + ':' + c.key;
    const tag = 'evt-' + pad(id);
    let attempt = 0;
    const tryOnce = () => {
      if (g !== S.gen) return Promise.resolve();
      attempt++;
      return travel(paths.current[c.key], 0, 0.86, 700, 'teal').then(() => {
        if (g !== S.gen) return;
        if (S.up[c.key]) {
          return travel(paths.current[c.key], 0.86, 1, 140, 'teal').then(() => {
            if (g !== S.gen) return;
            delete S.waiting[key];
            S.stats.delivered++; S.per[c.key]++;
            log(tag + ' to ' + c.name + ': delivered' + (attempt > 1 ? ' on attempt ' + attempt : ''), 'ok');
            flash(c.key);
          });
        }
        S.stats.retries++;
        S.waiting[key] = true;
        log(tag + ' to ' + c.name + ': failed, retrying in ' + (RETRY_MS / 1000).toFixed(1) + 's', 'fail');
        bump();
        return travel(paths.current[c.key], 0.86, 0, 420, 'danger').then(() => sleep(RETRY_MS)).then(tryOnce);
      });
    };
    return tryOnce();
  };

  const sendEvent = () => {
    const g = S.gen;
    const id = ++S.seq;
    S.stats.sent++; bump();
    return travel(paths.current.inbound, 0, 1, 600).then(() => {
      if (g !== S.gen) return;
      flash('bus');
      log('evt-' + pad(id) + ' stored on the bus, fanning out', '');
      bump();
      return Promise.all(CONSUMERS.map((c) => deliver(id, c, g)));
    });
  };

  const toggle = (k) => {
    S.up[k] = !S.up[k];
    const c = CONSUMERS.find((x) => x.key === k);
    log(c.name + ' consumer is ' + (S.up[k] ? 'back up' : 'down'), S.up[k] ? 'ok' : 'fail');
    bump();
  };

  const reset = () => {
    S.gen++;
    setAuto(false);
    if (packets.current) packets.current.innerHTML = '';
    sim.current = Object.assign(fresh(), { gen: S.gen });
    bump();
  };

  // Auto-send: only while the widget is on screen, and never snowballs.
  useEffect(() => {
    clearInterval(timer.current);
    if (!auto) return;
    sendEvent();
    timer.current = setInterval(() => {
      if (!visible.current || document.hidden) return;
      if (Object.keys(sim.current.waiting).length >= MAX_WAITING) return;
      sendEvent();
    }, AUTO_MS);
    return () => clearInterval(timer.current);
  }, [auto]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) { visible.current = true; return; }
    const io = new IntersectionObserver((e) => { visible.current = e[0].isIntersecting; }, { threshold: 0.15 });
    io.observe(rootRef.current);
    return () => io.disconnect();
  }, []);

  const P = (k) => (el) => { if (el) paths.current[k] = el; };
  const node = (k) => 'lab-node' + (S.hit[k] ? ' hit' : '') + (S.up[k] === false ? ' is-down' : '');
  const w = waitingCount();

  return html`
    <div className="lab" ref=${rootRef}>
      <div className="lab-stage">
        <div className="diagram-scroll" tabIndex="0" role="region" aria-label="Event pipeline simulator diagram, scrolls sideways on small screens">
          <svg viewBox="0 0 720 300" role="img" aria-labelledby="lab-t lab-d">
            <title id="lab-t">Event pipeline simulator</title>
            <desc id="lab-d">A producer sends events to an event bus. The bus fans each event out to three consumers: a REST endpoint, an IBM MQ consumer, and a Kafka consumer. Failed deliveries wait in a retry queue and are sent again.</desc>
            <defs>
              <marker id="arr-lab" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path className="dg-arrow" d="M1.5 1.5 L8.5 5 L1.5 8.5"/></marker>
            </defs>
            <path ref=${P('inbound')} className="dg-edge" d="M150,150 H250" markerEnd="url(#arr-lab)"/>
            <path ref=${P('rest')} className="dg-edge" d="M400,150 C470,150 470,58 540,58" markerEnd="url(#arr-lab)"/>
            <path ref=${P('mq')} className="dg-edge" d="M400,150 H540" markerEnd="url(#arr-lab)"/>
            <path ref=${P('kafka')} className="dg-edge" d="M400,150 C470,150 470,242 540,242" markerEnd="url(#arr-lab)"/>

            <g className="lab-node">
              <rect className="dg-box" x="20" y="118" width="130" height="64" rx="6"/>
              <text className="dg-title" x="85" y="146" textAnchor="middle">Producer</text>
              <text className="dg-sub" x="85" y="164" textAnchor="middle">business events</text>
            </g>
            <g className=${node('bus')}>
              <rect className="dg-box is-a" x="250" y="88" width="150" height="124" rx="6"/>
              <text className="dg-title" x="325" y="116" textAnchor="middle">Event bus</text>
              <text className="dg-sub" x="325" y="134" textAnchor="middle">persist, fan out</text>
              <line className="dg-edge" x1="266" y1="150" x2="384" y2="150"/>
              <text className="dg-label" x="325" y="173" textAnchor="middle">BatchRetry queue</text>
              <text className="lab-wait" x="325" y="195" textAnchor="middle">${w} waiting</text>
            </g>
            <g className=${node('rest')}>
              <rect className="dg-box" x="540" y="28" width="160" height="60" rx="6"/>
              <text className="dg-title" x="620" y="53" textAnchor="middle">REST endpoint</text>
              <text className="lab-count" x="620" y="72" textAnchor="middle">${S.per.rest} delivered</text>
            </g>
            <g className=${node('mq')}>
              <rect className="dg-box" x="540" y="120" width="160" height="60" rx="6"/>
              <text className="dg-title" x="620" y="145" textAnchor="middle">IBM MQ consumer</text>
              <text className="lab-count" x="620" y="164" textAnchor="middle">${S.per.mq} delivered</text>
            </g>
            <g className=${node('kafka')}>
              <rect className="dg-box" x="540" y="212" width="160" height="60" rx="6"/>
              <text className="dg-title" x="620" y="237" textAnchor="middle">Kafka consumer</text>
              <text className="lab-count" x="620" y="256" textAnchor="middle">${S.per.kafka} delivered</text>
            </g>
            <g ref=${packets} aria-hidden="true"></g>
          </svg>
        </div>
      </div>

      <div className="lab-panel">
        <div className="lab-controls">
          <div className="lab-actions">
            <button type="button" className="btn btn-primary" id="labSend" onClick=${() => sendEvent()}>Send event</button>
            <button type="button" className="btn btn-ghost" id="labAuto" role="switch" aria-checked=${auto} onClick=${() => setAuto(!auto)}>Auto-send</button>
            <button type="button" className="btn btn-ghost" id="labReset" onClick=${reset}>Reset</button>
          </div>
          <fieldset className="lab-consumers">
            <legend>Take a consumer down</legend>
            <div className="switch-row">
              ${CONSUMERS.map((c) => html`
                <button key=${c.key} type="button" className="switch" role="switch" data-consumer=${c.key}
                  aria-checked=${S.up[c.key]} onClick=${() => toggle(c.key)}>
                  ${c.name} <span className="state" aria-hidden="true">${S.up[c.key] ? 'up' : 'down'}</span>
                </button>`)}
            </div>
          </fieldset>
          <dl className="lab-stats" aria-label="Delivery counters">
            <div><dt>events sent</dt><dd id="labSent">${S.stats.sent}</dd></div>
            <div className="is-ok"><dt>delivered</dt><dd id="labDelivered">${S.stats.delivered}</dd></div>
            <div className="is-retry"><dt>failed tries</dt><dd id="labRetries">${S.stats.retries}</dd></div>
            <div className="is-wait"><dt>waiting</dt><dd id="labWaiting">${w}</dd></div>
          </dl>
        </div>
        <div className="lab-logwrap">
          <h3 id="labLogTitle">Delivery log</h3>
          <div role="log" aria-live="polite" aria-labelledby="labLogTitle">
            <ol className="lab-log" id="labLog">
              ${S.log.length === 0
                ? html`<li className="empty">Nothing sent yet. Press Send event.</li>`
                : S.log.map((l) => html`<li key=${l.id} className=${l.kind}>${l.text}</li>`)}
            </ol>
          </div>
        </div>
      </div>
      <p className="lab-note">At-least-once delivery: a failed attempt is retried until it succeeds, so consumers must tolerate duplicates (for example by deduplicating on event ID). This is a simplified model, not the production system, which dispatched with MQReader and reprocessed failures with BatchRetry.</p>
    </div>`;
}
