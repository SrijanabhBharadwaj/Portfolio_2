// data/experience.ts
// Experience entries shown on the portfolio

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  detail: string;
};

export const experience: ExperienceItem[] = [
  {
    id: "littlebox",
    role: "Software Engineer Intern",
    company: "Littlebox India",
    period: "2026 — Present",
    location: "On-site",
    detail:
      "Building AI-powered web applications and internal tools, from RAG pipelines to production UIs.",
  },
  {
    id: "iit-bhu",
    role: "Research Academic Intern",
    company: "IIT (BHU), Varanasi",
    period: "Jun 2026 — Sep 2026",
    location: "Remote",
    detail:
      "Researched automated Mallampati classification with EfficientNet-B0, clinical metadata fusion, and Grad-CAM explainability.",
  },
  {
    id: "bserc",
    role: "Summer Intern",
    company: "BSERC / Indian Space Lab",
    period: "May 2026 — Aug 2026",
    location: "India",
    detail:
      "Contributed to space research initiatives and simulation-driven engineering analysis.",
  },
  {
    id: "astu-tp",
    role: "T&P Coordinator",
    company: "ASTU",
    period: "Feb 2026 — Present",
    location: "Guwahati, Assam",
    detail:
      "Coordinating training and placement activities and liaising between students and recruiters.",
  },
];