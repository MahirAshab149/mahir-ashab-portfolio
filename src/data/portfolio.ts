export interface PlannedComponent {
  step: string;
  name: string;
  description: string;
}

export interface InterfaceConcept {
  id: 'homepage' | 'login';
  name: string;
  description: string;
}

export interface EducationEntry {
  index: string;
  institution: string;
  location?: string;
  credential: string;
  resultLabel: string;
  summary: string;
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  roleNote: string;
  scopeSummary: string;
  summary: string;
  overview: string;
  technologies: string[];
  thumbnailSrc: string;
  thumbnailAlt: string;
  plannedComponents?: PlannedComponent[];
  interfaceConcepts?: InterfaceConcept[];
  scopeNote: string;
  repoUrl?: string;
  liveUrl?: string;
}

export interface SkillItem {
  name: string;
  classification: 'Established Foundation' | 'Active Study' | 'Strategic Focus';
}

export interface SkillCategory {
  index: string;
  title: string;
  designation: string;
  description: string;
  items: SkillItem[];
}

export const siteConfig = {
  name: 'Syed Mahir Ashab',
  wordmark: 'SYED MAHIR ASHAB',
  footerWordmark: 'SYED MAHIR ASHAB',
  tagline:
    'Computer Science and Technology student at Metropolitan University exploring Artificial Intelligence, Machine Learning, and practical digital solutions.',
  university: 'Metropolitan University',
  program: 'Computer Science and Technology',
  primaryInterest: 'Artificial Intelligence and Machine Learning',
  locationShort: 'Sylhet, Bangladesh',
  address: 'Agnani 65, Londoni Road, Shubid Bazar, Sylhet, Bangladesh',
  email: 'mahirashab40@gmail.com',
  phones: [
    { display: '01792288542', href: 'tel:+8801792288542' },
    { display: '01703699671', href: 'tel:+8801703699671' },
  ],
  githubUrl: 'https://github.com/MahirAshab149',
  // Set your LinkedIn URL once available; stays hidden while undefined
  linkedinUrl: undefined as string | undefined,
  // Minimal architectural visual displayed on Home until a personal portrait is supplied
  heroVisualSrc: '/src/assets/images/hero_minimal_architecture_1796982493520.jpg',
  heroVisualAlt:
    'Minimalist studio desk composition representing disciplined technical planning and software engineering',
  // User-supplied profile photograph
  portraitSrc: '/assets/aistudio/poryfolio_image_5aecf5e5.jpg' as string | undefined,
  // Place your CV PDF in /public/cv/syed-mahir-ashab-cv.pdf and set cvPath to activate
  cvPath: undefined as string | undefined,
};

export const navLinks = [
  { label: 'Home', href: '/#home', sectionId: 'home' },
  { label: 'About', href: '/#about', sectionId: 'about' },
  { label: 'Education', href: '/#education', sectionId: 'education' },
  { label: 'Skills', href: '/#skills', sectionId: 'skills' },
  { label: 'Projects', href: '/#projects', sectionId: 'projects' },
  { label: 'Contact', href: '/#contact', sectionId: 'contact' },
] as const;

