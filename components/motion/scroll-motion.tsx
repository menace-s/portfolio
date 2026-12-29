"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Petites apparitions au défilement, jouées une seule fois. */
export function ScrollMotion() {
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const reveal = (targets: string, trigger = targets) =>
        gsap.from(targets, {
          y: 36,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.1,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger, start: "top 88%", once: true },
        });

      reveal("#projets .title, #projets .sub", "#projets .title");
      // on anime la pile entière : chaque dossier a déjà son propre décalage
      reveal(".deck");
      reveal(".about h2");
      reveal(".about p");
      reveal(".skills > div", ".skills");
      reveal(".foot h2, .foot .actions", ".foot h2");
    });
  });

  return null;
}
