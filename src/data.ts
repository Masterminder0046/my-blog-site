import { Project, Service, TimelineEvent, Testimonial, FeatureItem, Plan, FAQItem } from "./types";

export const SERVICES: Service[] = [
  {
    id: "serv-1",
    title: "Frontend Engineering",
    description: "Developing highly interactive, responsive SPA web apps using React.js, TypeScript, and modern styling architectures with absolute precision.",
    iconName: "MonitorPlay",
    gradient: "from-[#7C3AED] to-[#FF3D81]",
    features: [
      "React.js & State Architecture",
      "Figma to Responsive HTML/CSS",
      "Fluid Motion & GSAP Orchestration",
      "W3C Validated Performance",
    ],
  },
  {
    id: "serv-2",
    title: "Backend & MVC Architecture",
    description: "Architecting modular, highly scalable Python servers, RESTful APIs, and MVC frameworks using Django and Flask for secure enterprise data.",
    iconName: "Cpu",
    gradient: "from-[#06B6D4] to-[#7C3AED]",
    features: [
      "Python Django & Flask Engines",
      "RESTful API Development (DRF)",
      "Secure CRUD Endpoint Integration",
      "Scalable System Architecture",
    ],
  },
  {
    id: "serv-3",
    title: "Database & Real-Time Sync",
    description: "Modeling high-integrity database schemas and structuring live bidirectional data communication for complex software platforms.",
    iconName: "Zap",
    gradient: "from-[#FF3D81] to-[#06B6D4]",
    features: [
      "PostgreSQL, MySQL, & Oracle SQL",
      "Real-Time WebSockets Sync",
      "Redis Caching & Pub-Sub Broker",
      "Dockerized Container Deployments",
    ],
  },
  {
    id: "serv-4",
    title: "Creative Content & UI Design",
    description: "Designing modern, high-conversion user interfaces, custom vector illustrations, and brand assets to maximize user retention.",
    iconName: "Compass",
    gradient: "from-[#7C3AED] to-[#06B6D4]",
    features: [
      "Award-Winning Visual Logos",
      "High-Contrast Bento UI Grids",
      "Curated Typography Systems",
      "Canva & Figma Prototypes",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Synapse - AI Project SaaS",
    category: "Full Stack / AI",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    description: "An AI-powered project management platform with real-time multi-user collaboration, instant task generation, PostgreSQL database, Redis caching, and WebSockets.",
    role: "Lead Full Stack Developer",
    year: "2026",
    bentoClass: "col-span-12 md:col-span-8 h-[450px]",
  },
  {
    id: "proj-2",
    title: "Secure Help-Desk Ticketing",
    category: "Python / Flask",
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
    description: "A robust support system web application featuring real-time issue tracking, roles permissions, and comprehensive administrator dashboard layouts.",
    role: "Backend Engineer",
    year: "2026",
    bentoClass: "col-span-12 md:col-span-4 h-[450px]",
  },
  {
    id: "proj-3",
    title: "Responsive Role Dashboards",
    category: "Frontend / React",
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80",
    description: "Transformed high-fidelity Figma specifications into interactive, fully responsive React interfaces with optimized layouts and strict version control.",
    role: "Frontend Developer Intern",
    year: "2025",
    bentoClass: "col-span-12 md:col-span-4 h-[450px]",
  },
  {
    id: "proj-4",
    title: "Branding Systems & Design",
    category: "UI / Brand Identity",
    image: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=800&q=80",
    description: "Crafted brand guidelines and assets for major regional tech festivals, securing first place in the Inter-College Logo Design competition.",
    role: "Creative Design Lead",
    year: "2025",
    bentoClass: "col-span-12 md:col-span-8 h-[450px]",
  },
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: "2026",
    title: "Launch of Synapse SaaS & Ticketing Apps",
    subtitle: "Full-Stack System Engineering",
    description: "Pioneered a real-time, dockerized project management ecosystem with automatic AI-driven workflows and fully optimized SQL execution.",
    iconName: "Cpu",
  },
  {
    year: "2025",
    title: "Frontend Developer Internship",
    subtitle: "Remote & Freelance Projects",
    description: "Successfully built 4+ functional web apps integrating REST APIs, translating complicated Figma graphics, and building role-based UI dashboards.",
    iconName: "Sparkles",
  },
  {
    year: "2022 - 2026",
    title: "B.E. in Computer Science & Engineering",
    subtitle: "St. Anne's College of Eng. & Tech",
    description: "Earned B.E degree with an outstanding 7.9 CGPA, leading technical design and securing trophies in prominent tech fests and paper presentations.",
    iconName: "Trophy",
  },
];

