"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { prefersReducedMotion } from "../../../lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type ScrubTextProps = {
  paragraphs: string[];
  className?: string;
};

/**
 * Words start dim and light up one by one as the block travels
 * through the viewport (fully scroll-linked).
 */
export function ScrubText({ paragraphs, className }: ScrubTextProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = rootRef.current;
      if (!element || prefersReducedMotion()) return;

      const words = element.querySelectorAll<HTMLElement>(".scrub-word");
      if (!words.length) return;

      gsap.set(words, { color: "rgba(158, 170, 170, 0.28)" });

      gsap.to(words, {
        color: "#e7efee",
        ease: "none",
        stagger: 0.3,
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          end: "bottom 58%",
          scrub: 0.6,
        },
      });
    },
    { dependencies: [paragraphs.length] },
  );

  return (
    <div ref={rootRef} className={className}>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>
          {paragraph.split(" ").map((word, index) => (
            <span className="scrub-word" key={`${word}-${index}`}>
              {word}{" "}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
