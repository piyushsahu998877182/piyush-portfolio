export const PROFILE = {
  name: 'Piyush Sahu',
  initials: 'PS',
  role: 'B.Tech CSE Student & Full-Stack Developer',
  tagline:
    'Building crisp full-stack web experiences and applied agentic AI systems that solve real-world civic, educational, and operational challenges.',
  location: 'Hyderabad, India',
  college: 'Teegala Krishna Reddy Engineering College (TKREC)',
  degree: 'B.Tech in Computer Science & Engineering',
  availability: 'Open to Internships & Full-Stack / Applied AI Roles',
  email: 'piyushsahu998877@gmail.com',
  phone: '+91 8018094904',
  github: 'https://github.com/piyushsahu998877182',
  linkedin:
    'https://www.linkedin.com/in/piyush-sahu-34b17441b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  resumePath: '/resume.pdf',
  avatarPath: '/avatar.jpg',
};

export const HERO_METRICS = [
  { label: 'Shipped Projects', value: '05', detail: '4 Flagship Builds' },
  { label: 'Hackathons & Events', value: '04', detail: 'IITG, IIITA, TKREC, TKEM' },
  { label: 'Core Focus', value: 'Full-Stack + AI', detail: 'React · Node · Agentic Systems' },
];

export const SKILL_PILLARS = [
  {
    id: 'fullstack',
    title: 'Full-Stack Engineering',
    subtitle: 'End-to-end web architecture from responsive glass UI to cloud APIs & Postgres persistence.',
    accent: 'lavender',
    skills: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Supabase / PostgreSQL',
      'REST APIs',
      'Git & GitHub',
      'Vercel & Render Deployment',
    ],
  },
  {
    id: 'ai',
    title: 'Building with AI & Agentic Systems',
    subtitle: 'Designing reliable LLM pipelines, multi-step task orchestration, and data-driven AI apps.',
    accent: 'cyan',
    skills: [
      'LLM Workflows',
      'Agentic AI Systems',
      'Simulation & Task Orchestration',
      'Conversational Chatbots',
      'Interactive Data Visualization',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'lumous',
    title: 'LumoUs',
    flagship: true,
    category: 'EdTech & Interactive Safety',
    summary:
      'An interactive child safety awareness game designed to help children recognize unsafe situations and build confident decision-making through engaging gameplay.',
    highlights: [
      'Scenario-driven gameplay crafted for clarity, empathy, and young learners',
      'Responsive web experience deployed for instant browser access',
      'Built to make essential safety education approachable and memorable',
    ],
    tech: ['React', 'Interactive UI', 'Game Logic', 'Vercel'],
    liveUrl: 'https://lumo-us.vercel.app/',
    githubUrl: 'https://github.com/piyushsahu998877182',
    status: 'Live',
    gradient: 'from-violet-400/25 via-indigo-300/20 to-cyan-300/25',
  },
  {
    id: 'ai-civic-action-engine',
    title: 'AI Civic Action Engine',
    flagship: true,
    category: 'Applied AI & Civic Tech',
    summary:
      'Empowers everyday citizens with guided assistance for civic and criminal cases, structured RTI draft generation, and central government scheme applications.',
    highlights: [
      'Translates complex legal & civic procedures into actionable step-by-step guidance',
      'Automates structured RTI drafting and central welfare scheme discovery',
      'Focused on accessibility for common citizens seeking rapid civic clarity',
    ],
    tech: ['React', 'LLM Workflows', 'Civic Guidance', 'Vercel'],
    liveUrl: 'https://ai-civic-engine.vercel.app/',
    githubUrl: 'https://github.com/piyushsahu998877182',
    status: 'Live',
    gradient: 'from-cyan-400/25 via-sky-300/20 to-violet-300/25',
  },
  {
    id: 'f1-paddock',
    title: 'F1 Paddock',
    flagship: false,
    category: 'Data Visualization',
    summary:
      'Live data representation and interactive visualization of Formula 1 race telemetry, driver standings, and key trackside performance metrics.',
    highlights: [
      'Clean visual breakdowns of drivers, constructor metrics, and live session data',
      'High-clarity dashboard layout engineered for quick race-day insights',
      'Interactive exploration of motorsport telemetry and comparative stats',
    ],
    tech: ['Data Visualization', 'Live Metrics UI', 'React', 'AI Studio'],
    liveUrl: 'https://f1-paddock.ai.studio',
    githubUrl: 'https://github.com/piyushsahu998877182',
    status: 'Live',
    gradient: 'from-sky-400/25 via-cyan-300/20 to-indigo-300/25',
  },
  {
    id: 'aegis-ai',
    title: 'Aegis.ai',
    flagship: true,
    category: 'Simulation & Orchestration',
    summary:
      'A complex simulations task manager built to coordinate multi-step execution flows, monitor simulation states, and keep intricate workloads structured.',
    highlights: [
      'Structured orchestration for complex, multi-stage simulation tasks',
      'Clear operational state tracking for dependencies and run progress',
      'Designed for reliability under high-complexity agentic workflows',
    ],
    tech: ['React', 'Task Orchestration', 'Simulation Engine', 'Vercel'],
    liveUrl: 'https://aegisai-psi.vercel.app/',
    githubUrl: 'https://github.com/piyushsahu998877182',
    status: 'Live',
    gradient: 'from-purple-400/25 via-lavender-300/20 to-cyan-400/25',
  },
  {
    id: 'kairos-ai',
    title: 'Kairos.ai',
    flagship: true,
    category: 'Agentic AI System',
    summary:
      'An agentic AI campus management system engineered to streamline academic coordination, student operations, and intelligent campus workflows.',
    highlights: [
      'Multi-agent architecture tailored for campus coordination & task automation',
      'Reduces administrative friction across scheduling, notices, and queries',
      'Active development with live deployment preparing for launch',
    ],
    tech: ['Agentic AI', 'LLM Workflows', 'Node.js', 'Full-Stack'],
    liveUrl: null,
    githubUrl: 'https://github.com/piyushsahu998877182',
    status: 'Link Coming Soon',
    gradient: 'from-indigo-400/25 via-violet-300/20 to-cyan-300/25',
  },
];

