"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { prefersReducedMotion } from "../../../lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type TimelineLineProps = {
  className?: string;
  /** Selector for the element the draw is measured against (defaults to parent). */
  triggerSelector?: string;
};

/**
 * Vertical timeline rail that draws itself as you scroll, with a
 * glowing dot travelling along its tip.
 */
export function TimelineLine({
  className,
  triggerSelector,
}: TimelineLineProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const track = trackRef.current;
      const dot = dotRef.current;
      if (!root || !track || !dot || prefersReducedMotion()) return;

      const trigger =
        (triggerSelector
          ? document.querySelector(triggerSelector)
          : null) ?? root.parentElement;
      if (!trigger) return;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger,
          start: "top 74%",
          end: "bottom 78%",
          scrub: 0.5,
        },
      });

      timeline
        .fromTo(
          track,
          { scaleY: 0 },
          { scaleY: 1, ease: "none", duration: 1 },
          0,
        )
        .fromTo(
          dot,
          { top: "0%" },
          { top: "100%", ease: "none", duration: 1 },
          0,
        );
    },
    { dependencies: [triggerSelector] },
  );

  return (
    <div className={className} ref={rootRef} aria-hidden="true">
      <span className="experience-timeline__track" ref={trackRef} />
      <span className="experience-timeline__dot" ref={dotRef} />
    </div>
  );
}
