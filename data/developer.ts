export type SkillGroup = {
  title: string;
  index: string;
  items: readonly string[];
};

export const developerContent = {
  eyebrow: "About / 01",
  heading: "Backend developer building reliable systems.",
  description:
    "I’m a Backend / Full-stack Developer focused on C#, ASP.NET, SQL Server and Node.js. I build RESTful APIs, handle real-world business logic and create scalable, maintainable systems.",
  availability: [
    "Based in Vietnam",
    "Available for opportunities",
    "Backend focused",
  ],
  skillsEyebrow: "Technical index / 02",
  skillsHeading: "Tools for dependable systems.",
  projectsEyebrow: "Selected work / 03",
  projectsHeading: "Built around real constraints.",
  experienceEyebrow: "Experience / 04",
  experienceHeading: "Progress, measured in shipped work.",
  contactEyebrow: "Contact / 05",
  contactHeading: "Let’s build something reliable.",
} as const;

export const skillGroups: SkillGroup[] = [
  {
    index: "01",
    title: "Languages",
    items: ["C#", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    index: "02",
    title: "Backend",
    items: [
      "ASP.NET Core",
      "ASP.NET MVC",
      "Web API",
      "Node.js",
      "Express.js",
    ],
  },
  {
    index: "03",
    title: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Nuxt.js",
      "Tailwind CSS",
      "Ant Design",
    ],
  },
  {
    index: "04",
    title: "Database",
    items: ["SQL Server", "Entity Framework", "LINQ"],
  },
  {
    index: "05",
    title: "Architecture & Engineering",
    items: [
      "RESTful API",
      "Clean Architecture",
      "SOLID",
      "Dependency Injection",
      "Async/Await",
      "Identity",
      "Role-based Authorization",
    ],
  },
];
