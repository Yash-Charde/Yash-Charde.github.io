/* Chat brain. No server, no AI model: it matches the visitor's words against
   topics and builds the answer from the content in data.js, so it can never
   say something the site doesn't. To teach it a new topic, add an entry to
   TOPICS below (keywords + an answer function). */
import { SITE, STATS, TEACHING, EXPERIENCE, PROJECTS, PAPER, SKILLS, EDUCATION, AWARDS } from './data.js';

const strip = (s) => s.replace(/<[^>]+>/g, '');
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9+#./ ]+/g, ' ');
const STOP = new Set('yash yashs s charde ravindra a an the is are was were do does did you your yours he his him she her i me my to of in on at for and or with about what which how can could would tell any have has had it its this that there be been being am as by from into just please'.split(' '));

export const SUGGESTIONS = [
  'What did Yash do at ADP?',
  'Tell me about his projects',
  'What are his skills?',
  'Is Yash open to work?',
  'How can I contact Yash?',
];

const list = (a) => a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ', and ' + a[a.length - 1];
const go = (id, label) => ({ id, label });

const skillNames = SKILLS.flatMap((g) => g.items.map(([n]) => n));
const lc = (x) => x.charAt(0).toLowerCase() + x.slice(1);

/* Main topic buttons (greeting, fallback, "tell me more about what?"). */
export const TOPIC_OPTIONS = [
  { label: 'Experience', send: 'Experience' },
  { label: 'Projects', send: 'Projects' },
  { label: 'Skills', send: 'Skills' },
  { label: 'Research', send: 'Research' },
  { label: 'Resume', send: 'Resume' },
  { label: 'Contact', send: 'Contact' },
];

/* Projects: a picker, then one project at a time. */
const PROJECT_SHORT = { chart: 'Chart Retrieval', clickless: 'ClickLess', fl: 'Federated Learning', face: 'Face Recognition' };
const projectOptions = (except) => PROJECTS.filter((p) => p.id !== except)
  .map((p) => ({ label: PROJECT_SHORT[p.id] || p.title, send: PROJECT_SHORT[p.id] || p.title }));
function projectView(p) {
  return {
    text: `${p.title}${p.dates ? ' (' + p.dates + ')' : ''}: ${p.blurb} Key numbers: ${p.metrics.map((m) => `${m.v} ${m.l}`).join('; ')}.`,
    more: p.points.map(strip).join(' '),
    go: [go('projects', 'See projects')].concat(p.code ? [{ href: p.code, label: 'Code on GitHub' }] : []),
    options: projectOptions(p.id),
  };
}

/* Experience: ADP (industry) or ASU (teaching). */
const EXP_OPTIONS = [{ label: 'ADP (industry)', send: 'ADP experience' }, { label: 'ASU (teaching)', send: 'ASU teaching experience' }];
function adpView() {
  return {
    text: 'Yash spent nearly four years at ADP in Hyderabad, building the RUN payroll platform: ' +
      EXPERIENCE.map((e) => `${e.role} (${e.dates}), ${lc(e.headline)}`).join('; ') + '.',
    more: EXPERIENCE.map((e) => `${e.role}: ` + e.points.map(strip).join(' ')).join(' '),
    go: [go('experience', 'See experience')],
    options: [EXP_OPTIONS[1]],
  };
}
function asuView() {
  return {
    text: 'At ASU, Yash works as ' + TEACHING.map((e) => `${e.role} (${e.dates}), ${lc(e.headline)}`).join('; ') + '.',
    more: TEACHING.map((e) => `${e.role}: ` + e.points.map(strip).join(' ')).join(' '),
    go: [go('experience', 'See experience')],
    options: [EXP_OPTIONS[0]],
  };
}

/* Sections a visitor can ask to be taken to. */
const SECTION_NAMES = [
  { id: 'home', label: 'Home', re: /\b(home|top)\b/ },
  { id: 'about', label: 'About', re: /\babout\b/ },
  { id: 'experience', label: 'Experience', re: /\bexperience|work history\b/ },
  { id: 'projects', label: 'Projects', re: /\bprojects?\b/ },
  { id: 'lab', label: 'Lab', re: /\blab\b/ },
  { id: 'research', label: 'Research', re: /\bresearch|paper|publications?\b/ },
  { id: 'skills', label: 'Skills', re: /\bskills?\b/ },
  { id: 'contact', label: 'Contact', re: /\bcontact|form\b/ },
];

