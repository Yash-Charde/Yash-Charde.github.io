import { html, useState, useEffect, useRef } from '../react.js';
import { SITE, QUICK_MESSAGES, ROLES, STATS, ABOUT, EDUCATION, ORGS, TEACHING, EXPERIENCE, AWARDS, PROJECTS, PAPER, SKILLS } from '../data.js';
import { FlDiagram, FaceDiagram } from './diagrams.js';
import { Lab } from './lab.js';
import { IconArrow, goTo } from './chrome.js';

const Rich = ({ t, as = 'span', ...rest }) => html`<${as} ...${rest} dangerouslySetInnerHTML=${{ __html: t }}/>`;
const Tags = ({ items, label = 'Technologies' }) => html`
  <ul className="tag-row" aria-label=${label}>${items.map((t) => html`<li key=${t} className="tag">${t}</li>`)}</ul>`;

function Section({ id, title, dek, children }) {
  return html`
    <section className="section" id=${id} aria-labelledby=${id + '-title'}>
      <div className="wrap">
        <header className="section-head">
          <h2 id=${id + '-title'}>${title}</h2>
          ${dek ? html`<p className="dek">${dek}</p>` : null}
        </header>
        ${children}
      </div>
    </section>`;
}

/* ---------- Typed tagline ----------
   Types each role, pauses, backspaces, then types the next, on a loop.
   The prefix ("// ") stays put. Screen readers get every role at once;
   The longest role is
   laid out invisibly underneath so nothing shifts while typing. */
function Typewriter({ prefix = '', phrases, className }) {
  // Typing is a text change, not movement, so it runs even when the phone
  // has Reduce Motion turned on (iPhones often do).
  const reduce = false;
  const [i, setI] = useState(0);
  const [n, setN] = useState(reduce ? phrases[0].length : 0);
  const [deleting, setDeleting] = useState(false);
  const word = phrases[i];
  const pausing = !deleting && n === word.length;

  useEffect(() => {
    if (reduce) return;
    let delay;
    if (!deleting && n < word.length) delay = n === 0 ? 350 : 45 + Math.random() * 45;
    else if (!deleting) delay = 1700;            // hold the full word
    else if (n > 0) delay = 26;                  // backspace
    else delay = 300;                            // brief gap before next word
    const t = setTimeout(() => {
      if (!deleting && n < word.length) setN(n + 1);
      else if (!deleting) setDeleting(true);
      else if (n > 0) setN(n - 1);
      else { setDeleting(false); setI((i + 1) % phrases.length); }
    }, delay);
    return () => clearTimeout(t);
  }, [i, n, deleting]);

  const longest = phrases.reduce((a, b) => (b.length > a.length ? b : a), '');
  return html`
    <p className=${className + ' typewriter' + (pausing ? ' is-paused' : '')}>
      <span className="sr-only">${'Roles: ' + phrases.join(', ')}</span>
      <span className="tw-ghost" aria-hidden="true">${prefix + longest}</span>
      <span className="tw-live" aria-hidden="true">${prefix}${word.slice(0, n)}<span className="tw-caret"></span></span>
    </p>`;
}

