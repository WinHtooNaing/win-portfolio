"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { prefersReducedMotion } from "../../../lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type ParallaxMediaProps = {
  children: React.ReactNode;
  /** Extra class for the outer wrapper (e.g. positioning). */
  className?: string;
  /** How far the media drifts, in percent of its own height. */
  distance?: number;
};

/**
 * Media that drifts vertically inside its frame while scrolling,
 * giving project screenshots a subtle depth effect.
 */
export function ParallaxMedia({
  children,
  className,
  distance = 6,
}: ParallaxMediaProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const frame = frameRef.current;
      if (!frame || prefersReducedMotion()) return;

      const inner = frame.querySelector(".parallax-media__inner");
      if (!inner) return;

      gsap.fromTo(
        inner,
        { yPercent: -distance },
        {
          yPercent: distance,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        },
      );
    },
    { dependencies: [distance] },
  );

  return (
    <div ref={frameRef} className={`parallax-media ${className ?? ""}`.trim()}>
      <div className="parallax-media__inner">{children}</div>
    </div>
  );
}
