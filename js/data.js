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
  // Résumé is shared on request (no public PDF link for now).
  resumeRequest: 'mailto:yashcharde.asu@gmail.com?subject=R%C3%A9sum%C3%A9%20request',
  avatar: 'assets/avatar.jpg',
  // Put your photo at assets/photo.jpg (square or portrait works best).
  photo: 'assets/photo.jpg',
};

/* The scrolling banner. Add or remove phrases freely. */
export const TICKER = [
  "Master's student",
  'Software developer',
  'Full-stack',
  'Distributed systems',
  'AI / ML',
  'Event-driven architecture',
  'AWS',
  'Open to internships and full-time roles',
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
  { v: '3.8+', l: 'years experience' },
  { v: '4.00', l: 'MS GPA' },
  { v: '$180K', l: 'saved per year' },
  { v: '48K+', l: 'clients migrated' },
];

export const ABOUT = [
  'I spent nearly four years at <b>ADP</b> on RUN, its payroll and HR platform for small businesses. I started on the messaging backbone that keeps security tools in sync with every business event, then moved to client-facing work like invoice consolidation and year-end compliance tracking.',
  'That work taught me to care about the unglamorous parts of production: retries, at-least-once delivery, and knowing exactly what happens when a consumer goes down.',
  "I'm now doing an <b>M.S. in Computer Science at Arizona State University</b>, with coursework in cloud computing, data systems, and machine learning, and I co-authored a paper on invariant reasoning directions in language models, presented at the ICML 2026 Mechanistic Interpretability Workshop.",
];

export const EDUCATION = {
  degree: 'M.S. Computer Science',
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
      'Lead interactive cloud computing sessions, technical walkthroughs, and office hours for high school students in ASU\'s <b>Cloud Foundations</b> program, in partnership with <a href="https://neonopportunity.org/" target="_blank" rel="noopener">NEON Opportunity</a>.',
      'Teach foundational AWS concepts, including <b>EC2, S3, IAM, VPC networking, and Elastic Beanstalk</b>, through hands-on labs and beginner-friendly explanations.',
      'Develop study guides and instructional resources, troubleshoot AWS lab environments, and support students with technical challenges.',
      'Evaluate assignments and manage grading workflows for <b>CIS 105 and CIS 194</b>, giving constructive feedback and tracking student progress.',
      'Collaborate with instructors and program coordinators to improve course materials and create an engaging, accessible learning experience.',
    ],
    tags: ['AWS', 'EC2', 'S3', 'IAM', 'VPC', 'Elastic Beanstalk', 'Teaching'],
  },
  {
    id: 'cics-grader',
    role: 'Grader, Computer Information and Cloud Systems',
    org: 'ASU Learning Enterprise · Part-time · Remote',
    orgs: ['asule'],
    dates: 'May 2026 – Present',
    headline: 'Grading and supporting ~200 online learners',
    points: [
      'Grade and evaluate assignments for online <b>Computer Information and Cloud Systems</b> courses, ensuring timely and consistent assessment.',
      'Give constructive feedback that helps learners strengthen their understanding of cloud computing, information systems, and data analytics.',
      'Support learners on discussion boards by answering questions, resolving challenges, and encouraging engagement in the online learning environment.',
      'Collaborate with faculty to maintain grading quality and improve the overall learner experience.',
    ],
    tags: ['Cloud Computing', 'AWS', 'Information Systems', 'Data Analytics'],
  },
  {
    id: 'krr',
    role: 'Graduate Student Grader, Knowledge Representation and Reasoning',
    org: 'School of Computing and Augmented Intelligence, ASU',
    dates: 'Aug 2026 – Dec 2026',
    headline: 'Lead grader for the graduate coursework',
    points: [
      'Evaluated graduate KRR coursework for <b>173 students</b>, spanning classical and first-order logic, answer set programming, ontologies, the Semantic Web, knowledge graphs, and combining logic with probability.',
      'Gave feedback aligned with the course learning outcomes.',
    ],
    tags: ['Logic', 'Answer Set Programming', 'Knowledge Graphs'],
  },
];

/* ADP roles. */
export const EXPERIENCE = [
  {
    id: 'senior',
    role: 'Senior Member Technical',
    org: 'ADP Private Limited, Hyderabad, India',
    orgs: ['adp'],
    dates: 'Apr 2024 – Jun 2025',
    headline: '48,000+ clients migrated, $180K saved a year',
    points: [
      'Built a consolidated invoices page in RUN with <b>React.js, Node.js, and REST APIs</b>: a responsive, mobile-friendly UI with consistent behavior across browsers and devices.',
      'Shipped an end-to-end <b>Year-End Readiness Tracker</b> (React.js + ASP.NET Web API) giving clients a single dashboard for W-2 progress, deadlines, and required actions.',
      'Optimized year-end billing and production workflows: cut billing processing time by <b>3 hours</b> and brought W-2 production down to <b>6 hours</b>. Migrated <b>48,000+ clients</b> to Local Delivery for <b>$180K</b> in annual savings.',
    ],
    tags: ['React.js', 'Node.js', 'ASP.NET Web API', 'REST'],
  },
  {
    id: 'member',
    role: 'Member Technical',
    org: 'ADP Private Limited, Hyderabad, India',
    orgs: ['adp'],
    dates: 'Jul 2021 – Mar 2024',
    headline: 'Event-driven integration platform over REST, IBM MQ and Kafka',
    points: [
      'Architected an <b>event-driven integration platform</b> for GSO to receive, persist, and asynchronously fan out every RUN business event to downstream security consumers over REST, IBM MQ, and Kafka using shared integration contracts.',
      'Maintained the core processing components, <b>MQReader</b> (consumer and dispatcher) and <b>BatchRetry</b> (retry and reprocessing), keeping delivery at-least-once and resilient across distributed messaging workflows.',
      'Built <b>RED fraud alert</b> email notifications for security-sensitive events, and led production support, incident triage, and root-cause analysis on high-priority event pipelines.',
      'Modernized the shipping details page, integrating delivery preferences into an MVC architecture to cut manual follow-ups and simplify the workflow.',
    ],
    tags: ['IBM MQ', 'Kafka', 'REST', 'MVC'],
    lab: true,
  },
];

