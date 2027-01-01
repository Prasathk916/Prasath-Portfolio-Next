export const PROFILE = {
  name: "Kasi Prasath K",
  shortName: "Kasi Prasath",
  initials: "KP",
  tagline: "Building software, exploring AI, and shipping real-world products.",
  identities: [
    "Aspiring Software Engineer",
    "Full-Stack Developer",
    "AI Builder",
    "Technology Entrepreneur",
  ],
  location: "Madurai, Tamil Nadu, India",
  email: "kprasath275@gmail.com",
  phone: "6381800551",
  whatsappNumber: "916381800551",
  resumePath: "/Kasi_Prasath_K_Resume.docx",
  links: {
    github: "https://github.com/Prasathk916",
    linkedin: "https://linkedin.com/in/kasi-prasath-k-3b0a60328",
    instagram: "https://www.instagram.com/prasath_0ff",
    x: "https://x.com/Kprasath07",
    zyphoraInstagram: "https://www.instagram.com/zyphora_creations/",
    oldPortfolio: "https://prasathk916.github.io/Prasath-Portfolio/",
    paroRepo: "https://github.com/Prasathk916/PARO",
    polyglotRepo: "https://github.com/Prasathk916/polyglot-cortex-trainer",
  },
  education: {
    degree: "B.Tech — Information Technology",
    college: "NPR College of Engineering and Technology",
    place: "Natham, Dindigul, Tamil Nadu",
    graduation: "Expected 2028",
    cgpa: "8.1",
    cgpaNote: "Verify latest semester result before publishing",
    school: {
      level: "Higher Secondary Education (HSC)",
      name: "Sairam Matriculation School, Madurai",
      period: "2022 – 2024",
      score: "76%",
    },
  },
  aboutLead:
    "I am a B.Tech Information Technology student from Madurai who prefers learning by building. Instead of stopping at tutorials, I spend my time shipping full-stack web apps, experimenting with local and cloud AI architectures, and co-building a digital solutions studio.",
  aboutStory:
    "My work spans three connected worlds: software engineering foundations (React, TypeScript, Node.js, SQL, Supabase), long-term AI product building through PARO and PARO AI Lab, and practical entrepreneurship as co-founder of Zyphora Creations. I am continuously learning, documenting honest progress, and focusing on products that solve real problems.",
};

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: "AI & Agents" | "Full-Stack" | "Venture" | "Analytics" | "Web";
  status: "Active Development" | "Completed" | "Shipped" | "Prototype";
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  caseStudyUrl?: string;
  featured?: boolean;
  highlights: string[];
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "paro",
    name: "PARO — Personal AI Companion",
    tagline: "Your everyday AI companion.",
    description:
      "A privacy-first personal AI companion built from scratch with Node.js, persistent categorized memory, browser Voice UI, NVIDIA primary + local Ollama fallback, and modular productivity workflows.",
    category: "AI & Agents",
    status: "Active Development",
    tech: ["Node.js", "JavaScript", "Web Speech API", "NVIDIA API", "Ollama", "Gmail API"],
    githubUrl: "https://github.com/Prasathk916/PARO",
    caseStudyUrl: "/projects/paro",
    featured: true,
    highlights: [
      "Dual interface: terminal CLI + local browser Voice UI",
      "Categorized persistent memory with selective recall & secret blocking",
      "WhatsApp inbox & reply drafts, read-only Gmail, LinkedIn weekly planner",
    ],
  },
  {
    id: "calldesk",
    name: "PARO CallDesk",
    tagline: "CRM & calling workflow module inside the PARO ecosystem.",
    description:
      "A local SQLite-backed CRM and call preparation module featuring multi-number customer records, consent management, activity history, follow-up scheduling, CSV/Excel import, and analytics.",
    category: "Full-Stack",
    status: "Active Development",
    tech: ["Node.js", "SQLite", "REST API", "CSV / Excel", "JavaScript"],
    githubUrl: "https://github.com/Prasathk916/PARO",
    caseStudyUrl: "/projects/calldesk",
    featured: true,
    highlights: [
      "Local SQLite schema with modular migrations & backup support",
      "Consent-first customer profiles with multiple phone numbers",
      "Call prep workspace, follow-up scheduling, reports & future AI-assisted calling",
    ],
  },
  {
    id: "polyglot",
    name: "Polyglot Cortex Trainer",
    tagline: "AI-powered multilingual learning & mindmap exam trainer.",
    description:
      "An interactive learning tool designed to turn complex study topics into structured, multilingual mindmaps that make exam revision faster and more intuitive.",
    category: "AI & Agents",
    status: "Shipped",
    tech: ["AI", "Mindmaps", "Multilingual UX", "Web App"],
    githubUrl: "https://github.com/Prasathk916/polyglot-cortex-trainer",
    caseStudyUrl: "/projects/polyglot-cortex-trainer",
    featured: true,
    highlights: [
      "Structured visual mindmap organization for exam preparation",
      "Multilingual learning direction for diverse students",
      "Open-source repository on GitHub",
    ],
  },
  {
    id: "automart",
    name: "AutoMart",
    tagline: "Multi-vendor car parts e-commerce platform.",
    description:
      "A 3-role full-stack e-commerce platform (Customer, Seller, Admin) built during my Profusion Technology internship, with vehicle/VIN/part-number search, cart, checkout, image uploads, and moderation.",
    category: "Full-Stack",
    status: "Shipped",
    tech: ["React.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    liveUrl: "https://sensational-gingersnap-6cabc3.netlify.app",
    featured: true,
    highlights: [
      "Protected routing and role-based access control across 3 dashboards",
      "Relational PostgreSQL schema with Supabase Auth & Storage",
      "Verified live deployment on Netlify",
    ],
  },
  {
    id: "titans-hub",
    name: "Titans Hub",
    tagline: "Department student management portal.",
    description:
      "Role-based academic portal supporting Student, Admin, Mentor, and HOD logins, featuring a mentor-facing student vault and attendance tracking workflows.",
    category: "Full-Stack",
    status: "Completed",
    tech: ["React.js", "Supabase", "PostgreSQL", "Auth"],
    highlights: [
      "Four-role portal architecture tailored for IT department operations",
      "Mentor vault for viewing assigned student profiles",
      "Attendance tracking system backed by Supabase",
    ],
  },
  {
    id: "js-holidays",
    name: "JS Holidays",
    tagline: "Responsive travel & holiday booking website.",
    description:
      "A clean, multi-section travel website built with semantic HTML, modern CSS, and vanilla JavaScript for smooth browsing across desktop and mobile devices.",
    category: "Web",
    status: "Completed",
    tech: ["HTML", "CSS", "JavaScript"],
    highlights: [
      "Responsive multi-section destination showcase",
      "Lightweight static frontend architecture",
    ],
  },
  {
    id: "sales-bi",
    name: "Sales Analytics Dashboard",
    tagline: "Interactive Power BI business intelligence report.",
    description:
      "Power BI dashboard exploring sales trends, customer behavior, KPIs, and revenue reporting using DAX and data modeling.",
    category: "Analytics",
    status: "Completed",
    tech: ["Power BI", "DAX", "Excel", "SQL"],
    highlights: [
      "KPI tracking and trend visualization for decision-making",
      "Data cleaning and relational modeling",
    ],
  },
];

