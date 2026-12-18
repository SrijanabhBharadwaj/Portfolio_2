// components/ui/SectionHeader.tsx
// Reusable section header with label, title, and optional gradient text
// Replaces duplicated header pattern across hero, about, projects, experience, education, contact

interface SectionHeaderProps {
  label: string;          // Small uppercase label (e.g., "About Me", "Selected Work")
  title: string;          // Main title text
  gradientTitle?: string; // Optional gradient text on new line
}

export function SectionHeader({ label, title, gradientTitle }: SectionHeaderProps) {
  return (
    <div className="text-center mb-16">
      <span className="text-sm font-medium text-cyan-300 tracking-[0.1em] uppercase">
        {label}
      </span>
      <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-white">
        {title}
        {gradientTitle && (
          <span className="block text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text">
            {gradientTitle}
          </span>
        )}
      </h2>
    </div>
  );
}