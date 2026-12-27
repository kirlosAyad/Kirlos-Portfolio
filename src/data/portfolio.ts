export interface NavItem {
  id: string;
  label: string;
}

export interface ExpertisePillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  icon: 'brain' | 'sparkles' | 'layers' | 'workflow';
  relatedProjectId: string;
  relatedProjectName: string;
}

export interface SkillItem {
  name: string;
  note?: 'training';
}

export interface SkillCategory {
  id: string;
  title: string;
  shortLabel: string;
  summary: string;
  icon: 'code' | 'cpu' | 'sparkles' | 'globe' | 'wrench';
  skills: SkillItem[];
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'live' | 'github' | 'external' | 'download';
}

export interface FeaturedProject {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  type?: string;
  featured: boolean;
  visualVariant: 'healthcare' | 'management' | 'transport' | 'vision' | 'photobooth';
  description: string;
  highlights: string[];
  technologies: string[];
  links: ProjectLink[];
}

export interface AdditionalProject {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  responsibilities: string[];
  tags: string[];
}

export interface EducationInfo {
  degree: string;
  institution: string;
  abbreviation: string;
  period: string;
  grade: string;
  score: string;
  scoreNumeric: number;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  category: 'Track' | 'Training' | 'Course';
  topics: string[];
}

export interface LanguageItem {
  name: string;
  proficiency: string;
  levelLabel: string;
}

export const CV_FILENAME = 'Kirlos_Ayad_CV.pdf';

export const CV_URL = `${import.meta.env.BASE_URL}${CV_FILENAME}`;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Training' },
  { id: 'contact', label: 'Contact' },
];

export const PERSONAL_INFO = {
  fullName: 'Kirlos Ayad Libeb Eskander',
  shortName: 'Kirlos Ayad',
  initials: 'KA',
  title: 'AI & Software Engineer',
  focusAreas: [
    'Applied AI',
    'Full-Stack Development',
    'Python',
    'Agentic AI',
    'Software Solutions',
  ],
  heroIntro:
    'Building practical software solutions powered by Artificial Intelligence, modern web technologies, and intelligent automation.',
  aboutSummary:
    'Artificial Intelligence Technology graduate (Excellent with Honors) who builds practical software around AI: Python applications, web platforms and mobile apps with API integrations. Hands-on experience in machine learning, computer vision and AI model evaluation, with training in Generative and Agentic AI.',
  location: 'Egypt',
  availability: 'Available for Opportunities',
  email: 'kero.ayad44@gmail.com',
  linkedin: {
    url: 'https://www.linkedin.com/in/kirlos-ayad-libeb/',
    display: 'linkedin.com/in/kirlos-ayad-libeb',
  },
  github: {
    url: 'https://github.com/kirlosAyad',
    display: 'github.com/kirlosAyad',
  },
} as const;

export const ABOUT_HIGHLIGHTS = [
  {
    label: 'Academic Distinction',
    value: '85.01%',
    detail: 'Excellent with Honors — B.Tech in AI Technology (HITU, 2022–2026)',
  },
  {
    label: 'Remote AI Engineering',
    value: 'Outlier & Alignerr',
    detail: 'AI model evaluation, prompt engineering, and AI automation assistants (2024–2025)',
  },
  {
    label: 'End-to-End Software',
    value: 'Web, Mobile & CV',
    detail: 'Practical Next.js platforms, Flutter mobile apps, Python & FastAPI vision systems',
  },
] as const;