export const ZYPHORA = {
  name: "Zyphora Creations",
  formerName: "Zyphora Studios",
  founded: "10 May 2024",
  founders: ["Kasi Prasath K", "Rithishwaran (Rithis)"],
  location: "Madurai, Tamil Nadu, India",
  identity: "MSME-Registered Digital Solutions Studio",
  instagram: "https://www.instagram.com/zyphora_creations/",
  summary:
    "Zyphora Creations started with a simple goal: deliver reliable, modern digital solutions for businesses and creators without agency bloat. What began as Zyphora Studios evolved into an MSME-registered digital solutions studio co-founded by Kasi Prasath and Rithishwaran in Madurai.",
  myRole:
    "As co-founder, I focus on web & application engineering, custom software solutions, AI workflow integration, client discovery, and turning business requirements into shipped digital products.",
  services: [
    {
      title: "Website Development",
      description: "Responsive marketing sites, portfolios, business platforms, and performance-focused web apps.",
    },
    {
      title: "Application Development",
      description: "Custom frontend and full-stack applications tailored to real operational workflows.",
    },
    {
      title: "Custom Software Solutions",
      description: "Internal dashboards, portals, billing utilities, and structured database-backed tools.",
    },
    {
      title: "AI-Powered Solutions",
      description: "Practical AI integrations, automation workflows, and intelligent assistants for businesses.",
    },
    {
      title: "Branding & Creative Design",
      description: "Visual identity, logos, posters, social creatives, and cohesive brand systems.",
    },
    {
      title: "Digital Growth Support",
      description: "End-to-end digital presence setup, iteration, and technical guidance for growing teams.",
    },
  ],
  evolution: [
    {
      phase: "Origin — Zyphora Studios",
      date: "10 May 2024",
      detail: "Founded in Madurai by Kasi Prasath and Rithishwaran with a focus on creative design and web builds.",
    },
    {
      phase: "Rebrand — Zyphora Creations",
      date: "Growth Phase",
      detail: "Expanded from creative studio work into full digital solutions: websites, apps, software, and AI workflows.",
    },
    {
      phase: "MSME Identity",
      date: "Present",
      detail: "Operating as an MSME-registered digital solutions studio delivering practical technology for real clients.",
    },
  ],
};

