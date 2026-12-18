// data/experience.ts
// All experience entries displayed in the Experience section
// Edit this file to add, remove, or modify experience entries

import type { ExperienceItem } from "@/types/portfolio";

export const experience: ExperienceItem[] = [
  {
    id: "littlebox-intern",
    role: "Software Developer Intern",
    company: "Littlebox India",
    period: "2026 – Present",
    type: "engineering",
    location: "On-site",
  },
  {
    id: "astu-tp-coordinator",
    role: "Training & Placement Student Coordinator",
    company: "Assam Science and Technology University (ASTU)",
    period: "Feb 2026 – Present",
    type: "leadership",
    location: "Guwahati, Assam, India",
  },
  {
    id: "iit-bhu-research",
    role: "Research Academic Intern",
    company: "Indian Institute of Technology (BHU), Varanasi",
    period: "Jun 2026 – Sep 2026",
    type: "research",
    location: "Remote",
  },
  {
    id: "bserc-space",
    role: "Summer Intern (Space Research)",
    company: "Bharat Space Education Research Centre (BSERC) / Indian Space Lab",
    period: "May 2026 – Aug 2026",
    type: "research",
    location: "India",
  },
  {
    id: "iaeng-member",
    role: "Member",
    company: "International Association of Engineers (IAENG)",
    period: "Jul 2025 – Present",
    type: "education",
    location: "Hong Kong SAR (Remote)",
  },
  {
    id: "anukriti-coordinator",
    role: "Student Coordinator, Arts & Culture",
    company: "Anukriti ASTU",
    period: "Nov 2024 – Mar 2026",
    type: "leadership",
    location: "Guwahati, Assam, India",
  },
  {
    id: "astu-summer-intern",
    role: "Summer Intern",
    company: "Assam Science and Technology University (ASTU)",
    period: "Jun 2025 – Aug 2025",
    type: "engineering",
    location: "Guwahati, Assam, India (Hybrid)",
  },
];

// Type configuration for experience items (used for icons, colors, labels)
// This replaces the duplicated typeConfig objects in components
export const experienceTypeConfig = {
  research: { icon: "FlaskConical", color: "from-violet-400 to-purple-400", label: "Research" },
  engineering: { icon: "Code", color: "from-cyan-400 to-blue-400", label: "Engineering" },
  leadership: { icon: "Users", color: "from-emerald-400 to-teal-400", label: "Leadership" },
  education: { icon: "Building", color: "from-amber-400 to-orange-400", label: "Professional" },
} as const;