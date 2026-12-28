import Image from "next/image";

import {
  contactLinks,
  experience,
  highlights,
  profile,
  projects,
  services,
  skills,
} from "./site-data";
import { SkillShowcase } from "./components/skill-showcase";
import { TypingTitle } from "./components/typing-title";
import { Reveal, ScrollParallax } from "./components/motion/reveal";

export default function Home() {
  return (
    <main>
      <section id="home" className="hero-section ">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orb" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy">
            <TypingTitle />
            <p className="hero-description">{profile.heroDescription}</p>
            <div className="hero-actions">
              <a
                className="button-secondary"
                href="/cv.pdf"
                download="Win-Htoo-Naing-CV.pdf"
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
                <p className="hero-stat__value">1+</p>
                <p className="hero-stat__label">Years of Experience</p>
              </div>
              <div className="hero-stat">
                <p className="hero-stat__value">
                  {String(skills.length).padStart(2, "0")}+
                </p>
                <p className="hero-stat__label">Tools and technologies</p>
              </div>
              <div className="hero-stat">
                <p className="hero-stat__value">5+</p>
                <p className="hero-stat__label">Completed Projects</p>
              </div>
            </div>
          </aside>
        </div>
        <a className="hero-scroll" href="#about">
          Scroll to explore <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section id="about" className="section-shell section-block">
        <Reveal className="section-heading">
          <p className="eyebrow">01 / About me</p>
        </Reveal>
        <Reveal className="about-content" staggerChildren>
          <div className="about-copy">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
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
      </section>

      <section id="projects" className="section-block project-section">
        <div className="section-shell">
          <Reveal
            className="section-heading section-heading--row"
            staggerChildren
          >
            <div>
              <p className="eyebrow">04 / Selected work</p>
              <h2>
                Projects I’ve built.
                <br />
                <span>Made to be useful.</span>
              </h2>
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
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    quality={90}
                    className="object-contain"
                    sizes="(max-width: 700px) calc(100vw - 2.5rem), (max-width: 1320px) calc((100vw - 4.5rem) / 2), 39rem"
                  />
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
          <div className="contact-card__glow" aria-hidden="true" />
          <div className="contact-card__main">
            <p className="eyebrow">05 / Get in touch</p>
            <h2>
              Have an idea?
              <br />
              <span>Let’s build it.</span>
            </h2>
            <p>
              Have a role, project, or collaboration in mind? I’d be glad to
              hear what you’re working on.
            </p>
            <a className="button-primary" href={contactLinks[0].href}>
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
