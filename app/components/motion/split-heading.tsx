"use client";

import { Fragment, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { prefersReducedMotion } from "../../../lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type SplitHeadingProps = {
  /** One string per rendered line. */
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  /** Indexes of lines that should use the muted accent color. */
  accentLines?: number[];
  delay?: number;
  /** Play on mount instead of on scroll (for above-the-fold content). */
  animateOnLoad?: boolean;
};

/**
 * Heading whose words rise out of overflow masks — either on scroll
 * or immediately on load.
 */
export function SplitHeading({
  lines,
  className,
  as = "h2",
  accentLines = [],
  delay = 0,
  animateOnLoad = false,
}: SplitHeadingProps) {
  const headingRef = useRef<HTMLElement>(null);
  const Tag = as as React.ElementType;

  useGSAP(
    () => {
      const element = headingRef.current;
      if (!element || prefersReducedMotion()) return;

      const words = element.querySelectorAll(".split-word");
      if (!words.length) return;

      gsap.from(words, {
        yPercent: 125,
        duration: 1,
        delay,
        stagger: 0.05,
        ease: "power4.out",
        ...(animateOnLoad
          ? {}
          : {
              scrollTrigger: {
                trigger: element,
                start: "top 86%",
                once: true,
              },
            }),
      });
    },
    { dependencies: [delay, animateOnLoad, lines.join("|")] },
  );

  return (
    <Tag ref={headingRef} className={className}>
      {lines.map((line, lineIndex) => (
        <span
          className={`split-line${
            accentLines.includes(lineIndex) ? " split-line--accent" : ""
          }`}
          key={`${line}-${lineIndex}`}
        >
          {line.split(" ").map((word, wordIndex) => (
            <Fragment key={`${word}-${wordIndex}`}>
              <span className="split-mask">
                <span className="split-word">{word}</span>
              </span>{" "}
            </Fragment>
          ))}
          {lineIndex < lines.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
