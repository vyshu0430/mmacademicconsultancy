"use client";

import React from "react";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { ArrowUp } from "lucide-react";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#050505] text-white pt-16 pb-8 border-t border-white/5 font-sans">
      <Container>
        {/* Top Grid Area */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          {/* Column 1: Logo & Tagline */}
          <div className="md:col-span-1 flex flex-col items-start">
            <Logo theme="dark" className="scale-90 origin-left mb-6" />
            <p className="text-sm text-slate-300 font-medium leading-relaxed pr-4">
              Elite advisory solutions for university publications, doctoral research, and AI product transformations.
            </p>
          </div>

          {/* Column 2: Offerings */}
          <div className="md:col-span-1 flex flex-col">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#3b82f6] mb-6">
              Offerings
            </h4>
            <ul className="flex flex-col gap-4 text-sm font-medium text-slate-300">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Our Work
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Industries
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="md:col-span-1 flex flex-col">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#3b82f6] mb-6">
              Company
            </h4>
            <ul className="flex flex-col gap-4 text-sm font-medium text-slate-300">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  Governance & Security
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Research & Innovation
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div className="md:col-span-1 flex flex-col">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#3b82f6] mb-6">
              Resources
            </h4>
            <ul className="flex flex-col gap-4 text-sm font-medium text-slate-300">
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  News & Media
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-medium text-slate-400">
          <div className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} MM Academic Consultancy. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="ml-2 hover:text-white transition-colors"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
};
