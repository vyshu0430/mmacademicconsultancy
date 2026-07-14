"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Container } from "@/components/Container";
import { TESTIMONIALS_CONTENT } from "@/constants";

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideCount = TESTIMONIALS_CONTENT.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prevIndex) => (prevIndex + 1) % slideCount);
    }, 7000); // Slower interval for better reading

    return () => clearInterval(timer);
  }, [slideCount]);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prevIndex) => (prevIndex - 1 + slideCount) % slideCount);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prevIndex) => (prevIndex + 1) % slideCount);
  };

  const currentSlide = TESTIMONIALS_CONTENT[activeIndex];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
      },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
      },
    }),
  };

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 overflow-hidden flex flex-col justify-center min-h-[70vh]">
      {/* Full Width Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-fixed bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=2850&q=80')" }}
      >
        <div className="absolute inset-0 bg-primary-navy/85 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary-navy via-transparent to-primary-navy/50"></div>
      </div>

      <Container className="relative z-10 w-full flex-grow flex flex-col justify-center items-center">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 rounded bg-white/10 border border-white/20 text-pastel-cyan font-bold tracking-widest text-xs uppercase mb-4 backdrop-blur-sm">
            Endorsements
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-5">
            Scholarly Success Stories
          </h2>
          <p className="text-base text-slate-300 leading-relaxed font-medium">
            Read testimonials from university professors, PhD candidates, and postgraduates who have successfully published high-impact papers under our guidance.
          </p>
        </div>

        {/* Testimonials Carousel Wrapper */}
        <div className="relative w-full max-w-4xl mx-auto min-h-[400px] sm:min-h-[350px] flex items-center justify-center">
          
          {/* Controls - Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-[-10px] sm:left-[-50px] lg:left-[-80px] top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full border border-white/20 hover:border-pastel-cyan text-white/70 hover:text-white bg-white/5 backdrop-blur-md z-30 cursor-pointer shadow-lg transition-all"
            aria-label="Previous Review"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Slide Window */}
          <div className="w-full relative overflow-hidden px-4">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full flex justify-center py-4"
              >
                <div
                  className="w-full glass-effect p-8 sm:p-12 relative rounded-2xl flex flex-col items-center text-center max-w-3xl"
                >
                  <Quote className="absolute top-6 left-6 text-white/20 w-20 h-20 pointer-events-none" />

                  {/* 5-Star Ratings */}
                  <div className="flex gap-1.5 mb-8 z-10">
                    {[...Array(currentSlide.rating)].map((_, i) => (
                      <Star key={i} size={20} className="fill-amber-400 text-amber-400 drop-shadow-md" />
                    ))}
                  </div>

                  {/* Testimonial Quote Text */}
                  <p className="text-lg sm:text-xl text-primary-navy font-bold leading-relaxed mb-10 max-w-2xl z-10 relative">
                    &ldquo;{currentSlide.text}&rdquo;
                  </p>

                  {/* Reviewer Details */}
                  <div className="space-y-1.5 z-10 border-t border-primary-navy/10 pt-6 w-full max-w-[200px]">
                    <h4 className="text-base sm:text-lg font-black text-primary-navy tracking-wide">
                      {currentSlide.name}
                    </h4>
                    <p className="text-xs font-bold text-primary-navy-light uppercase tracking-wider">
                      {currentSlide.role}
                    </p>
                    <p className="text-[10px] text-text-secondary font-bold tracking-widest uppercase">
                      {currentSlide.institution}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls - Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-[-10px] sm:right-[-50px] lg:right-[-80px] top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full border border-white/20 hover:border-pastel-cyan text-white/70 hover:text-white bg-white/5 backdrop-blur-md z-30 cursor-pointer shadow-lg transition-all"
            aria-label="Next Review"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Carousel Slide Indicators */}
        <div className="flex justify-center gap-3 mt-12 z-20">
          {TESTIMONIALS_CONTENT.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > activeIndex ? 1 : -1);
                setActiveIndex(idx);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer shadow-sm ${
                idx === activeIndex ? "bg-pastel-cyan w-8" : "bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
export default Testimonials;
