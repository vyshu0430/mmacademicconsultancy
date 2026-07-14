"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check } from "lucide-react";
import { Container } from "@/components/Container";
import { WHY_CHOOSE_US_CONTENT } from "@/constants";
import { fadeIn, staggerContainer } from "@/animations";

// Reusable Animated Counter component
const AnimatedCounter: React.FC<{ target: number; suffix?: string; title: string, colorClass: string }> = ({
  target,
  suffix = "",
  title,
  colorClass,
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = target;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <div ref={ref} className={`text-center p-6 ${colorClass} rounded-2xl shadow-sm border border-white/60 relative overflow-hidden group`}>
      <div className="absolute -right-4 -bottom-4 text-[80px] font-black text-white/40 pointer-events-none group-hover:scale-110 transition-transform duration-500">
        {suffix === "%" ? "%" : "+"}
      </div>
      <div className="relative z-10 text-3xl sm:text-4xl font-extrabold text-primary-navy mb-2 tracking-tight">
        {count}
        {suffix}
      </div>
      <div className="relative z-10 text-xs font-bold text-primary-navy/80 uppercase tracking-widest">
        {title}
      </div>
    </div>
  );
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-choose-us" className="relative py-24 sm:py-32 bg-white border-b border-slate-200 overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Title & Animated Counters */}
          <div className="lg:col-span-5 space-y-10 text-left">
            <div>
              <span className="inline-block px-3 py-1 rounded bg-slate-100 text-primary-navy font-bold tracking-widest text-xs uppercase mb-4">
                Why Partner With Us
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-primary-navy mb-6 leading-tight">
                Rigorous Quality Standards.
              </h2>
              <p className="text-base text-text-secondary leading-relaxed font-medium">
                We maintain rigorous standards of excellence in writing, computation, and programming validation, helping you secure target publications with absolute ease.
              </p>
            </div>

            {/* Counters Grid */}
            <div className="grid grid-cols-2 gap-4">
              <AnimatedCounter target={10} suffix="+" title="Years Exp" colorClass="bg-pastel-cyan" />
              <AnimatedCounter target={100} suffix="%" title="Originality" colorClass="bg-pastel-blue" />
              <AnimatedCounter target={98} suffix="%" title="Success Ratio" colorClass="bg-pastel-teal" />
              <AnimatedCounter target={2400} suffix="+" title="Scholars" colorClass="bg-pastel-green" />
            </div>
          </div>

          {/* Right Column: Features Grid */}
          <div className="lg:col-span-7">
            <motion.div
              variants={staggerContainer(0.08, 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {WHY_CHOOSE_US_CONTENT.map((feature, idx) => (
                <motion.div key={idx} variants={fadeIn("up", 0.45)}>
                  <div
                    className="h-full bg-slate-50 border border-slate-100 hover:border-pastel-blue rounded-2xl flex gap-4 p-6 transition-all duration-300 shadow-sm"
                  >
                    {/* Check icon badge */}
                    <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center flex-shrink-0 mt-0.5 text-primary-navy">
                      <Check size={18} />
                    </div>
                    <div className="text-left space-y-2">
                      <h4 className="text-base font-extrabold text-primary-navy tracking-wide">
                        {feature.title}
                      </h4>
                      <p className="text-sm text-text-secondary leading-relaxed font-medium">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </Container>
    </section>
  );
};
export default WhyChooseUs;
