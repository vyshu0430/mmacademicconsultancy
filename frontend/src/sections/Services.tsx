"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  FileText,
  Cpu,
  BookOpen,
  Code,
  Sparkles,
  BarChart,
  Search,
  Brain,
  TrendingUp,
  Layers,
  Cloud,
  Shield,
  Globe,
  ArrowRight,
} from "lucide-react";
import { Container } from "@/components/Container";
import { SERVICES_CONTENT } from "@/constants";
import { fadeIn, staggerContainer } from "@/animations";

// Dynamic Lucide Icon Mapper
const IconMap: { [key: string]: React.ComponentType<{ className?: string; size?: number }> } = {
  GraduationCap,
  FileText,
  Cpu,
  BookOpen,
  Code,
  Sparkles,
  BarChart,
  Search,
  Brain,
  TrendingUp,
  Layers,
  Cloud,
  Shield,
  Globe,
};

export const Services: React.FC = () => {
  const pastelColors = [
    "bg-pastel-cyan text-primary-navy",
    "bg-pastel-blue text-primary-navy",
    "bg-pastel-teal text-primary-navy",
    "bg-pastel-green text-primary-navy",
  ];

  return (
    <section id="services" className="relative py-24 sm:py-32 bg-slate-50 border-b border-slate-200 overflow-hidden">
      <Container>
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 sm:mb-24">
          <span className="inline-block px-3 py-1 rounded bg-white border border-slate-200 text-primary-navy font-bold tracking-widest text-xs uppercase mb-4 shadow-sm">
            Our Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-primary-navy mb-6">
            Academic Consultancy Services
          </h2>
          <p className="text-base text-text-secondary leading-relaxed font-medium">
            We provide peerless consultation, publishing support, and complex technical programming implementation across various disciplines to ensure your research achieves publication-grade success.
          </p>
        </div>

        {/* Services Responsive Grid */}
        <motion.div
          variants={staggerContainer(0.08, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {SERVICES_CONTENT.map((service, idx) => {
            const ServiceIcon = IconMap[service.iconName] || BookOpen;
            const colorClass = pastelColors[idx % pastelColors.length];

            return (
              <motion.div key={idx} variants={fadeIn("up", 0.4)}>
                <div
                  className="h-full flex flex-col justify-between bg-white border border-slate-200 hover:border-transparent rounded-2xl p-8 relative transition-all duration-300 shadow-sm hover:shadow-xl text-left group overflow-hidden"
                >
                  {/* Large background watermark number */}
                  <div className="absolute -bottom-6 -right-2 text-[120px] font-black text-slate-50/80 pointer-events-none group-hover:scale-110 transition-transform duration-500 z-0">
                    {String(idx + 1).padStart(2, '0')}
                  </div>

                  <div className="space-y-6 relative z-10">
                    {/* Icon container */}
                    <div className={`w-14 h-14 rounded-2xl ${colorClass} flex items-center justify-center shadow-sm`}>
                      <ServiceIcon size={28} />
                    </div>

                    {/* Content */}
                    <div>
                      <h3 className="text-xl font-extrabold text-primary-navy mb-3 tracking-wide group-hover:text-primary-navy-light transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-text-secondary leading-relaxed font-medium">
                        {service.desc}
                      </p>
                    </div>
                  </div>

                  {/* Read More button */}
                  <div className="pt-8 mt-6 flex items-center gap-2 group/btn cursor-pointer relative z-10 w-fit">
                    <span className="text-sm font-bold text-primary-navy group-hover/btn:text-primary-navy-light transition-colors duration-300">
                      Explore Service
                    </span>
                    <ArrowRight
                      size={16}
                      className="text-primary-navy group-hover/btn:text-primary-navy-light transition-all duration-300 transform group-hover/btn:translate-x-1.5"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
};
export default Services;
