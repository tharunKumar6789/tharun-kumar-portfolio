/**
 * ─────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR ALL PORTFOLIO CONTENT
 * ─────────────────────────────────────────────────────────────
 *  Edit this file to update anything shown on the site.
 *
 *  Placeholders are written in [square brackets]. They render in a
 *  muted dashed style so they're easy to spot — replace them with
 *  real values (or set a URL to '' to hide a link).
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'D. Tharun Kumar',
  shortName: 'Tharun Kumar',
  initials: 'TK',
  title: 'Multi-Disciplinary Software Engineer',
  disciplines: ['QA Engineering', 'Development', 'AI/ML', 'FDE'],
  roles: ['QA Engineer', 'Software Developer', 'Forward Deployed Engineer', 'AI/ML Engineer'],
  organization: 'Zentitude Technologies',
  position: 'Intern',
  // *word* renders in the editorial serif italic
  headline: 'Building *reliable* software, *intelligent* systems & real-world engineering solutions.',
  intro:
    "I'm a technology professional working across software quality engineering, application development, AI/ML model development, and forward deployed engineering. I enjoy solving real-world engineering challenges, building reliable applications, testing intelligent systems, and deploying technology solutions.",

  // Put your photo in /public/images/ and set e.g. '/images/tharun.jpg'.
  // Leave null to show the monogram placeholder.
  photo: null,

  // Drop your PDF at /public/resume/D-Tharun-Kumar-Resume.pdf
  // The Download buttons detect it automatically.
  resume: '/resume/D-Tharun-Kumar-Resume.pdf',

  contact: {
    email: 'tharunkumarjobs@gmail.com',
    github: '', // e.g. 'https://github.com/your-username'
    linkedin: '', // e.g. 'https://www.linkedin.com/in/your-profile'
    location: '[City, Country]',
  },

  // Public URL once deployed — used for SEO tags in index.html too.
  siteUrl: 'https://tharun-kumar-portfolio-five.vercel.app',
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

/** The four disciplines, shown in the "at a glance" strip under the hero. */
export const disciplines = [
  {
    key: 'qa',
    icon: 'ShieldCheck',
    title: 'Quality Engineering',
    text: 'Functional, regression and smoke testing, defect documentation and API validation.',
    projects: ['VizeDraw', 'SoulCoach', 'Moldtek', 'DC Industrial'],
  },
  {
    key: 'dev',
    icon: 'Code2',
    title: 'Software Development',
    text: 'Contributing features and fixes to production applications.',
    projects: ['VizeDraw', 'SoulCoach'],
  },
  {
    key: 'ml',
    icon: 'BrainCircuit',
    title: 'AI / ML Engineering',
    text: 'Training, evaluating and analysing regression models on industrial process data.',
    projects: ['Phosphorus Prediction'],
  },
  {
    key: 'fde',
    icon: 'Rocket',
    title: 'FDE & Deployment',
    text: 'Bridging real user requirements with integration and deployment work.',
    projects: ['VizeDraw'],
  },
];

export const experience = {
  organization: 'Zentitude Technologies',
  position: 'Intern',
  period: '[Start Month Year] — Present',
  location: '[Location / Remote]',
  summary:
    'A cross-functional internship spanning quality engineering, application development, forward deployed engineering, industrial visualization and machine learning.',
  roles: [
    {
      icon: 'ShieldCheck',
      title: 'QA Engineer',
      projects: ['VizeDraw', 'SoulCoach', 'Moldtek'],
      points: [
        'Functional, regression and smoke testing across three product applications.',
        'Identified, reproduced and documented UI/UX and functional defects.',
        'Validated end-to-end feature workflows against expected behaviour.',
      ],
    },
    {
      icon: 'Handshake',
      title: 'Forward Deployed Engineer',
      projects: ['VizeDraw'],
      points: [
        'Worked close to real-world user requirements and application integration.',
        'Translated how the product is actually used into actionable engineering feedback.',
      ],
    },
    {
      icon: 'Code2',
      title: 'Software Developer',
      projects: ['VizeDraw', 'SoulCoach'],
      points: ['Contributed to application development on VizeDraw and SoulCoach.'],
    },
    {
      icon: 'Rocket',
      title: 'Deployment',
      projects: ['VizeDraw'],
      points: ['Worked on VizeDraw deployment activities.'],
    },
    {
      icon: 'Factory',
      title: 'Industrial Visualization — DC Project',
      projects: ['DC Industrial Project'],
      points: [
        'Worked on a project combining real-time plant data with 3D process visualization.',
        'Validated plant-data APIs with Swagger and Postman.',
      ],
    },
    {
      icon: 'BrainCircuit',
      title: 'ML Engineer',
      projects: ['Phosphorus Prediction'],
      points: [
        'Model training, experimentation, evaluation and prediction analysis.',
        'Evaluated models using MAE, RMSE and R².',
      ],
    },
  ],
};

