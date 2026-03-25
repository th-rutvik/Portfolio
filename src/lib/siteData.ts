export const techIcons = [
  { label: "JavaScript", color: "#fbbf24" },
  { label: "TypeScript", color: "#38bdf8" },
  { label: "HTML", color: "#fb923c" },
  { label: "CSS", color: "#22c55e" },
  { label: "React", color: "#60a5fa" },
  { label: "Next.js", color: "#a78bfa" },
  { label: "Redux", color: "#f472b6" },
  { label: "Redux Toolkit", color: "#fb7185" },
  { label: "Jest", color: "#fca5a5" },
  { label: "Enzyme", color: "#f472b6" },
  { label: "Cucumber", color: "#93c5fd" },
  { label: "MUI", color: "#34d399" },
  { label: "Ant Design", color: "#93c5fd" },
  { label: "Git", color: "#93c5fd" },
  { label: "GitHub", color: "#60a5fa" },
  { label: "Postman", color: "#fb7185" },
  { label: "Figma", color: "#f472b6" },
  { label: "Jira", color: "#34d399" },
  { label: "Trello", color: "#60a5fa" },
  { label: "VS Code", color: "#22c55e" },
  { label: "Cursor", color: "#a78bfa" },
];

export const links = {
  linkedin: "https://www.linkedin.com/in/rutvik-prajapati-a1b5b41aa/",
  github: "https://github.com/TH-Rutvik",
  phone: "+91-7016189551",
};

export type Skill = {
  name: string;
  category:
    | "Languages & Tech"
    | "Frameworks & Libraries"
    | "Testing"
    | "Tools"
    | "Real-time"
    | "Performance";
  iconKey?: string;
  color: string;
};

export const skills: Skill[] = [
  { name: "JavaScript", category: "Languages & Tech", iconKey: "js", color: "#fbbf24" },
  { name: "Node.js", category: "Languages & Tech", iconKey: "nodejs", color: "#60a5fa" },
  { name: "TypeScript", category: "Languages & Tech", iconKey: "ts", color: "#38bdf8" },
  { name: "HTML", category: "Languages & Tech", iconKey: "html", color: "#fb923c" },
  { name: "CSS", category: "Languages & Tech", iconKey: "css", color: "#22c55e" },
  { name: "SCSS", category: "Languages & Tech", iconKey: "scss", color: "#fb7185" },

  { name: "React", category: "Frameworks & Libraries", iconKey: "react", color: "#60a5fa" },
  { name: "Next.js", category: "Frameworks & Libraries", iconKey: "next", color: "#a78bfa" },
  { name: "Redux", category: "Frameworks & Libraries", iconKey: "redux", color: "#f472b6" },
  { name: "Redux Toolkit", category: "Frameworks & Libraries", iconKey: "reduxToolkit", color: "#fb7185" },
  { name: "Material-UI (MUI)", category: "Frameworks & Libraries", iconKey: "mui", color: "#34d399" },
  { name: "Ant Design", category: "Frameworks & Libraries", iconKey: "antd", color: "#93c5fd" },
  { name: "PrimeReact", category: "Frameworks & Libraries", iconKey: "primereact", color: "#86efac" },
  { name: "Axios", category: "Frameworks & Libraries", iconKey: "axios", color: "#60a5fa" },
  { name: "Chart.js", category: "Frameworks & Libraries", iconKey: "chartjs", color: "#f59e0b" },

  { name: "Jest", category: "Testing", iconKey: "jest", color: "#fca5a5" },
  { name: "Enzyme", category: "Testing", iconKey: "enzyme", color: "#f472b6" },
  { name: "Cucumber", category: "Testing", iconKey: "cucumber", color: "#93c5fd" },

  { name: "Git", category: "Tools", iconKey: "git", color: "#93c5fd" },
  { name: "GitHub", category: "Tools", iconKey: "github", color: "#60a5fa" },
  { name: "Postman", category: "Tools", iconKey: "postman", color: "#fb7185" },
  { name: "Figma", category: "Tools", iconKey: "figma", color: "#f472b6" },
  { name: "Jira", category: "Tools", iconKey: "jira", color: "#34d399" },
  { name: "Trello", category: "Tools", iconKey: "trello", color: "#60a5fa" },
  { name: "VS Code", category: "Tools", iconKey: "vscode", color: "#22c55e" },
  { name: "Cursor", category: "Tools", iconKey: "cursor", color: "#a78bfa" },

  // Real-time
  { name: "Microsoft SignalR", category: "Real-time", iconKey: "signalr", color: "#22c55e" },
  { name: "Ably", category: "Real-time", iconKey: "ably", color: "#60a5fa" },

  // Performance
  { name: "Core Web Vitals", category: "Performance", iconKey: "cwv", color: "#34d399" },
  { name: "Lighthouse", category: "Performance", iconKey: "lighthouse", color: "#fbbf24" },
  { name: "Code-Splitting", category: "Performance", iconKey: "codesplit", color: "#38bdf8" },
  { name: "Bundle Analysis", category: "Performance", iconKey: "bundle", color: "#a78bfa" },
];

