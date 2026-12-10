export type ProjectVisual = "banking" | "crm" | "landing" | "blog";

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  period: string;
  role: string;
  description: string;
  contribution: string;
  outcome: string;
  imageAlt: string;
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
    period: "01/2026 – 05/2026",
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
    contribution: "I connected Tasken to BIDV for payroll, transfers and transaction history. I also tuned the SQL queries and APIs behind those workflows.",
    outcome: "≈20–30% lower response time after optimization",
    imageAlt: "Payroll batch total and its two recipients",
    visual: "banking",
    private: true,
    confidentialityNote:
      "Source code unavailable due to confidentiality.",
  },
  {
    slug: "crm-sales-management",
    index: "02",
    title: "CRM Sales Management",
    period: "08/2025 – 12/2025",
    category: "Sales operations",
    role: "Full-stack Developer",
    description:
      "Built CRM modules at Opus Solution so sales teams could assign leads, track deals and report on their pipeline.",
    stack: ["ASP.NET Core", "Entity Framework Core", "SQL Server", "ReactJS", "Ant Design"],
    highlights: [
      "Implemented lead assignment, status changes and lead-to-deal conversion through REST APIs.",
      "Connected React views to server-side filtering, sorting and pagination.",
      "Built reporting queries and protected sales updates with roles and transactions.",
    ],
    contribution: "I built lead assignment, lead-to-deal conversion and sales reporting, from the API logic to the React views used by the sales team.",
    outcome: "Assign lead　→　Track deal　→　Report",
    imageAlt: "Three-stage CRM sales board",
    visual: "crm",
  },
  {
    slug: "tasken-landing-pages",
    index: "03",
    period: "04/2025 – 06/2025",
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
    contribution: "I translated UI designs into landing pages and adapted navigation, spacing and content placement for different screen sizes.",
    outcome: "One layout system for desktop, tablet and mobile",
    imageAlt: "The same landing page on laptop and phone",
    visual: "landing",
  },
  {
    slug: "blog-management-platform",
    index: "04",
    title: "Blog Management Platform",
    period: "01/2025 – 05/2025",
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
    contribution: "I built the post editor and CRUD APIs, checked permissions by role and optimized database queries with LINQ.",
    outcome: "Content editing with role-based access",
    imageAlt: "Post editor showing draft status and editorial access",
    visual: "blog",
  },
];

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);