/* ---------- Hero with photo ---------- */
/* YC monogram (same shape as the favicon), coloured by CSS. */
const YC_PATH = 'M58.5 0.3 L54.3 0.0 L48.2 0.2 L43.8 0.9 L38.7 2.3 L34.5 3.9 L30.3 5.9 L25.4 8.8 L21.5 11.8 L18.9 14.0 L14.6 18.5 L11.8 21.9 L9.6 25.3 L7.0 30.1 L5.0 34.7 L3.6 39.2 L2.4 44.5 L2.0 48.9 L2.0 54.6 L2.3 58.0 L3.3 63.1 L4.5 66.8 L6.4 71.5 L8.7 75.7 L10.9 79.0 L14.2 83.1 L18.2 87.2 L22.0 90.5 L25.1 92.6 L27.9 94.3 L31.5 96.1 L35.5 97.7 L40.5 99.1 L42.9 99.5 L47.2 100.0 L53.4 100.0 L58.9 99.3 L63.8 98.2 L67.2 97.1 L72.4 94.8 L74.7 93.5 L78.3 91.3 L81.7 88.7 L84.7 86.1 L87.8 82.8 L93.0 76.2 L96.2 71.6 L98.0 68.5 L85.6 68.5 L82.8 72.4 L78.7 77.2 L74.5 81.1 L70.3 84.1 L65.6 86.6 L60.2 88.7 L55.9 89.6 L51.4 89.9 L46.7 89.7 L41.1 88.6 L36.7 87.0 L31.9 84.4 L28.0 81.7 L24.0 77.9 L20.7 74.2 L17.0 68.7 L15.0 64.4 L14.0 61.4 L13.1 57.4 L12.6 53.5 L12.6 49.0 L13.2 44.5 L14.2 40.3 L16.0 35.4 L18.7 30.2 L20.8 27.3 L22.5 25.4 L44.9 56.3 L44.8 77.3 L56.5 77.3 L56.5 55.9 L85.3 19.9 L70.7 19.9 L52.9 42.4 L50.8 44.8 L31.7 18.7 L30.9 17.4 L31.0 17.2 L35.4 14.3 L40.4 12.0 L44.6 10.8 L50.0 10.0 L54.5 10.0 L60.8 10.9 L63.8 11.8 L68.0 13.6 L84.0 13.4 L81.4 10.6 L78.8 8.5 L76.8 7.1 L72.8 4.8 L69.3 3.2 L65.4 1.8 L61.9 0.9Z';
const YcMark = () => html`<svg className="yc-mark" viewBox="0 0 100 100" aria-hidden="true"><path d=${YC_PATH}/></svg>`;

/* Desktop: the portrait as an ID card. Hover (or click / Enter) flips it to
   a QR code that opens this site on a phone. */
function IdCard() {
  const [flipped, setFlipped] = useState(false);
  return html`
    <div className="id-wrap">
      <button type="button" className=${'id-card' + (flipped ? ' is-flipped' : '')} aria-pressed=${flipped}
        aria-label=${flipped ? 'ID card showing a QR code for this website. Press to flip back.' : 'ID card of Yash Ravindra Charde. Press to flip and show a QR code for this website.'}
        onClick=${() => setFlipped(!flipped)} onMouseLeave=${() => setFlipped(false)}>
        <span className="id-clip" aria-hidden="true"></span>
        <span className="id-inner">
          <span className="id-face id-front" aria-hidden=${flipped}>
            <span className="id-top"><${YcMark}/><span className="id-site">yash-charde.github.io</span></span>
            <span className="id-photo"><img src=${SITE.photo} alt="" width="480" height="600"/></span>
            <span className="id-name">${SITE.name}</span>
            <span className="id-role">Software Engineer</span>
            <span className="id-org">M.S. Computer Science, Arizona State University</span>
            <span className="id-foot"><span className="pulse" aria-hidden="true"></span>${SITE.location}, open to roles</span>
            <span className="id-hint">Hover to flip</span>
          </span>
          <span className="id-face id-back" aria-hidden=${!flipped}>
            <span className="id-top"><${YcMark}/><span className="id-site">Scan me</span></span>
            <span className="id-qr"><img src="assets/qr-site.svg" alt="QR code linking to yash-charde.github.io" width="200" height="200"/></span>
            <span className="id-scan">Scan to open on your phone</span>
            <span className="id-url">yash-charde.github.io</span>
            <span className="id-hint">Move away to flip back</span>
          </span>
        </span>
      </button>
    </div>`;
}

function Photo() {
  const [failed, setFailed] = useState(false);
  return html`
    <figure className="photo-card">
      <div className="photo-frame">
        ${failed
          ? html`<div className="photo-fallback" aria-hidden="true"><span>YC</span></div>`
          : html`<img src=${SITE.photo} alt="Portrait of Yash Ravindra Charde" width="480" height="600" onError=${() => setFailed(true)}/>`}
      </div>
      <figcaption><span className="pulse" aria-hidden="true"></span>${SITE.location}, open to roles</figcaption>
    </figure>`;
}