export type ExperienceItem = {
  company: string;
  companyUrl: string;
  companyLogoSrc: string;
  companyAccent: string;
  role: string;
  start: string;
  end: string;
  highlights: string[];
};

export const experiences: ExperienceItem[] = [
  {
    company: "Tech Holding",
    companyUrl: "https://www.techholding.com/",
    companyLogoSrc: "/th.svg",
    companyAccent: "#8b5cf6",
    role: "Senior Software Engineer (Frontend)",
    start: "Dec 2025",
    end: "Present",
    highlights: [
      "Developed Next.js chatbot experiences with a polished, responsive UI.",
      "Implemented iframe protection (security headers/CSP) to harden embed flows and prevent misuse.",
      "Deployed and maintained frontend services on AWS to support reliable rollouts.",
      "Built frontend features using React.js with ASPX-backed integrations (UI + API workflow).",
    ],
  },
  {
    company: "Hidden Brains",
    companyUrl: "https://hiddenbrains.com/",
    companyLogoSrc: "/hb.svg",
    companyAccent: "#34d399",
    role: "Software Engineer",
    start: "Sept 2025",
    end: "Nov 2025",
    highlights: [
      "Worked on performance optimization for a high-traffic housing platform (80,000+ daily users), improving Core Web Vitals and page load times.",
      "Collaborated directly with the Tech Lead on future architectural improvements, including upgrading React v17 to v19 and modernizing legacy components.",
      "Improved Cumulative Layout Shift (CLS) by 75%, reducing it from 0.45 to 0.13 to enhance UX.",
      "Identified and removed unused CSS/JavaScript to reduce bundle size, improve Lighthouse scores, and minimize network payload.",
    ],
  },
  {
    company: "Tatvasoft",
    companyUrl: "https://www.tatvasoft.com/",
    companyLogoSrc: "/ts.svg",
    companyAccent: "#60a5fa",
    role: "Software Engineer",
    start: "July 2022",
    end: "Sept 2025",
    highlights: [
      "Developed a School Management System, enhancing engagement with real-time chat and scheduling integrations.",
      "Led frontend architecture for a LinkedIn-inspired Job Search platform with role-based authentication and advanced recruiter/candidate flows.",
      "Built real-time chat and nested commenting experiences (inspired by Reddit), enabling scalable discussions.",
      "Streamlined a Shipping Container Booking System using multi-step workflows, analytics, and automated matching.",
      "Integrated payment workflows (Stripe) and maintained reusable, production-grade UI components across modules.",
    ],
  },
  {
    company: "Tatvasoft",
    companyUrl: "https://www.tatvasoft.com/",
    companyLogoSrc: "/ts.svg",
    companyAccent: "#60a5fa",
    role: "Associate Software Engineer",
    start: "Sep 2021",
    end: "Jul 2022",
    highlights: [
      "Contributed to React.js projects (web and related flows), improving UI reliability and user experience.",
      "Developed an OCR scanner for a Transport Management System to streamline efficient data storage and retrieval.",
      "Authored autonomous test cases for a Boat Booking System to improve reliability and performance.",
      "Designed and built an admin dashboard for horse monitoring using Chart.js for analytics and visualizations.",
    ],
  },
];

export const resume = {
  fileName: "resume.pdf",
  src: "/resume.pdf",
};

