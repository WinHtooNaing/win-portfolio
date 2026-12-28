"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { prefersReducedMotion } from "../../../lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type CounterProps = {
  value: number;
  duration?: number;
  delay?: number;
};

/**
 * Counts up from zero the first time it scrolls into view.
 */
export function Counter({ value, duration = 1.8, delay = 0 }: CounterProps) {
  const numberRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const element = numberRef.current;
      if (!element) return;

      if (prefersReducedMotion()) {
        element.textContent = String(value);
        return;
      }

      const state = { current: 0 };
      element.textContent = "0";

      gsap.to(state, {
        current: value,
        duration,
        delay,
        ease: "power2.out",
        onUpdate: () => {
          element.textContent = String(Math.round(state.current));
        },
        onComplete: () => {
          element.textContent = String(value);
        },
        scrollTrigger: {
          trigger: element,
          start: "top 95%",
          once: true,
        },
      });
    },
    { dependencies: [value, duration, delay] },
  );

  return <span ref={numberRef}>{value}</span>;
}
