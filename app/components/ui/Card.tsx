// components/ui/Card.tsx
// Reusable card component with consistent styling and hover effects
// Replaces duplicated card styles across about, projects, experience, education, contact

import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;        // Enable hover effects (default: true)
  padding?: "sm" | "md" | "lg";  // Padding size (default: "md")
}

export function Card({ children, className, hover = true, padding = "md" }: CardProps) {
  const paddingClasses = {
    sm: "p-4",
    md: "p-5",
    lg: "p-6",
  };

  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/5",
        paddingClasses[padding],
        hover && "transition-all hover:border-cyan-400/30 hover:bg-white/10",
        className
      )}
    >
      {children}
    </div>
  );
}