export const AWARDS = [
  { t: 'Team of the Quarter', d: 'For leading the Billing and Invoices initiative at ADP.' },
  { t: '“Win as One” award', d: 'For contributions to the Year-End Health Tracker initiative at ADP.' },
];

export const PROJECTS = [
  {
    id: 'fl',
    title: 'Federated Learning System on AWS Cloud and Edge',
    blurb: 'Event-driven federated training across 10 EC2 workers and AWS IoT Greengrass edge devices.',
    metrics: [{ v: '97.69%', l: 'cloud accuracy' }, { v: '97.39%', l: 'edge accuracy' }],
    points: [
      'Architected an end-to-end federated learning pipeline on <b>10 distributed EC2 workers</b> with an event-driven Lambda aggregator triggered via S3, training a LeNet-5 CNN on MNIST to <b>97.69% accuracy</b> with consistent round-over-round convergence and no polling overhead.',
      'Extended the system to the edge with <b>AWS IoT Greengrass</b>, deploying custom MQTT-triggered components with scoped permissions for secure model uploads, sustaining <b>97.39% accuracy</b> in the edge deployment.',
    ],
    caption: 'Simplified architecture. Each round, workers train locally and the aggregator runs when updates land in S3.',
    tags: ['AWS EC2', 'Lambda', 'S3', 'IoT Greengrass', 'PyTorch', 'Federated Learning'],
  },
  {
    id: 'face',
    title: 'Scalable Cloud-Native Face Recognition Pipeline on AWS',
    blurb: 'Elastic web tier, SQS-decoupled PyTorch inference and a custom autoscaler that scales 0 to 15 instances.',
    metrics: [{ v: '0 → 15', l: 'EC2 autoscaling' }, { v: '~3x', l: 'warm-cache speedup' }],
    points: [
      'Designed a multi-tier elastic pipeline, with a stateless EC2 web tier, SQS-decoupled PyTorch inference workers, and S3 + DynamoDB for storage, sustaining sub-second average latency across <b>100 concurrent requests</b> and scaling queues cleanly from 0 to peak and back.',
      'Wrote a custom autoscaling controller in Python that scales the application tier from <b>0 to 15 EC2 instances</b> based on SQS queue depth, with DynamoDB result caching for a <b>~3x</b> warm-cache speedup.',
    ],
    caption: 'Simplified architecture. The queue decouples the web tier from inference, so workers scale with queue depth, not request rate.',
    tags: ['AWS EC2', 'SQS', 'DynamoDB', 'PyTorch', 'Autoscaling', 'Python'],
  },
];

export const PAPER = {
  title: 'Invariant Reasoning Directions in Latent Trajectories of Language Models',
  authors: ['Arun Vignesh Malarkkan', 'Manan Roy Choudhury', 'Utkarsh Byahut', '*Yash Ravindra Charde', 'Vivek Gupta', 'Yanjie Fu'],
  venue: 'Mechanistic Interpretability Workshop, ICML 2026 (poster)',
  published: 'June 2026',
  link: 'https://arxiv.org/html/2606.29164v1',
  linkLabel: 'Read the paper on arXiv',
  summary: 'Latent reasoning models do multi-step inference directly in hidden-state space. We show that their reasoning trajectories contain a few stable, low-dimensional directions that carry transferable reasoning behavior, mixed with unstable instance-specific variation.',
  method: 'We introduce TILR (Trajectory-Invariant Latent Refinement), a training-free intervention that learns this invariant subspace and steers latent updates within it. Across six reasoning benchmarks, TILR improves answer consistency under paraphrase by about 10% and cuts latent trajectory variance by up to 50%, while preserving accuracy.',
  tags: ['Mechanistic interpretability', 'Latent reasoning', 'LLMs', 'Causal interventions', 'Feature geometry'],
};

export const SKILLS = [
  { g: 'Languages', items: [['Python', 1], ['JavaScript (ES6+)', 1], ['TypeScript', 1], ['C / C++'], ['C#'], ['Java'], ['PL/SQL'], ['SQL'], ['HTML / CSS']] },
  { g: 'Frameworks & Libraries', items: [['React.js', 1], ['Node.js', 1], ['Express.js', 1], ['Angular'], ['ASP.NET Core'], ['Microservices'], ['RESTful APIs'], ['MVC'], ['Tailwind CSS'], ['Cypress'], ['D3.js'], ['PyTorch'], ['TensorFlow'], ['Scikit-learn'], ['OpenCV'], ['Pandas / NumPy']] },
  { g: 'Cloud & Tools', items: [['AWS (EC2, S3, Lambda, DynamoDB, API Gateway)', 1], ['Docker'], ['Kubernetes'], ['Jenkins'], ['CI/CD'], ['Git / GitHub / Bitbucket']] },
  { g: 'Practices & Platforms', items: [['Agile'], ['Jira'], ['Postman'], ['Splunk'], ['Figma'], ['Linux / Ubuntu']] },
];
