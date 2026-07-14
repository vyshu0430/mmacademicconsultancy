"use client";

import { useState, useEffect } from "react";

/**
 * Tracks which section is currently visible in the viewport using
 * IntersectionObserver. Returns the id of the section most in view.
 */
export const useActiveSection = (sectionIds: string[]): string => {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] ?? "");

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Map from element id → current intersection ratio
    const ratioMap = new Map<string, number>(sectionIds.map((id) => [id, 0]));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratioMap.set(entry.target.id, entry.intersectionRatio);
        });

        // Pick the section with the highest visible ratio
        let maxRatio = 0;
        let winner = activeSection;
        ratioMap.forEach((ratio, id) => {
          if (ratio > maxRatio) {
            maxRatio = ratio;
            winner = id;
          }
        });
        if (maxRatio > 0) setActiveSection(winner);
      },
      {
        // Fire when any pixel enters/leaves and at multiple thresholds
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
        // Shrink the root viewport slightly so the active link
        // switches before the section fully leaves
        rootMargin: "-10% 0px -50% 0px",
      }
    );

    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    els.forEach((el) => observer.observe(el));
    return () => els.forEach((el) => observer.unobserve(el));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionIds.join(",")]);

  return activeSection;
};

export default useActiveSection;
