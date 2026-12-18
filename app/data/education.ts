// data/education.ts
// All education entries and achievements displayed in the Education section
// Edit this file to add, remove, or modify education entries and achievements

import type { EducationItem, Achievement } from "@/types/portfolio";

export const education: EducationItem[] = [
  {
    id: "astu-btech",
    degree: "B.Tech in Computer Science & Engineering (AI & ML)",
    institution: "Assam Science and Technology University (ASTU)",
    location: "Guwahati, Assam, India",
    period: "Aug 2024 – May 2028 (Expected)",
    type: "degree",
    details: "Specialization in Artificial Intelligence and Machine Learning. Relevant coursework: Deep Learning, Computer Vision, NLP, Data Structures, Algorithms, Database Systems, Software Engineering.",
  },
  {
    id: "arps-hsc",
    degree: "Higher Secondary Certificate (Science Stream)",
    institution: "Assam Rifles Public School",
    location: "Assam, India",
    period: "2023",
    type: "school",
    details: "Physics, Chemistry, Mathematics, Computer Science.",
  },
  {
    id: "afas-fine-arts",
    degree: "Diploma in Fine Arts",
    institution: "Assam Fine Arts Society",
    location: "Assam, India",
    period: "2019",
    type: "creative",
    details: "Formal training in visual arts, color theory, composition, and creative expression. Applied to UI/UX design and 3D modeling work.",
  },
  {
    id: "bhatkhande-music",
    degree: "Visharad I in Hindustani Classical Music",
    institution: "Bhatkhande Music Institute",
    location: "India",
    period: "2018",
    type: "creative",
    details: "Classical music training including raga theory, taal systems, and performance practice. Develops discipline and creative thinking.",
  },
];

export const achievements: Achievement[] = [
  {
    label: "Research",
    value: "1 Publication",
    icon: "BookOpen",
    color: "from-emerald-400 to-teal-400",
    note: "Springer Nature, RIC IIT Guwahati",
  },
  {
    label: "Arts",
    value: "Diploma + Visharad I",
    icon: "Palette",
    color: "from-violet-400 to-purple-400",
    note: "Fine Arts & Classical Music",
  },
  {
    label: "Coursework",
    value: "Computer Science with Specialization in AI/ML",
    icon: "GraduationCap",
    color: "from-orange-400 to-red-400",
    note: "CV, NLP, DL, MERN, Systems",
  },
];

// Type configuration for education items (used for icons, colors, labels)
export const educationTypeConfig = {
  degree: { icon: "GraduationCap", color: "from-cyan-400 to-blue-400", label: "Degree" },
  school: { icon: "BookOpen", color: "from-emerald-400 to-teal-400", label: "School" },
  creative: { icon: "Palette", color: "from-violet-400 to-purple-400", label: "Creative Arts" },
} as const;