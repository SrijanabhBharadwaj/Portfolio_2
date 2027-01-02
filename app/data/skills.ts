// data/skills.ts
// Categorised technical skills, competencies, and languages for the portfolio

export type StackGroup = {
  readonly label: string;
  readonly items: readonly string[];
};

export const stackGroups: readonly StackGroup[] = [
  {
    label: "Programming Languages",
    items: [
      "Python",
      "Java",
      "C",
      "C++",
      "JavaScript (ES6+)",
      "SQL",
      "HTML5",
      "CSS3",
    ],
  },
  {
    label: "AI & Machine Learning",
    items: [
      "Deep Learning",
      "Computer Vision",
      "PyTorch",
      "TensorFlow",
      "Scikit-Learn",
      "Vision Transformers (ViT)",
      "DenseNet121",
      "EfficientNet",
      "Explainable AI (XAI / Grad-CAM)",
      "Gradio",
    ],
  },
  {
    label: "Web Development & Databases",
    items: [
      "Full-Stack Development",
      "MERN Stack (MongoDB, Express.js, React.js, Node.js)",
      "Flask",
      "MySQL",
      "Cassandra",
      "UI/UX Design",
      "Web Accessibility",
      "SEO Fundamentals",
    ],
  },
  {
    label: "Engineering & Hardware",
    items: [
      "Advanced Drone Technology",
      "Control Systems Engineering",
      "PID Controller Tuning",
      "Autonomous Navigation",
      "Embedded Systems",
      "Arduino Uno",
      "CFD/FEA Simulation (SimScale)",
    ],
  },
  {
    label: "Design & Tools",
    items: [
      "Git",
      "Version Control",
      "MySQL Workbench",
      "Docker",
      "LaTeX",
      "3D Design (SketchUp)",
      "Graphic Design (Canva)",
      "Color Theory",
    ],
  },
  {
    label: "Core Competencies",
    items: [
      "Public Speaking & Presentation",
      "Training & Placement Coordination",
      "Team Leadership",
      "Volunteer Mobilization",
      "Stakeholder Communication",
      "Technical Documentation",
    ],
  },
  {
    label: "Languages",
    items: [
      "Fluent — English",
      "Fluent — Hindi",
      "Fluent — Assamese",
      "Fluent — Bengali",
      "Learning — German",
    ],
  },
];
