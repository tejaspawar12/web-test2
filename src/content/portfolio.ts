export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "website" | "email";
};

export type SkillGroup = {
  title: string;
  skills: { name: string; level: number }[];
};

export type ProjectMetric = {
  label: string;
  value: string;
  note?: string;
};

export type ProjectPhase = {
  title: string;
  focus: string;
  bullets: string[];
};

export type ProjectCapability = {
  title: string;
  description: string;
};

export type FeaturedProject = {
  name: string;
  subtitle: string;
  summary: string;
  status: string;
  domain: string;
  stack: string[];
  metrics: ProjectMetric[];
  capabilities: ProjectCapability[];
  phases: ProjectPhase[];
  architecture: string[];
  links: { github: string; live: string };
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  summary: string;
};

export type Education = {
  school: string;
  program: string;
  period: string;
  details: string;
};

export const profile = {
  name: "Tejas Pawar",
  title: "AI Systems Engineer",
  tagline: "Engineering Production-Ready AI Systems from Model to Deployment",
  location: "Newark, DE",
  email: "hello@example.com",
  resumeUrl: "/resume.pdf",
  avatarUrl: "/avatar.png",
  availability: "Open to full-time opportunities",
  openTo: "Full-time · Remote/Hybrid",
  timezone: "ET (UTC-5)",
  highlights: ["LLM Orchestration", "Data Pipelines", "FastAPI", "Docker"],
  socials: [
    { label: "GitHub", href: "https://github.com/", icon: "github" },
    { label: "LinkedIn", href: "https://linkedin.com/", icon: "linkedin" },
    { label: "Website", href: "https://example.com", icon: "website" },
    { label: "Email", href: "mailto:hello@example.com", icon: "email" },
  ] satisfies SocialLink[],
};

export const stats = [
  { label: "Projects shipped", value: "24+" },
  { label: "Technologies", value: "18" },
  { label: "Years building", value: "5" },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      { name: "Next.js", level: 90 },
      { name: "React", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind", level: 86 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 84 },
      { name: "PostgreSQL", level: 78 },
      { name: "GraphQL", level: 75 },
      { name: "Redis", level: 70 },
    ],
  },
  {
    title: "AI/ML",
    skills: [
      { name: "Python", level: 82 },
      { name: "PyTorch", level: 72 },
      { name: "LangChain", level: 70 },
      { name: "Vector DBs", level: 74 },
    ],
  },
  {
    title: "DevOps",
    skills: [
      { name: "Docker", level: 80 },
      { name: "CI/CD", level: 76 },
      { name: "AWS", level: 68 },
      { name: "Terraform", level: 64 },
    ],
  },
];

export const featuredProject: FeaturedProject = {
  name: "AI Fitness Coach",
  subtitle: "Data-first training intelligence platform",
  summary:
    "A structured workout logging and adaptive training system built to transform real training signals into actionable coaching. The platform prioritizes clean, analyzable data and layers AI insights on top to deliver progression guidance that feels coach-like and reliable.",
  status: "Phase 2 (AI insights + adaptive plan engine)",
  domain: "Fitness · AI · Systems Design",
  stack: ["Data modeling", "Workout logging", "Adaptive rules engine", "Analytics pipeline", "AI summaries"],
  metrics: [
    { label: "Structured data depth", value: "Sessions → Exercises → Sets" },
    { label: "Persistent session state", value: "Timer + draft restore" },
    { label: "Training signals tracked", value: "Volume · RPE · Rest · PRs" },
  ],
  capabilities: [
    {
      title: "Data-first logging core",
      description: "Fast, reliable session tracking with draft recovery and a normalized schema designed for future AI.",
    },
    {
      title: "Automated insight engine",
      description: "Summaries that highlight workload balance, intensity trends, PRs, and potential stagnation.",
    },
    {
      title: "Adaptive plan engine",
      description: "Weekly progression logic that reacts to adherence, intensity feedback, and recovery patterns.",
    },
    {
      title: "Scalable architecture",
      description: "UI, backend services, and intelligence modules are decoupled for long-term extensibility.",
    },
  ],
  phases: [
    {
      title: "Phase 1 · Structured logging foundation",
      focus: "Speed, reliability, and clean data capture",
      bullets: [
        "Persistent workout timer that survives backgrounding",
        "Exercise library with search and quick-add flows",
        "Structured set logging (reps, weight, RPE, rest, type)",
        "Draft sessions with auto-restore to prevent data loss",
      ],
    },
    {
      title: "Phase 2 · Intelligence layer",
      focus: "Actionable insights and adaptive coaching logic",
      bullets: [
        "Workout summaries: volume, intensity, and performance indicators",
        "30-day trends: consistency, muscle balance, and PR tracking",
        "Signal interpretation (stagnation, imbalance, recovery flags)",
        "Modular adaptive engine for weekly plan adjustments",
      ],
    },
  ],
  architecture: [
    "Normalized data model optimized for analytics and AI",
    "Separation between UI, services, and intelligence modules",
    "Background jobs for weekly plan recalculation",
    "Extensible decision logic for ML integration",
  ],
  links: {
    github: "https://github.com/",
    live: "https://example.com",
  },
};

export const experience: Experience[] = [
  {
    role: "Senior Frontend Engineer",
    company: "Nova Systems",
    period: "2022 — Present",
    summary: "Lead UI architecture, design systems, and performance initiatives across core products.",
  },
  {
    role: "Full Stack Engineer",
    company: "Orbit Labs",
    period: "2020 — 2022",
    summary: "Shipped customer-facing analytics and built internal tooling for data workflows.",
  },
  {
    role: "Software Engineer",
    company: "Violet AI",
    period: "2018 — 2020",
    summary: "Prototyped ML-driven features and scaled infrastructure for AI services.",
  },
];

export const education: Education[] = [
  {
    school: "University of Delaware",
    program: "B.S. Computer Science",
    period: "2014 — 2018",
    details: "Focus on distributed systems, HCI, and applied ML.",
  },
  {
    school: "Google Cloud",
    program: "Professional Cloud Architect",
    period: "2023",
    details: "Architecting resilient, scalable cloud systems.",
  },
];

export const testimonials = [
  {
    quote: "Delivers premium experiences with remarkable technical depth.",
    name: "Avery Chen",
    title: "VP Product, Nova Systems",
  },
  {
    quote: "Always finds the elegant solution under pressure.",
    name: "Jordan Blake",
    title: "CTO, Orbit Labs",
  },
  {
    quote: "A rare mix of design taste and engineering rigor.",
    name: "Riley Park",
    title: "Founder, Violet AI",
  },
];
