"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  HelpCircle,
  FileCheck,
  Calendar,
  Code2,
  Search,
  Send,
  MessageSquare,
} from "lucide-react";
import { Container } from "@/components/Container";
import { PROCESS_CONTENT } from "@/constants";

// Dynamic Lucide Icon Mapper
const IconMap: { [key: string]: React.ComponentType<{ className?: string; size?: number }> } = {
  HelpCircle,
  FileCheck,
  Calendar,
  Code2,
  SearchCode: Search,
  Send,
  MessageCircle: MessageSquare,
};

export const Process: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const pastelColors = [
    "bg-pastel-cyan border-pastel-cyan text-primary-navy shadow-pastel-cyan/20",
    "bg-pastel-blue border-pastel-blue text-primary-navy shadow-pastel-blue/20",
    "bg-pastel-teal border-pastel-teal text-primary-navy shadow-pastel-teal/20",
    "bg-pastel-green border-pastel-green text-primary-navy shadow-pastel-green/20",
  ];

  return (
    <section id="process" className="relative py-24 sm:py-32 bg-slate-50 border-b border-slate-200 overflow-hidden">
      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="inline-block px-3 py-1 rounded bg-white border border-slate-200 text-primary-navy font-bold tracking-widest text-xs uppercase mb-4 shadow-sm">
            Our Methodology
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-primary-navy mb-6 leading-tight">
            The Consultancy Roadmap
          </h2>
          <p className="text-base text-text-secondary leading-relaxed font-medium">
            We follow a structured, scientific development and writing lifecycle to ensure error-free modeling and publication-grade outcomes.
          </p>
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative max-w-5xl mx-auto">
          {/* Central Vertical Line (Desktop) */}
          <div className="absolute left-8 lg:left-1/2 top-4 bottom-4 w-1 bg-slate-200 -translate-x-1/2 rounded-full pointer-events-none z-0" />
          
          {/* Animated Fill Line (Desktop) */}
          <motion.div
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute left-8 lg:left-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-primary-navy-light via-pastel-teal to-primary-navy -translate-x-1/2 rounded-full pointer-events-none z-0"
          />

          {/* Timeline steps */}
          <div className="space-y-16">
            {PROCESS_CONTENT.map((step, idx) => {
              const StepIcon = IconMap[step.iconName] || HelpCircle;
              const isEven = idx % 2 === 0;
              const colorConfig = pastelColors[idx % pastelColors.length];

              return (
                <div
                  key={idx}
                  className="flex flex-col lg:flex-row relative items-start lg:items-center z-10"
                >
                  {/* Step Bubble Circle */}
                  <div className={`absolute left-8 lg:left-1/2 top-8 lg:top-1/2 w-12 h-12 rounded-full border-[4px] border-white flex items-center justify-center -translate-x-1/2 -translate-y-1/2 z-20 shadow-xl transition-transform duration-500 hover:scale-110 ${colorConfig}`}>
                    <span className="text-sm font-black">
                      {step.step}
                    </span>
                  </div>

                  {/* Left Column */}
                  <div className="w-full lg:w-1/2 lg:pr-16 pl-16 lg:pl-0 text-left lg:text-right flex justify-end order-2 lg:order-1">
                    {isEven ? (
                      <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ type: "spring", duration: 0.6 }}
                        className="w-full"
                      >
                        <div className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-6 transition-all duration-300 shadow-md hover:shadow-lg text-left lg:text-right group">
                          <div className="flex gap-5 items-start lg:flex-row-reverse text-left lg:text-right">
                            <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 text-primary-navy group-hover:scale-110 transition-transform duration-300">
                              <StepIcon size={24} />
                            </div>
                            <div className="flex-1 space-y-2">
                              <h3 className="text-lg font-extrabold text-primary-navy tracking-wide">
                                {step.title}
                              </h3>
                              <p className="text-sm text-text-secondary leading-relaxed font-medium">
                                {step.desc}
                              </p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="hidden lg:block w-full" />
                    )}
                  </div>

                  <div className="hidden lg:block lg:w-0" />

                  {/* Right Column */}
                  <div className="w-full lg:w-1/2 lg:pl-16 pl-16 text-left flex justify-start order-3 mt-8 lg:mt-0">
                    {!isEven ? (
                      <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ type: "spring", duration: 0.6 }}
                        className="w-full"
                      >
                        <div className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-6 transition-all duration-300 shadow-md hover:shadow-lg text-left group">
                          <div className="flex gap-5 items-start text-left">
                            <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 text-primary-navy group-hover:scale-110 transition-transform duration-300">
                              <StepIcon size={24} />
                            </div>
                            <div className="flex-1 space-y-2">
                              <h3 className="text-lg font-extrabold text-primary-navy tracking-wide">
                                {step.title}
                              </h3>
                              <p className="text-sm text-text-secondary leading-relaxed font-medium">
                                {step.desc}
                              </p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="hidden lg:block w-full" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};
export default Process;