export const EXPERTISE_PILLARS: ExpertisePillar[] = [
  {
    id: 'applied-ai',
    title: 'Applied AI & Computer Vision',
    subtitle: 'Machine Learning · Vision · Model Evaluation',
    description:
      'Developing computer vision monitoring pipelines, object tracking systems, text-understanding models, and structured evaluation workflows to improve AI reliability and accuracy.',
    capabilities: [
      'Real-time video analytics with YOLO & OpenCV',
      'Model curation, fine-tuning & scikit-learn pipelines',
      'AI output evaluation on reasoning, Q&A & summarization',
    ],
    icon: 'brain',
    relatedProjectId: 'urban-ai-guardian',
    relatedProjectName: 'Urban AI Guardian',
  },
  {
    id: 'agentic-ai',
    title: 'Generative & Agentic AI',
    subtitle: 'LLM APIs · Prompt Engineering · RAG',
    description:
      'Designing AI automation assistants powered by OpenAI and Gemini APIs, backed by systematic prompt engineering experiments and intensive training in RAG and multi-agent architectures.',
    capabilities: [
      'OpenAI & Gemini API integration into web apps',
      'Prompt engineering for accuracy & consistency',
      'LangChain, LangGraph, RAG & multi-agent systems (training)',
    ],
    icon: 'sparkles',
    relatedProjectId: 'tfidf-chatbot',
    relatedProjectName: 'AI Assistants & NLP',
  },
  {
    id: 'fullstack-mobile',
    title: 'Full-Stack & Mobile Engineering',
    subtitle: 'Next.js · Flutter · FastAPI · Firebase',
    description:
      'Shipping complete, user-centered web platforms and cross-platform mobile applications with secure role-based access control, live tracking, and clean REST API integration.',
    capabilities: [
      'Bilingual Next.js platforms with database-level security',
      'Flutter & Dart mobile interfaces with Firebase & Maps',
      'FastAPI, Streamlit & Python desktop software solutions',
    ],
    icon: 'layers',
    relatedProjectId: 'tabibak',
    relatedProjectName: 'TABIBAK & CONNECT',
  },
  {
    id: 'automation',
    title: 'Workflow Automation & Integration',
    subtitle: 'APIs · RPA · Orchestration',
    description:
      'Connecting AI modules, third-party APIs, and operational workflows into dependable software processes using Python automation, UiPath RPA, and n8n workflow orchestration.',
    capabilities: [
      'REST API & database integration across software stacks',
      'Robotic Process Automation with UiPath (RPA)',
      'Automated n8n pipelines & Git-driven collaboration',
    ],
    icon: 'workflow',
    relatedProjectId: 'connect',
    relatedProjectName: 'CONNECT Platform',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    shortLabel: 'Languages',
    summary: 'Core languages used across AI backends, mobile interfaces, and web applications.',
    icon: 'code',
    skills: [
      { name: 'Python' },
      { name: 'Dart' },
      { name: 'JavaScript' },
      { name: 'PHP' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    shortLabel: 'AI & ML',
    summary: 'Hands-on machine learning, deep learning, NLP, and real-time computer vision.',
    icon: 'cpu',
    skills: [
      { name: 'Machine Learning' },
      { name: 'Deep Learning' },
      { name: 'NLP' },
      { name: 'Computer Vision' },
      { name: 'YOLO' },
      { name: 'OpenCV' },
      { name: 'scikit-learn' },
    ],
  },
  {
    id: 'gen-agentic',
    title: 'Generative & Agentic AI',
    shortLabel: 'Gen & Agentic AI',
    summary: 'Production LLM API integrations paired with formal training in agentic frameworks.',
    icon: 'sparkles',
    skills: [
      { name: 'LLM APIs' },
      { name: 'OpenAI API' },
      { name: 'Gemini API' },
      { name: 'LangChain', note: 'training' },
      { name: 'LangGraph', note: 'training' },
      { name: 'RAG', note: 'training' },
      { name: 'AI Agents', note: 'training' },
    ],
  },
  {
    id: 'software-dev',
    title: 'Software Development',
    shortLabel: 'Software Dev',
    summary: 'Web platforms, mobile applications, backend APIs, and database-backed software.',
    icon: 'globe',
    skills: [
      { name: 'Flutter' },
      { name: 'Firebase' },
      { name: 'Next.js' },
      { name: 'FastAPI' },
      { name: 'Streamlit' },
      { name: 'REST APIs' },
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'Database Integration' },
    ],
  },
  {
    id: 'automation-tools',
    title: 'Automation & Tools',
    shortLabel: 'Automation & Tools',
    summary: 'Workflow orchestration, RPA, API connectivity, and version-controlled engineering.',
    icon: 'wrench',
    skills: [
      { name: 'API Integration' },
      { name: 'Workflow Automation' },
      { name: 'n8n', note: 'training' },
      { name: 'UiPath (RPA)' },
      { name: 'Git' },
      { name: 'GitHub' },
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'tabibak',
    number: '01',
    title: 'TABIBAK',
    subtitle: 'Healthcare Platform',
    type: 'Bilingual Healthcare Platform',
    featured: true,
    visualVariant: 'healthcare',
    description:
      'Arabic/English healthcare platform featuring a doctor and clinic directory, appointment booking, online consultations, live queue tracking, family profiles, and an encrypted medical records vault.',
    highlights: [
      'Bilingual Arabic / English interface',
      'Doctor & clinic directory with booking',
      'Online consultations & live queue tracking',
      'Family profiles & encrypted medical records vault',
    ],
    technologies: ['Next.js'],
    links: [
      {
        label: 'Visit Live Website',
        href: 'https://tabibak-web-production.up.railway.app/',
        kind: 'live',
      },
    ],
  },
  {
    id: 'connect',
    number: '02',
    title: 'CONNECT',
    subtitle: 'Church Management System',
    type: 'Stage-Based Management Platform',
    featured: true,
    visualVariant: 'management',
    description:
      'Church management platform that manages attendance, member follow-up, absence alerts, and reports. Stage-based accounts restrict each user’s data at server and database level.',
    highlights: [
      'Attendance tracking & member follow-up',
      'Automated absence alerts & operational reports',
      'Stage-based multi-account architecture',
      'Server- and database-level data isolation',
    ],
    technologies: ['Next.js'],
    links: [
      {
        label: 'Visit Live Website',
        href: 'https://connect-church-jet.vercel.app/login',
        kind: 'live',
      },
    ],
  },
  {
    id: 'wasalni',
    number: '03',
    title: 'Wasalni',
    subtitle: 'Smart Transportation App',
    type: 'Graduation Project',
    featured: false,
    visualVariant: 'transport',
    description:
      'Front-end development of driver and passenger applications within an AI-powered transportation system featuring GPS tracking, trip booking, e-ticketing, and predictive vehicle maintenance.',
    highlights: [
      'Dedicated Driver & Passenger mobile apps',
      'Real-time GPS tracking & interactive Maps',
      'Trip booking & digital e-ticketing flow',
      'Integrated with predictive vehicle maintenance AI',
    ],
    technologies: ['Flutter', 'Dart', 'Firebase', 'Maps', 'AI'],
    links: [
      {
        label: 'View Project',
        href: 'https://www.linkin1.com/Wasalni.App.2026',
        kind: 'external',
      },
    ],
  },
  {
    id: 'urban-ai-guardian',
    number: '04',
    title: 'Urban AI Guardian',
    subtitle: 'Computer Vision Monitoring',
    type: 'DEPI Project',
    featured: false,
    visualVariant: 'vision',
    description:
      'Computer vision monitoring system that monitors camera feeds for street waste, overflowing bins, water leaks, weapons, and suspicious behavior, with prioritized alerts and incident logging.',
    highlights: [
      'Multi-hazard detection across live camera feeds',
      'Detects waste, overflowing bins, water leaks & weapons',
      'Suspicious behavior visual monitoring',
      'Prioritized alert dispatching & incident logging',
    ],
    technologies: ['Python', 'YOLO', 'OpenCV', 'FastAPI'],
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/kirlosAyad/urban-ai-guardian1',
        kind: 'github',
      },
    ],
  },
  {
    id: 'photo-booth',
    number: '05',
    title: 'Photo Booth',
    subtitle: 'Android & Desktop Application',
    type: 'Mobile & Desktop',
    featured: false,
    visualVariant: 'photobooth',
    description:
      'Android application featuring automatic photo frames, original and edited galleries, portrait and landscape support, and print-ready formatting. Also built a Python desktop version using OpenCV and Tkinter with cloud upload and QR download.',
    highlights: [
      'Automatic photo framing & print-ready formatting',
      'Original and edited photo galleries',
      'Portrait and landscape orientation support',
      'Python desktop edition with cloud upload & QR download',
    ],
    technologies: ['Flutter', 'Python', 'OpenCV', 'Tkinter'],
    links: [
      {
        label: 'Download APK',
        href: 'https://www.mediafire.com/file/ih6jfzvik5trsps/app-release.apk/file',
        kind: 'download',
      },
      {
        label: 'Desktop GitHub',
        href: 'https://github.com/kirlosAyad/photo-booth-python',
        kind: 'github',
      },
    ],
  },
];

