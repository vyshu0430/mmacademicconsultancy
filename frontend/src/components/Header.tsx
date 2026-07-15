"use client";

import React, { useState } from "react";
import { Phone, Mail, Clock, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "./Container";
import { Button } from "./Button";
import { Logo } from "./Logo";
import { CONTACT_INFO, NAV_LINKS } from "@/constants";
import { useScroll } from "@/hooks/useScroll";
import { useActiveSection } from "@/hooks/useActiveSection";

// Derive section ids from the nav links (strip the leading "#")
const SECTION_IDS = NAV_LINKS.map((l) => l.href.replace("#", ""));

export const Header: React.FC = () => {
  const scrolled = useScroll(20);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.replace("#", "");
      const elem = document.getElementById(targetId);
      if (elem) {
        setMobileMenuOpen(false);
        // Small delay so menu closes immediately before scroll starts
        setTimeout(() => {
          const headerOffset = 80;
          const elementPosition = elem.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }, 10);
      } else {
        setMobileMenuOpen(false);
      }
    } else {
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Top Contact & Info Bar */}
      <div className="bg-neutral-light border-b border-slate-200 py-1.5 text-[10px] sm:text-xs text-text-secondary hidden md:block">
        <Container className="flex justify-between items-center max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Phone size={12} className="text-text-secondary" />
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                className="hover:text-primary-navy transition-colors font-medium"
              >
                {CONTACT_INFO.phone}
              </a>
            </span>
            <span className="flex items-center gap-1.5">
              <Mail size={12} className="text-text-secondary" />
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="hover:text-primary-navy transition-colors font-medium"
              >
                {CONTACT_INFO.email}
              </a>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium">
              <Clock size={12} className="text-text-secondary" />
              {CONTACT_INFO.workingHours}
            </span>
          </div>
        </Container>
      </div>

      {/* Main Sticky Navigation */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md py-3 shadow-sm border-b border-slate-200"
            : "bg-white py-4 border-b border-slate-100"
        }`}
      >
        <Container className="flex items-center justify-between max-w-7xl mx-auto px-4">
          {/* Logo */}
          <a href="#home" className="flex shrink-0 transform scale-90 sm:scale-100 origin-left hover:opacity-90 transition-opacity">
            <Logo />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6 2xl:gap-8 ml-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.replace("#", "");
              // Check if home is active explicitly or if we are at the top
              const isActive = activeSection === sectionId || (sectionId === "home" && !scrolled && !activeSection);
              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative text-[11px] font-bold uppercase tracking-wider py-1.5 transition-colors duration-200
                    after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:bg-accent-gold after:transition-all after:duration-300
                    ${
                      isActive
                        ? "text-primary-navy after:w-full"
                        : "text-text-secondary hover:text-primary-navy after:w-0 hover:after:w-full"
                    }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Action Button (Desktop) */}
          <div className="hidden lg:flex items-center ml-auto">
            <a href="#contact">
              <Button
                variant="primary"
                className="text-xs font-bold tracking-wider uppercase py-2.5 px-6 bg-primary-navy text-white hover:bg-primary-navy-dark rounded-md"
              >
                CONSULTATION
              </Button>
            </a>
          </div>

          {/* Hamburger Toggle (Mobile) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-primary-navy focus:outline-none cursor-pointer ml-auto lg:ml-4"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </Container>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden bg-white border-t border-slate-200 absolute top-full left-0 w-full overflow-hidden shadow-lg"
            >
              <Container className="py-6 flex flex-col gap-6 text-left px-4">
                <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
                  {NAV_LINKS.map((link) => {
                    const sectionId = link.href.replace("#", "");
                    const isActive = activeSection === sectionId || (sectionId === "home" && !scrolled && !activeSection);
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        aria-current={isActive ? "page" : undefined}
                        className={`text-xs font-extrabold uppercase tracking-wider py-2 border-b border-slate-100 transition-colors duration-200 ${
                          isActive
                            ? "text-primary-navy border-primary-navy/30"
                            : "text-text-secondary hover:text-primary-navy"
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </nav>

                <div className="flex flex-col gap-3 pt-2">
                  <a href="#contact" onClick={(e) => handleLinkClick(e, "#contact")}>
                    <Button
                      variant="primary"
                      className="w-full text-xs font-bold uppercase py-3 bg-primary-navy text-white rounded-md"
                    >
                      CONSULTATION
                    </Button>
                  </a>
                  <a href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}>
                    <Button
                      variant="outline"
                      className="w-full text-xs font-bold uppercase py-3 border-primary-navy text-primary-navy rounded-md"
                    >
                      Call Now
                    </Button>
                  </a>
                </div>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;

