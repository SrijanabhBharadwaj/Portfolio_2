export type ResearchPublication = {
  readonly id: string;
  readonly title: string;
  readonly venue: string;
  readonly summary: string;
  readonly tags: readonly string[];
};

export const research: readonly ResearchPublication[] = [
  {
    id: "cardiac-monitoring",
    title: "Multimodal Cardiac Health Monitoring",
    venue: "RIC 2025 · Springer",
    summary:
      "Multimodal cardiac health monitoring research presented at RIC 2025, IIT Guwahati and published with Springer.",
    tags: ["Multimodal ML"],
  },
];
