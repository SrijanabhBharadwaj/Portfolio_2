// data/experience.ts
// Professional experience and community service shown in the portfolio

export type ExperienceItem = {
  readonly id: string;
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  readonly location: string;
  readonly detail?: string;
};

export type VolunteerItem = ExperienceItem;

export const experience: readonly ExperienceItem[] = [
  {
    id: "littlebox",
    role: "Software Engineer Intern",
    organization: "Littlebox India",
    period: "Dec 2026 – Present",
    location: "Guwahati, Assam, India",
  },
  {
    id: "astu-tp",
    role: "Training and Placement Student Coordinator",
    organization: "Assam Science and Technology University (ASTU)",
    period: "Feb 2026 – Present",
    location: "Assam, India",
    detail:
      "Coordinate placement drives, corporate outreach, and student welfare initiatives between university administration, recruiters, and students.",
  },
  {
    id: "iit-bhu",
    role: "Research Academic Intern",
    organization: "IIT (Banaras Hindu University), Varanasi",
    period: "Jun 2026 – Sep 2026",
    location: "Remote",
    detail:
      "Developed an AI-based automated multimodal Mallampati classification system using EfficientNet-B0 embeddings, clinical metadata, and Grad-CAM explainability in a Gradio interface; co-authored research documentation.",
  },
  {
    id: "bserc",
    role: "Summer Intern (Space Research)",
    organization: "Bharat Space Education Research Centre (BSERC) / Indian Space Lab",
    period: "May 2026 – Aug 2026",
    location: "India",
    detail:
      "Advanced drone technology, control system engineering, and space/earth sciences.",
  },
  {
    id: "iaeng",
    role: "Member",
    organization: "International Association of Engineers (IAENG)",
    period: "Jul 2025 – Present",
    location: "Hong Kong SAR (Remote)",
  },
  {
    id: "anukriti",
    role: "Student Coordinator",
    organization: "Anukriti ASTU (Arts and Culture Club)",
    period: "Nov 2024 – Mar 2026",
    location: "Guwahati, Assam, India (On-site)",
    detail:
      "Led cultural programming, event scheduling, and student council initiatives.",
  },
  {
    id: "astu-summer",
    role: "Summer Intern",
    organization: "Assam Science and Technology University (ASTU)",
    period: "Jun 2025 – Aug 2025",
    location: "Guwahati, Assam, India (Hybrid)",
    detail:
      "Analyzed operational bottlenecks and implemented structured workflow solutions.",
  },
];

export const volunteering: readonly VolunteerItem[] = [
  {
    id: "art-of-giving",
    role: "District Coordinator",
    organization: "Art of Giving",
    period: "May 2026 – Present",
    location: "India",
    detail:
      "District-level outreach, team coordination, and volunteer mobilization.",
  },
  {
    id: "nss",
    role: "Public Relations & Communications / Volunteer",
    organization: "NSS, ASTU Incampus Unit",
    period: "Sep 2024 – Present (PR: Oct 2025 – Present)",
    location: "Guwahati, Assam, India (On-site)",
    detail:
      "Official PR, Twitter communications, stakeholder outreach, and campus welfare drives.",
  },
  {
    id: "pehchaan",
    role: "Content Writer Intern",
    organization: "Pehchaan The Street School (Trust)",
    period: "May 2025 – Sep 2025",
    location: "Delhi, India (Remote)",
    detail: "Educational content for underserved communities.",
  },
];