/**
 * Project categories drive the filter tabs in the Projects section.
 * Tags only list what's confirmed — add your actual tech stack per project.
 */
export const projects = [
  {
    id: 'vizedraw',
    name: 'VizeDraw',
    featured: true,
    roles: ['QA Engineer', 'FDE', 'Developer', 'Deployment'],
    categories: ['qa', 'fde', 'dev', 'deploy'],
    description: 'A professional drawing and document management application.',
    highlight: 'The one project where I worked across every discipline: testing, field engineering, development and deployment.',
    contributions: [
      'Application functional and regression testing.',
      'Identifying and documenting UI/UX and functional defects.',
      'Testing application features and end-to-end workflows.',
      'Supporting application development.',
      'Working on deployment activities.',
      'Understanding application integration and real-world user requirements.',
    ],
    tags: ['Functional Testing', 'Regression Testing', 'Defect Reporting', 'UI/UX Validation', 'Development', 'Deployment'],
    links: { live: '', repo: '' },
  },
  {
    id: 'dc-industrial',
    name: 'DC Industrial Project',
    roles: ['QA Engineer', 'Technical Contributor'],
    categories: ['qa'],
    description:
      'An industrial digital visualization project: a 3D Basic Oxygen Furnace (BOF) process visualization driven by real-time plant data.',
    highlight: 'Checked that the 3D view updated correctly as live plant data came in through the APIs.',
    contributions: [
      'Understanding industrial process workflows.',
      'Validating 3D visualization behaviour.',
      'Testing real-time plant data integration through APIs.',
      'API validation using Swagger and Postman.',
      'Verifying dynamic visualization behaviour against incoming data.',
    ],
    tags: ['Swagger', 'Postman', 'REST APIs', 'Real-time Data', '3D Visualization'],
    visual: 'dataflow',
    links: { live: '', repo: '' },
  },
  {
    id: 'phosphorus',
    name: 'Phosphorus Prediction',
    roles: ['ML Engineer'],
    categories: ['ml'],
    description: 'An AI/ML project that predicts phosphorus levels from industrial process data.',
    highlight: 'Worked through the full model lifecycle, from raw process data to evaluated predictions.',
    contributions: [
      'Dataset analysis and preprocessing.',
      'Feature engineering and experimentation.',
      'Machine learning model training.',
      'Model evaluation using MAE, RMSE and R².',
      'Prediction analysis and model performance improvement.',
    ],
    tags: ['Machine Learning', 'Data Preprocessing', 'Feature Engineering', 'Regression', 'MAE · RMSE · R²'],
    visual: 'pipeline',
    links: { live: '', repo: '' },
  },
  {
    id: 'soulcoach',
    name: 'SoulCoach',
    roles: ['QA Engineer', 'Developer'],
    categories: ['qa', 'dev'],
    description: 'Testing and development work on the SoulCoach application.',
    highlight: 'Tested the app from smoke tests through full workflows, and contributed to its development.',
    contributions: [
      'Application testing and smoke testing.',
      'Functional workflow validation.',
      'Bug identification and documentation.',
      'Application development contributions.',
    ],
    tags: ['Smoke Testing', 'Functional Testing', 'Bug Reporting', 'Development'],
    links: { live: '', repo: '' },
  },
  {
    id: 'moldtek',
    name: 'Moldtek',
    roles: ['QA Engineer'],
    categories: ['qa'],
    description: 'Software quality assurance for the Moldtek application.',
    highlight: 'Focused QA work: validating features and reporting defects clearly.',
    contributions: [
      'Software quality assurance.',
      'Application testing.',
      'Functional validation.',
      'Defect identification and reporting.',
    ],
    tags: ['Quality Assurance', 'Functional Validation', 'Defect Reporting'],
    links: { live: '', repo: '' },
  },
];

