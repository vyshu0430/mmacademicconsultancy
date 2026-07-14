"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Hash, GraduationCap, Folder, Users, Smile, FileText } from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { HERO_CONTENT } from "@/constants";
import { fadeIn, staggerContainer, scaleUp } from "@/animations";

export const Hero: React.FC = () => {
  const statBgColors = [
    "bg-pastel-cyan",
    "bg-pastel-blue",
    "bg-pastel-teal",
    "bg-pastel-green",
  ];

  const statIcons = [
    <Folder key="projects" className="text-primary-navy" size={24} />,
    <Users key="experts" className="text-primary-navy" size={24} />,
    <Smile key="satisfaction" className="text-primary-navy" size={24} />,
    <FileText key="publications" className="text-primary-navy" size={24} />,
  ];

  return (
    <section id="home" className="relative flex flex-col justify-center min-h-[90vh] pb-12 lg:pb-32 pt-20">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2850&q=80')" }}
      >
        {/* Soft overlay to ensure text readability */}
        <div className="absolute inset-0 bg-white/85 sm:bg-white/75 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-light/95 via-neutral-light/80 to-neutral-light/30"></div>
      </div>

      <Container className="relative z-10 w-full flex-grow flex flex-col items-center justify-center pt-8 lg:pt-0">
        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full"
        >
          {/* Hero Left Content Column */}
          <div className="lg:col-span-7 text-left flex flex-col items-start pt-10">
            {/* Tagline Badge */}
            <motion.div
              variants={fadeIn("up", 0.5)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-slate-200/90 backdrop-blur-sm text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-6"
            >
              <Hash size={12} className="text-text-secondary" />
              Academic Research Partners
            </motion.div>

            {/* Core Heading */}
            <motion.h1
              variants={fadeIn("up", 0.6)}
              className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.15] mb-6 text-primary-navy"
            >
              Empowering Research.<br />
              Delivering Excellence.
            </motion.h1>

            {/* Core Subheading */}
            <motion.p
              variants={fadeIn("up", 0.7)}
              className="text-base sm:text-lg text-text-primary max-w-xl mb-10 leading-relaxed font-medium"
            >
              {HERO_CONTENT.subheading}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeIn("up", 0.8)}
              className="flex flex-wrap gap-4 w-full sm:w-auto"
            >
              <a href="#contact" className="w-full sm:w-auto">
                <Button variant="secondary" className="w-full sm:w-auto flex items-center gap-2 group bg-primary-navy text-white hover:bg-primary-navy-dark rounded-md px-6 py-3">
                  Get Started
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
              <a href="#services" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full sm:w-auto bg-white backdrop-blur-sm border-primary-navy text-primary-navy hover:bg-primary-navy hover:text-white rounded-md px-6 py-3">
                  Explore Services
                </Button>
              </a>
            </motion.div>
          </div>

          {/* Hero Right Graphic Column (Glass Card) */}
          <div className="lg:col-span-5 relative flex justify-center items-center mt-12 lg:mt-0">
            <motion.div
              variants={scaleUp(0.6)}
              className="relative w-full max-w-[420px] rounded-2xl glass-effect p-8 sm:p-10 flex flex-col items-start shadow-xl"
            >
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm mb-8 mx-auto lg:mx-0">
                <GraduationCap className="text-primary-navy" size={32} />
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-bold text-primary-navy mb-4">MM Academic Consultancy</h3>
                <p className="text-sm text-text-primary leading-relaxed font-medium mb-4">
                  Elite advisory solutions for university publications, doctoral research is:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-navy mt-1.5 flex-shrink-0"></span>
                    <span className="text-sm font-medium text-text-primary">Research Paper Writing, <span role="img" aria-label="pen">🖊️</span></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-navy mt-1.5 flex-shrink-0"></span>
                    <span className="text-sm font-medium text-text-primary">Research, AI & ML Guidance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-navy mt-1.5 flex-shrink-0"></span>
                    <span className="text-sm font-medium text-text-primary">Doctoral research planning, and complex mathematical verification.</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Container>

      {/* Statistics Pastel Cards (Flows naturally on mobile, Overlaps on desktop) */}
      <div className="relative lg:absolute lg:bottom-0 left-0 w-full lg:translate-y-1/2 z-20 px-4 mt-16 lg:mt-0">
        <Container>
          <motion.div
            variants={staggerContainer(0.08, 0.15)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {HERO_CONTENT.stats.map((stat, idx) => (
              <motion.div key={idx} variants={fadeIn("up", 0.4)}>
                <div className={`flex flex-col sm:flex-row items-center sm:items-start gap-4 ${statBgColors[idx]} rounded-2xl p-6 shadow-md border border-white/80 backdrop-blur-sm h-full`}>
                  <div className="flex-shrink-0 opacity-80">
                    {statIcons[idx]}
                  </div>
                  <div className="text-center sm:text-left">
                    <div className="text-2xl font-extrabold text-primary-navy tracking-tight leading-none mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm font-medium text-primary-navy/80 leading-tight">
                      {stat.label}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </div>
    </section>
  );
};
export default Hero;

