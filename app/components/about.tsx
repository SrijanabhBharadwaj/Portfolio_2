"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Brain,
  Code,
  Server,
  Music,
  Palette,
  Award,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { skills } from "@/data/skills";
import { personal } from "@/data/personal";
import { Card, GradientIcon } from "@/components/ui";
import {
  fadeInUp,
  staggerAboutSkills,
  viewportOnce,
} from "@/lib/animations";

// Map icon name strings to actual Lucide components
const iconMap = {
  Sparkles,
  Brain,
  Code,
  Server,
  Music,
  Palette,
  Award,
  Users,
} as const;

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28 px-6">
      <div className="mx-auto max-w
      -4xl">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={viewportOnce}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-cyan-300 tracking-[0.1em] uppercase">
            About Me
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-white">
            Computer Science engineer building
            <span className="block text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text">
              AI systems & Software
            </span>
          </h2>
        </motion.div>

        {/* Bio */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={viewportOnce}
          className="prose prose-invert max-w-none text-slate-300 space-y-6 mb-12"
        >
          <p className="text-lg leading-relaxed">{personal.bio.split("\n\n")[0]}</p>
          <p className="leading-relaxed">{personal.bio.split("\n\n")[1]}</p>
          <p className="leading-relaxed">{personal.bio.split("\n\n")[2]}</p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={staggerAboutSkills}
          initial="initial"
          whileInView="animate"
          viewport={viewportOnce}
        >
          <h3 className="text-lg font-semibold text-white mb-6">Core Competencies</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill, i) => {
              const Icon = iconMap[skill.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
                >
                  <Card padding="md" hover>
                    <GradientIcon icon={Icon} gradient={skill.color} size={40} className="mb-3" />
                    <div>
                      <span className="text-sm font-medium text-white block">{skill.name}</span>
                      <span className="text-xs text-slate-500">{skill.category}</span>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

      </div>
    </section>
  );
}