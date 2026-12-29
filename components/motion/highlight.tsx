"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Surligneur qui se trace quand la phrase arrive à l’écran. */
export function Highlight({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -20% 0px", threshold: 0.6 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <mark ref={ref} className={on ? "on" : undefined}>
      {children}
    </mark>
  );
}
