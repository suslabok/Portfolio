export const personal = {
  name: "Sushma Acharya",
  role: "Computer Engineering Undergraduate",
  university: "Kathmandu University",
  location: "Bhaktapur, Nepal",
  /** About-section paragraphs (written to read differently from the resume summary). */
  about: [
    "I'm a Computer Engineering student who enjoys turning ideas into products people can actually use. I like working across the whole stack, from clean, friendly interfaces to the systems that keep them running.",
    "I care about building things that are simple, reliable, and genuinely useful, and I'm always learning something new along the way. I'm now looking for a job where I can grow with a good team and help ship work that matters.",
  ],
  email: "sushmaacharya984@gmail.com",
  phone: "+977 9840257870",
  website: "https://sushma-acharya.com.np",
  linkedin: "https://www.linkedin.com/in/sushma-acharyaa",
  github: "https://github.com/suslabok",
  resumeUrl: "https://drive.google.com/file/d/1i1d2Pc3YyVNJJdT2pRczKi0lh_56maN2/view?usp=sharing",
} as const;

export const languages = ["Nepali (Native)", "English (Fluent)"] as const;
export const roles = [
  "Full Stack Developer",
  "Computer Engineering Student",
  "React · Next.js · FastAPI",
  "Happy Coding!",
] as const;

export const skills: string[] = [
  // Languages
  "JavaScript",
  "TypeScript",
  "Python",
  "C++",
  "C#",
  // Frontend
  "React.js",
  "Next.js",
  "Vite",
  "Tailwind CSS",
  "Apollo Client",
  "Redux Toolkit",
  // Backend & databases
  "Node.js",
  "Express.js",
  "FastAPI",
  "GraphQL",
  "RESTful APIs",
  "SQLAlchemy",
  "JWT",
  "PostgreSQL",
  "MongoDB",
  "MySQL",
  // AI / ML
  "PyTorch",
  "NLP / spaCy",
  // Tools & platforms
  "Git",
  "GitHub",
  "Docker",
  "Render",
  "Unity Engine",
  "Three.js",
];

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  /** Extra detail lines shown in the project modal. */
  highlights?: string[];
  tech: string[];
  repoUrl: string | null;
  liveUrl: string | null;
  featured: boolean;
  image?: string;
}

export const projects: Project[] = [
  {
    slug: "studysync",
    title: "StudySync",
    tagline: "Study Planner & Classroom App",
    description:
      "A full-stack study planner and classroom app with semesters, courses, tasks, a calendar, a focus timer, and PostgreSQL full-text search. Containerized with Docker and deployed on Render with a Neon PostgreSQL database.",
    highlights: [
      "Calendar with offline public holidays and optional Bikram Sambat (Nepali) dates, plus a focus timer that survives page reloads and logs sessions per course.",
      "Course sharing through join codes with teacher/student roles, a course stream, assignments with file hand-in, and in-app notifications.",
      "JWT access and rotating refresh tokens, Argon2 password hashing, and Google Sign-In.",
      "A Study module that generates summaries, quizzes, and flashcards from uploaded material using the Gemini API.",
    ],
    tech: ["React", "TypeScript", "GraphQL", "FastAPI", "PostgreSQL", "Docker"],
    repoUrl: "https://github.com/suslabok/StudySync",
    liveUrl: null,
    featured: true,
    image: "/projects/studysync.png",
  },
  {
    slug: "medical-vision-assistant",
    title: "Medical Vision Assistant",
    tagline: "AI Chest X-ray Analysis Platform",
    description:
      "An end-to-end AI platform for chest X-ray analysis, combining disease classification, Grad-CAM explainability, automated report generation, and a patient-history dashboard.",
    highlights: [
      "Trained and integrated DenseNet121 and Vision Transformer (ViT) models for classification.",
      "Containerized the full stack with Docker Compose for easy deployment.",
    ],
    tech: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "PyTorch", "Docker"],
    repoUrl: "https://github.com/suslabok/Medical-Vision-Assistant",
    liveUrl: null,
    featured: true,
    image: "/projects/medical-vision-assistant.png",
  },
  {
    slug: "saraldoc",
    title: "SaralDoc",
    tagline: "Nepali Legal Document Analyzer",
    description:
      "A full-stack tool that extracts clauses, obligations, and named entities (dates, amounts, parties) from Nepali and English legal documents.",
    highlights: [
      "PDF, DOCX, and TXT ingestion.",
      "A document-complexity score and automatic summarization to make dense legal text easier to read.",
    ],
    tech: ["React", "FastAPI", "Python", "spaCy", "PostgreSQL"],
    repoUrl: "https://github.com/suslabok/SaralDoc",
    liveUrl: null,
    featured: true,
    image: "/projects/saraldoc.png",
  },
  {
    slug: "kaamlink",
    title: "KaamLink",
    tagline: "Job Portal Web App",
    description:
      "A full-stack job portal with separate job-seeker and recruiter workflows for browsing, posting, saving, and applying to jobs.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Redux Toolkit"],
    repoUrl: "https://github.com/suslabok/Job-Portal-Kaam-Link",
    liveUrl: null,
    featured: true,
    image: "/projects/kaamlink.png",
  },
  {
    slug: "multimodal-ai-assistant",
    title: "Multimodal AI Assistant",
    tagline: "AI Chatbot with Vision",
    description:
      "An AI chatbot with image upload support, Markdown rendering, authentication, and a responsive interface.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI API"],
    repoUrl: "https://github.com/suslabok/Multimodal-AI-chatbot",
    liveUrl: null,
    featured: false,
    image: "/projects/multimodal-ai-assistant.png",
  },
  {
    slug: "water-cycle-simulator",
    title: "Water Cycle Simulator",
    tagline: "Interactive 3D Visualization",
    description:
      "A 3D interactive educational simulator visualizing evaporation, condensation, precipitation, and collection, with custom particle systems and multi-camera controls.",
    tech: ["React", "Three.js"],
    repoUrl: "https://github.com/suslabok/WaterCycleSimulator",
    liveUrl: null,
    featured: false,
    image: "/projects/water-cycle-simulator.png",
  },
];

export interface JourneyEntry {
  kind: "work" | "education";
  title: string;
  org: string;
  period: string;
  badge: string;
  location?: string;
  detail?: string;
  score?: string;
  points?: string[];
}

/** Newest first. Drives the Journey timeline. */
export const journey: JourneyEntry[] = [
  {
    kind: "work",
    title: "Full Stack Intern",
    org: "Codavatar",
    period: "Oct 2026 — Dec 2026",
    badge: "Internship",
    points: [
      "Two-month full stack internship with hands-on training in frontend and backend development.",
      "Built StudySync with React, TypeScript, GraphQL, FastAPI, and PostgreSQL.",
    ],
  },
  {
    kind: "education",
    title: "Bachelor of Computer Engineering",
    org: "Kathmandu University",
    period: "Dec 2022 — Feb 2027 (expected)",
    badge: "Current",
    location: "Dhulikhel, Nepal",
    detail: "8th semester",
    score: "CGPA 3.79",
  },
  {
    kind: "education",
    title: "Higher Secondary Education",
    org: "St. Xavier's College",
    period: "2020 — 2022",
    badge: "Completed",
    location: "Kathmandu, Nepal",
    detail: "+2 Science",
    score: "GPA 3.68",
  },
  {
    kind: "education",
    title: "Secondary Education",
    org: "Erudite Academy",
    period: "2010 — 2020",
    badge: "Completed",
    score: "GPA 4.0",
  },
];
