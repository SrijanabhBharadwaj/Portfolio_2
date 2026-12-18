// components/ui/Badge.tsx
// Reusable badge/chip component for tech tags, categories, highlights
// Replaces duplicated badge styles in projects, about, contact

import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "category" | "tech" | "highlight";
}

export function Badge({ children, className, variant = "default" }: BadgeProps) {
  const variantClasses = {
    default: "text-xs px-2 py-0.5 rounded-full border border-white/10 bg-white/5 text-slate-400",
    category: "px-2 py-0.5 rounded-full text-xs font-medium text-white",
    tech: "text-xs px-2 py-0.5 rounded-full border border-white/10 bg-white/5 text-slate-400",
    highlight: "text-xs flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-emerald-300",
  };

  return (
    <span className={cn(variantClasses[variant], className)}>
      {children}
    </span>
  );
}