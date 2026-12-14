export interface ProjectItem {
  id: string;
  title: string;
  categoryBadge: string;
  description: string;
  tags: string[];
  category: Array<'frontend' | 'ecommerce' | 'interactive' | 'fullstack' | 'mobile' | 'backend'>;
  accentColor: string;
  iconName: 'sparkles' | 'shopping-cart' | 'activity' | 'glasses' | 'shield' | 'layers' | 'brain' | 'calendar' | 'cpu';
  imageUrl?: string;
  imagePath?: string;
  liveUrl?: string;
  githubUrl?: string;
  metrics?: string;
  fullDetails?: {
    overview: string;
    features: string[];
    technicalHighlights: string[];
  };
}

export interface FreelanceClient {
  id: string;
  title: string;
  subtitle: string;
  type: string;
  icon: 'truck' | 'zap' | 'cake' | 'cpu';
  iconColor: string;
  bgColor: string;
  details: string;
  liveUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: 'code' | 'palette' | 'shopping-bag' | 'sparkles' | 'database' | 'terminal' | 'cpu';
  skills: string[];
}

export interface ResearchPublication {
  id: string;
  title: string;
  conference: string;
  status: 'Published' | 'Accepted';
  description: string;
  year: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  location: string;
  period: string;
  description: string[];
  type: 'internship' | 'leadership';
}

export const DEVELOPER_PROFILE = {
  name: 'Dilsha C',
  shortName: 'Dilsha C',
  role: 'AI/ML Engineer, Full Stack Developer & UI/UX Designer',
  specialty: 'Artificial Intelligence, Machine Learning, Full Stack Development & UI/UX Design',
  location: 'Malappuram, Kerala, India',
  email: 'dilzchenath@gmail.com',
  phone: '+91-8075776695',

  // Job availability is not explicitly stated in the resume.
  availableForHire: undefined,
  statusText: undefined,

  portfolioGithubUrl: 'https://github.com/Dilsha-C-123',

  social: {
    github: 'https://github.com/Dilsha-C-123',
    linkedin: 'https://linkedin.com/in/dilsha-c-637522270',
  },

  bio: 'Full Stack Developer and AI/ML Engineer building scalable web applications and intelligent AI-powered solutions, with research experience at DRDO–CAIR, Bengaluru.',

  stats: [
    { label: 'PROJECTS', value: '4' },
    { label: 'RESEARCH PUBLICATIONS', value: '2' },
    { label: 'ACADEMIC CGPA', value: '9.32/10' },
  ],

  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    college: 'MEA Engineering College, Perintalmanna',
    university: 'APJ Abdul Kalam Technological University',
    period: '2022 – 2026',
    cgpa: '9.32 / 10.0',
    communityLeadership:
      'College Cumulative Topper with a CGPA of 9.32/10. Served as Assistant WIE In-Charge, IEDC MEAEC (2023–2025).',
    higherSecondary: {
      level: 'Higher Secondary Education',
      school: 'Darul Uloom Higher Secondary School, Panakkad, India',
      period: '2019 – 2021',
    },
  },

  researchPublications: [
    {
      id: 'icaeiei-2026',
      title:
        'Multi-Scale Feature Fusion for Real-Time Fire and Smoke Detection Using YOLOv8',
      conference:
        'International Conference on Artificial Intelligence & Engineering Innovations (ICAEIEI 2026)',
      status: 'Published',
      description:
        'Published research on multi-scale feature fusion for real-time fire and smoke detection using YOLOv8.',
      year: '2026',
    },
    {
      id: 'reccap-2026',
      title:
        'An Improved YOLOv8 with MES-Neck for Fire and Smoke Detection',
      conference:
        'RECCAP 2026 – International Conference on Recent Advances in Electronics, Communication, Computing, Automation and Power, IIT Palakkad',
      status: 'Published',
      description:
        'Published research work on improving YOLOv8 fire and smoke detection using MES-Neck at RECCAP 2026 (IIT Palakkad).',
      year: '2026',
    },
  ] as ResearchPublication[],

  achievements: [
    'Served as Assistant WIE In-Charge, IEDC MEAEC (2023–2025).',
    'Published and accepted research work at ICAEIEI 2026 and RECCAP 2026 (IEEE Xplore).',
    'College Cumulative Topper across B.Tech CSE with a 9.32 / 10.0 CGPA.',
  ],

  certificates: [] as Array<{ name: string; provider: string }>,

  careerGoals: [
    {
      title: 'Full Stack Development',
      desc: 'Building scalable web applications with modern frontend and backend technologies.',
    },
    {
      title: 'AI/ML Engineering',
      desc: 'Creating intelligent solutions using machine learning and generative AI.',
    },
    {
      title: 'Freelance & Client Projects',
      desc: 'Delivering innovative web and AI-powered solutions for clients.',
    },
  ] as Array<{ title: string; desc: string }>,

  languages: ['English', 'Hindi', 'Malayalam'],
  interests: ['Web', 'Design', 'Drawing', 'Music'],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'drdo-cair',
    organization:
      'DRDO – Centre for Artificial Intelligence and Robotics (CAIR)',
    role: 'Research Intern',
    location: 'Bengaluru, India',
    period: 'March 2026 – September 2026',
    type: 'internship',
    description: [
      'Conducted applied AI/ML and computer vision research and development within a defense R&D environment.',
      'Designed and experimented with Python-based machine learning pipelines for automated visual analysis and problem-solving.',
      'Integrated local vision-language and geospatial workflows for reproducible experimentation.',
    ],
  },
  {
    id: 'torc-infotech',
    organization: 'Torc Infotech',
    role: 'Machine Learning Intern',
    location: 'Kochi, India',
    period: 'June 2024',
    type: 'internship',
    description: [
      'Engineered an end-to-end supervised machine learning pipeline in Python for classification and predictive modeling.',
      'Performed exploratory data analysis, data preprocessing, model training, and evaluation to improve predictive performance.',
    ],
  },
  {
    id: 'iedc-meaec',
    organization: 'IEDC MEAEC',
    role: 'Assistant WIE In-Charge',
    location: 'MEA Engineering College',
    period: '2023 – 2025',
    type: 'leadership',
    description: [
      'Assisted in organizing technical workshops and events under the Women in Engineering (WIE) initiative.',
      'Supported event coordination and team activities, developing leadership, communication, and collaboration skills.',
    ],
  },
];

