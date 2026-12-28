"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  siDocker,
  siDotnet,
  siDrizzle,
  siExpress,
  siGithub,
  siGithubactions,
  siLaravel,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siSupabase,
  siVuedotjs,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import { skillCategories, skillItems } from "../site-data";
import { prefersReducedMotion } from "../../lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const skillIcons: Record<string, SimpleIcon> = {
  React: siReact,
  "Next.js": siNextdotjs,
  "Vue.js": siVuedotjs,
  "React Native": siReact,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  Laravel: siLaravel,
  "ASP.NET Core": siDotnet,
  MongoDB: siMongodb,
  MySQL: siMysql,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
  Prisma: siPrisma,
  "Drizzle ORM": siDrizzle,
  "Git & GitHub": siGithub,
  "CI/CD": siGithubactions,
  Docker: siDocker,
};

export function SkillShowcase() {
  const showcaseRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = showcaseRef.current;
      if (!root || prefersReducedMotion()) return;

      const categories = root.querySelectorAll<HTMLElement>(".skill-category");

      categories.forEach((category) => {
        const title = category.querySelector(".skill-category__title");
        const chips = category.querySelectorAll(".skill-chip");
        if (!title || !chips.length) return;

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: category,
            start: "top 86%",
            once: true,
          },
        });

        timeline
          .from(title, {
            x: -36,
            autoAlpha: 0,
            duration: 0.7,
            ease: "power3.out",
          })
          .from(
            chips,
            {
              y: 26,
              autoAlpha: 0,
              scale: 0.9,
              duration: 0.6,
              stagger: 0.05,
              ease: "power3.out",
            },
            "-=0.4",
          );
      });
    },
    { scope: showcaseRef },
  );

  return (
    <div className="skill-showcase" ref={showcaseRef}>
      {skillCategories.slice(1).map((category) => {
        const categorySkills = skillItems.filter(
          (skill) => skill.category === category,
        );

        return (
          <section
            className="skill-category"
            key={category}
            aria-labelledby={`skill-category-${category.toLowerCase()}`}
          >
            <h3
              className="skill-category__title"
              id={`skill-category-${category.toLowerCase()}`}
            >
              {category}
            </h3>
            <ul className="skill-category__list">
              {categorySkills.map((skill) => {
                const icon = skillIcons[skill.name];
                const iconColor =
                  icon.hex === "000000" ? "#f4f4f4" : `#${icon.hex}`;

                return (
                  <li className="skill-chip" key={skill.name}>
                    <svg
                      className="skill-chip__icon"
                      viewBox="0 0 24 24"
                      fill={iconColor}
                      aria-hidden="true"
                    >
                      <path d={icon.path} />
                    </svg>
                    <span className="skill-chip__name">{skill.name}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