export function Hero() {
  return html`
    <section className="hero" id="home" aria-labelledby="home-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <${Typewriter} className="hero-role" prefix="// " phrases=${ROLES}/>
          <h1 id="home-title">${SITE.name}</h1>
          <p className="lede">Software engineer with <b><span aria-hidden="true">~4</span><span className="sr-only">about 4</span> years</b> building production backend systems and full-stack features, now pursuing an <b>M.S. in Computer Science at Arizona State University</b> (4.00 GPA). At ADP I architected an event-driven platform that fans business events out to security tools over REST, IBM MQ, and Kafka, and saved <b>$180K a year</b> by moving 48,000+ clients to Local Delivery. Now I build AI/ML and LLM systems, from multimodal chart retrieval and GraphRAG agents to elastic inference on AWS, and co-authored a paper on robust latent reasoning in LLMs (v1 at an ICML 2026 workshop).</p>
          <div className="cta-row">
            <a className="btn btn-primary" href="#projects" onClick=${(e) => { e.preventDefault(); goTo('projects'); }}>See the work</a>
            <a className="btn btn-ghost" href="#contact" onClick=${(e) => { e.preventDefault(); goTo('contact'); }}>Get in touch</a>
            <a className="btn btn-ghost" href=${SITE.resume} target="_blank" rel="noopener">View resume</a>
          </div>
          ${/* Hero event-bus diagram intentionally removed from the React build; see git history (index.html, commit b59251d) if you want it back. */ null}
        </div>
        <${Photo}/>
        <${IdCard}/>
      </div>
      <div className="wrap">
        <dl className="stats">
          ${STATS.map((s) => html`<div key=${s.l} className="stat card"><dt>${s.l}</dt><dd>${s.sr ? html`<span aria-hidden="true">${s.v}</span><span className="sr-only">${s.sr}</span>` : s.v}</dd></div>`)}
        </dl>
      </div>
    </section>`;
}

/* ---------- About ---------- */
export function About() {
  return html`
    <${Section} id="about" title="About" dek="Grounded in production, curious about research.">
      <div className="grid g-about">
        <article className="card card-story">
          <h3 className="card-title">Background</h3>
          ${ABOUT.map((p, i) => html`<${Rich} key=${i} as="p" t=${p}/>`)}
        </article>
        <article className="card">
          <h3 className="card-title">Education</h3>
          <p className="sub">${EDUCATION.degree}</p>
          <dl className="facts">
            ${EDUCATION.rows.map(([k, v]) => html`<div key=${k}><dt>${k}</dt><dd>${v}</dd></div>`)}
          </dl>
          ${EDUCATION.prior ? html`
            <div className="prior-degree">
              <p className="sub">${EDUCATION.prior.degree}</p>
              <dl className="facts">
                <div><dt>School</dt><dd>${EDUCATION.prior.school}</dd></div>
                <div><dt>Duration</dt><dd>${EDUCATION.prior.dates}</dd></div>
              </dl>
            </div>` : null}
        </article>
        <article className="card">
          <h3 className="card-title">Coursework</h3>
          <ul className="pill-list">${EDUCATION.coursework.map((c) => html`<li key=${c} className="pill">${c}</li>`)}</ul>
        </article>
      </div>
    <//>`;
}

/* ---------- Experience ---------- */
function OrgLogo({ k }) {
  const o = ORGS[k];
  const [failed, setFailed] = useState(false);
  return html`
    <a className=${'org-logo' + (failed ? ' is-text' : '')} href=${o.href} target="_blank" rel="noopener"
       aria-label=${o.name + (o.site ? ' website' : ' on LinkedIn') + ' (opens in a new tab)'} title=${o.name + (o.site ? ' website' : ' on LinkedIn')}>
      ${failed ? html`<span aria-hidden="true">${o.short}</span>` : html`<img src=${o.logo} alt="" onError=${() => setFailed(true)}/>`}
    </a>`;
}

