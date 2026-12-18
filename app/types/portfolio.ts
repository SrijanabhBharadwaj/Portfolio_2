// types/portfolio.ts
// TypeScript interfaces for all portfolio content
// This provides type safety when editing data files - TypeScript will warn you if you miss required fields

// Personal info used in Hero, About, Contact, Footer
export interface PersonalInfo {
  name: string;
  title: string;           // "ML Engineer • AI Researcher • Full-Stack Developer"
  subtitle: string;        // Short tagline
  bio: string;             // Longer bio for About section
  location: string;        // "Guwahati, Assam"
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  twitter?: string;
  resumeUrl: string;
  rotatingTitles: string[];  // For Hero rotating text
  stats: StatItem[];       // Hero stats cards
}

export interface StatItem {
  label: string;
  value: string;
}

// Skills shown in About section
export interface Skill {
  name: string;
  icon: string;           // Lucide icon name (e.g., "Brain", "Code")
  color: string;          // Tailwind gradient class (e.g., "from-blue-400 to-cyan-400")
  category: SkillCategory;
}

export type SkillCategory = "AI/ML" | "Web" | "Research" | "Engineering" | "Creative";

// Projects data
export interface Project {
  id: string;             // Unique identifier
  title: string;
  description: string;
  tech: string[];         // Technology tags
  highlights: string[];   // Key achievements
  category: ProjectCategory;
  icon: string;           // Lucide icon name
  color: string;          // Tailwind gradient class
  github?: string;
  demo?: string;
  featured?: boolean;
}

export type ProjectCategory =
  | "AI/ML Research"
  | "Medical AI"
  | "Research"
  | "Full-Stack"
  | "Robotics"
  | "Embedded"
  | "Engineering"
  | "Design";

// Experience timeline
export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: ExperienceType;
  location: string;
  description?: string;   // Optional detailed description
}

export type ExperienceType = "research" | "engineering" | "leadership" | "education";

// Education timeline
export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  type: EducationType;
  details: string;
}

export type EducationType = "degree" | "school" | "creative";

// Achievements grid (Education section bottom)
export interface Achievement {
  label: string;
  value: string;
  icon: string;
  color: string;
  note: string;
}

// Contact links
export interface ContactLink {
  label: string;
  href: string;
  icon: string;
  color: string;
  description: string;
  external?: boolean;
}

// Main portfolio data export (convenience type for importing everything)
export interface PortfolioData {
  personal: PersonalInfo;
  skills: Skill[];
  projects: Project[];
  experience: ExperienceItem[];
  education: EducationItem[];
  achievements: Achievement[];
  contactLinks: ContactLink[];
}