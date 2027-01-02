// data/research.ts
// Peer-reviewed research shown in the portfolio

export type ResearchPublication = {
  readonly id: string;
  readonly title: string;
  readonly year: string;
  readonly venue: string;
  readonly summary: string;
  readonly tags: readonly string[];
};

export const research: readonly ResearchPublication[] = [
  {
    id: "cardiac-monitoring",
    title:
      "Multimodal Signal Processing for Automatic Non-Invasive Cardiac Health Care Monitoring",
    year: "2025",
    venue:
      "Research & Industrial Conclave (RIC), IIT Guwahati — Springer Nature, 26",
    summary:
      "Research presented at the Research & Industrial Conclave (RIC) 2025, IIT Guwahati and published with Springer Nature.",
    tags: ["Multimodal ML"],
  },
];