function RoleCard({ e }) {
  return html`
    <article className="card exp-card">
      <header className="exp-head">
        <div className="exp-top">
          <span className="chip">${e.dates}</span>
          ${e.orgs ? html`<div className="org-logos">${e.orgs.map((k) => html`<${OrgLogo} key=${k} k=${k}/>`)}</div>` : null}
        </div>
        <h3>${e.role}</h3>
        <p className="org">${e.org}</p>
        <p className="headline">${e.headline}</p>
      </header>
      <ul className="points">${e.points.map((p, i) => html`<${Rich} key=${i} as="li" t=${p}/>`)}</ul>
      <${Tags} items=${e.tags}/>
    </article>`;
}

export function Experience() {
  return html`
    <${Section} id="experience" title="Experience" dek="Teaching cloud computing at ASU now, after nearly four years building the systems behind ADP's RUN payroll.">
      <h3 className="sub-title first">Arizona State University</h3>
      <div className="grid g-teach">
        ${TEACHING.map((e) => html`<${RoleCard} key=${e.id} e=${e}/>`)}
      </div>
      <h3 className="sub-title">ADP</h3>
      <div className="grid g-exp">
        ${EXPERIENCE.map((e) => html`<${RoleCard} key=${e.id} e=${e}/>`)}
      </div>
      <h3 className="sub-title">Recognition</h3>
      <div className="grid g-awards">
        ${AWARDS.map((a) => html`
          <article key=${a.t} className="card award">
            <h4>${a.t}</h4>
            <p>${a.d}</p>
          </article>`)}
      </div>
    <//>`;
}

/* ---------- Projects (expandable cards) ---------- */
/* Project details open in a modal dialog on top of the page. The native
   <dialog> traps focus, closes on Esc, and returns focus to the button. */
function ProjectDialog({ p, Diagram, open, onClose }) {
  const dlg = useRef(null);
  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) { d.showModal(); document.documentElement.classList.add('modal-open'); }
    if (!open && d.open) d.close();
  }, [open]);
  const id = 'pd-' + p.id;
  return html`
    <dialog ref=${dlg} className="proj-dialog" aria-labelledby=${id + '-t'}
      onClose=${() => { document.documentElement.classList.remove('modal-open'); onClose(); }}
      onClick=${(e) => { if (e.target === dlg.current) onClose(); }}>
      <div className="pd-inner">
        <header className="pd-head">
          <div>
            ${p.dates ? html`<span className="chip">${p.dates}</span>` : null}
            <h3 id=${id + '-t'}>${p.title}</h3>
          </div>
          <button type="button" className="icon-btn" onClick=${onClose} aria-label="Close project details">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </header>
        <div className="pd-body">
          <p className="blurb">${p.blurb}</p>
          <dl className="metrics">
            ${p.metrics.map((m) => html`<div key=${m.l}><dt>${m.l}</dt><dd>${m.v}</dd></div>`)}
          </dl>
          <ul className="points">${p.points.map((t, i) => html`<${Rich} key=${i} as="li" t=${t}/>`)}</ul>
          ${Diagram ? html`
          <figure className="diagram">
            <div className="diagram-scroll" tabIndex="0" role="region" aria-label=${p.title + ' architecture diagram, scrolls sideways on small screens'}>
              <${Diagram}/>
            </div>
            <figcaption>${p.caption}</figcaption>
          </figure>` : null}
          <${Tags} items=${p.tags}/>
        </div>
        ${p.code ? html`
        <footer className="pd-foot">
          <a className="btn btn-primary" href=${p.code} target="_blank" rel="noopener">View code on GitHub<${IconArrow}/></a>
        </footer>` : null}
      </div>
    </dialog>`;
}

