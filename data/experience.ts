export type TimelineEntry = {
  type: "work" | "education" | "certificate";
  company: string;
  role: string;
  time: string;
  content: readonly string[];
};

export const experience: TimelineEntry[] = [
  {
    type: "work",
    company: "Opus Solution",
    role: "Full-stack Developer",
    time: "01/2026 — 05/2026",
    content: [
      "Integrated BIDV Digital Banking services into Tasken.",
      "Developed backend services for transaction history, payroll and 24/7 transfers.",
      "Ensured data accuracy, security and banking workflow compliance.",
      "Optimized SQL queries and APIs.",
      "Reduced response time by approximately 20–30%.",
    ],
  },
  {
    type: "work",
    company: "Opus Solution",
    role: "Full-stack Developer",
    time: "08/2025 — 12/2025",
    content: [
      "Implemented lead assignment, status changes and lead-to-deal conversion through REST APIs.",
      "Connected React views to server-side filtering, sorting and pagination.",
      "Built reporting queries and protected sales updates with roles and transactions.",
    ],
  },
  {
    type: "education",
    company: "Ton Duc Thang University",
    role: "Bachelor of Software Engineering",
    time: "10/2021 — 11/2025",
    content: [],
  },
  {
    type: "certificate",
    company: "Aptis ESOL",
    role: "English proficiency",
    time: "B1–B2",
    content: [],
  },
];
