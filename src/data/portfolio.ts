export interface NavItem {
  id: string;
  label: string;
}

export interface CraftItem {
  id: 'cursor' | 'bars' | 'nodes';
  prefix: string;
  suffix: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  year: string;
  previewType: 'portfolio' | 'hotel';
  problem: string;
  built: string;
  tech: string[];
  learned: string;
  githubUrl: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  years: string;
  location: string;
}

export const SITE_META = {
  brand: 'TC',
  name: 'Tejas Chaturvedi',
  role: 'Full-stack developer in the making',
  location: 'Vadodara',
  email: 'tejaschaturvedi098@gmail.com',
  githubUrl: 'https://github.com/chaturveditejas00',
  linkedinUrl: 'https://linkedin.com/in/tejaschaturvedi',
  resumeUrl: '/assets/docs/Tejas_Chaturvedi_Resume.pdf',
  portraitUrl: '/assets/images/portrait.jpg',
  copyrightYear: 2026,
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_TRUST_STACK: string[] = [
  'React',
  'Node.js',
  'MongoDB',
  'SQL',
  'Git',
];

export const CRAFT_ITEMS: CraftItem[] = [
  {
    id: 'cursor',
    prefix: 'Web',
    suffix: 'development',
    description:
      'I build practical web apps with React, Node.js, and Express. Real problems, working features.',
  },
  {
    id: 'bars',
    prefix: 'Interface',
    suffix: 'design',
    description:
      'I sweat spacing, hierarchy, and interaction states so the UI feels intentional under the cursor.',
  },
  {
    id: 'nodes',
    prefix: 'Full-stack',
    suffix: 'apps',
    description:
      'Frontend, API routes, and database schema. I like owning the whole flow end to end.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'portfolio',
    name: 'Personal Portfolio Website',
    year: '2026',
    previewType: 'portfolio',
    problem:
      'Needed a fast, clear portfolio so recruiters can gauge my work, stack, and code quality in under a minute.',
    built:
      'React + TypeScript architecture with Canvas API pill thumbnails, particle physics, CSS grid backdrop, and keyboard-first accessibility.',
    tech: ['React', 'TypeScript', 'Node.js', 'CSS3', 'Canvas API'],
    learned:
      'Building custom layouts, interactive motion, and WCAG-compliant controls from scratch teaches browser internals faster than heavy UI kits.',
    githubUrl: 'https://github.com/chaturveditejas00/tejaschaturvedi',
  },
  {
    id: 'hotel-management',
    name: 'Hotel Management System',
    year: '2026',
    previewType: 'hotel',
    problem:
      'Hotel reservations, room inventory, and billing needed one platform for both guests and staff.',
    built:
      'Guest booking modal with custom date pickers and meal plans, an admin analytics dashboard, and a PHP/MySQLi backend with automated invoices.',
    tech: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap 5', 'Chart.js'],
    learned:
      'Designing a clean relational schema and using prepared statements early keeps CRUD flows, live charts, and rate calculations predictable.',
    githubUrl: 'https://github.com/chaturveditejas00',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'HTML', 'CSS'],
  },
  {
    category: 'Web & Frameworks',
    items: ['React.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'SQL'],
  },
  {
    category: 'Tools & Platforms',
    items: [
      'Git',
      'GitHub',
      'Postman',
      'VS Code',
      'Vite',
      'JWT',
      'Vercel',
      'Supabase',
      'Docker (basics)',
      'Linux (basics)',
    ],
  },
  {
    category: 'Core Concepts',
    items: [
      'Data Structures',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'SDLC',
      'TCP/IP',
      'CI/CD basics',
    ],
  },
  {
    category: 'Currently Exploring',
    items: ['Docker (deeper)', 'CI/CD Pipelines', 'Linux'],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    institution: 'Parul Institute of Technology',
    location: 'Vadodara, Gujarat',
    degree: 'B.Tech, Computer Science & Engineering',
    years: '2024–2028',
  },
  {
    institution: 'Swami Vivekanand School',
    location: 'Dhanbad, Jharkhand',
    degree: 'Higher Secondary (PCM), CBSE',
    years: '2024',
  },
  {
    institution: 'Don Bosco School',
    location: 'Dhanbad, Jharkhand',
    degree: 'Secondary School Certificate, CBSE',
    years: '2022',
  },
];
