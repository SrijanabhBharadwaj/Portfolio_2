"use client";

import { motion } from "framer-motion";
import { GitBranch, ExternalLink, Sparkles, ArrowRight, Brain, Search, Database, Zap, Box, Wind, Cloud, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "Virelia de' Maya – Hybrid ML Deepfake Detection",
    description:
      "Dual-branch AI architecture combining EfficientNet-B0 and ViT-B/16 to detect high-fidelity synthetic media with 99.50% validation accuracy and 0.998 AUC.",
    tech: ["PyTorch", "ViT", "EfficientNet-B0", "Flask", "XAI", "MySQL", "JavaScript"],
    highlights: ["99.50% accuracy", "0.998 AUC", "Grad-CAM heatmaps", "Full-stack Command Center", "GPU telemetry", "Active learning DB"],
    category: "AI/ML Research",
    icon: Brain,
    color: "from-cyan-400 to-blue-400",
    github: "https://github.com/SrijanabhBharadwaj",
    demo: null,
  },
  {
    title: "Explainable Pneumonia Detection from Chest X-rays",
    description:
      "Medical imaging pipeline comparing baseline CNNs against fine-tuned DenseNet121 with Grad-CAM explainability for transparent clinical interpretation.",
    tech: ["Deep Learning", "DenseNet121", "Grad-CAM", "Flask", "React"],
    highlights: ["Medical imaging", "Explainable AI", "Clinical transparency", "Full-stack web app", "Pathology highlighting"],
    category: "Medical AI",
    icon: Search,
    color: "from-emerald-400 to-teal-400",
    github: "https://github.com/SrijanabhBharadwaj",
    demo: null,
  },
  {
    title: "Multimodal Mallampati Classification (IIT BHU Research)",
    description:
      "AI-based automated multimodal Mallampati classification using EfficientNet-B0 embeddings, clinical metadata, and Grad-CAM explainability in Gradio interface.",
    tech: ["EfficientNet-B0", "Multimodal ML", "Grad-CAM", "Gradio", "Clinical Data"],
    highlights: ["IIT BHU research internship", "Multimodal fusion", "Explainable interface", "Clinical application", "Co-authored documentation"],
    category: "Research",
    icon: Sparkles,
    color: "from-violet-400 to-purple-400",
    github: "https://github.com/SrijanabhBharadwaj",
    demo: null,
  },
  {
    title: "Student Archive System with AI Classification",
    description:
      "Intelligent archiving system that filters, searches, and organizes student records using AI-based classification algorithms.",
    tech: ["AI Classification", "Database", "Search", "Filtering"],
    highlights: ["AI-powered organization", "Smart filtering", "Record management", "Intelligent search"],
    category: "Full-Stack",
    icon: Database,
    color: "from-orange-400 to-red-400",
    github: "https://github.com/SrijanabhBharadwaj",
    demo: null,
  },
  {
    title: "PID Controller Tuning & Autonomous Navigation",
    description:
      "PID controller tuning and autonomous navigation algorithms for stable, self-correcting robotic motion control.",
    tech: ["Control Systems", "Robotics", "PID Tuning", "Autonomous Navigation"],
    highlights: ["Self-correcting motion", "Stable control", "Robotics algorithms", "Real-time tuning"],
    category: "Robotics",
    icon: Zap,
    color: "from-amber-400 to-orange-400",
    github: "https://github.com/SrijanabhBharadwaj",
    demo: null,
  },
  {
    title: "Three-Way Traffic Light Management (Arduino)",
    description:
      "Smart traffic light simulation using Arduino Uno with LED signals, 7-segment countdown display, and LCD status messages.",
    tech: ["Arduino Uno", "Embedded Systems", "LED", "7-Segment", "LCD"],
    highlights: ["Hardware integration", "Real-time display", "Embedded programming", "Traffic simulation"],
    category: "Embedded",
    icon: Box,
    color: "from-sky-400 to-blue-400",
    github: "https://github.com/SrijanabhBharadwaj",
    demo: null,
  },
  {
    title: "Rocket Fin Structural & Aerodynamic Analysis (SimScale)",
    description:
      "CFD/FEA simulation of rocket fin analyzing stress distribution and airflow behavior for design optimization.",
    tech: ["SimScale", "CFD", "FEA", "Aerodynamics", "Structural Analysis"],
    highlights: ["Stress distribution", "Airflow analysis", "Design optimization", "Simulation-driven"],
    category: "Engineering",
    icon: Wind,
    color: "from-indigo-400 to-purple-400",
    github: "https://github.com/SrijanabhBharadwaj",
    demo: null,
  },
  {
    title: "Modular Desk Organizer (SketchUp 3D Design)",
    description:
      "Modular desk organizer for programmers designed in SketchUp, set within a realistic virtual workspace environment.",
    tech: ["SketchUp", "3D Design", "CAD", "Product Design"],
    highlights: ["Programmer-focused", "Modular design", "Virtual workspace", "3D modeling"],
    category: "Design",
    icon: Box,
    color: "from-rose-400 to-pink-400",
    github: "https://github.com/SrijanabhBharadwaj",
    demo: null,
  },
  {
    title: "Heat Wave Response & Climate Resilience Research",
    description:
      "Studied heat wave response/recovery strategies, identifying future challenges and technology-driven support mechanisms for climate resilience.",
    tech: ["Research", "Disaster Management", "Climate Tech", "Policy Analysis"],
    highlights: ["Climate resilience", "Tech-driven support", "Future challenges", "Policy research"],
    category: "Research",
    icon: Cloud,
    color: "from-slate-400 to-blue-400",
    github: "https://github.com/SrijanabhBharadwaj",
    demo: null,
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-28 px-6 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-cyan-300 tracking-[0.1em] uppercase">
            Selected Work
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-white">
            Projects I've built
            <span className="block text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text">
              across AI, research & engineering
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.07 }}
              whileHover={{ y: -4 }}
              className={cn(
                "relative rounded-2xl border border-white/10 bg-white/5 p-6",
                "transition-all hover:border-cyan-400/30 hover:bg-white/10 hover:shadow-[0_20px_40px_rgba(15,23,42,0.4)]"
              )}
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs mb-2">
                    <span
                      className="px-2 py-0.5 rounded-full text-xs font-medium text-white"
                      style={{ background: `linear-gradient(to right, ${project.color.replace("from-", "").replace(" to-", ", ")})` }}
                    >
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white truncate">{project.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-0.5 rounded-full border border-white/10 bg-white/5 text-slate-400"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="text-xs px-2 py-0.5 rounded-full border border-white/10 bg-white/5 text-slate-500">
                        +{project.tech.length - 5} more
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br" style={{ background: `linear-gradient(to bottom right, ${project.color.replace("from-", "").replace(" to-", ", ")})` }}>
                  <project.icon className="h-5 w-5 text-white" />
                </div>
              </div>

              <p className="mb-4 text-sm leading-relaxed text-slate-300">{project.description}</p>

              <div className="mb-4 flex flex-wrap gap-2">
                {project.highlights.slice(0, 4).map((h) => (
                  <span
                    key={h}
                    className="text-xs flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-emerald-300"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {h}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-cyan-300"
                >
                  <GitBranch className="h-4 w-4" />
                  Code
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Demo
                    <ArrowRight className="h-3 w-3" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}