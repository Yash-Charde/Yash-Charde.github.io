/* All site content lives here. Edit text, links and lists in this file;
   the components in js/components/ only render it. */

export const SITE = {
  name: 'Yash Ravindra Charde',
  short: 'Yash Charde',
  email: 'yashcharde.asu@gmail.com',
  linkedin: 'https://linkedin.com/in/chardeyash/',
  github: 'https://github.com/Yash-Charde',
  repos: 'https://github.com/Yash-Charde?tab=repositories',
  location: 'Tempe, AZ',
  resume: 'resume.pdf',
  resumeRequest: 'mailto:yashcharde.asu@gmail.com?subject=Resume%20request',
  avatar: 'assets/avatar.jpg',
  // Contact form delivery. Paste your free Web3Forms access key here
  // (web3forms.com → enter your email → copy the key). While it's empty,
  // the form opens the visitor's email app with everything filled in.
  web3formsKey: '',
  // Traffic analytics. Your GoatCounter code, e.g. 'yashcharde' for
  // yashcharde.goatcounter.com. Leave empty to turn analytics off.
  goatcounter: '',
  // Put your photo at assets/photo.jpg (square or portrait works best).
  photo: 'assets/photo.jpg',
};

/* Roles typed (and backspaced) in turn under the hero, after "// ". */
export const ROLES = [
  'software engineer',
  'backend engineer',
  'full-stack developer',
  'AI/ML engineer',
  'cloud and DevOps engineer',
];

/* Quick picks on the contact form: each fills in the subject and message. */
export const QUICK_MESSAGES = [
  {
    label: 'Want to connect',
    subject: "Let's connect",
    body: "Hi Yash,\n\nI came across your portfolio and would love to connect. I'm interested in your work on backend systems and AI/ML, and I'd be glad to keep in touch.\n\nBest,\n",
  },
  {
    label: 'Get to know more',
    subject: 'Would love to learn more about your work',
    body: "Hi Yash,\n\nI enjoyed reading about your projects and experience. Could you tell me more about your recent work? I'd be happy to set up a quick call.\n\nThanks,\n",
  },
  {
    label: 'Job opportunity',
    subject: 'Software engineering opportunity',
    body: "Hi Yash,\n\nI'm reaching out about a full-time software engineering role that may be a good fit for your background. Could you share your resume and a good time to talk?\n\nRole:\nCompany:\n\nBest regards,\n",
  },
  {
    label: 'Request resume',
    subject: 'Resume request',
    body: "Hi Yash,\n\nCould you please send me a copy of your resume? I'm interested in learning more about your experience.\n\nThanks,\n",
  },
  {
    label: 'Collaborate',
    subject: 'Collaboration idea',
    body: "Hi Yash,\n\nI have a project idea I think you'd be a great fit for, and I'd love to collaborate. Here's a quick summary:\n\n\nLet me know if you're interested.\n\nCheers,\n",
  },
];

/* The scrolling banner. Add or remove phrases freely. */
export const TICKER = [
  "Master's student",
  'Software developer',
  'Full-stack',
  'Distributed systems',
  'AI / ML',
  'Event-driven architecture',
  'AWS',
  'Open to full-time roles',
];

