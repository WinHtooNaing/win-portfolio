"use client";

import { useEffect, useState } from "react";

const typedTitle = "Full-stack";

export function TypingTitle() {
  const [typedText, setTypedText] = useState(typedTitle);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let typingTimer: number | undefined;
    const startTimer = window.setTimeout(() => {
      let characterIndex = 0;
      setTypedText("");
      typingTimer = window.setInterval(() => {
        characterIndex += 1;
        setTypedText(typedTitle.slice(0, characterIndex));

        if (characterIndex === typedTitle.length) {
          window.clearInterval(typingTimer);
        }
      }, 110);
    }, 80);

    return () => {
      window.clearTimeout(startTimer);
      if (typingTimer !== undefined) window.clearInterval(typingTimer);
    };
  }, []);

  return (
    <h1 className="hero-title" aria-label="Full-stack developer">
      <span className="hero-title__line text-7xl">
        <span className="hero-title__typed" aria-hidden="true">
          {typedText}
        </span>
        <span className="hero-title__caret" aria-hidden="true" />
      </span>
      <span className="hero-title__mask" aria-hidden="true">
        <span className="hero-title__line hero-title__line--light text-8xl">
          Developer
        </span>
      </span>
    </h1>
  );
}
