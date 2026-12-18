// components/ui/GradientIcon.tsx
// Reusable gradient icon component
// Replaces the repeated pattern of creating gradient backgrounds for icons

import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface GradientIconProps {
  icon: LucideIcon;
  gradient: string;       // Tailwind gradient class like "from-cyan-400 to-blue-400"
  size?: number;          // Size in pixels (default: 20)
  className?: string;     // Additional CSS classes
}

export function GradientIcon({ icon: Icon, gradient, size = 20, className }: GradientIconProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-xl",
        className
      )}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(to bottom right, ${gradient.replace("from-", "").replace(" to-", ", ")})`,
      } as React.CSSProperties}
    >
      <Icon className="h-full w-full text-white" />
    </div>
  );
}