function Project({ p, Diagram }) {
  const [open, setOpen] = useState(false);
  const bodyId = 'proj-' + p.id;
  return html`
    <article className="card project" aria-labelledby=${bodyId + '-t'}>
      ${p.dates || p.code ? html`
        <div className="proj-top">
          ${p.dates ? html`<span className="chip">${p.dates}</span>` : html`<span></span>`}
          ${p.code ? html`<a className="code-link" href=${p.code} target="_blank" rel="noopener" aria-label=${'Code for ' + p.title + ' on GitHub (opens in a new tab)'}>Code<${IconArrow}/></a>` : null}
        </div>` : null}
      <h3 id=${bodyId + '-t'}>${p.title}</h3>
      <p className="blurb">${p.blurb}</p>
      <dl className="metrics">
        ${p.metrics.map((m) => html`<div key=${m.l}><dt>${m.l}</dt><dd>${m.v}</dd></div>`)}
      </dl>
      <${Tags} items=${p.tags}/>
      <button type="button" className="expand" aria-haspopup="dialog" onClick=${() => setOpen(true)}>
        ${Diagram ? 'View details and architecture' : 'View details'}<${IconArrow}/>
      </button>
      <${ProjectDialog} p=${p} Diagram=${Diagram} open=${open} onClose=${() => setOpen(false)}/>
    </article>`;
}

export function Projects() {
  const D = { fl: FlDiagram, face: FaceDiagram };
  return html`
    <${Section} id="projects" title="Projects" dek="Retrieval, agents, and distributed systems, applied to ML.">
      <div className="grid g-proj">
        ${PROJECTS.map((p) => html`<${Project} key=${p.id} p=${p} Diagram=${D[p.id]}/>`)}
      </div>
      <p className="more-link"><a className="inline-link" href=${SITE.repos} target="_blank" rel="noopener">More on GitHub</a></p>
    <//>`;
}

/* ---------- Lab ---------- */
export function LabSection() {
  return html`
    <${Section} id="lab" title="Lab" dek="A toy model of the delivery pattern from my ADP work. Send events, take a consumer down, and watch the retries keep going until it comes back.">
      <${Lab}/>
    <//>`;
}

/* ---------- Research ---------- */
export function Research() {
  return html`
    <${Section} id="research" title="Research" dek="Making latent reasoning in LLMs robust to paraphrasing.">
      <article className="card paper">
        <div className="paper-meta">
          <span className="status">${PAPER.venue}</span>
          <span className="paper-date">${PAPER.published}</span>
          <a className="paper-link" href=${PAPER.link} target="_blank" rel="noopener">${PAPER.linkLabel}<${IconArrow}/></a>
        </div>
        <h3><a href=${PAPER.link} target="_blank" rel="noopener">${PAPER.title}</a></h3>
        <p className="paper-note">${PAPER.venueNote}</p>
        <p className="authors">${PAPER.authors.map((a, i) => html`<span key=${a}>${a.startsWith('*') ? html`<b>${a.slice(1)}</b>` : a}${i < PAPER.authors.length - 1 ? ', ' : ''}</span>`)}</p>
        <p className="abstract">${PAPER.summary}</p>
        <p className="abstract">${PAPER.method}</p>
        <${Tags} items=${PAPER.tags} label="Topics"/>
      </article>
    <//>`;
}

/* ---------- Skills ---------- */
export function Skills() {
  return html`
    <${Section} id="skills" title="Skills" dek="The stack I build with.">
      <div className="grid g-skills">
        ${SKILLS.map((g) => html`
          <article key=${g.g} className="card">
            <h3 className="card-title">${g.g}</h3>
            <ul className="pill-list">
              ${g.items.map(([name, hl]) => html`<li key=${name} className=${'pill' + (hl ? ' hl' : '')}>${name}</li>`)}
            </ul>
          </article>`)}
      </div>
    <//>`;
}

/* ---------- Contact ---------- */
/* Contact form. With a Web3Forms key it sends straight to Yash's inbox;
   without one it opens the visitor's email app with everything filled in. */