export const educationEntries: EducationEntry[] = [
  {
    index: '01',
    institution: 'Metropolitan University',
    credential: 'Computer Science and Technology',
    resultLabel: 'Current Academic Program',
    summary:
      'Developing core foundations in computing, programming, analytical reasoning, and software systems while directing independent study toward Artificial Intelligence, Machine Learning, and business decision support.',
  },
  {
    index: '02',
    institution: 'The Sylhet Khajanchibari International School & College (SKISC)',
    location: 'Nayasarak, Sylhet-3100, Bangladesh',
    credential: 'Higher Secondary Certificate (HSC)',
    resultLabel: 'GPA 4.25',
    summary:
      'Completed higher secondary academic studies in Sylhet, building analytical discipline and quantitative foundations prior to undergraduate Computer Science.',
  },
  {
    index: '03',
    institution: 'Geranium School & College, Moulvibazar, Sylhet',
    credential: 'Secondary School Certificate (SSC)',
    resultLabel: 'GPA 4.55',
    summary:
      'Completed secondary education in Moulvibazar, Sylhet with strong academic standing in mathematics and foundational sciences.',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    index: '01',
    title: 'Programming & Web Foundations',
    designation: 'Established Foundation',
    description:
      'Core languages and structural layout standards applied directly in academic coursework and responsive interface builds.',
    items: [
      { name: 'Python', classification: 'Established Foundation' },
      { name: 'HTML5', classification: 'Established Foundation' },
      { name: 'CSS3 (Flexbox & Grid)', classification: 'Established Foundation' },
    ],
  },
  {
    index: '02',
    title: 'Artificial Intelligence & Data',
    designation: 'Active Study & Implementation',
    description:
      'Quantitative and predictive domains actively studied and integrated into ongoing academic system architecture.',
    items: [
      { name: 'Machine Learning', classification: 'Active Study' },
      { name: 'Predictive Analytics', classification: 'Active Study' },
      { name: 'Data Analysis', classification: 'Active Study' },
      { name: 'Business Intelligence', classification: 'Active Study' },
    ],
  },
  {
    index: '03',
    title: 'Applied Technology Domains',
    designation: 'Strategic Focus',
    description:
      'Problem areas aligning software engineering discipline with practical operational and business decision-making.',
    items: [
      { name: 'Intelligent Applications', classification: 'Strategic Focus' },
      { name: 'Business Decision Support Systems', classification: 'Strategic Focus' },
      { name: 'Responsive Web Architecture', classification: 'Strategic Focus' },
      { name: 'Data-Driven Problem Solving', classification: 'Strategic Focus' },
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: 'iridss',
    number: '01',
    title: 'IRIDSS',
    subtitle: 'AI-Powered Inventory Optimization and Business Decision Support System',
    category: 'Artificial Intelligence / Machine Learning / Business Technology',
    status: 'In Development',
    roleNote: 'Primary AI-Focused Academic Project',
    scopeSummary: '7-stage demand forecasting, optimization, risk, and Streamlit architecture',
    summary:
      'An intelligent inventory management and decision support system designed to help businesses forecast product demand, optimize inventory levels, identify potential risks, and make data-driven purchasing decisions.',
    overview:
      'IRIDSS is my primary AI-focused academic project. It explores how structured data preparation, machine learning forecasting, and inventory risk evaluation can support clear, evidence-based purchasing decisions.',
    technologies: [
      'Python',
      'Machine Learning',
      'Data Preprocessing',
      'Feature Engineering',
      'Inventory Optimization',
      'Streamlit',
    ],
    thumbnailSrc: '/src/assets/images/iridss_minimal_visual_1796982494228.jpg',
    thumbnailAlt:
      'Minimalist architectural still life with analytical grid cards representing IRIDSS demand forecasting',
    plannedComponents: [
      {
        step: '01',
        name: 'Data Input',
        description:
          'Structured ingestion of historical sales records, inventory stock counts, and lead-time parameters.',
      },
      {
        step: '02',
        name: 'Data Preprocessing',
        description:
          'Cleaning missing entries, standardizing date intervals, and preparing consistent time-series inputs.',
      },
      {
        step: '03',
        name: 'Feature Engineering',
        description:
          'Deriving lag demand indicators, rolling averages, and seasonality signals for forecasting models.',
      },
      {
        step: '04',
        name: 'Machine Learning Forecasting',
        description:
          'Predictive demand estimation pipeline intended to project future product demand patterns.',
      },
      {
        step: '05',
        name: 'Inventory Optimization',
        description:
          'Translating forecasted demand into structured reorder point and order quantity guidance.',
      },
      {
        step: '06',
        name: 'Risk Analysis',
        description:
          'Flagging potential stockout exposure and excess inventory buildup across product lines.',
      },
      {
        step: '07',
        name: 'Streamlit Dashboard',
        description:
          'Interactive decision support interface planned to present forecasts, alerts, and purchasing recommendations.',
      },
    ],
    scopeNote:
      'IRIDSS is currently in development. Model accuracy benchmarks, completed evaluation metrics, and live deployment links are intentionally omitted until implementation and testing are finished.',
  },
  {
    slug: 'tuitionmate',
    number: '02',
    title: 'TuitionMate',
    subtitle: 'Responsive Tuition Management Platform',
    category: 'Frontend Development / Web Design',
    status: 'Frontend Concept (Static UI)',
    roleNote: 'Responsive Web Interface Concept',
    scopeSummary: 'Responsive homepage & login interface concepts in semantic HTML5 & CSS3',
    summary:
      'A responsive educational website concept designed to provide a clean and accessible interface for a tuition management platform.',
    overview:
      'TuitionMate focuses on structural clarity, accessible layout hierarchy, and responsive adaptation across desktop, tablet, and mobile viewports for an educational management platform.',
    technologies: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid', 'Responsive Web Design'],
    thumbnailSrc: '/src/assets/images/tuitionmate_minimal_visual_1796982494757.jpg',
    thumbnailAlt:
      'Minimalist studio desk view of a laptop displaying a clean grid wireframe representing TuitionMate',
    interfaceConcepts: [
      {
        id: 'homepage',
        name: 'Homepage Concept',
        description:
          'Structured landing page layout organizing navigation, introductory overview, and platform feature blocks using CSS Grid and Flexbox.',
      },
      {
        id: 'login',
        name: 'Login Interface Concept',
        description:
          'Focused authentication view designed for clear field legibility, balanced spacing, and effortless mobile usability.',
      },
    ],
    scopeNote:
      'TuitionMate is presented accurately as a static frontend interface concept built with HTML5 and CSS3 (including homepage and login layout views). No backend services or live hosting are claimed.',
  },
];

export const approachStages = [
  {
    step: '01',
    title: 'Understand',
    description:
      'Identify the problem. Clarify the core user or business challenge, constraints, and practical context before designing a solution.',
  },
  {
    step: '02',
    title: 'Analyze',
    description:
      'Explore the data and possible solutions. Examine patterns, compare alternatives, and structure a sound technical plan.',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'Develop a practical technical solution. Implement clean, maintainable code focused on clarity, usability, and reliability.',
  },
  {
    step: '04',
    title: 'Improve',
    description:
      'Test, evaluate, and refine. Validate results honestly, uncover edge cases, and iterate thoughtfully.',
  },
] as const;
