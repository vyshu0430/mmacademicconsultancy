import React from "react";

interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  bgColor?: "navy" | "navy-dark" | "light" | "white" | "none";
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({
  children,
  id,
  className = "",
  bgColor = "none",
}) => {
  const bgStyles = {
    navy: "bg-primary-navy text-white",
    "navy-dark": "bg-primary-navy-dark text-white",
    light: "bg-neutral-light text-text-primary",
    white: "bg-white text-text-primary",
    none: "",
  };

  return (
    <section
      id={id}
      className={`py-16 sm:py-24 transition-colors duration-300 relative overflow-hidden ${bgStyles[bgColor]} ${className}`}
    >
      {children}
    </section>
  );
};