function ContactForm() {
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' });
  const [pick, setPick] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  // The chat's "Send Yash a message" button fills the form in.
  useEffect(() => {
    const onPrefill = (e) => { setPick(null); setStatus('idle'); setF((cur) => ({ ...cur, subject: e.detail.subject, message: e.detail.message })); };
    window.addEventListener('prefill-contact', onPrefill);
    return () => window.removeEventListener('prefill-contact', onPrefill);
  }, []);

  const choose = (q) => {
    setPick(q.label);
    setF({ ...f, subject: q.subject, message: q.body + (f.name ? f.name : '') });
    setStatus('idle');
  };

  const formRef = useRef(null);
  const [via, setVia] = useState('direct'); // which button was used last
  const submit = async (e, mode) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (form.elements.botcheck && form.elements.botcheck.checked) return;
    setVia(mode);
    if (mode === 'app' || !SITE.web3formsKey) {
      const body = f.message + (f.name || f.email ? `\n\n— ${f.name}${f.email ? ' (' + f.email + ')' : ''}` : '');
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`;
      setStatus('sent');
      return;
    }
    setStatus('sending'); setErr('');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: SITE.web3formsKey,
          subject: '[Portfolio] ' + f.subject,
          from_name: f.name,
          name: f.name, email: f.email, replyto: f.email,
          message: f.message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        setStatus('sent'); setPick(null);
        setF({ name: '', email: '', subject: '', message: '' });
      } else throw new Error(data.message || 'The message could not be sent.');
    } catch (ex) {
      setStatus('error'); setErr(ex.message || 'The message could not be sent.');
    }
  };

  return html`
    <article className="card contact-form-card">
      <h3 className="card-title">Send a message</h3>
      <p className="form-hint">Pick a topic to fill in the subject and message, then edit as you like. "Send message" delivers it straight to Yash; "Send via email app" opens your own email.</p>
      <div className="quick-picks" role="group" aria-label="Message topics">
        ${QUICK_MESSAGES.map((q) => html`
          <button key=${q.label} type="button" className="quick" aria-pressed=${pick === q.label} onClick=${() => choose(q)}>${q.label}</button>`)}
      </div>
      <form className="contact-form" ref=${formRef} onSubmit=${(e) => submit(e, 'direct')} noValidate>
        <input type="checkbox" name="botcheck" className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true"/>
        <div className="form-row">
          <label>Name<input name="name" required maxLength="80" autoComplete="name" value=${f.name} onInput=${set('name')}/></label>
          <label>Email<input name="email" type="email" required maxLength="120" autoComplete="email" value=${f.email} onInput=${set('email')}/></label>
        </div>
        <label>Subject<input name="subject" required maxLength="140" value=${f.subject} onInput=${set('subject')}/></label>
        <label>Message<textarea name="message" required rows="7" maxLength="3000" value=${f.message} onInput=${set('message')}></textarea></label>
        <div className="form-foot">
          <button type="submit" className="btn btn-primary" disabled=${status === 'sending'}>
            ${status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <button type="button" className="btn btn-ghost" disabled=${status === 'sending'} onClick=${(e) => submit(e, 'app')}>Send via email app</button>
          <p className=${'form-status ' + status} role="status" aria-live="polite">
            ${status === 'sent' ? (via === 'direct' && SITE.web3formsKey ? 'Sent. Yash will reply to the email you gave.' : 'Your email app should open with the message ready to send.') : null}
            ${status === 'error' ? `${err} You can email ${SITE.email} directly.` : null}
          </p>
        </div>
      </form>
    </article>`;
}

export function Contact({ onCopy }) {
  return html`
    <${Section} id="contact" title="Contact" dek="Send a message below or email me directly.">
      <div className="g-contact-wrap">
        <${ContactForm}/>
        <div className="contact-side">
          <article className="card contact-main">
            <h3 className="card-title">Email</h3>
            <a className="email-big" href=${'mailto:' + SITE.email}>${SITE.email}</a>
            <button className="btn btn-ghost" type="button" onClick=${onCopy}>Copy email</button>
          </article>
          <a className="card contact-link" href=${SITE.resume} target="_blank" rel="noopener">
            <span className="lbl">Resume</span><span className="val">View or download (PDF)</span><${IconArrow}/>
          </a>
          <a className="card contact-link" href=${SITE.linkedin} target="_blank" rel="noopener">
            <span className="lbl">LinkedIn</span><span className="val">linkedin.com/in/chardeyash</span><${IconArrow}/>
          </a>
          <a className="card contact-link" href=${SITE.github} target="_blank" rel="noopener">
            <span className="lbl">GitHub</span><span className="val">github.com/Yash-Charde</span><${IconArrow}/>
          </a>
        </div>
      </div>
    <//>`;
}