export const CREDENTIALS = [
  {
    id: 'quantumarena',
    title: 'QuantumArena at TKREC',
    organizer: 'Teegala Krishna Reddy Engineering College',
    type: 'Hackathon / Tech Event',
    location: 'Hyderabad',
    description:
      'Collaborated on rapid problem-solving and engineering execution at TKREC’s flagship campus tech arena.',
  },
  {
    id: 'oosc',
    title: 'OOSC 4.0',
    organizer: 'IIIT Ahmedabad',
    type: 'Competition & Open-Source Event',
    location: 'IIIT Ahmedabad',
    description:
      'Engaged in competitive software building and open-source problem solving alongside student builders.',
  },
  {
    id: 'whycode4u',
    title: 'WhyCode4U Hackathon',
    organizer: 'IIT Guwahati',
    type: 'National Hackathon',
    location: 'IIT Guwahati',
    description:
      'Built and pitched applied software solutions under tight hackathon constraints at IIT Guwahati.',
  },
  {
    id: 'agenticx',
    title: 'AgenticX Hackathon',
    organizer: 'TKEM',
    type: 'Agentic AI Hackathon',
    location: 'TKEM',
    description:
      'Designed and prototyped autonomous agentic AI workflows focused on real-world task orchestration.',
  },
];

export const CHATBOT_SUGGESTIONS = [
  'Tell me about Piyush’s flagship projects',
  'What is Piyush’s tech stack?',
  'Which hackathons has Piyush attended?',
  'Share Piyush’s contact & LinkedIn',
];
