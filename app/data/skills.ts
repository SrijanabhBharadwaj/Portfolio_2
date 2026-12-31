// data/skills.ts
// Categorised tech stack for the portfolio

export type StackGroup = {
  label: string;
  items: string[];
};

export const stackGroups: StackGroup[] = [
  { label: "Languages", items: ["Python", "C/C++", "TypeScript"] },
  { label: "ML & Data", items: ["PyTorch", "TensorFlow", "ChromaDB"] },
  { label: "Web & Apps", items: ["React", "Flask", "Streamlit"] },
  { label: "Tools", items: ["Git", "Docker", "Figma"] },
];