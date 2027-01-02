// data/projects.ts
// Selected engineering projects shown on the portfolio

export type Project = {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly note?: string;
  readonly tech: readonly string[];
  readonly source?: string;
  readonly live?: string;
};

export const projects: readonly Project[] = [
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
];