/* Skill views offered when someone asks about skills. Names must match
   js/data.js SKILLS; anything not found there is skipped automatically. */
const SKILL_VIEWS = [
  { id: 'frontend', label: 'Frontend', re: /\bfront ?-?end\b|\bui\b|\bweb ui\b/,
    items: ['React.js', 'Angular', 'TypeScript', 'JavaScript (ES6+)', 'HTML / CSS', 'Tailwind CSS', 'D3.js', 'Cypress', 'Figma'] },
  { id: 'backend', label: 'Backend', re: /\bback ?-?end\b|\bserver ?side\b|\bapis?\b/,
    items: ['Node.js', 'Express.js', 'ASP.NET Core', 'ASP.NET Web API', 'Python', 'Java', 'C#', 'SQL (MySQL, PostgreSQL)', 'PL/SQL', 'Microservices', 'RESTful APIs', 'MVC', 'Kafka', 'IBM MQ', 'Event-Driven Architecture'] },
  { id: 'cloud', label: 'Cloud & DevOps', re: /\bcloud\b|\bdevops\b|\binfra(structure)?\b|\baws\b/,
    items: ['AWS (EC2, S3, Lambda, SQS, DynamoDB, API Gateway, IAM, VPC)', 'Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'Git / GitHub / Bitbucket', 'Linux / Ubuntu', 'Splunk', 'SLURM'] },
  { id: 'aiml', label: 'AI/ML', re: /\bai\b|\bml\b|ai\/ml|machine learning|deep learning|\bllms?\b/,
    items: ['PyTorch', 'TensorFlow', 'Hugging Face', 'vLLM', 'FAISS', 'Scikit-learn', 'OpenCV', 'Pandas / NumPy', 'Claude API', 'Claude Code', 'Codex', 'GitHub Copilot'] },
];
const SKILL_OPTIONS = [
  ...SKILL_VIEWS.map((v) => ({ label: v.label, send: v.label + ' skills' })),
  { label: 'All skills', send: 'All skills' },
];
const skillMenu = (lead) => ({
  text: lead || 'Which skills would you like to see?',
  options: SKILL_OPTIONS,
});
function skillView(id) {
  if (id === 'all') {
    return {
      text: 'All of Yash\'s skills. ' + SKILLS.map((g) => `${g.g}: ${list(g.items.map((i) => i[0]))}.`).join(' '),
      go: [go('skills', 'Open the Skills section')],
      options: SKILL_OPTIONS.filter((o) => o.label !== 'All skills'),
    };
  }
  const v = SKILL_VIEWS.find((x) => x.id === id);
  const have = v.items.filter((n) => skillNames.includes(n));
  return {
    text: `${v.label} skills: ${list(have)}.`,
    go: [go('skills', 'Open the Skills section')],
    options: SKILL_OPTIONS.filter((o) => o.label !== v.label),
  };
}

const TOPICS = [
  {
    id: 'greet',
    words: ['hi', 'hello', 'hey', 'howdy', 'yo', 'greetings', 'morning', 'afternoon', 'evening'],
    answer: () => ({ text: 'Hi, what would you like to know?', options: TOPIC_OPTIONS }),
  },
  {
    id: 'who',
    words: ['who', 'yourself', 'introduce', 'summary', 'overview', 'background', 'bio', 'about', 'intro'],
    answer: () => ({
      text: `${SITE.name} is a software engineer working across full-stack development, distributed systems, and AI/ML. He has ~4 years of industry experience at ADP, and is now doing an M.S. in Computer Science at Arizona State University (4.00 GPA).`,
      go: [go('about', 'Read more')],
    }),
  },
  {
    id: 'experience',
    words: ['experience', 'adp', 'work', 'job', 'career', 'role', 'employer', 'company', 'worked', 'professional', 'history', 'position'],
    answer: (q) => {
      const askAdp = /\b(adp|payroll|run|hyderabad|industry)\b/.test(q);
      const askAsu = /\b(asu|teach|teaching|fellow|grader|university)\b/.test(q);
      if (askAdp && !askAsu) return adpView();
      if (askAsu && !askAdp) return asuView();
      return { text: 'Which experience would you like to hear about?', options: EXP_OPTIONS };
    },
  },
  {
    id: 'teaching',
    words: ['teaching', 'teach', 'ta', 'fellow', 'grader', 'grading', 'neon', 'ulc', 'krr', 'scholars', 'learners', 'students', 'cis', 'beanstalk', 'foundations', 'mentor', 'mentoring', 'instructor'],
    phrase: /teaching fellow|teaching assistant|knowledge representation|(do|does|doing|work|works|working|role|roles|job|jobs) (at|for|in) asu/,
    answer: () => asuView(),
  },
  {
    id: 'eventdriven',
    words: ['mq', 'kafka', 'event', 'events', 'retry', 'batchretry', 'mqreader', 'messaging', 'queue', 'integration', 'gso', 'retries', 'retrying', 'delivery', 'pipeline', 'fraud', 'consumer'],
    answer: () => ({
      text: strip(EXPERIENCE[1].points[0]) + ' ' + strip(EXPERIENCE[1].points[1]) + ' You can play with a toy version in the Lab.',
      go: [go('lab', 'Open the Lab'), go('experience', 'See experience')],
    }),
  },
  {
    id: 'impact',
    words: ['impact', 'achievement', 'achievements', 'accomplishment', 'accomplishments', 'proud', 'saved', 'savings', 'migrated', 'migration', 'billing', 'invoice', 'invoices', 'w-2', 'w2', 'year-end', 'tracker', 'result', 'results', 'numbers'],
    answer: () => ({
      text: strip(EXPERIENCE[0].points[2]) + ' ' + strip(EXPERIENCE[0].points[1]) + ' ' + strip(EXPERIENCE[0].points[0]),
      go: [go('experience', 'See experience')],
    }),
  },
  {
    id: 'projects',
    words: ['project', 'projects', 'side'],
    phrase: /what (has|did|does) (he|yash) (build|built|make|made|create|created|work on|worked on)/,
    answer: () => ({ text: `Yash has ${PROJECTS.length} projects on this site. Which one would you like to hear about?`, options: projectOptions() }),
  },
  {
    id: 'chart',
    phrase: /chart retrieval|chart project/,
    words: ['chart', 'charts', 'retrieval', 'clip', 'faiss', 'crbench', 'chartfinder', 'siglip', 'deplot', 'multimodal', 'vision', 'rerank', 'reranking', 'embedding', 'embeddings', 'slurm', 'gpu', 'vllm', 'hugging'],
    answer: () => projectView(PROJECTS.find((x) => x.id === 'chart')),
  },
  {
    id: 'clickless',
    phrase: /clickless|graphrag|car.buying/,
    words: ['graphrag', 'rag', 'agent', 'agents', 'neo4j', 'graph', 'rdf', 'shacl', 'car', 'automotive', 'clickless', 'verifier', 'qwen'],
    answer: () => projectView(PROJECTS.find((x) => x.id === 'clickless')),
  },
  {
    id: 'fl',
    phrase: /federated/,
    words: ['federated', 'learning', 'greengrass', 'iot', 'lenet', 'mnist', 'edge', 'aggregator', 'lambda', 'mqtt', 'workers'],
    answer: () => projectView(PROJECTS.find((x) => x.id === 'fl')),
  },
  {
    id: 'face',
    phrase: /face recognition|face project/,
    words: ['face', 'recognition', 'autoscaling', 'autoscaler', 'sqs', 'dynamodb', 'inference', 'elastic', 'caching', 'cache'],
    answer: () => projectView(PROJECTS.find((x) => x.id === 'face')),
  },
  {
    id: 'skills',
    words: ['skill', 'skills', 'tech', 'technologies', 'stack', 'language', 'languages', 'framework', 'frameworks', 'tools', 'proficient', 'strong'],
    answer: () => skillMenu(),
  },
  {
    id: 'research',
    words: ['research', 'paper', 'publication', 'publications', 'published', 'neurips', 'icml', 'arxiv', 'tilr', 'coconut', 'paraphrase', 'robust', 'robustness', 'interpretability', 'workshop', 'invariant', 'llm', 'llms', 'latent', 'reasoning', 'professor', 'advisor', 'fu'],
    answer: () => ({
      text: `Yash co-authored "${PAPER.title}" (${PAPER.venue}; ${PAPER.venueNote}). ${PAPER.summary} ${PAPER.method}`,
      go: [go('research', 'See research'), { href: PAPER.link, label: 'Read on arXiv' }],
    }),
  },
  {
    id: 'education',
    words: ['education', 'school', 'university', 'asu', 'arizona', 'degree', 'masters', "master's", 'ms', 'gpa', 'student', 'study', 'studying', 'course', 'courses', 'coursework', 'graduate', 'graduation', 'college', 'vnit', 'nagpur', 'btech', 'b.tech', 'bachelor', 'bachelors', 'undergrad', 'undergraduate'],
    answer: () => ({
      text: `${EDUCATION.degree} at Arizona State University, ${EDUCATION.rows[1][1]}, with a 4.00 GPA. Coursework includes ${list(EDUCATION.coursework)}. Before that: ${EDUCATION.prior.degree}, ${EDUCATION.prior.school} (${EDUCATION.prior.dates}).`,
      go: [go('about', 'See education')],
    }),
  },
  {
    id: 'hire',
    phrase: /open to|looking for|available for|are you available|hire you|hiring|job offer|work with you|work together/,
    words: ['hire', 'hiring', 'available', 'availability', 'open', 'opportunity', 'opportunities', 'internship', 'intern', 'full-time', 'fulltime', 'recruit', 'recruiter', 'job', 'looking', 'employment', 'position'],
    answer: () => ({
      text: `Yes. Yash is open to full-time software roles, especially full-stack, distributed systems, and AI/ML work. His resume is linked below, or email ${SITE.email}.`,
      go: [go('contact', 'Contact'), { href: SITE.resume, label: 'View resume' }],
    }),
  },
  {
    id: 'contact',
    words: ['contact', 'reach', 'email', 'mail', 'linkedin', 'connect', 'message', 'touch', 'talk', 'call', 'phone', 'number', 'text'],
    answer: (q) => ({
      text: (/phone|number|call|text/.test(q) ? "A phone number isn't listed on this site. " : '') + `Email is the quickest way: ${SITE.email}. He's also on LinkedIn and GitHub.`,
      go: [go('contact', 'Contact options'), { href: SITE.linkedin, label: 'LinkedIn' }, { href: SITE.github, label: 'GitHub' }],
    }),
  },
  {
    id: 'resume',
    words: ['resume', 'résumé', 'cv', 'curriculum', 'download'],
    answer: () => ({ text: "Here's Yash's resume as a PDF. It opens in a new tab.", go: [{ href: SITE.resume, label: 'Open resume' }] }),
  },
  {
    id: 'availability',
    words: ['available', 'availability', 'start', 'starting', 'join', 'joining', 'graduate', 'graduation', 'graduating', 'notice', 'when', 'fulltime', 'full-time', 'type'],
    phrase: /start date|when can (he|you) (start|join)|job type|what (kind|type) of (role|job)s?|when (does|will) he graduate/,
    answer: () => ({
      text: `Yash graduates with his M.S. in Computer Science from ASU in May 2027 and is open to full-time software roles, especially backend, full-stack, and AI/ML. For a specific start date, email him at ${SITE.email}.`,
      go: [{ href: SITE.resume, label: 'View resume' }, go('contact', 'Contact')],
    }),
  },
  {
    id: 'visa',
    words: ['visa', 'sponsorship', 'sponsor', 'authorization', 'authorized', 'opt', 'cpt', 'h1b', 'h-1b', 'citizen', 'citizenship', 'immigration'],
    answer: () => ({ text: `For questions about visa or work authorization, please email Yash directly at ${SITE.email}.`, go: [go('contact', 'Contact')] }),
  },
  {
    id: 'location',
    words: ['where', 'located', 'location', 'based', 'live', 'city', 'tempe', 'arizona', 'relocate', 'relocation', 'remote'],
    answer: () => ({ text: `Yash is based in ${SITE.location}. For questions about relocation or remote work, email him at ${SITE.email}.` }),
  },
  {
    id: 'pitch',
    words: ['hire', 'stand', 'standout', 'strengths', 'strength', 'unique', 'why', 'best', 'fit', 'choose'],
    phrase: /why (should|would) (i|we|you) hire|stand out|what makes (him|you)|why (yash|him)|strongest|best fit/,
    answer: () => ({
      text: [
        `Production experience: ~4 years at ADP shipping features used by 750K+ clients and an event-driven platform handling 25K+ events a day.`,
        `AI/ML depth: multimodal chart retrieval that beats the published state of the art, a GraphRAG agent with a verified claim checker, and a co-authored LLM reasoning paper.`,
        `Teaches what he builds: Cloud Computing Teaching Fellow and grader at ASU, with a 4.00 GPA in his M.S.`,
      ].join(' '),
      go: [{ href: SITE.resume, label: 'View resume' }, go('contact', 'Contact')],
    }),
  },
  {
    id: 'awards',
    words: ['award', 'awards', 'recognition', 'recognized', 'quarter', 'honor', 'honors', 'won'],
    answer: () => ({ text: AWARDS.map((a) => `${a.t}: ${a.d}`).join(' '), go: [go('experience', 'See recognition')] }),
  },
  {
    id: 'github',
    words: ['github', 'repo', 'repos', 'repositories', 'repository', 'code', 'source'],
    phrase: /\bgithub\b|source code|his code/,
    answer: () => ({
      text: `Yash's code is on GitHub at github.com/Yash-Charde. Chart Retrieval and ClickLess link straight to their repositories.`,
      go: [{ href: SITE.github, label: 'GitHub profile' }].concat(PROJECTS.filter((p) => p.code).map((p) => ({ href: p.code, label: PROJECT_SHORT[p.id] + ' code' }))),
    }),
  },
  {
    id: 'hobbies',
    words: ['hobbies', 'hobby', 'interests', 'interest', 'pastime', 'pastimes', 'passion', 'passions', 'travel', 'traveling', 'travelling', 'chess', 'games', 'gaming', 'cricket', 'badminton', 'sports', 'sport', 'play'],
    phrase: /free time|spare time|outside (of )?work|when (he'?s|he is) not (working|coding)/,
    answer: () => ({ text: 'Yash loves traveling and exploring new places. He also plays chess, PC games, cricket, and badminton.' }),
  },
  {
    id: 'fun',
    words: ['fun', 'weekend', 'weekends', 'relax', 'relaxing', 'unwind', 'entertainment', 'netflix', 'standup', 'stand-up', 'comedy', 'movies', 'shows', 'friends'],
    phrase: /for fun|do to relax|on weekends?/,
    answer: () => ({ text: 'For fun, Yash watches stand-up comedy and Netflix, and hangs out with friends.' }),
  },
  {
    id: 'thanks',
    words: ['thanks', 'thank', 'thx', 'cheers', 'awesome', 'great', 'cool', 'nice'],
    answer: () => ({ text: "You're welcome! Anything else you'd like to know?" }),
  },
  {
    id: 'bot',
    words: ['bot', 'chatbot', 'ai', 'real', 'human', 'gpt', 'claude', 'model'],
    answer: () => ({ text: "I'm a simple assistant built into this site, not a live person or a large AI model. I answer from the content on this page. For anything else, email Yash." }),
  },
];

function answer(input) {
  const q = norm(input).trim();
  const tokens = q.split(/\s+/).filter((t) => t && !STOP.has(t));
  if (!tokens.length) return { topic: 'empty', text: 'Ask me about experience, projects, skills, research, education, or how to get in touch.' };

  // Skills: offer a menu, or answer one view (frontend, backend, cloud, AI/ML, all).
  const skillish = /\bskills?\b|\bstack\b|\btech\b|technolog|\btools?\b|\bproficien|\bexpertise\b/.test(q);
  const view = SKILL_VIEWS.find((v) => v.re.test(q));
  if (skillish && /\ball\b|full list|every|complete/.test(q)) return { ...skillView('all'), topic: 'skills_all' };
  if (skillish && view) return { ...skillView(view.id), topic: 'skills_' + view.id };
  if (view && view.id !== 'cloud' && /\b(use|uses|using|know|knows|work with|good at|familiar)\b/.test(q)) return { ...skillView(view.id), topic: 'skills_' + view.id };
  if (skillish && tokens.length <= 4 && !/\bknow\b|\buse\b|familiar|experience with/.test(q)) return { ...skillMenu(), topic: 'skills' };

  // A tool or language the visitor names: answer from the skills list.
  const esc = (x) => x.replace(/[.+()/#]/g, '\\$&');
  const hit = tokens.length <= 6 && skillNames.find((n) => {
    const base = norm(n).trim().split(' ')[0].replace(/\.js$/, '');
    return base.length > 1 && new RegExp('(^|[^a-z0-9])' + esc(base) + '(\\.js)?($|[^a-z0-9])').test(q);
  });

  let best = null;
  let bestScore = 0;
  for (const t of TOPICS) {
    let score = t.phrase && t.phrase.test(q) ? 5 : 0;
    for (const tok of tokens) {
      if (t.words.includes(tok)) score += tok.length > 3 ? 2 : 1;
      else if (tok.length > 4 && t.words.some((w) => w.length > 4 && (w.startsWith(tok) || tok.startsWith(w)))) score += 1;
    }
    if (score > bestScore) { best = t; bestScore = score; }
  }

  if (hit && (!best || bestScore < 4 || best.id === 'skills')) {
    const g = SKILLS.find((x) => x.items.some(([n]) => n === hit));
    const strong = g.items.find(([n]) => n === hit)[1];
    return {
      text: `Yes, ${hit.split(' (')[0]} is part of Yash's toolkit (${g.g.toLowerCase()})` + (strong ? ', and one he uses most.' : '.') +
        (/react|node|express|aws|python|javascript|typescript/i.test(hit) ? ' You can see it in his ADP and cloud project work.' : ''),
      go: [go('skills', 'See all skills')], topic: 'skill_lookup',
    };
  }
  const ask = q.match(/(?:know|use|using|familiar with|experience (?:with|in)|worked with|work with|proficient in) (?!for\b|in\b|with\b|the\b|a\b|about\b|more\b|his\b|him\b|what\b|how\b)([a-z0-9.+#/-]{2,})/);
  if (ask && !hit && bestScore < 3 && !(best && ['hobbies', 'fun'].includes(best.id))) {
    const term = ask[1].replace(/\?$/, '');
    const shown = (input.match(new RegExp(term.replace(/[.+#/-]/g, '\\$&'), 'i')) || [term])[0];
    for (const e of EXPERIENCE.concat(PROJECTS)) {
      const found = e.points.map(strip).find((p) => p.toLowerCase().includes(term)) ||
        ((e.tags || []).some((t) => t.toLowerCase().includes(term)) ? strip(e.points[0]) : null);
      if (found) return { topic: 'skill_lookup', text: `Yes, ${shown} comes up in his ${e.role ? 'work at ADP' : 'projects'}: ${found}`, go: [go(e.role ? 'experience' : 'projects', e.role ? 'See experience' : 'See projects')] };
    }
    return {
      topic: 'skill_not_listed',
      text: `I don't see ${shown} listed in Yash's skills. The Skills section has the full list, or you can email him at ${SITE.email}.`,
      go: [go('skills', 'See all skills')],
    };
  }
  if (best && bestScore >= 1) return { topic: best.id, ...best.answer(q) };
  return null;
}

/* ---------- Typo tolerance ---------- */
function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}
const VOCAB = Array.from(new Set(TOPICS.flatMap((t) => t.words).concat(
  ['skills', 'skill', 'frontend', 'backend', 'cloud', 'devops', 'projects', 'experience', 'resume', 'contact', 'research', 'education'],
))).filter((w) => w.length >= 4);
// Everyday words that should never be "corrected" into a topic keyword.
const COMMON = new Set('here there were want what when show open take more good need know tell them then than much many also like help make does done some your yours this that with from have been into over only very well just more most made mean said same such sure their these they time will would could should about after again because before being below between both down during each further hers herself himself itself just once other ought ours ourselves same shall theirs themselves those through under until upon whom whose why yourself thanks thank cool nice great okay'.split(' '));
function correct(input) {
  const fixes = [];
  const out = norm(input).split(/\s+/).map((tok) => {
    if (tok.length < 5 || STOP.has(tok) || COMMON.has(tok) || VOCAB.includes(tok) || skillNames.some((n) => norm(n).includes(tok))) return tok;
    const max = tok.length >= 7 ? 2 : 1;
    let best = null, bestD = max + 1;
    for (const w of VOCAB) { const dd = editDistance(tok, w); if (dd < bestD || (dd === bestD && best && w.length > best.length)) { best = w; bestD = dd; } }
    if (best && bestD <= max) { fixes.push(best); return best; }
    return tok;
  });
  return fixes.length ? { text: out.join(' '), fixes } : null;
}

/* ---------- Public entry point ----------
   ctx carries what the chat remembers: the last answer's "more" text, for
   "tell me more". Replies may include:
     text, go (links), options (buttons), more (deeper detail), fallback. */
export function reply(input, ctx = {}) {
  const q = norm(input).trim();

  // Questions about how this website itself was made aren't covered.
  if (/\b(site|website|webpage|page|portfolio|chatbot|bot)\b/.test(q) && /\b(built|build|made|make|created|create|hosted|host|designed|design|coded|code|framework|tech|stack|developed)\b/.test(q)) return unknown(input);

  // "Tell me more" about the last answer.
  if (/^(i want to |i d like to |can you |could you |please )?((tell me|know|hear|learn|share|give me|show me) )?more( (please|details|detail|info|information|about (that|this|it)))?( please)?$|^(go on|continue|elaborate|more details|details)$/.test(q)) {
    if (ctx.more) return { text: ctx.more, go: ctx.moreGo, topic: 'tell_me_more' };
    return { text: 'Tell you more about what?', options: TOPIC_OPTIONS, topic: 'tell_me_more' };
  }

  // "Take me to projects" → confirm first.
  const nav = q.match(/\b(take me to|go to|open|show me|show|navigate to|jump to|scroll to|bring me to)\b/);
  if (nav) {
    const sec = SECTION_NAMES.find((x) => x.re.test(q.slice(nav.index)));
    if (sec) {
      const summary = answer(sec.id === 'home' ? 'who is yash' : sec.id === 'lab' ? 'lab retries kafka' : sec.label) ||
        { text: `The ${sec.label} section is on this page.` };
      return {
        topic: 'go_to_' + sec.id,
        text: `Do you want me to take you to the ${sec.label} section on the website?`,
        options: [
          { label: 'Yes', action: 'goto', id: sec.id },
          { label: 'No', send: 'No', preset: summary },
        ],
      };
    }
  }

  // Typos: answer with the closest known words, and say what we assumed.
  const fix = correct(input);
  if (fix) {
    const r2 = answer(fix.text);
    if (r2) return { ...r2, typo: true, text: `I'm assuming you want to know about “${fix.fixes.join('”, “')}”. ` + r2.text };
  }

  const r = answer(input);
  if (r) return r;

  return unknown(input);
}

/* Questions the bot can always answer, offered when it doesn't understand. */
const SURE_QUESTIONS = [
  { label: 'What did Yash do at ADP?', send: 'What did Yash do at ADP?' },
  { label: 'Show his projects', send: 'Projects' },
  { label: 'What are his skills?', send: 'Skills' },
  { label: 'Is he open to work?', send: 'Is Yash open to work?' },
];
function unknown(input) {
  return {
    text: "Sorry, I can't understand that. Here are some things I can answer:",
    options: SURE_QUESTIONS.concat([{ label: 'Send Yash a message', action: 'contact', question: input }]),
    fallback: true, topic: 'not_understood',
  };
}
