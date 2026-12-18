// data/skills.ts
// All skills displayed in the About section
// Edit this file to add, remove, or modify skills

import type { Skill } from "@/types/portfolio";

export const skills: Skill[] = [
  { name: "Python", icon: "Brain", color: "from-blue-400 to-cyan-400", category: "AI/ML" },
  { name: "PyTorch", icon: "Sparkles", color: "from-orange-400 to-red-400", category: "AI/ML" },
  { name: "TensorFlow", icon: "Brain", color: "from-yellow-400 to-orange-400", category: "AI/ML" },
  { name: "Computer Vision", icon: "Sparkles", color: "from-violet-400 to-purple-400", category: "AI/ML" },
  { name: "TypeScript", icon: "Code", color: "from-blue-500 to-cyan-500", category: "Web" },
  { name: "React / Next.js", icon: "Server", color: "from-emerald-400 to-teal-400", category: "Web" },
  { name: "MERN Stack", icon: "Server", color: "from-green-400 to-emerald-400", category: "Web" },
  { name: "Flask / FastAPI", icon: "Code", color: "from-sky-400 to-blue-400", category: "Web" },
  { name: "Explainable AI (Grad-CAM)", icon: "Sparkles", color: "from-pink-400 to-rose-400", category: "Research" },
  { name: "Vision Transformers", icon: "Brain", color: "from-indigo-400 to-purple-400", category: "Research" },
  { name: "Control Systems / Robotics", icon: "Award", color: "from-amber-400 to-orange-400", category: "Engineering" },
  { name: "Fine Arts & Design", icon: "Palette", color: "from-rose-400 to-pink-400", category: "Creative" },
];