export const ADDITIONAL_PROJECTS: AdditionalProject[] = [
  {
    id: 'yolov8-sort',
    title: 'YOLOv8 + SORT Object Tracking',
    description:
      'Real-time object detection and multi-object tracking pipeline combining YOLOv8 with the SORT tracking algorithm.',
    technologies: ['Python', 'YOLOv8', 'SORT'],
    githubUrl: 'https://github.com/kirlosAyad/CodeAlpha_ObjectDetectionTracking',
  },
  {
    id: 'tfidf-chatbot',
    title: 'TF-IDF FAQ Chatbot',
    description:
      'Natural language FAQ chatbot leveraging TF-IDF vectorization and similarity matching to answer user queries.',
    technologies: ['Python', 'TF-IDF', 'NLP'],
    githubUrl: 'https://github.com/kirlosAyad/CodeAlpha_FAQ_Chatbot',
  },
  {
    id: 'translation-tts',
    title: 'Translation Tool with Text-to-Speech',
    description:
      'Language translation utility integrated with automated text-to-speech audio playback.',
    technologies: ['Python', 'Translation', 'Text-to-Speech'],
    githubUrl: 'https://github.com/kirlosAyad/CodeAlpha_LanguageTranslation',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'alignerr',
    company: 'Alignerr',
    role: 'AI Engineer',
    location: 'Remote',
    period: '2025',
    responsibilities: [
      'Designed AI automation assistants using Python, scikit-learn, and OpenAI APIs.',
      'Integrated AI modules into web applications.',
      'Developed and evaluated text-understanding and recommendation models through data curation and fine-tuning.',
    ],
    tags: ['Python', 'scikit-learn', 'OpenAI APIs', 'Web Integration', 'Fine-Tuning'],
  },
  {
    id: 'outlier-ai',
    company: 'Outlier AI',
    role: 'AI Engineer (Part-Time)',
    location: 'Remote',
    period: '2024 – 2025',
    responsibilities: [
      'Evaluated AI outputs on reasoning, summarization, and Q&A tasks, providing structured feedback to improve reliability.',
      'Conducted prompt engineering experiments to improve accuracy and consistency, working with cross-functional teams.',
    ],
    tags: ['AI Model Evaluation', 'Prompt Engineering', 'Reasoning & Q&A', 'Cross-Functional'],
  },
];

