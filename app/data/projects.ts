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
  readonly featured: boolean;
};

export const projects: readonly Project[] = [
  {
    id: "virelia",
    title: "Virelia de' Maya - Hybrid ML Deepfake Detection System",
    note: "Deepfake detection · Full-stack XAI",
    description:
      "Dual-branch EfficientNet-B0 + ViT-B/16 architecture (99.50% validation accuracy, 0.998 AUC), Grad-CAM forensic heatmaps, full-stack Command Center dashboard with live GPU telemetry polling and MySQL active learning/auditing.",
    tech: ["PyTorch", "ViT", "Flask", "XAI", "MySQL", "JS"],
    featured: true,
  },
  {
    id: "pneumonia-detection",
    title: "Explainable Transfer Learning for Pneumonia Detection",
    note: "Medical imaging · Explainable AI",
    description:
      "Fine-tuned DenseNet121 vs. baseline CNNs on chest X-rays with Grad-CAM explainability in a full-stack Flask + React web app.",
    tech: ["Deep Learning", "DenseNet121", "Grad-CAM", "Flask", "React"],
    featured: true,
  },
  {
    id: "student-archive",
    title: "Student Archive System with AI",
    note: "AI · Classification · Database",
    description:
      "Intelligent archiving system to filter, search, and organize student records.",
    tech: ["AI", "Classification", "Database"],
    featured: true,
  },
  {
    id: "pid-navigation",
    title: "PID Controller Tuning and Autonomous Navigation",
    note: "Control systems · Robotics",
    description: "Stable, self-correcting robotic motion control.",
    tech: ["Control Systems", "Robotics"],
    featured: true,
  },
  {
    id: "fetchie",
    title: "Fetchie (Fetchie_rag)",
    note: "RAG · Document chat",
    description:
      "A retrieval-augmented document-chat system combining ChromaDB vector search with BM25 hybrid retrieval and Gemini for grounded answers.",
    tech: ["Streamlit", "ChromaDB", "BM25", "Gemini API"],
    source: "https://github.com/SrijanabhBharadwaj",
    featured: false,
  },
  {
    id: "traffic-light",
    title: "Three-Way Traffic Light Management System",
    note: "Arduino · Embedded systems",
    description:
      "Smart traffic simulation with LED signals, 7-segment countdown, and LCD messages.",
    tech: ["Arduino Uno", "Embedded Systems"],
    featured: false,
  },
  {
    id: "rocket-fin",
    title: "Structural and Aerodynamic Evaluation of a Rocket Fin",
    note: "CFD/FEA · Simulation",
    description:
      "Stress distribution and airflow analysis for design optimization.",
    tech: ["SimScale", "CFD/FEA Simulation"],
    featured: false,
  },
  {
    id: "desk-organiser",
    title: "Modular Desk Organiser Using SketchUp",
    note: "3D design · ASTU",
    description: "Modular programmer desk organizer in a virtual workspace.",
    tech: ["SketchUp", "3D Design"],
    featured: false,
  },
  {
    id: "heat-wave",
    title:
      "Heat Wave Response, Recovery, Future Challenges and Technology Support",
    note: "Research · Disaster management",
    description:
      "Technology-driven support strategies for climate resilience.",
    tech: ["Research", "Disaster Management"],
    featured: false,
  },
  {
    id: "mallampati-classification",
    title: "AI-Based Automated Mallampati Classification",
    note: "IIT (BHU) · Research",
    description:
      "Multimodal airway assessment combining EfficientNet-B0 image embeddings with a clinical MLP and Grad-CAM explanations, built during research at IIT (BHU).",
    tech: ["EfficientNet-B0", "Clinical MLP", "Grad-CAM"],
    source: "https://github.com/SrijanabhBharadwaj",
    featured: false,
  },
];

export const featuredProjects: readonly Project[] = projects.filter(
  (project) => project.featured
);

export const moreProjects: readonly Project[] = projects.filter(
  (project) => !project.featured
);
