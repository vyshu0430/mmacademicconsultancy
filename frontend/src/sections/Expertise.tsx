"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Cpu,
  Layers,
  Terminal,
  Coffee,
  BarChart,
  Cloud,
  Server,
  Shield,
  Radio,
  Link as LinkIcon,
  Code,
  Smartphone,
  Database,
  Wrench,
  Binary,
} from "lucide-react";
import { Container } from "@/components/Container";
import { EXPERTISE_CONTENT } from "@/constants";
import { fadeIn, staggerContainer } from "@/animations";

// Dynamic Icon mapper
const IconMap: { [key: string]: React.ComponentType<{ className?: string; size?: number }> } = {
  Brain,
  Cpu,
  Layers,
  Terminal,
  Coffee,
  BarChart,
  Cloud,
  Server,
  Shield,
  Radio,
  Link: LinkIcon,
  Code,
  Smartphone,
  Database,
  Wrench,
  Binary,
};

export const Expertise: React.FC = () => {
  return (
    <section id="expertise" className="relative py-24 sm:py-32 bg-primary-navy overflow-hidden">
      {/* Decorative subtle gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-navy-light/20 via-primary-navy to-primary-navy pointer-events-none"></div>
      
      <Container className="relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block px-3 py-1 rounded bg-white/10 border border-white/20 text-pastel-cyan font-bold tracking-widest text-xs uppercase mb-4 backdrop-blur-sm">
            Technical Proficiency
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-6">
            Our Technical Expertise
          </h2>
          <p className="text-base text-slate-300 leading-relaxed font-medium">
            We possess master-level command over advanced implementation stacks, software methodologies, and simulation frameworks, enabling scholars to construct mathematically sound and validated systems.
          </p>
        </div>

        {/* Expertise Grid */}
        <motion.div
          variants={staggerContainer(0.05, 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {EXPERTISE_CONTENT.map((tech, idx) => {
            const TechIcon = IconMap[tech.iconName] || Code;

            return (
              <motion.div
                key={idx}
                variants={fadeIn("up", 0.45)}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="bg-white/5 border border-white/10 backdrop-blur-md rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer group shadow-lg hover:border-pastel-cyan/50 hover:bg-white/10 transition-all duration-300"
              >
                {/* Icon Container */}
                <div
                  className="w-14 h-14 rounded-full bg-primary-navy border border-white/10 flex items-center justify-center mb-5 group-hover:shadow-[0_0_20px_rgba(168,235,227,0.4)] transition-all duration-300"
                >
                  <TechIcon
                    className="text-pastel-cyan group-hover:text-white transition-colors duration-300"
                    size={28}
                  />
                </div>

                {/* Tech Title */}
                <span className="text-[10px] font-bold uppercase tracking-widest text-pastel-cyan/70 mb-2">
                  {tech.category}
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-white tracking-wide">
                  {tech.name}
                </h3>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
};
export default Expertise;
