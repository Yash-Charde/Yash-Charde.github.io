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
    answer: () => ({ text: "Hi! I can tell you about Yash's work experience, projects, skills, research, and how to reach him. What would you like to know?" }),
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
      const lc = (x) => x.charAt(0).toLowerCase() + x.slice(1);
      const adp = 'Yash spent nearly four years at ADP in Hyderabad, building the RUN payroll platform: ' +
        EXPERIENCE.map((e) => `${e.role} (${e.dates}), ${lc(e.headline)}`).join('; ') + '.';
      const asu = 'At ASU, Yash works as ' + TEACHING.map((e) => `${e.role} (${e.dates})`).join('; ') + '.';
      const askAdp = /\b(adp|payroll|run|hyderabad|industry)\b/.test(q);
      const askAsu = /\b(asu|teach|teaching|fellow|grader|university)\b/.test(q);
      let text;
      if (askAdp && !askAsu) text = adp + ' Highlights: ' + strip(EXPERIENCE[0].points[0]) + ' ' + strip(EXPERIENCE[1].points[0]);
      else if (askAsu && !askAdp) text = asu;
      else text = adp + ' ' + asu;
      return { text, go: [go('experience', 'See experience')] };
    },
  },
  {
    id: 'teaching',
    words: ['teaching', 'teach', 'ta', 'fellow', 'grader', 'grading', 'neon', 'ulc', 'krr', 'scholars', 'learners', 'students', 'cis', 'beanstalk', 'foundations', 'mentor', 'mentoring', 'instructor'],
    phrase: /teaching fellow|teaching assistant|knowledge representation|(do|does|doing|work|works|working|role|roles|job|jobs) (at|for|in) asu/,
    answer: () => ({
      text: TEACHING.map((e) => `${e.role}, ${e.org} (${e.dates}): ${e.headline.charAt(0).toLowerCase() + e.headline.slice(1)}.`).join(' '),
      go: [go('experience', 'See experience')],
    }),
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
    words: ['project', 'projects', 'built', 'build', 'portfolio', 'github', 'repo', 'repos', 'side', 'made', 'created'],
    answer: () => ({
      text: `${PROJECTS.length} projects: ` + PROJECTS.map((p) => `"${p.title}": ${p.blurb}`).join(' ') + ' Each card expands for details, and some link to the code on GitHub.',
      go: [go('projects', 'See projects')],
    }),
  },
  {
    id: 'chart',
    words: ['chart', 'charts', 'retrieval', 'clip', 'faiss', 'crbench', 'chartfinder', 'siglip', 'deplot', 'multimodal', 'vision', 'rerank', 'reranking', 'embedding', 'embeddings', 'slurm', 'gpu', 'vllm', 'hugging'],
    answer: () => {
      const p = PROJECTS.find((x) => x.id === 'chart');
      return { text: p.points.map(strip).join(' '), go: [go('projects', 'See projects'), { href: p.code, label: 'Code on GitHub' }] };
    },
  },
  {
    id: 'clickless',
    words: ['graphrag', 'rag', 'agent', 'agents', 'neo4j', 'graph', 'rdf', 'shacl', 'car', 'automotive', 'clickless', 'verifier', 'qwen'],
    answer: () => {
      const p = PROJECTS.find((x) => x.id === 'clickless');
      return { text: p.points.map(strip).join(' '), go: [go('projects', 'See projects'), { href: p.code, label: 'Code on GitHub' }] };
    },
  },
  {
    id: 'fl',
    words: ['federated', 'greengrass', 'iot', 'lenet', 'mnist', 'edge', 'aggregator', 'lambda', 'mqtt', 'workers'],
    answer: () => ({ text: PROJECTS.find((x) => x.id === 'fl').points.map(strip).join(' '), go: [go('projects', 'See projects')] }),
  },
  {
    id: 'face',
    words: ['face', 'recognition', 'autoscaling', 'autoscaler', 'sqs', 'dynamodb', 'inference', 'elastic', 'caching', 'cache'],
    answer: () => ({ text: PROJECTS.find((x) => x.id === 'face').points.map(strip).join(' '), go: [go('projects', 'See projects')] }),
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
    id: 'location',
    words: ['where', 'located', 'location', 'based', 'live', 'city', 'tempe', 'arizona', 'relocate', 'remote', 'visa'],
    answer: () => ({ text: `Yash is based in ${SITE.location}. For questions about relocation, remote work, or work authorization, please email him directly at ${SITE.email}.` }),
  },
  {
    id: 'awards',
    words: ['award', 'awards', 'recognition', 'recognized', 'quarter', 'honor', 'honors', 'won'],
    answer: () => ({ text: AWARDS.map((a) => `${a.t}: ${a.d}`).join(' '), go: [go('experience', 'See recognition')] }),
  },
  {
    id: 'site',
    words: ['website', 'site', 'react', 'made', 'theme', 'dark', 'light', 'search', 'shortcut'],
    answer: () => ({ text: 'This site is built with React and runs on GitHub Pages. Press Ctrl/Cmd+K to search it, and try the Lab to see an event-delivery pipeline retry in real time.', go: [go('lab', 'Open the Lab')] }),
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

export function reply(input) {
  const q = norm(input).trim();
  const tokens = q.split(/\s+/).filter((t) => t && !STOP.has(t));
  if (!tokens.length) return { text: 'Ask me about experience, projects, skills, research, education, or how to get in touch.' };

  // Skills: offer a menu, or answer one view (frontend, backend, cloud, AI/ML, all).
  const skillish = /\bskills?\b|\bstack\b|\btech\b|technolog|\btools?\b|\bproficien|\bexpertise\b/.test(q);
  const view = SKILL_VIEWS.find((v) => v.re.test(q));
  if (skillish && /\ball\b|full list|every|complete/.test(q)) return skillView('all');
  if (skillish && view) return skillView(view.id);
  if (view && view.id !== 'cloud' && /\b(use|uses|using|know|knows|work with|good at|familiar)\b/.test(q)) return skillView(view.id);
  if (skillish && tokens.length <= 4 && !/\bknow\b|\buse\b|familiar|experience with/.test(q)) return skillMenu();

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
      go: [go('skills', 'See all skills')],
    };
  }
  const ask = q.match(/(?:know|use|using|familiar with|experience (?:with|in)|worked with|work with|proficient in) (?!for\b|in\b|with\b|the\b|a\b)([a-z0-9.+#/-]{2,})/);
  if (ask && !hit && bestScore < 3) {
    const term = ask[1].replace(/\?$/, '');
    const shown = (input.match(new RegExp(term.replace(/[.+#/-]/g, '\\$&'), 'i')) || [term])[0];
    for (const e of EXPERIENCE.concat(PROJECTS)) {
      const found = e.points.map(strip).find((p) => p.toLowerCase().includes(term)) ||
        ((e.tags || []).some((t) => t.toLowerCase().includes(term)) ? strip(e.points[0]) : null);
      if (found) return { text: `Yes, ${shown} comes up in his ${e.role ? 'work at ADP' : 'projects'}: ${found}`, go: [go(e.role ? 'experience' : 'projects', e.role ? 'See experience' : 'See projects')] };
    }
    return {
      text: `I don't see ${shown} listed in Yash's skills. The Skills section has the full list, or you can email him at ${SITE.email}.`,
      go: [go('skills', 'See all skills')],
    };
  }
  if (best && bestScore >= 1) return best.answer(q);
  return {
    text: "I'm not sure about that one. I can answer questions on Yash's experience, projects, skills, research, and education, or you can email him at " + SITE.email + '.',
    go: [go('contact', 'Contact')],
    fallback: true,
  };
}
