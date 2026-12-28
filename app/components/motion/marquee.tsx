"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { prefersReducedMotion } from "../../../lib/utils";

gsap.registerPlugin(useGSAP);

type TechMarqueeProps = {
  items: string[];
  /** Seconds for one full loop. */
  duration?: number;
};

/**
 * Infinite horizontal strip driven by GSAP. Pauses on hover.
 */
export function TechMarquee({ items, duration = 34 }: TechMarqueeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const track = trackRef.current;
      if (!root || !track || prefersReducedMotion()) return;

      const tween = gsap.to(track, {
        xPercent: -50,
        duration,
        ease: "none",
        repeat: -1,
      });

      const pause = () => tween.pause();
      const resume = () => tween.resume();
      root.addEventListener("pointerenter", pause);
      root.addEventListener("pointerleave", resume);

      return () => {
        root.removeEventListener("pointerenter", pause);
        root.removeEventListener("pointerleave", resume);
      };
    },
    { dependencies: [duration, items.length] },
  );

  const group = (
    <div className="marquee__group" aria-hidden="true">
      {items.map((item, index) => (
        <span
          className={`marquee__item${index % 2 === 1 ? " marquee__item--ghost" : ""}`}
          key={item}
        >
          <span>{item}</span>
          <span className="marquee__star">✳</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee-band" ref={rootRef}>
      <div className="marquee" ref={trackRef}>
        {group}
        {group}
      </div>
      <p className="sr-only">Technologies I work with: {items.join(", ")}</p>
    </div>
  );
}
