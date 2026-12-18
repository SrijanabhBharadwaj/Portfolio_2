// data/projects.ts
// All projects displayed in the Projects section
// Edit this file to add, remove, or modify projects

import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    id: "virelia-deepfake",
    title: "Virelia de' Maya – Hybrid ML Deepfake Detection",
    description:
      "Dual-branch AI architecture combining EfficientNet-B0 and ViT-B/16 to detect high-fidelity synthetic media with 99.50% validation accuracy and 0.998 AUC.",
    tech: ["PyTorch", "ViT", "EfficientNet-B0", "Flask", "XAI", "MySQL", "JavaScript"],
    highlights: ["99.50% accuracy", "0.998 AUC", "Grad-CAM heatmaps", "Full-stack Command Center", "GPU telemetry", "Active learning DB"],
    category: "AI/ML Research",
    icon: "Brain",
    color: "from-cyan-400 to-blue-400",
    github: "https://github.com/SrijanabhBharadwaj",
  },
  {
    id: "pneumonia-detection",
    title: "Explainable Pneumonia Detection from Chest X-rays",
    description:
      "Medical imaging pipeline comparing baseline CNNs against fine-tuned DenseNet121 with Grad-CAM explainability for transparent clinical interpretation.",
    tech: ["Deep Learning", "DenseNet121", "Grad-CAM", "Flask", "React"],
    highlights: ["Medical imaging", "Explainable AI", "Clinical transparency", "Full-stack web app", "Pathology highlighting"],
    category: "Medical AI",
    icon: "Search",
    color: "from-emerald-400 to-teal-400",
    github: "https://github.com/SrijanabhBharadwaj",
  },
  {
    id: "mallampati-classification",
    title: "Multimodal Mallampati Classification (IIT BHU Research)",
    description:
      "AI-based automated multimodal Mallampati classification using EfficientNet-B0 embeddings, clinical metadata, and Grad-CAM explainability in Gradio interface.",
    tech: ["EfficientNet-B0", "Multimodal ML", "Grad-CAM", "Gradio", "Clinical Data"],
    highlights: ["IIT BHU research internship", "Multimodal fusion", "Explainable interface", "Clinical application", "Co-authored documentation"],
    category: "Research",
    icon: "Sparkles",
    color: "from-violet-400 to-purple-400",
    github: "https://github.com/SrijanabhBharadwaj",
  },
  {
    id: "student-archive",
    title: "Student Archive System with AI Classification",
    description:
      "Intelligent archiving system that filters, searches, and organizes student records using AI-based classification algorithms.",
    tech: ["AI Classification", "Database", "Search", "Filtering"],
    highlights: ["AI-powered organization", "Smart filtering", "Record management", "Intelligent search"],
    category: "Full-Stack",
    icon: "Database",
    color: "from-orange-400 to-red-400",
    github: "https://github.com/SrijanabhBharadwaj",
  },
  {
    id: "pid-controller",
    title: "PID Controller Tuning & Autonomous Navigation",
    description:
      "PID controller tuning and autonomous navigation algorithms for stable, self-correcting robotic motion control.",
    tech: ["Control Systems", "Robotics", "PID Tuning", "Autonomous Navigation"],
    highlights: ["Self-correcting motion", "Stable control", "Robotics algorithms", "Real-time tuning"],
    category: "Robotics",
    icon: "Zap",
    color: "from-amber-400 to-orange-400",
    github: "https://github.com/SrijanabhBharadwaj",
  },
  {
    id: "traffic-light",
    title: "Three-Way Traffic Light Management (Arduino)",
    description:
      "Smart traffic light simulation using Arduino Uno with LED signals, 7-segment countdown display, and LCD status messages.",
    tech: ["Arduino Uno", "Embedded Systems", "LED", "7-Segment", "LCD"],
    highlights: ["Hardware integration", "Real-time display", "Embedded programming", "Traffic simulation"],
    category: "Embedded",
    icon: "Box",
    color: "from-sky-400 to-blue-400",
    github: "https://github.com/SrijanabhBharadwaj",
  },
  {
    id: "rocket-fin",
    title: "Rocket Fin Structural & Aerodynamic Analysis (SimScale)",
    description:
      "CFD/FEA simulation of rocket fin analyzing stress distribution and airflow behavior for design optimization.",
    tech: ["SimScale", "CFD", "FEA", "Aerodynamics", "Structural Analysis"],
    highlights: ["Stress distribution", "Airflow analysis", "Design optimization", "Simulation-driven"],
    category: "Engineering",
    icon: "Wind",
    color: "from-indigo-400 to-purple-400",
    github: "https://github.com/SrijanabhBharadwaj",
  },
  {
    id: "desk-organizer",
    title: "Modular Desk Organizer (SketchUp 3D Design)",
    description:
      "Modular desk organizer for programmers designed in SketchUp, set within a realistic virtual workspace environment.",
    tech: ["SketchUp", "3D Design", "CAD", "Product Design"],
    highlights: ["Programmer-focused", "Modular design", "Virtual workspace", "3D modeling"],
    category: "Design",
    icon: "Box",
    color: "from-rose-400 to-pink-400",
    github: "https://github.com/SrijanabhBharadwaj",
  },
  {
    id: "heat-wave",
    title: "Heat Wave Response & Climate Resilience Research",
    description:
      "Studied heat wave response/recovery strategies, identifying future challenges and technology-driven support mechanisms for climate resilience.",
    tech: ["Research", "Disaster Management", "Climate Tech", "Policy Analysis"],
    highlights: ["Climate resilience", "Tech-driven support", "Future challenges", "Policy research"],
    category: "Research",
    icon: "Cloud",
    color: "from-slate-400 to-blue-400",
    github: "https://github.com/SrijanabhBharadwaj",
  },
];