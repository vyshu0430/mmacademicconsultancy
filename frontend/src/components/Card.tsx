"use client";

import React from "react";
import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
  borderAccent?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  onClick,
  hoverEffect = true,
  borderAccent = false,
}) => {
  const cardStyle = `bg-primary-navy-light/40 backdrop-blur-md border border-white/10 rounded-lg p-6 transition-all duration-300 relative overflow-hidden text-left ${
    borderAccent ? "before:absolute before:top-0 before:left-0 before:w-full before:h-1 before:bg-accent-gold" : ""
  } ${onClick ? "cursor-pointer" : ""}`;

  if (!hoverEffect) {
    return (
      <div onClick={onClick} className={`${cardStyle} ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      onClick={onClick}
      whileHover={{ y: -8, borderColor: "rgba(212, 175, 55, 0.4)", boxShadow: "0 10px 30px -10px rgba(212, 175, 55, 0.15)" }}
      transition={{ duration: 0.3 }}
      className={`${cardStyle} ${className}`}
    >
      {children}
    </motion.div>
  );
};