export const projectFilters = [
  { key: 'all', label: 'All' },
  { key: 'qa', label: 'QA' },
  { key: 'dev', label: 'Development' },
  { key: 'fde', label: 'FDE' },
  { key: 'deploy', label: 'Deployment' },
  { key: 'ml', label: 'AI / ML' },
];

/** `icon` keys map to brand logos in components/ui/TechIcon.jsx. */
export const skills = [
  {
    category: 'Programming',
    icon: 'Braces',
    items: [
      { name: 'Java', icon: 'java' },
      { name: 'Python', icon: 'python' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'SQL', icon: 'sql' },
    ],
  },
  {
    category: 'QA & Automation',
    icon: 'ShieldCheck',
    items: [
      { name: 'Selenium', icon: 'selenium' },
      { name: 'Playwright', icon: 'playwright' },
      { name: 'TestNG', icon: 'testng' },
      { name: 'Cucumber', icon: 'cucumber' },
      { name: 'Page Object Model', icon: 'pom' },
      { name: 'API Testing', icon: 'api' },
    ],
  },
  {
    category: 'API Tools',
    icon: 'Webhook',
    items: [
      { name: 'Postman', icon: 'postman' },
      { name: 'Swagger', icon: 'swagger' },
      { name: 'REST Assured', icon: 'restassured' },
    ],
  },
  {
    category: 'Development',
    icon: 'Code2',
    items: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React', icon: 'react' },
      { name: 'Application Development', icon: 'app' },
    ],
  },
  {
    category: 'DevOps & Deployment',
    icon: 'Container',
    items: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Maven', icon: 'maven' },
      { name: 'Jenkins', icon: 'jenkins' },
      { name: 'CI/CD', icon: 'cicd' },
    ],
  },
  {
    category: 'AI & Machine Learning',
    icon: 'BrainCircuit',
    items: [
      { name: 'Machine Learning', icon: 'ml' },
      { name: 'Model Training', icon: 'training' },
      { name: 'Model Evaluation', icon: 'evaluation' },
      { name: 'RAG', icon: 'rag' },
      { name: 'LLM', icon: 'llm' },
      { name: 'AI/ML Testing', icon: 'aitest' },
    ],
  },
  {
    category: 'Tools',
    icon: 'Wrench',
    items: [
      { name: 'JIRA', icon: 'jira' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Eclipse', icon: 'eclipse' },
    ],
  },
];

export const about = {
  paragraphs: [
    'My foundation is a B.Sc. in Computer Science, where I learned the fundamentals of programming, data and software systems. My internship at Zentitude Technologies is where I put that into practice on production software, industrial systems and machine learning.',
    "Instead of staying in one lane, I've worked across the software lifecycle. I've tested applications to keep releases reliable, contributed code to the products I tested, worked directly with real user requirements as a Forward Deployed Engineer, helped deploy applications, and trained and evaluated ML models on industrial data.",
    "Working across all of these has taught me to understand a requirement from several sides: how it's built, how it can break, how it's deployed, and how people actually use it. That lets me contribute to software solutions from start to finish.",
  ],
  strengths: [
    { icon: 'ShieldCheck', title: 'Quality Engineering', text: 'Test design, functional and regression coverage, clear defect reporting.' },
    { icon: 'Code2', title: 'Software Development', text: 'Shipping application features alongside the team.' },
    { icon: 'BrainCircuit', title: 'AI/ML Engineering', text: 'Data preparation, model training and metric-driven evaluation.' },
    { icon: 'Handshake', title: 'Forward Deployed Engineering', text: 'Turning real user needs into engineering action.' },
    { icon: 'Rocket', title: 'Application Deployment', text: 'Taking applications from build to running environments.' },
  ],
};

export const education = [
  {
    degree: 'B.Sc. Computer Science',
    institution: '[College / University Name]',
    period: '[Start Year] — [End Year]',
    location: '[City, State]',
    details: '[Optional: relevant coursework, academic projects or focus areas]',
  },
];
