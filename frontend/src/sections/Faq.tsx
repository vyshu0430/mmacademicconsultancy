"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { Container } from "@/components/Container";
import { FAQ_CONTENT } from "@/constants";
import { fadeIn } from "@/animations";

export const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_CONTENT.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <section id="faq" className="relative py-24 sm:py-32 bg-white border-b border-slate-200 overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Heading and Image */}
          <div className="lg:col-span-5 sticky top-32">
            <div className="mb-10 text-left">
              <span className="inline-block px-3 py-1 rounded bg-slate-100 text-primary-navy font-bold tracking-widest text-xs uppercase mb-4">
                Frequently Asked
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-primary-navy mb-6 leading-tight">
                Questions & Answers
              </h2>
              <p className="text-base text-text-secondary leading-relaxed font-medium">
                Have queries about our project timelines, editing support, or programming tools? Explore answers to commonly asked questions below.
              </p>
            </div>
            
            {/* Visual Element */}
            <motion.div
              variants={fadeIn("up", 0.5)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="hidden lg:block relative w-full aspect-square rounded-3xl overflow-hidden shadow-2xl"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1000&q=80')" }}
              ></div>
              <div className="absolute inset-0 bg-primary-navy/20 mix-blend-multiply"></div>
            </motion.div>
          </div>

          {/* Right Column: Accordions Stack */}
          <div className="lg:col-span-7 space-y-4">
            {FAQ_CONTENT.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-md hover:border-pastel-cyan/50"
                >
                  {/* Accordion Trigger Header */}
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left p-6 sm:px-8 flex justify-between items-center gap-4 focus:outline-none cursor-pointer group"
                    aria-expanded={isOpen}
                    aria-controls={`faq-content-${idx}`}
                    id={`faq-header-${idx}`}
                  >
                    <div className="flex gap-4 items-center">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm text-primary-navy">
                        <HelpCircle size={18} />
                      </div>
                      <h3 className="text-base font-extrabold text-primary-navy group-hover:text-primary-navy-light transition-colors duration-300">
                        {faq.question}
                      </h3>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center flex-shrink-0 text-primary-navy shadow-sm transition-all duration-300 group-hover:bg-primary-navy group-hover:text-white">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </button>

                  {/* Animated Accordion Panel */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-content-${idx}`}
                        role="region"
                        aria-labelledby={`faq-header-${idx}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                          transition: { height: { duration: 0.35, ease: "easeOut" }, opacity: { duration: 0.25 } },
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          transition: { height: { duration: 0.3, ease: "easeIn" }, opacity: { duration: 0.2 } },
                        }}
                        className="border-t border-slate-100 bg-white overflow-hidden"
                      >
                        <div className="p-6 sm:px-8 text-sm text-text-secondary leading-relaxed font-medium">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </Container>
    </section>
  );
};
export default Faq;
