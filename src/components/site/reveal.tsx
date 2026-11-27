"use client";

import { Slot } from "radix-ui";
import { useEffect, useRef } from "react";

/**
 * Fades + lifts its child into view the first time it scrolls into the
 * viewport (prototype `data-reveal`). Elements already on screen at mount are
 * left untouched, so there is no flash on first paint; respects reduced motion.
 */
export function Reveal({ children }: { children: React.ReactElement }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    const skip =
      !el ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      el.getBoundingClientRect().top <= window.innerHeight;
    if (skip) return undefined;

    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition =
      "opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1)";

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          el.style.opacity = "1";
          el.style.transform = "none";
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.style.opacity = "";
      el.style.transform = "";
    };
  }, []);

  return <Slot.Root ref={ref}>{children}</Slot.Root>;
}
