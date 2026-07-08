export const site = {
  name: "Nayan Yadav",
  role: "Marketing Automation Specialist • Entrepreneur • AI Builder",
  tagline: "Building AI products that automate work and create meaningful impact.",
  email: "nayanyadav2002@gmail.com",
  url: "https://nayanyadav.com",
  bio: "I am an entrepreneur focused on building software that solves real-world problems through AI and automation. My mission is to create products that save people time, improve businesses, and inspire young people to spend more time building instead of consuming. I enjoy combining marketing automation, product thinking, and modern web technologies to turn ambitious ideas into practical solutions.",
  mission:
    "Create technology that has a lasting positive impact on society and motivates the next generation to build useful products.",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Timeline", href: "#timeline" },
  { label: "Contact", href: "#contact" },
];

export type Project = {
  name: string;
  status: string;
  description: string;
  detail: string;
  tags: string[];
  accent: "blue" | "red";
};

export const projects: Project[] = [
  {
    name: "PropPilot",
    status: "In active development",
    description: "AI-powered property management platform.",
    detail:
      "An intelligent platform that automates the day-to-day of property management — from tenant communication to operations — so managers can focus on growth instead of admin.",
    tags: ["AI", "SaaS", "PropTech", "Automation"],
    accent: "blue",
  },
  {
    name: "NovaAutomations",
    status: "Live & growing",
    description: "AI automation solutions for businesses.",
    detail:
      "Custom AI automation systems that remove repetitive work from business workflows — marketing, operations, and customer engagement — measured in hours saved every week.",
    tags: ["AI Agents", "Workflow Automation", "B2B", "Consulting"],
    accent: "red",
  },
];

export type SkillGroup = {
  title: string;
  accent: "red" | "yellow" | "blue";
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "AI & Automation",
    accent: "blue",
    skills: ["Marketing Automation", "AI Automation", "Prompt Engineering"],
  },
  {
    title: "Product & Engineering",
    accent: "yellow",
    skills: [
      "SaaS Development",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "UI/UX Thinking",
    ],
  },
  {
    title: "Business & Strategy",
    accent: "red",
    skills: ["Product Strategy", "Startup Building", "Business Strategy"],
  },
];

export type TimelineEntry = {
  year: string;
  title: string;
  description: string;
  accent: "red" | "yellow" | "blue";
};

// Edit these entries freely — they are placeholders shaped around the journey so far.
export const timeline: TimelineEntry[] = [
  {
    year: "2021",
    title: "First lines of code",
    description:
      "Discovered web development and fell in love with building things that live on the internet.",
    accent: "blue",
  },
  {
    year: "2022",
    title: "Into marketing automation",
    description:
      "Specialized in marketing automation — learning how software quietly multiplies what a business can do.",
    accent: "yellow",
  },
  {
    year: "2023",
    title: "The AI shift",
    description:
      "Went deep on AI and prompt engineering, combining it with automation to solve real business problems.",
    accent: "red",
  },
  {
    year: "2024",
    title: "Founded NovaAutomations",
    description:
      "Started building AI automation solutions for businesses — turning repetitive work into running systems.",
    accent: "blue",
  },
  {
    year: "2025",
    title: "Building PropPilot",
    description:
      "Began work on an AI-powered property management platform, bringing product thinking to PropTech.",
    accent: "yellow",
  },
  {
    year: "Now",
    title: "Scaling with purpose",
    description:
      "Growing both products while inspiring young builders to create instead of consume.",
    accent: "red",
  },
];
