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
import { Reveal } from "./motion/reveal";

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
  return (
    <Reveal className="skill-showcase" staggerChildren>
      {skillCategories.slice(1).map((category) => {
        const categorySkills = skillItems.filter(
          (skill) => skill.category === category,
        );

        return (
          <section
            className="skill-category"
            data-swarm-item
            key={category}
            aria-labelledby={`skill-category-${category.toLowerCase()}`}
          >
            <h3
              className="skill-category__title"
              data-swarm-item
              id={`skill-category-${category.toLowerCase()}`}
            >
              {category}
            </h3>
            <ul className="skill-category__list" data-swarm-item>
              {categorySkills.map((skill) => {
                const icon = skillIcons[skill.name];
                const iconColor =
                  icon.hex === "000000" ? "#f4f4f4" : `#${icon.hex}`;

                return (
                  <li className="skill-chip" data-swarm-item key={skill.name}>
                    <svg
                      className="skill-chip__icon"
                      data-swarm-item
                      viewBox="0 0 24 24"
                      fill={iconColor}
                      aria-hidden="true"
                    >
                      <path d={icon.path} />
                    </svg>
                    <span className="skill-chip__name" data-swarm-item>
                      {skill.name}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </Reveal>
  );
}