export const CODE_SNIPPET = `const developer = {
  name: 'Dilsha C',
  role: 'AI/ML Engineer, Full Stack Developer & UI/UX Designer',
  location: 'Malappuram, Kerala, India',
  degree: 'B.Tech CSE (2022-2026)',
  college: 'MEA Engineering College',
  cgpa: '9.32/10',
  focus: [
    'Python',
    'AI/ML',
    'Full Stack Development',
    'UI/UX Design'
  ],
  research: [
    'ICAEIEI 2026',
    'RECCAP 2026'
  ]
};`;

export const TICKER_ITEMS = [
  'ARTIFICIAL INTELLIGENCE',
  'MACHINE LEARNING',
  'FULL STACK DEVELOPMENT',
  'UI/UX DESIGN',
  'PYTHON DEVELOPMENT',
  'DEEP LEARNING',
  'FULL-STACK ENGINEERING',
  'YOLOv8',
];

// No freelance clients or independent client projects are listed in her resume.
export const FREELANCE_CLIENTS: FreelanceClient[] = [];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages & scripting',
    icon: 'code',
    skills: [
      'Python',
      'Java',
      'JavaScript',
      'C',
      'SQL',
      'Dart',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'APIs, servers & databases',
    icon: 'cpu',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'CRUD Operations',
      'Routing',
      'API Testing',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Data modeling & persistence',
    icon: 'database',
    skills: [
      'MongoDB',
      'MongoDB Atlas',
      'MySQL',
      'PostgreSQL',
      'Firebase',
    ],
  },
  {
    id: 'frontend-mobile',
    title: 'Frontend & Mobile',
    subtitle: 'Web & cross-platform development',
    icon: 'palette',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Next.js',
      'Flutter',
      'Android Studio',
    ],
  },
  {
    id: 'tools-devops',
    title: 'Tools & DevOps',
    subtitle: 'Development, AI/ML & research tools',
    icon: 'terminal',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Postman',
      'Docker',
      'Linux',
      'OpenCV',
      'YOLOv8',
      'PyTorch',
      'Scikit-learn',
      'Ollama',
      'Generative AI',
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'satellite-agentic-ai',
    title: 'Agentic Framework for Satellite Imagery Analysis',
    categoryBadge: 'Agentic AI',
    category: ['backend', 'interactive'],
    accentColor: '#8b5cf6',
    iconName: 'brain',

    description:
      'Developed a multi-agent AI framework for automated information extraction and cross-verification using textual data and satellite imagery. Integrated offline Vision-Language Models with geospatial workflows for self-hosted execution.',

    tags: [
      'Python',
      'Agentic AI',
      'Computer Vision',
      'Satellite Imagery',
      'Ollama',
      'Qwen',
      'Moondream',
      'OpenStreetMap',
      'Nominatim',
    ],

    metrics: 'Offline VLMs & Geospatial Workflows',

    fullDetails: {
      overview:
        'An AI-based multi-agent framework designed for automated information extraction and cross-verification using textual information and satellite imagery. The system integrates local Vision-Language Models and geospatial workflows for offline analysis.',

      features: [
        'Multi-agent workflow for automated information extraction',
        'Cross-verification using textual data and satellite imagery',
        'Offline Vision-Language Model integration',
        'Integration with geospatial data workflows',
        'Self-hosted AI analysis workflow',
      ],

      technicalHighlights: [
        'Python-based machine learning and AI workflow',
        'Local Vision-Language Models using Ollama',
        'Qwen and Moondream model integration',
        'OpenStreetMap and Nominatim integration',
        'Offline geospatial processing workflows',
      ],
    },
  },

  {
    id: 'fireguard',
    title: 'FIREGUARD: Real-Time Fire & Smoke Detection System',
    categoryBadge: 'Computer Vision',
    category: ['mobile', 'backend', 'interactive'],
    accentColor: '#ef4444',
    iconName: 'activity',

    description:
      'Built a real-time fire and smoke detection system using YOLOv8 and OpenCV to process live camera feeds. Developed multi-scale feature fusion (MES-Neck) enhancements to improve detection of small flames and early smoke, with a Flutter mobile application for instant alerts.',

    tags: [
      'Python',
      'PyTorch',
      'YOLOv8',
      'OpenCV',
      'MES-Neck',
      'Flutter',
      'MySQL',
    ],

    metrics: 'Real-Time Fire & Smoke Detection',

    fullDetails: {
      overview:
        'FIREGUARD is a real-time fire and smoke detection system developed using YOLOv8 and OpenCV. It processes live camera feeds and integrates a Flutter mobile application to deliver alerts with sound notifications and location details.',

      features: [
        'Real-time fire and smoke detection from live camera feeds',
        'Deep learning-based object detection',
        'Multi-scale feature fusion using MES-Neck',
        'Improved detection of small flames and early smoke',
        'Flutter mobile application integration',
        'Instant alerts with sound notifications',
        'Location details in emergency alerts',
      ],

      technicalHighlights: [
        'YOLOv8-based object detection',
        'PyTorch deep learning implementation',
        'OpenCV live camera feed processing',
        'MES-Neck multi-scale feature fusion enhancement',
        'Flutter mobile application',
        'MySQL database integration',
      ],
    },
  },

  {
    id: 'food-management',
    title: 'Surplus and Waste Food Management System',
    categoryBadge: 'Web Application',
    category: ['fullstack', 'frontend', 'backend'],
    accentColor: '#10b981',
    iconName: 'layers',

    description:
      'Developed a database-driven web application connecting food donors with recipients to manage and redistribute surplus food, supporting efficient food redistribution and reducing food waste.',

    tags: [
      'PHP',
      'MySQL',
      'HTML',
      'CSS',
      'JavaScript',
    ],

    fullDetails: {
      overview:
        'A database-driven web application developed to connect food donors with organizations and recipients in need. The platform focuses on managing and redistributing surplus food to support sustainability and reduce food waste.',

      features: [
        'Connects food donors with recipients',
        'Management of surplus food',
        'Food redistribution between donors and organizations',
        'Database-driven application workflow',
      ],

      technicalHighlights: [
        'PHP-based web application development',
        'MySQL database integration',
        'HTML and CSS for the web interface',
        'JavaScript for client-side functionality',
      ],
    },
  },
];
