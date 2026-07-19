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
    time: "06/2025 — 01/2026",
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
    role: "Frontend Developer",
    time: "04/2025 — 06/2025",
    content: [
      "Developed responsive Tasken landing pages.",
      "Implemented UI based on design specifications.",
      "Supported desktop, tablet and mobile devices.",
      "Used Next.js and Tailwind CSS.",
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
    company: "CEFR, 2023",
    role: "Aptis ESOL English Certificate",
    time: "2023",
    content: [],
  },
];