export const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'lab', label: 'Lab' },
  { id: 'research', label: 'Research' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const STATS = [
  { v: '~4', l: 'years experience' },
  { v: '4.00', l: 'MS GPA' },
  { v: '$180K', l: 'saved per year' },
  { v: '48K+', l: 'clients migrated' },
];

export const ABOUT = [
  'I spent nearly four years at <b>ADP</b> on RUN, its payroll and HR platform for small businesses. I started on the messaging backbone that keeps security tools in sync with every business event, then moved to client-facing work like invoice consolidation and year-end compliance tracking.',
  'That work taught me to care about the unglamorous parts of production: retries, at-least-once delivery, and knowing exactly what happens when a consumer goes down.',
  "I'm now doing an <b>M.S. in Computer Science at Arizona State University</b>, with coursework in cloud computing, data systems, and machine learning, and I co-authored a paper on making latent reasoning in LLMs robust to paraphrasing (arXiv, with v1 presented at the ICML 2026 Mechanistic Interpretability Workshop).",
];

export const EDUCATION = {
  degree: 'M.S. Computer Science',
  prior: { degree: 'B.Tech. Computer Science & Engineering', school: 'VNIT Nagpur, India', dates: 'Jul 2017 – May 2021' },
  rows: [
    ['School', 'Arizona State University'],
    ['Duration', 'Aug 2025 – May 2027'],
    ['GPA', '4.00 / 4.00'],
    ['Location', 'Tempe, AZ'],
  ],
  coursework: [
    'Cloud Computing',
    'Data Processing at Scale',
    'Data Mining',
    'Statistical Machine Learning',
    'Knowledge Representation and Reasoning',
    'Data Visualization',
    'Natural Language Processing',
    'Semantic Web Mining',
    'Engineering Blockchain Applications',
  ],
};

/* Organisations shown as clickable logos on the Experience cards.
   Drop the logo files into assets/logos/ with these names (PNG or SVG,
   square works best). Until a file exists, the card shows the short name. */
export const ORGS = {
  neon: { name: 'NEON (National Education Opportunity Network)', short: 'NEON', logo: 'assets/logos/neon.png', href: 'https://www.linkedin.com/company/national-education-opportunity-network/home/' },
  asule: { name: 'ASU Learning Enterprise', short: 'ASU LE', logo: 'assets/logos/asu-learning-enterprise.png', href: 'https://www.linkedin.com/company/asu-learning-enterprise/home/' },
  fulton: { name: 'Ira A. Fulton Schools of Engineering, ASU', short: 'Fulton', logo: 'assets/logos/asu-fulton.png', href: 'https://engineering.asu.edu/', site: true },
  adp: { name: 'ADP', short: 'ADP', logo: 'assets/logos/adp.png', href: 'https://www.linkedin.com/company/adp/home/' },
};

/* Current and recent roles at ASU (shown first in Experience). */
export const TEACHING = [
  {
    id: 'tf-cloud',
    role: 'Cloud Computing Teaching Fellow',
    org: "ASU Cloud Foundations program, in partnership with NEON Opportunity",
    orgs: ['neon', 'asule'],
    dates: 'Sep 2026 – Present',
    headline: 'Teaching AWS foundations to high school students',
    points: [
      'Lead hands-on cloud sessions, walkthroughs, and office hours for high school students in ASU\'s <b>Cloud Foundations</b> program with <a href="https://neonopportunity.org/" target="_blank" rel="noopener">NEON Opportunity</a>.',
      'Teach foundational AWS concepts, including <b>EC2, S3, IAM, VPC networking, and Elastic Beanstalk</b>, through hands-on labs and beginner-friendly explanations.',
      'Develop study guides and instructional resources, troubleshoot AWS lab environments, and support students with technical challenges.',
    ],
    tags: ['AWS', 'EC2', 'S3', 'IAM', 'VPC', 'Teaching'],
  },
  {
    id: 'cics-grader',
    role: 'Grader, Computer Information and Cloud Systems',
    org: 'ASU Learning Enterprise · Part-time · Remote',
    orgs: ['asule'],
    dates: 'May 2026 – Present',
    headline: 'Grading and supporting ~200 online learners',
    points: [
      'Grade online <b>Computer Information and Cloud Systems</b> coursework for ~200 learners, ensuring timely and consistent assessment.',
      'Provide constructive feedback to help learners strengthen their understanding of cloud computing, information systems, and data analytics concepts.',
      'Support learners through discussion boards by addressing questions, resolving challenges, and promoting engagement in the online learning environment.',
    ],
    tags: ['Cloud Computing', 'Information Systems', 'Data Analytics'],
  },
  {
    id: 'krr',
    role: 'Graduate Student Grader, Knowledge Representation and Reasoning',
    org: 'School of Computing and Augmented Intelligence, Ira A. Fulton Schools of Engineering, ASU',
    orgs: ['fulton'],
    dates: 'Aug 2026 – Dec 2026',
    headline: 'Lead grader for the graduate coursework',
    points: [
      'Evaluated graduate KRR coursework for <b>173 students</b>, spanning classical and first-order logic, answer set programming, ontologies, the Semantic Web, knowledge graphs, and combining logic with probability.',
      'Graded assignments and projects, giving detailed feedback aligned with the course learning outcomes.',
    ],
    tags: ['Logic', 'Answer Set Programming', 'Knowledge Graphs'],
  },
];

/* ADP roles. */
export const EXPERIENCE = [
  {
    id: 'senior',
    role: 'Senior Member Technical (Software Engineer)',
    org: 'ADP Private Limited, Hyderabad, India',
    orgs: ['adp'],
    dates: 'Apr 2024 – Jun 2025',
    headline: '48,000+ clients migrated, $180K saved a year',
    points: [
      'Delivered the <b>RUN Ahead Billing</b> consolidated invoices page (<b>React.js, Node.js, ASP.NET Web API</b>), a responsive UI giving <b>750K+ clients</b> a single view of all invoices and cutting billing-related client calls by <b>65%</b>.',
      'Spearheaded the <b>Year-End Readiness Tracker</b>, a single dashboard for W-2 progress, deadlines, and required actions. Cut billing processing time by <b>3 hours</b>, finished W-2 production within <b>6 hours</b>, and migrated <b>48,000+ clients</b> to Local Delivery for <b>$180K</b> in annual savings.',
      'Adopted <b>GitHub Copilot</b> for AI-assisted code reviews and auto-generated Confluence summaries, cutting onboarding time by <b>40%</b> and pre-review bugs by <b>25%</b>.',
    ],
    tags: ['React.js', 'Node.js', 'ASP.NET Web API', 'REST', 'GitHub Copilot'],
  },
  {
    id: 'member',
    role: 'Member Technical (Software Engineer)',
    org: 'ADP Private Limited, Hyderabad, India',
    orgs: ['adp'],
    dates: 'Jul 2021 – Mar 2024',
    headline: '25K+ events a day to 12+ security consumers, at-least-once',
    points: [
      'Developed an <b>event-driven integration platform</b> for GSO that receives, persists, and fans out every RUN business event to <b>12+ downstream security consumers</b> across 3 channels (REST, IBM MQ, Kafka), processing <b>25K+ events a day</b> with at-least-once delivery.',
      'Maintained the core processing components, <b>MQReader</b> (consumer and dispatcher) and <b>BatchRetry</b> (retry and reprocessing), keeping delivery at-least-once and resilient across distributed messaging workflows.',
      'Implemented <b>fraud-alert notifications</b>, cutting alert delivery to the GSO security team from over an hour to <b>under 2 minutes</b>, and led root-cause analysis for <b>40+ incidents</b> on security-sensitive pipelines.',
      'Modernized the shipping details page in an MVC architecture, cutting workflow steps from <b>10 to 4</b> and reducing manual follow-ups.',
    ],
    tags: ['IBM MQ', 'Kafka', 'REST', 'MVC'],
  },
];

export const AWARDS = [
  { t: 'Team of the Quarter', d: 'For Year-End Processing at ADP, including the Year-End Health Tracker.' },
  { t: '“Win as One” award', d: 'For Year-End Processing at ADP, including the Year-End Health Tracker.' },
  { t: 'Leadership recognition', d: 'For the RUN Ahead Billing go-live at ADP.' },
];

export const PROJECTS = [
  {
    id: 'chart',
    title: 'Query-Aware Chart Retrieval',
    dates: 'Sep 2026 – Dec 2026',
    code: 'https://github.com/Yash-Charde/query-aware-chart-retrieval',
    blurb: 'Retrieval pipeline that finds the right chart for a natural-language question, across 83,000 charts.',
    metrics: [{ v: '47.5%', l: 'R@1 on CRBench (vs 45.1% SOTA)' }, { v: '98.2%', l: 'Recall@10 with reranking' }],
    points: [
      'Engineered the end-to-end retrieval pipeline, processing <b>83,000 charts</b> with Qwen2.5-VL and DePlot (33 A100 GPU-hours on SLURM) and indexing them with BGE, CLIP, and SigLIP encoders and FAISS search.',
      'Fine-tuned <b>Long-CLIP-L</b> with look-alike hard negatives to beat the published ChartFinder model on every CRBench metric (<b>R@1 47.5% vs 45.1%</b>); cross-encoder reranking reached <b>98.2% Recall@10</b> over 21,862 charts.',
    ],
    tags: ['PyTorch', 'Hugging Face', 'FAISS', 'vLLM', 'SLURM', 'Multimodal retrieval'],
  },
  {
    id: 'clickless',
    title: 'ClickLess Automotive: GraphRAG Agent',
    dates: 'Oct 2026 – Nov 2026',
    code: 'https://github.com/Yash-Charde/automotive-knowledge-agent',
    blurb: 'A car-buying agent that grounds every recommendation in a knowledge graph, with a verifier that checks each claim.',
    metrics: [{ v: '100%', l: 'of 3,808 planted errors caught' }, { v: '70%', l: 'of top-3 picks changed by reviews' }],
    points: [
      'Benchmarked a <b>GraphRAG</b> car-buying agent against 4 stripped-down versions over <b>300 test runs</b>, showing owner-review sentiment changes the top 3 picks in <b>70%</b> of requests; <b>100%</b> of shown cars met the buyer\'s limits.',
      'Stress-tested the claim verifier with <b>3,808 planted errors</b> (100% caught) and SHACL-validated the RDF provenance graph (7 of 7 corruptions rejected), so every claim cites a record.',
    ],
    tags: ['Python', 'Neo4j', 'Qwen', 'RDF', 'SHACL', 'GraphRAG'],
  },
  {
    id: 'fl',
    title: 'Federated Learning System on AWS Cloud and Edge',
    dates: 'Mar 2026 – Apr 2026',
    blurb: 'Event-driven federated training of LeNet-5 on MNIST across 10 EC2 workers, then moved to the edge with AWS IoT Greengrass and MQTT.',
    metrics: [{ v: '97.69%', l: 'cloud accuracy' }, { v: '97.79%', l: 'edge accuracy' }],
    points: [
      'Architected an end-to-end federated learning pipeline across <b>10 EC2 workers</b>, each training a <b>LeNet-5 CNN</b> (PyTorch) on its own MNIST partition for 5 epochs per round. Every upload to S3 triggers a <b>Lambda aggregator</b> that, once all 10 local models are in, runs FedAvg, evaluates the new global model with a NumPy-only LeNet-5 forward pass, and writes it with per-round metrics, reaching <b>97.69% accuracy</b> over 5 rounds.',
      'Made the aggregator safe to re-trigger: it skips any round that already has metrics, so duplicate S3 events never re-aggregate, and it caches the test set across warm Lambda invocations.',
      'Moved the workers to the edge by running <b>AWS IoT Greengrass Core</b> on each instance to emulate edge devices, packaging training as a custom Greengrass component that subscribes to an <b>MQTT</b> next-round topic over Greengrass IPC. Worker 0 publishes the next-round message once the new global model lands, keeping all 10 workers in lockstep at <b>97.79% accuracy</b>.',
    ],
    caption: 'Simplified architecture. Workers train on their own data partitions and Lambda aggregates once all 10 local models land in S3. In the cloud version, workers pick up each new global model from S3; in the edge version, each worker runs as a Greengrass component and worker 0 publishes an MQTT message to start every round.',
    tags: ['AWS EC2', 'Lambda', 'S3', 'IoT Greengrass', 'MQTT', 'PyTorch', 'Federated Learning'],
  },
  {
    id: 'face',
    title: 'Scalable Cloud-Native Face Recognition Pipeline on AWS',
    dates: 'Jan 2026 – Mar 2026',
    blurb: 'Elastic web tier, SQS-decoupled PyTorch inference and a custom autoscaler that scales 0 to 15 instances.',
    metrics: [{ v: '0 → 15', l: 'EC2 autoscaling' }, { v: '2.6x', l: 'warm-cache speedup' }],
    points: [
      'Designed a multi-tier elastic pipeline, with a stateless EC2 web tier, SQS-decoupled PyTorch inference workers, and S3 + DynamoDB for storage, sustaining sub-second average latency across <b>100 concurrent requests</b> and scaling queues cleanly from 0 to peak and back.',
      'Wrote a custom autoscaling controller in Python that scales the application tier from <b>0 to 15 EC2 instances</b> based on SQS queue depth, with DynamoDB result caching for a <b>2.6x</b> warm-cache speedup.',
    ],
    caption: 'Simplified architecture. The queue decouples the web tier from inference, so workers scale with queue depth, not request rate.',
    tags: ['AWS EC2', 'SQS', 'DynamoDB', 'PyTorch', 'Autoscaling', 'Python'],
  },
];

export const PAPER = {
  title: 'Latent Reasoning Does Not Lack Signal, It Lacks Invariance: Subspace-Constrained Refinement for Robust Reasoning',
  authors: ['Arun Vignesh Malarkkan', 'Manan Roy Choudhury', 'Utkarsh Byahut', '*Yash Ravindra Charde', 'Vivek Gupta', 'Xiquan Cui', 'Xiangliang Zhang', 'Yanjie Fu'],
  venue: 'arXiv:2606.29164',
  venueNote: 'v1 presented at the ICML 2026 Mechanistic Interpretability Workshop (poster)',
  published: 'Jun 2026 · v2 Nov 2026',
  link: 'https://arxiv.org/abs/2606.29164v2',
  linkLabel: 'Read the paper on arXiv',
  summary: 'Latent reasoning models think in hidden-state space instead of in words, and their answers can flip when the same question is reworded. The paper argues the reasoning signal is already there; what is missing is invariance, so small changes to the input push the latent trajectory in unstable directions.',
  method: 'It introduces TILR (Trajectory-Invariant Latent Refinement), a training-free method that restricts latent corrections to a stable subspace and scales each correction by how well it aligns with that subspace. Across six reasoning benchmarks, TILR improves answer agreement under paraphrase by 11.4% on the Coconut backbone and reduces latent trajectory variance by about 30% compared with existing refinement methods.',
  tags: ['Latent reasoning', 'LLMs', 'Robustness', 'Mechanistic interpretability', 'Training-free'],
};

export const SKILLS = [
  { g: 'Languages', items: [['Python', 1], ['JavaScript (ES6+)', 1], ['TypeScript', 1], ['C / C++'], ['C#'], ['Java'], ['PL/SQL'], ['SQL (MySQL, PostgreSQL)'], ['HTML / CSS']] },
  { g: 'Frameworks & Libraries', items: [['React.js', 1], ['Node.js', 1], ['Express.js', 1], ['Angular'], ['ASP.NET Core'], ['ASP.NET Web API'], ['Microservices'], ['RESTful APIs'], ['MVC'], ['Tailwind CSS'], ['Cypress'], ['D3.js'], ['PyTorch', 1], ['TensorFlow'], ['Hugging Face'], ['vLLM'], ['FAISS'], ['Scikit-learn'], ['OpenCV'], ['Pandas / NumPy']] },
  { g: 'Cloud & Tools', items: [['AWS (EC2, S3, Lambda, SQS, DynamoDB, API Gateway, IAM, VPC)', 1], ['Kafka', 1], ['IBM MQ'], ['Event-Driven Architecture', 1], ['Docker'], ['Kubernetes'], ['Jenkins'], ['CI/CD'], ['SLURM'], ['Git / GitHub / Bitbucket']] },
  { g: 'AI Tools', items: [['Claude API'], ['Claude Code'], ['Codex'], ['GitHub Copilot']] },
  { g: 'Practices & Platforms', items: [['Agile'], ['Jira'], ['Postman'], ['Splunk'], ['Figma'], ['Linux / Ubuntu']] },
];
