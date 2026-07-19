export type ProjectVisual = "banking" | "landing" | "blog";

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  role: string;
  description: string;
  stack: readonly string[];
  highlights: readonly string[];
  visual: ProjectVisual;
  private?: boolean;
  confidentialityNote?: string;
};

export const projects: Project[] = [
  {
    slug: "tasken-bidv-open-banking",
    index: "01",
    title: "Tasken × BIDV Open Banking",
    category: "Enterprise Banking Integration",
    role: "Full-stack Developer",
    description:
      "Integrated BIDV Digital Banking services into the Tasken enterprise management platform. Developed APIs and backend services for real-time transactions, payroll processing, transaction history and 24/7 transfers.",
    stack: [
      "ASP.NET",
      "Entity Framework",
      "SQL Server",
      "React.js",
      "Ant Design",
    ],
    highlights: [
      "Designed and integrated RESTful APIs.",
      "Handled banking workflows and transaction accuracy.",
      "Optimized SQL queries and API response time.",
      "Improved response performance by approximately 20–30%.",
      "Tested and stabilized banking integrations.",
    ],
    visual: "banking",
    private: true,
    confidentialityNote:
      "Source code unavailable due to confidentiality.",
  },
  {
    slug: "tasken-landing-pages",
    index: "02",
    title: "Tasken Landing Pages",
    category: "Responsive Web Development",
    role: "Frontend Developer",
    description:
      "Developed and optimized responsive landing pages from UI/UX designs, ensuring visual accuracy and cross-device compatibility.",
    stack: ["Next.js", "Tailwind CSS"],
    highlights: [
      "Responsive desktop, tablet and mobile layouts.",
      "UI implementation based on design specifications.",
      "Improved usability and visual consistency.",
    ],
    visual: "landing",
  },
  {
    slug: "blog-management-platform",
    index: "03",
    title: "Blog Management Platform",
    category: "Full-stack Application",
    role: "Full-stack Developer",
    description:
      "A full-stack blog platform where users can create, manage and interact with posts.",
    stack: ["ASP.NET Core", "Entity Framework", "SQL Server", "React.js"],
    highlights: [
      "RESTful API.",
      "Role-based authorization.",
      "CRUD features.",
      "Clean Architecture.",
      "LINQ database optimization.",
    ],
    visual: "blog",
  },
];

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);
