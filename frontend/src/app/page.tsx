import dynamic from "next/dynamic";
import { Header } from "@/components/Header";
import { Hero } from "@/sections/Hero";
import { Container } from "@/components/Container";
import { COMPANY_NAME, CONTACT_INFO } from "@/constants";
import { Chatbot } from "@/components/Chatbot";
import { Footer } from "@/components/Footer";

// Lazy loading off-screen sections with code-splitting
const About = dynamic(() => import("@/sections/About"), {
  loading: () => <div className="py-24 text-center text-xs text-text-light/30">Loading About...</div>,
});
const Services = dynamic(() => import("@/sections/Services"), {
  loading: () => <div className="py-24 text-center text-xs text-text-light/30">Loading Services...</div>,
});
const Expertise = dynamic(() => import("@/sections/Expertise"), {
  loading: () => <div className="py-24 text-center text-xs text-text-light/30">Loading Expertise...</div>,
});
const WhyChooseUs = dynamic(() => import("@/sections/WhyChooseUs"), {
  loading: () => <div className="py-24 text-center text-xs text-text-light/30">Loading...</div>,
});
const Testimonials = dynamic(() => import("@/sections/Testimonials"), {
  loading: () => <div className="py-24 text-center text-xs text-text-light/30">Loading Testimonials...</div>,
});
const Faq = dynamic(() => import("@/sections/Faq"), {
  loading: () => <div className="py-24 text-center text-xs text-text-light/30">Loading FAQ...</div>,
});
const Contact = dynamic(() => import("@/sections/Contact"), {
  loading: () => <div className="py-24 text-center text-xs text-text-light/30">Loading Panel...</div>,
});

export default function Home() {
  // Schema.org structured metadata block (SEO friendly)
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": COMPANY_NAME,
    "url": "https://mmacademicconsultancy.com",
    "logo": "https://mmacademicconsultancy.com/logo.png",
    "description": "MM Academic Consultancy provides premium academic consultation, PhD assistance, research paper writing, M.Tech projects guidance, and publication support.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": CONTACT_INFO.address.split(",")[0],
      "addressLocality": "Bangalore",
      "addressRegion": "Karnataka",
      "postalCode": "560001",
      "addressCountry": "IN",
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": CONTACT_INFO.phone,
      "contactType": "customer support",
      "email": CONTACT_INFO.email,
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-text-primary selection:bg-accent-gold selection:text-primary-navy">
      {/* Schema.org Organization script */}
      <script
         type="application/ld+json"
         dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      {/* Sticky Header Navigation */}
      <Header />

      {/* Main Page Layout */}
      <main className="flex-grow">
        {/* Critical Hero Section (Static compilation/immediate rendering) */}
        <Hero />

        {/* Lazy Loaded Sections */}
        <About />
        <Services />
        <Expertise />
        <WhyChooseUs />
        <Testimonials />
        <Faq />
        <Contact />
      </main>

      {/* Floating Chatbot Assistant */}
      <Chatbot />

      {/* Footer */}
      <Footer />
    </div>
  );
}
