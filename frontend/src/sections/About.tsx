"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Target, Eye, Award, Users, Milestone, BookOpen } from "lucide-react";
import { Container } from "@/components/Container";
import { ABOUT_CONTENT } from "@/constants";
import { fadeIn, staggerContainer, scaleUp } from "@/animations";

export const About: React.FC = () => {
  const achievementIcons = [
    <Award key="research" className="text-primary-navy" size={24} />,
    <Users key="expert" className="text-primary-navy" size={24} />,
    <Milestone key="innovation" className="text-primary-navy" size={24} />,
    <ShieldCheck key="quality" className="text-primary-navy" size={24} />,
  ];

  const achievementColors = [
    "bg-pastel-cyan",
    "bg-pastel-blue",
    "bg-pastel-teal",
    "bg-pastel-green",
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-white border-b border-slate-200 overflow-hidden">
      <Container>
        <motion.div
          variants={staggerContainer(0.15, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
        >
          {/* Left Column: Image Panel */}
          <motion.div
            variants={fadeIn("right", 0.5)}
            className="lg:col-span-6 relative flex justify-center"
          >
            <div className="relative w-full aspect-[4/3] max-w-lg rounded-2xl overflow-hidden shadow-2xl">
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80')" }}
              ></div>
              {/* Floating Badge */}
              <div className="absolute top-6 left-6 sm:top-8 sm:left-8 glass-effect px-4 py-3 rounded-lg flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <BookOpen className="text-primary-navy" size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-text-primary uppercase tracking-widest leading-tight">Accredited</p>
                  <p className="text-sm font-extrabold text-primary-navy">EST. 2016</p>
                </div>
              </div>
            </div>
            {/* Decorative background blob */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-pastel-blue/40 rounded-full blur-3xl"></div>
          </motion.div>

          {/* Right Column: Text & Content Details */}
          <motion.div
            variants={fadeIn("left", 0.6)}
            className="lg:col-span-6 space-y-8 text-left"
          >
            <div>
              <span className="inline-block px-3 py-1 rounded bg-slate-100 text-primary-navy font-bold tracking-widest text-xs uppercase mb-4">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-primary-navy mb-6">
                {ABOUT_CONTENT.heading}
              </h2>
              <p className="text-base text-text-secondary leading-relaxed font-medium">
                {ABOUT_CONTENT.description}
              </p>
            </div>

            {/* Mission & Vision Rows */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6">
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm border border-slate-100">
                  <Target size={18} className="text-primary-navy" />
                </div>
                <h4 className="text-sm font-bold text-primary-navy uppercase tracking-wider mb-2">
                  Our Mission
                </h4>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {ABOUT_CONTENT.mission}
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm border border-slate-100">
                  <Eye size={18} className="text-primary-navy" />
                </div>
                <h4 className="text-sm font-bold text-primary-navy uppercase tracking-wider mb-2">
                  Our Vision
                </h4>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {ABOUT_CONTENT.vision}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Achievement Cards Grid */}
        <motion.div
          variants={staggerContainer(0.12, 0.15)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-24"
        >
          {ABOUT_CONTENT.achievements.map((achievement, idx) => (
            <motion.div key={idx} variants={fadeIn("up", 0.45)}>
              <div className={`h-full ${achievementColors[idx % 4]} rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300 shadow-sm border border-white/50`}>
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary-navy shadow-sm">
                      {achievementIcons[idx]}
                    </div>
                    <span className="text-4xl font-black text-primary-navy/10">{`0${idx + 1}`}</span>
                  </div>
                  <h3 className="text-base font-extrabold text-primary-navy mb-3 tracking-wide">
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-primary-navy/80 leading-relaxed font-medium">
                    {achievement.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};
export default About;
