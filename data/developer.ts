export type SkillGroup = {
  title: string;
  index: string;
  description: string;
  items: readonly string[];
};

export const developerContent = {
  heading: "Backend engineer building secure, maintainable business systems.",
  description:
    "My stack spans C# and ASP.NET Core for services, SQL Server for relational data, and React for web interfaces.",
  skillsHeading: "Technical skills",
  projectsHeading: "Selected projects",
  experienceHeading: "Experience and education",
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
      "Middleware",
    ],
  },
  {
    index: "03",
    title: "Data & Persistence",
    description:
      "Relational data modeling, efficient access patterns and query optimization.",
    items: [
      "SQL Server",
      "MongoDB",
      "Code First & Migrations",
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
      "JWT",
      "Dependency Injection",
      "Authentication & RBAC",
    ],
  },
  {
    index: "06",
    title: "Development tools",
    description: "Version control, API testing and containerization.",
    items: ["Git", "GitHub", "Sourcetree", "Postman", "Docker"],
  },
];
