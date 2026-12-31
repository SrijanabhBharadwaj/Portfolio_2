// data/projects.ts
// Selected projects shown on the portfolio

export type Project = {
  id: string;
  title: string;
  description: string;
  note?: string;
  tech: string[];
  source?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    id: "fetchie",
    title: "Fetchie (Fetchie_rag)",
    note: "RAG · Document chat",
    description:
      "A retrieval-augmented document-chat system combining ChromaDB vector search with BM25 hybrid retrieval and Gemini for grounded answers.",
    tech: ["Streamlit", "ChromaDB", "BM25", "Gemini API"],
    source: "https://github.com/SrijanabhBharadwaj",
  },
  {
    id: "pneumonia-detection",
    title: "Explainable Pneumonia Detection",
    note: "Medical imaging · Explainable AI",
    description:
      "Chest X-ray classification with a fine-tuned DenseNet121 and Grad-CAM heatmaps for transparent, clinically interpretable predictions.",
    tech: ["DenseNet121", "Grad-CAM", "Flask", "React", "TypeScript"],
    source: "https://github.com/SrijanabhBharadwaj",
  },
  {
    id: "mallampati-classification",
    title: "AI-Based Automated Mallampati Classification",
    note: "IIT (BHU) · Research",
    description:
      "Multimodal airway assessment combining EfficientNet-B0 image embeddings with a clinical MLP and Grad-CAM explanations, built during research at IIT (BHU).",
    tech: ["EfficientNet-B0", "Clinical MLP", "Grad-CAM"],
    source: "https://github.com/SrijanabhBharadwaj",
  },
  {
    id: "cardiac-monitoring",
    title: "Multimodal Cardiac Health Monitoring",
    note: "RIC 2025 · Springer",
    description:
      "Multimodal cardiac health monitoring research presented at RIC 2025, IIT Guwahati and published with Springer.",
    tech: ["Multimodal ML", "Research"],
    source: "https://github.com/SrijanabhBharadwaj",
  },
];