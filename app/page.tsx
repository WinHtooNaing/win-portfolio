import Image from "next/image";

import {
  contactLinks,
  experience,
  profile,
  projects,
  services,
  skills,
} from "./site-data";
import { Hero } from "./components/hero";
import { SkillShowcase } from "./components/skill-showcase";
import { TechMarquee } from "./components/motion/marquee";
import { SplitHeading } from "./components/motion/split-heading";
import { ScrubText } from "./components/motion/scrub-text";
import { TimelineLine } from "./components/motion/timeline";
import { ParallaxMedia } from "./components/motion/parallax-media";
import { Reveal, ScrollParallax } from "./components/motion/reveal";

export default function Home() {
  return (
    <main>
      <Hero />
      <TechMarquee items={skills} />

      <section id="about" className="section-shell section-block">
        <Reveal className="section-heading">
          <p className="eyebrow">01 / About me</p>
        </Reveal>
        <Reveal className="about-content" staggerChildren>
          <div className="about-copy">
            <ScrubText paragraphs={profile.about} />
            <a
              className="text-link"
              href="/cv.pdf"
              download="Win-Htoo-Naing-CV.pdf"
            >
              Download my CV <span aria-hidden="true">↓</span>
            </a>
          </div>
          <Reveal className="service-list" staggerChildren>
            {services.map((service, index) => (
              <article className="service-item" key={service.title}>
                <p className="service-item__number">0{index + 1}</p>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </Reveal>
      </section>

      <section id="skills" className="section-block section-block--band">
        <div className="section-shell skills-section">
          <Reveal className="skills-section__heading">
            <h2 className="skills-section__title">
              <span aria-hidden="true">✳</span> My tech stack
            </h2>
          </Reveal>
          <SkillShowcase />
        </div>
      </section>

      <section id="experience" className="section-block experience-section">
        <ScrollParallax className="experience-section__glow" />
        <div className="section-shell">
          <Reveal className="experience-section__heading">
            <h2 className="experience-section__title">
              <span aria-hidden="true">✳</span> My experience
            </h2>
          </Reveal>
          <div className="experience-timeline-wrap">
            <TimelineLine
              className="experience-timeline"
              triggerSelector=".experience-list"
            />
            <Reveal className="experience-list" staggerChildren>
              {experience.map((item) => (
                <article className="experience-item" key={item.role}>
                  <p className="experience-item__organization">
                    {item.organization}
                  </p>
                  <h3 className="experience-item__role">{item.role}</h3>
                  <p className="experience-item__period">{item.period}</p>
                </article>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section id="projects" className="section-block project-section">
        <div className="section-shell">
          <Reveal
            className="section-heading section-heading--row"
            staggerChildren
          >
            <div>
              <p className="eyebrow">04 / Selected work</p>
              <SplitHeading
                lines={["Projects I’ve built.", "Made to be useful."]}
                accentLines={[1]}
              />
            </div>
            <p className="section-heading__aside">
              A selection of web and mobile projects, from considered interfaces
              to the systems that support them.
            </p>
          </Reveal>
          <Reveal className="project-grid" staggerChildren>
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <a
                  className="project-card__image"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title}`}
                >
                  <ParallaxMedia className="project-card__media">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      quality={90}
                      className="object-contain"
                      sizes="(max-width: 700px) calc(100vw - 2.5rem), (max-width: 1320px) calc((100vw - 4.5rem) / 2), 39rem"
                    />
                  </ParallaxMedia>
                  <span className="project-card__number">0{index + 1}</span>
                </a>
                <div className="project-card__body">
                  <div className="project-card__title-row">
                    <h3>{project.title}</h3>
                    <span aria-hidden="true" className="project-card__arrow">
                      ↗
                    </span>
                  </div>
                  <p className="project-card__description">
                    {project.description}
                  </p>
                  <div className="project-tags">
                    {project.stack.map((technology) => (
                      <span className="glass-chip" key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source code <span aria-hidden="true">↗</span>
                    </a>
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Live project <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section
        id="contact"
        className="section-shell section-block contact-section"
      >
        <Reveal className="contact-card" staggerChildren>
          <ScrollParallax
            className="contact-card__glow"
            trigger=".contact-card"
            yPercent={-24}
            scale={1.1}
          />
          <div className="contact-card__main">
            <p className="eyebrow">05 / Get in touch</p>
            <SplitHeading
              lines={["Have an idea?", "Let’s build it."]}
              accentLines={[1]}
              className="contact-card__title"
            />
            <p>
              Have a role, project, or collaboration in mind? I’d be glad to
              hear what you’re working on.
            </p>
            <a
              className="button-primary"
              href={contactLinks[0].href}
              data-magnetic
            >
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="contact-links">
            {contactLinks.map((item) => (
              <a
                className="contact-link"
                href={item.href}
                key={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              >
                <span>
                  <span className="contact-link__label">{item.label}</span>
                  <span className="contact-link__value">{item.value}</span>
                </span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
            <div className="contact-link contact-link--location">
              <span>
                <span className="contact-link__label">Location</span>
                <span className="contact-link__value">{profile.location}</span>
              </span>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