export const FEATURES: FeatureItem[] = [
  {
    id: "feat-1",
    title: "Robust Django MVC",
    description: "Strict MVC separation, secure CRUD interfaces, and clean REST APIs with Django REST Framework.",
    badge: "Back-End Stability",
    iconName: "Cpu",
    bgGradient: "from-[#7C3AED]/20 via-[#06B6D4]/10 to-transparent",
  },
  {
    id: "feat-2",
    title: "Fluid React Interfaces",
    description: "State-of-the-art interactive SPAs styled using responsive utility layouts, optimized bundle weight, and micro-animations.",
    badge: "Front-End Polish",
    iconName: "Palette",
    bgGradient: "from-[#FF3D81]/20 via-[#7C3AED]/10 to-transparent",
  },
  {
    id: "feat-3",
    title: "Real-Time Synchronization",
    description: "Low-latency bidirectional live notifications and tracking systems using WebSockets, Redis, and Docker.",
    metric: "99.9% Up-time",
    iconName: "ShieldCheck",
    bgGradient: "from-[#06B6D4]/20 via-[#7C3AED]/10 to-transparent",
  },
  {
    id: "feat-4",
    title: "Surgical Figma Fidelity",
    description: "Translating sophisticated multi-layered graphic arts, layout mockups, and spacing tokens with 100% precision.",
    metric: "Pixel Perfect",
    iconName: "Eye",
    bgGradient: "from-[#7C3AED]/20 via-[#FF3D81]/10 to-transparent",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Rev. Sr. A. Punitha Jilt",
    role: "Secretary",
    company: "St. Anne's College of Eng. & Tech",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    text: "Sheik is a phenomenal full-stack talent. His dedication to Computer Science is outstanding, and his design leadership for our college's technical events was absolutely stellar.",
    rating: 5,
  },
  {
    id: "test-2",
    name: "Mr. J. Govindharajan",
    role: "Founder",
    company: "Coderz Academy",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    text: "At Coderz Academy, Sheik demonstrated incredible aptitude in React, JavaScript, and MySQL databases. He is extremely self-driven, focused on clean code, and translates complex ideas into fast, real-world apps.",
    rating: 5,
  },
  {
    id: "test-3",
    name: "Synapse Collaboration Board",
    role: "Technical Partner",
    company: "Synapse SaaS Group",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    text: "Working with Sheik was an elite experience. He designed the backend database pipelines, established real-time WebSockets, and connected the React frontend seamlessly. The performance is mind-blowing.",
    rating: 5,
  },
];

export const PRICING_PLANS: Plan[] = [
  {
    id: "plan-1",
    name: "Modular / Project Contract",
    priceMonthly: 1200,
    priceYearly: 1000,
    description: "Perfect for rapid MVP builds, converting Figma designs to React, or constructing clean, secure Django / Flask backend REST APIs.",
    features: [
      "Figma to Responsive React SPA",
      "Python Flask/Django API Integrations",
      "MySQL or PostgreSQL Schema Setup",
      "Comprehensive Version Control (Git/GitHub)",
      "Dedicated Dev Testing & Code Reviews",
    ],
    isPopular: false,
    gradient: "from-slate-800 to-slate-900/50",
  },
  {
    id: "plan-2",
    name: "Full-Time Full Stack Engineer",
    priceMonthly: 4500,
    priceYearly: 3800,
    description: "Integrate Sheik directly into your engineering team as a core high-performance software developer bringing robust full-stack expertise.",
    features: [
      "40 hrs/week Dedicated Development",
      "Surgical Frontend React & TS Assembly",
      "Scalable Python Django Backend Architecture",
      "Real-Time WebSockets & Redis Cache Setup",
      "Dockerization & Render Cloud Deployments",
      "Sprint Collaboration & Daily Status Syncs",
      "High-Performance Clean Code Guarantee",
    ],
    isPopular: true,
    gradient: "from-[#7C3AED]/20 via-[#06B6D4]/10 to-slate-950",
  },
  {
    id: "plan-3",
    name: "Technical Architecture Advisory",
    priceMonthly: 6000,
    priceYearly: 5100,
    description: "Elite guidance on structuring high-conversion SaaS pipelines, architecting robust databases, and orchestrating full-stack layouts.",
    features: [
      "Strategic Database & MVC Modeling",
      "Advanced AI Integration Architecture (Gemini)",
      "Comprehensive Cloud Infrastructure Design",
      "Inter-Module Handshake Diagnostics",
      "Direct Priority Support & Code Audits",
      "Interactive Project Board Presentations",
      "Slack Hotline & Bi-Weekly Architecture Reviews",
    ],
    isPopular: false,
    gradient: "from-slate-800 to-slate-900/50",
  },
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "What is your main full-stack development technology stack?",
    answer: "My core ecosystem is built around Python (Django, Flask) on the backend and React.js on the frontend. I model high-performance databases with PostgreSQL, MySQL, and Oracle SQL, and handle real-time concurrency using WebSockets (Django Channels) and Redis, typically packaged in Docker containers.",
  },
  {
    id: "faq-2",
    question: "How do you translate high-fidelity designs (Figma/Canva) to code?",
    answer: "I translate designs systematically. I inspect layout structures, type scales, padding tokens, and user behaviors inside Figma, then code them from scratch with responsive, lightweight Tailwind classes. I guarantee pixel-perfect matches and integrate micro-animations to deliver smooth UX.",
  },
  {
    id: "faq-3",
    question: "Can you implement smart AI features inside the applications?",
    answer: "Yes, absolutely! In Synapse SaaS, I implemented smart AI task generation pipelines. I have extensive experience setting up secure API integrations (e.g. Gemini SDK) to construct conversational agents, summary modules, and auto-classification services securely behind server proxy endpoints.",
  },
  {
    id: "faq-4",
    question: "Are you open to full-time remote opportunities or contract relocation?",
    answer: "Yes! I am fully set up to collaborate globally via remote workflows, and I'm also open to relocating or discussing long-term retainer engagements with dynamic tech companies.",
  },
];

