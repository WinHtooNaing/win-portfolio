"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile, skills } from "../site-data";
import { TypingTitle } from "./typing-title";
import { Counter } from "./motion/counter";
import { prefersReducedMotion } from "../../lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = heroRef.current;
      if (!section || prefersReducedMotion()) return;

      // Entrance choreography — plays once on load.
      const intro = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.1,
      });

      intro
        .from(".availability", { y: 16, autoAlpha: 0, duration: 0.7 })
        .from(
          ".hero-title__mask .hero-title__line--light",
          { yPercent: 135, duration: 1.1, ease: "power4.out" },
          "-=0.35",
        )
        .from(".hero-description", { y: 28, autoAlpha: 0, duration: 0.85 }, "-=0.7")
        .from(".hero-actions", { y: 24, autoAlpha: 0, duration: 0.75 }, "-=0.6")
        .from(".hero-meta", { y: 18, autoAlpha: 0, duration: 0.7 }, "-=0.55")
        .from(
          ".hero-orbit",
          { autoAlpha: 0, duration: 1.4, stagger: 0.15 },
          "-=1.1",
        )
        .from(
          ".hero-stat",
          { y: 34, autoAlpha: 0, duration: 0.8, stagger: 0.12 },
          "-=1.2",
        )
        .from(".hero-scroll", { y: 12, autoAlpha: 0, duration: 0.7 }, "-=0.5");

      // Looping bounce for the scroll cue arrow.
      gsap.to(".hero-scroll span", {
        y: 7,
        duration: 0.95,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: 1.6,
      });

      // Drift the hero content and orb away as the page scrolls past.
      gsap.to(".hero-copy", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      gsap.to(".hero-orb", {
        scale: 1.22,
        autoAlpha: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      gsap.to(".hero-aside", {
        yPercent: 16,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    },
    { scope: heroRef },
  );

  return (
    <section id="home" className="hero-section" ref={heroRef}>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-orb" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="availability">
            <span className="availability__dot" aria-hidden="true" />
            {profile.availability}
          </p>
          <TypingTitle />
          <p className="hero-description">{profile.heroDescription}</p>
          <div className="hero-actions">
            <a
              className="button-secondary"
              href="/cv.pdf"
              download="Win-Htoo-Naing-CV.pdf"
              data-magnetic
            >
              Hire me <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-meta">
            <span>{profile.location}</span>
            <span className="hero-meta__separator" aria-hidden="true" />
            <span>Building for the web</span>
          </div>
        </div>

        <aside className="hero-aside" aria-label="Portfolio overview">
          <div className="hero-orbit hero-orbit--outer" aria-hidden="true" />
          <div className="hero-orbit hero-orbit--inner" aria-hidden="true" />
          <div className="hero-stats">
            <div className="hero-stat">
              <p className="hero-stat__value">
                <Counter value={1} delay={0.9} />+
              </p>
              <p className="hero-stat__label">Years of Experience</p>
            </div>
            <div className="hero-stat">
              <p className="hero-stat__value">
                <Counter value={skills.length} delay={1.05} />+
              </p>
              <p className="hero-stat__label">Tools and technologies</p>
            </div>
            <div className="hero-stat">
              <p className="hero-stat__value">
                <Counter value={5} delay={1.2} />+
              </p>
              <p className="hero-stat__label">Completed Projects</p>
            </div>
          </div>
        </aside>
      </div>
      <a className="hero-scroll" href="#about">
        Scroll to explore <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
