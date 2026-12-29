"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

/** Entrée de l’accueil : les lignes du titre montent, puis la photo se pose. */
export function HeroMotion() {
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero h1 i", { yPercent: 105, duration: 0.9, ease: "power4.out", stagger: 0.12 });
      gsap.from(".polaroid", { y: -50, rotation: -6, opacity: 0, duration: 0.8, delay: 0.35, ease: "back.out(1.5)" });
    });
  });

  return null;
}
