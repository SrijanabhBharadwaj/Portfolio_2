// lib/animations.ts
// Centralized Framer Motion animation variants
// Preserves EXACT values from existing components - no changes to timing or behavior

// Using Record<string, unknown> to avoid strict Framer Motion type constraints
// These are used as inline animation objects in components

// Standard fade-in-up animation used in section headers and many components
// Used in: nav, hero, about, projects, experience, education, contact, footer
export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

// Fade-in from left - used in experience and education timeline items
export const fadeInLeft = {
  initial: { opacity: 0, x: -30 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.5, ease: "easeOut" },
};

// Scale-in animation - used in about skills and highlights grids
export const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.4, ease: "easeOut" },
};

// Nav link animation - used in nav.tsx
export const navLinkVariants = {
  initial: { opacity: 0, y: -10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

// Card hover effect - used in projects.tsx
export const cardHover = {
  whileHover: { y: -4 },
  transition: { duration: 0.2 },
};

// Viewport settings for scroll-triggered animations
// Used in: hero, about, projects, experience, education, contact, footer
export const viewportOnce = { once: true, margin: "-100px" };

// Stagger container variants for different sections
// Projects: staggerChildren: 0.07, delayChildren: 0.15
export const staggerProjects = {
  animate: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.15,
    },
  },
};

// Experience: staggerChildren: 0.06, delayChildren: 0.15
export const staggerExperience = {
  animate: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
};

// Education timeline: staggerChildren: 0.08, delayChildren: 0.15
export const staggerEducation = {
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

// About skills: staggerChildren: 0.05, delayChildren: 0.3
export const staggerAboutSkills = {
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.3,
    },
  },
};

// About highlights: staggerChildren: 0.05, delayChildren: 0.4
export const staggerAboutHighlights = {
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.4,
    },
  },
};

// Nav links: staggerChildren: 0.05, delayChildren: 0.1
export const staggerNavLinks = {
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

// Contact links: staggerChildren: 0.06, delayChildren: 0.15
export const staggerContactLinks = {
  animate: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
};

// Hero specific animations
export const heroContentVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "easeOut" },
};

export const heroPreviewVariants = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.7, ease: "easeOut", delay: 0.1 },
};

export const rotatingTitleVariants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -14 },
  transition: { duration: 0.35 },
};

// Nav bar entrance animation
export const navEntranceVariants = {
  initial: { y: -100 },
  animate: { y: 0 },
  transition: { duration: 0.5, ease: "easeOut" },
};

// Mobile menu animation
export const mobileMenuVariants = {
  initial: { height: 0, opacity: 0 },
  animate: { height: "auto", opacity: 1 },
  exit: { height: 0, opacity: 0 },
  transition: { duration: 0.3, ease: "easeInOut" },
};

// Footer animation
export const footerVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};