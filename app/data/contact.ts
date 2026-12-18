// data/contact.ts
// All contact links displayed in the Contact section and Footer
// Edit this file to add, remove, or modify contact links

import type { ContactLink } from "@/types/portfolio";

export const contactLinks: ContactLink[] = [
  {
    label: "Email",
    href: "mailto:srijanabh09@gmail.com",
    icon: "Mail",
    color: "from-cyan-400 to-blue-400",
    description: "srijanabh09@gmail.com",
  },
  {
    label: "Phone",
    href: "tel:+919365081319",
    icon: "Phone",
    color: "from-emerald-400 to-teal-400",
    description: "+91-93650-81319",
  },
  {
    label: "GitHub",
    href: "https://github.com/SrijanabhBharadwaj",
    icon: "GitBranch",
    color: "from-slate-400 to-slate-600",
    external: true,
    description: "github.com/SrijanabhBharadwaj",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/SrijanabhBharadwaj",
    icon: "Link",
    color: "from-blue-500 to-blue-700",
    external: true,
    description: "linkedin.com/in/SrijanabhBharadwaj",
  },
  {
    label: "Location",
    href: "#",
    icon: "MapPin",
    color: "from-orange-400 to-red-400",
    description: "Guwahati, Assam, India",
  },
  {
    label: "Availability",
    href: "#",
    icon: "Clock",
    color: "from-violet-400 to-purple-400",
    description: "Open to ML/AI roles",
  },
];