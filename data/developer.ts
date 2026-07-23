export type SkillGroup = {
  title: string;
  index: string;
  description: string;
  items: readonly string[];
};

export const developerContent = {
  heading: "Backend engineer building secure, maintainable business systems.",
  description:
    "Backend-focused software engineer with production experience in C#/.NET, SQL Server, banking integrations and full-stack delivery. I design robust APIs, translate complex workflows into maintainable services and optimize data access for reliable performance.",
  skillsHeading: "Technical capabilities across the delivery lifecycle.",
  projectsHeading: "Engineering work shaped by real constraints.",
  experienceHeading: "Experience measured in production outcomes.",
  contactHeading: "Let’s build dependable software.",
} as const;

export const skillGroups: SkillGroup[] = [
  {
    index: "01",
    title: "Programming Languages",
    description:
      "Strong foundations for type-safe backend development and modern web delivery.",
    items: ["C#", "JavaScript", "SQL"],
  },
  {
    index: "02",
    title: "Backend Engineering",
    description:
      "API and service development for business-critical workflows and integrations.",
    items: [
      "ASP.NET Core",
      "ASP.NET MVC",
      "REST API Design",
      "Node.js",
      "Express.js",
    ],
  },
  {
    index: "03",
    title: "Data & Persistence",
    description:
      "Relational data modeling, efficient access patterns and query optimization.",
    items: [
      "SQL Server",
      "Entity Framework Core",
      "LINQ",
      "Query Optimization",
    ],
  },
  {
    index: "04",
    title: "Frontend Delivery",
    description:
      "Responsive, maintainable interfaces that connect cleanly to backend services.",
    items: [
      "React",
      "Next.js",
      "Nuxt",
      "Tailwind CSS",
      "Ant Design",
      "HTML",
      "CSS",
    ],
  },
  {
    index: "05",
    title: "Architecture & Security",
    description:
      "Maintainable application structure with explicit boundaries and secure access.",
    items: [
      "Clean Architecture",
      "SOLID",
      "Dependency Injection",
      "Async Programming",
      "Authentication & RBAC",
    ],
  },
];