export const EDUCATION: EducationInfo = {
  degree: 'Bachelor of Technology in Artificial Intelligence Technology',
  institution: 'Helwan International Technological University (HITU)',
  abbreviation: 'HITU',
  period: '2022 – 2026',
  grade: 'Excellent with Honors',
  score: '85.01%',
  scoreNumeric: 85.01,
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'depi-ml',
    title: 'Microsoft Machine Learning Engineer Track',
    issuer: 'DEPI',
    period: '2025 – 2026',
    category: 'Track',
    topics: [
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'Computer Vision',
      'Microsoft Azure',
      'Practical Projects',
    ],
  },
  {
    id: 'itida-agentic',
    title: 'Agentic AI Development Track',
    issuer: 'ITIDA Train to Hire, Powered by Sprints',
    period: '8 weeks',
    category: 'Training',
    topics: [
      'Python & LLM APIs',
      'n8n',
      'LangChain Agents',
      'RAG',
      'LangGraph',
      'Multi-Agent Systems',
    ],
  },
  {
    id: 'maharatech-dl',
    title: 'Applied Deep Learning',
    issuer: 'MaharaTech',
    period: '2025',
    category: 'Course',
    topics: ['Applied Deep Learning'],
  },
  {
    id: 'udemy-cv-ml',
    title: 'Deep Learning for Computer Vision and ML Deployment',
    issuer: 'Udemy',
    period: '2023',
    category: 'Course',
    topics: ['Deep Learning for Computer Vision', 'ML Deployment'],
  },
];

export const LANGUAGES: LanguageItem[] = [
  {
    name: 'Arabic',
    proficiency: 'Native',
    levelLabel: 'Native Speaker',
  },
  {
    name: 'English',
    proficiency: 'Excellent listening, speaking and reading; good writing',
    levelLabel: 'Professional Working Proficiency',
  },
];