export const PARO_FEATURES = {
  implemented: [
    "Node.js core engine with terminal CLI and local browser Voice UI",
    "Primary NVIDIA API integration with automatic local Ollama (llama3.2:3b) fallback",
    "Categorized persistent memory (memoryManager.js) with selective recall, duplicate prevention, and secret blocking",
    "Browser Web Speech API listening, thinking, and speaking states",
    "Safe sandboxed workspace file management (E:\\PARO\\workspace) & read-only approved folder access",
    "Document intelligence for local PDF, DOCX, TXT, MD, JSON, and CSV text extraction",
    "Allowlisted application launching with explicit yes/no confirmation",
    "WhatsApp local inbox, HMAC-SHA256 webhook foundation, and AI reply drafts (no outbound sending)",
    "Local email draft generation, editing, renaming, and deletion",
    "Official Gmail API integration with strict read-only OAuth scope & AI reply suggestions",
    "LinkedIn 4-day weekly manual planner and AI post draft generator",
  ],
  planned: [
    "Autonomous multi-step task orchestration with user approval gates",
    "Outbound messaging integrations with explicit safety confirmation flows",
    "Scanned PDF OCR support for image-based documents",
    "Tighter integration with custom locally trained models from PARO AI Lab",
    "AI-assisted calling workflows inside PARO CallDesk",
    "Cross-device companion interface beyond local Windows desktop",
  ],
};

export const PARO_AI_LAB = {
  title: "PARO AI Lab",
  subtitle: "Research & experimentation workspace — separate from the PARO product.",
  description:
    "While PARO integrates existing cloud and local models into a practical assistant, PARO AI Lab is my dedicated learning workspace for understanding how language models work underneath the API layer.",
  focusAreas: [
    {
      title: "Dataset Preparation",
      detail: "Structuring, cleaning, and curating small text datasets for repeatable experiments.",
    },
    {
      title: "Tokenizer Optimization",
      detail: "Exploring vocabulary sizing, encoding efficiency, and token representation trade-offs.",
    },
    {
      title: "Model Architecture",
      detail: "Studying transformer components, attention flow, and compact network configurations.",
    },
    {
      title: "Small-Scale Local Training",
      detail: "Running lightweight CPU-based training tests to observe loss curves, overfitting, and generation quality.",
    },
  ],
};

export const CALLDESK_MODULES = [
  { name: "Customer Management", status: "Implemented", detail: "Structured customer profiles stored locally in SQLite with CRUD operations." },
  { name: "Multiple Phone Numbers", status: "Implemented", detail: "Support for attaching and managing multiple phone numbers per customer." },
  { name: "Consent Management", status: "Implemented", detail: "Tracks communication consent state and validation rules before contact workflows." },
  { name: "Activity History", status: "Implemented", detail: "Chronological timeline of interactions and customer updates." },
  { name: "Follow-Up & Scheduling", status: "Implemented", detail: "Follow-up planning, reminders, and scheduled call tracking." },
  { name: "Import & Backup", status: "Implemented", detail: "CSV and Excel parsing pipelines for structured data import and local backup." },
  { name: "Reports & Analytics", status: "Implemented", detail: "Operational summaries derived from local SQLite call and customer records." },
  { name: "Call Prep Workspace", status: "Implemented", detail: "Focused view pulling context before placing a call." },
  { name: "AI-Assisted Calling", status: "Planned", detail: "Future intelligent call assistance and real-time workflow support (not yet implemented)." },
];

export interface SkillGroup {
  category: string;
  description: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming",
    description: "Core languages used across coursework, problem-solving, and projects.",
    skills: ["Python", "Java", "C", "JavaScript", "TypeScript"],
  },
  {
    category: "Frontend",
    description: "Building responsive, accessible interfaces with modern tooling.",
    skills: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend & Databases",
    description: "APIs, relational modeling, auth, and local-first storage.",
    skills: ["Node.js", "Supabase", "PostgreSQL", "SQL", "MySQL", "SQLite"],
  },
  {
    category: "AI & Automation",
    description: "Applied AI workflows, local inference, and model experimentation.",
    skills: ["Generative AI", "AI Integration", "n8n", "Ollama", "Local AI Experimentation", "Prompt Engineering"],
  },
  {
    category: "Tools & Analytics",
    description: "Everyday development, collaboration, and BI toolkit.",
    skills: ["Git", "GitHub", "VS Code", "Antigravity", "Power BI", "Figma"],
  },
];

export const EXPERIENCE = [
  {
    role: "Co-Founder",
    org: "Zyphora Creations",
    period: "May 2024 – Present",
    location: "Madurai, Tamil Nadu",
    type: "Startup",
    points: [
      "Co-founded an MSME-registered digital solutions studio (formerly Zyphora Studios) with Rithishwaran.",
      "Delivering websites, applications, custom software, AI-powered workflows, and branding for businesses.",
      "Leading engineering decisions, prototyping, and client requirement translation.",
    ],
  },
  {
    role: "Full-Stack Development Intern",
    org: "Profusion Technology",
    period: "One Month Internship (June 2026)",
    location: "Madurai, Tamil Nadu",
    type: "Internship",
    points: [
      "Built full-stack features using React, Supabase, authentication, and relational database integration.",
      "Developed AutoMart, a multi-role e-commerce platform with Customer, Seller, and Admin dashboards.",
      "Applied protected routing, CRUD workflows, image uploads, and analytics dashboards.",
    ],
  },
  {
    role: "Python Programming Intern (Virtual)",
    org: "CodeAlpha",
    period: "Dec 2025 – Jan 2026",
    location: "Remote",
    type: "Internship",
    points: [
      "Completed a one-month virtual internship focused on Python fundamentals and applied problem-solving.",
      "Recognized in a formal letter of recommendation for analytical thinking and teamwork.",
    ],
  },
];

export const LEADERSHIP = [
  {
    role: "President",
    org: "Emerging Technologies Club",
    description:
      "Leading student technical community activities, coordinating sessions on emerging software and AI tools, and encouraging peer-to-peer project building.",
  },
  {
    role: "Coordinator",
    org: "Data Analytics Challenge",
    description:
      "Coordinated event planning, participant communication, teamwork, and smooth execution for the department data analytics challenge.",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Generative AI",
    issuer: "GUVI (in collaboration with HCL)",
    year: "Aug 2025",
    image: null,
  },
  {
    title: "HTML & CSS in Tamil",
    issuer: "HCL GUVI (Google for Education Partner)",
    year: "Dec 2025",
    image: "/images/cert-guvi-html-css.png",
    verifyId: "9557166fpQ2iGd09RU",
  },
  {
    title: "AI For All (Aware & Appreciate)",
    issuer: "Intel, CBSE & Digital India",
    year: "July 2025",
    image: null,
  },
  {
    title: "SQL Bootcamp",
    issuer: "LetsUpgrade (with NSDC)",
    year: "Sept 2025",
    image: null,
  },
  {
    title: "Advanced Data Visualization using Power BI",
    issuer: "GUVI (in collaboration with HCL)",
    year: "Sept 2025",
    image: null,
  },
  {
    title: "AI Agents using n8n",
    issuer: "LetsUpgrade (with NSDC)",
    year: "Sept 2025",
    image: null,
  },
  {
    title: "Prompt Engineering for Beginners",
    issuer: "GUVI (in collaboration with HCL)",
    year: "Dec 2025",
    image: null,
  },
  {
    title: "IEEE CIS Workshop — Problem Solving using AI Tools",
    issuer: "Thiagarajar College of Engineering, Madurai",
    year: "Workshop",
    image: null,
  },
];

export const JOURNEY_STEPS = [
  {
    year: "2022 – 2024",
    title: "Strong Academic Foundation",
    description: "Completed Higher Secondary Education at Sairam Matriculation School, Madurai (76%), sparking a deep interest in computing.",
  },
  {
    year: "May 2024",
    title: "Co-Founded Zyphora Studios",
    description: "Started a digital creative and development venture with Rithishwaran in Madurai — later evolving into Zyphora Creations.",
  },
  {
    year: "2024",
    title: "Joined B.Tech IT at NPRCET",
    description: "Began formal engineering studies in Information Technology, combining fundamentals with hands-on product building.",
  },
  {
    year: "2025",
    title: "AI, Data & Open Source Momentum",
    description: "Completed GUVI GenAI, Intel AI For All, LetsUpgrade SQL & n8n, Power BI learning, and shipped Polyglot Cortex Trainer.",
  },
  {
    year: "2025 – 2026",
    title: "Internships & Full-Stack Execution",
    description: "Completed Python virtual internship at CodeAlpha and Full-Stack internship at Profusion Technology, shipping AutoMart.",
  },
  {
    year: "Now",
    title: "Building PARO, AI Lab & Zyphora",
    description: "Actively expanding PARO, PARO CallDesk, and PARO AI Lab while scaling Zyphora Creations and preparing for software engineering roles.",
  },
];
