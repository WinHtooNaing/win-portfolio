
import Image from "next/image";
import Link from "next/link";

import {
  contactLinks,
  experience,
  highlights,
  profile,
  projects,
  services,
  skills,
} from "./site-data";

import { Badge } from "./components/ui/badge";
import { ButtonLink } from "./components/ui/button";
import { Card } from "./components/ui/card";
import {
  HeroArtwork,
  HeroHeadline,
} from "./components/motion/hero-artwork";

import MouseSwarm from "./components/MouseSwarm";

const featuredProjects = projects.slice(0, 3);

export default function Home() {
  return (
    <MouseSwarm>
      <main className="overflow-hidden">

        {/* ================= HERO ================= */}

        <section className="relative isolate overflow-hidden">
          <div
            className="site-grid absolute inset-0 -z-10"
            aria-hidden="true"
          />

          <div className="mx-auto grid min-h-[min(740px,calc(100svh-5rem))] w-full max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12 lg:py-24">

            {/* LEFT CONTENT */}

            <div className="flex flex-col items-start">
              <div data-swarm-item>
                <Badge>
                  <span className="relative mr-1 flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
                  </span>
                  {profile.availability}
                </Badge>
              </div>

              <p
                data-swarm-item
                className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-indigo-600 sm:text-sm"
              >
                Full-stack web developer
              </p>

              <div data-swarm-item className="mt-5">
                <HeroHeadline className="max-w-4xl text-[clamp(3.4rem,7.4vw,6.8rem)] font-semibold leading-[0.94] tracking-[-0.075em] text-stone-100" />
              </div>

              <p
                data-swarm-item
                data-swarm-type
                className="mt-8 max-w-xl text-base leading-8 text-stone-400 sm:text-lg"
              >
                {profile.heroDescription}
              </p>

              <div data-swarm-item className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/projects" size="lg">
                  View selected work
                  <span aria-hidden="true" className="ml-2">↗</span>
                </ButtonLink>

                <ButtonLink href="/contact" size="lg" variant="outline">
                  Contact me
                </ButtonLink>
              </div>

              <div
                data-swarm-item
                className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.16em] text-stone-500"
              >
                <span>{profile.location}</span>
                <span className="h-1 w-1 rounded-full bg-indigo-500" />
                <span>Frontend focus</span>
                <span className="h-1 w-1 rounded-full bg-indigo-500" />
                <span>Full-stack capability</span>
              </div>
            </div>

            {/* RIGHT ARTWORK */}

            <div className="relative mx-auto w-full max-w-[500px] lg:ml-auto">
              <div data-swarm-item>
                <HeroArtwork />
              </div>

              <div
                data-swarm-item
                className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 px-1 pt-5 text-xs text-stone-500"
              >
                <div>
                  <p className="font-semibold text-stone-200">
                    {profile.name}
                  </p>
                  <p className="mt-1">{profile.location}</p>
                </div>

                <span className="flex shrink-0 items-center gap-2">
                  <span className="hero-art__status-dot" />
                  Frontend focused
                </span>
              </div>

              <div
                data-swarm-item
                className="mt-5 flex justify-end"
              >
                <span className="glass-chip rounded-full px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-stone-500">
                  Building digital experiences
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= HIGHLIGHTS ================= */}

        <section className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:px-12">
          <div className="editorial-card grid gap-px overflow-hidden rounded-3xl sm:grid-cols-3">
            {highlights.map((item, index) => (
              <div
                key={item.label}
                data-swarm-item
                className="bg-white/[0.015] p-6 transition duration-300 hover:bg-white/[0.04] sm:p-8"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
                  0{index + 1}
                  <span className="mx-1.5 text-indigo-500">/</span>
                  {item.label}
                </p>

                <p className="mt-4 text-2xl font-semibold tracking-tight text-stone-100 transition hover:text-indigo-600 sm:text-3xl">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= PROJECTS ================= */}

        <section
          id="projects"
          className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
        >
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div data-swarm-item>
                <Badge>Selected work</Badge>
              </div>

              <h2
                data-swarm-item
                className="mt-5 text-4xl font-semibold tracking-[-0.055em] text-stone-100 sm:text-5xl"
              >
                Projects that bring
                <br />
                ideas to life.
              </h2>

              <p
                data-swarm-item
                className="mt-5 max-w-lg text-sm leading-7 text-stone-400"
              >
                A collection of projects showcasing my approach to design,
                frontend development, and full-stack engineering.
              </p>
            </div>

            <Link
              data-swarm-item
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-medium text-stone-400 transition hover:text-indigo-700"
            >
              View all projects
              <span className="transition group-hover:translate-x-1">↗</span>
            </Link>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <div key={project.title} data-swarm-item>
                <Card className="group h-full overflow-hidden transition duration-300 hover:-translate-y-1">
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="image-zoom relative block aspect-[1.38] overflow-hidden bg-slate-100"
                    aria-label={`View ${project.title}`}
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />

                    <span className="glass-chip absolute left-4 top-4 rounded-full px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-slate-700">
                      Project 0{index + 1}
                    </span>
                  </Link>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold tracking-tight text-stone-100 transition group-hover:text-indigo-600">
                      {project.title}
                    </h3>

                    <p className="mt-3 min-h-20 text-sm leading-7 text-stone-400">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.slice(0, 4).map((technology) => (
                        <span
                          key={technology}
                          className="glass-chip rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-stone-400"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex gap-5 border-t border-white/10 pt-4 text-xs font-medium">
                      <Link
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-stone-400 transition hover:text-indigo-700"
                      >
                        Source code ↗
                      </Link>

                      <Link
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-stone-400 transition hover:text-indigo-700"
                      >
                        Live project ↗
                      </Link>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* ================= SERVICES ================= */}

        <section className="border-y border-slate-200/80 bg-white/40 backdrop-blur-xl">
          <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-12 lg:py-24">
            <div>
              <div data-swarm-item>
                <Badge>How I work</Badge>
              </div>

              <h2
                data-swarm-item
                className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.055em] text-stone-100 sm:text-5xl"
              >
                Strong interfaces,
                <br />
                backed by full-stack thinking.
              </h2>

              <p
                data-swarm-item
                data-swarm-type
                className="mt-5 max-w-lg text-base leading-8 text-stone-400"
              >
                I focus on frontend development: shaping interfaces that are
                clear, responsive, and easy to use. My full-stack experience
                helps me connect the details on screen to the systems behind
                them.
              </p>

              <Link
                data-swarm-item
                href="/about"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 transition hover:text-indigo-900"
              >
                More about my approach
                <span>↗</span>
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  data-swarm-item
                  className="group border-t border-white/15 py-5 transition hover:border-indigo-300 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0"
                >
                  <p className="text-xs tracking-[0.16em] text-indigo-600">
                    0{index + 1}
                  </p>

                  <h3 className="mt-7 text-lg font-semibold text-stone-100 transition group-hover:text-indigo-700">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-stone-400">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= TOOLBOX ================= */}

        <section
          id="toolbox"
          className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
        >
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <div data-swarm-item>
                <Badge>Toolbox</Badge>
              </div>

              <h2
                data-swarm-item
                className="mt-5 text-4xl font-semibold tracking-[-0.055em] text-stone-100 sm:text-5xl"
              >
                Tools I build with.
              </h2>

              <p
                data-swarm-item
                className="mt-4 text-sm leading-7 text-stone-400"
              >
                Frontend is my focus; this toolkit lets me carry an idea
                through the backend and into a complete product.
              </p>
            </div>

            <div className="flex flex-wrap content-start gap-2.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  data-swarm-item
                  className="glass-chip rounded-full px-4 py-2.5 text-sm text-stone-300 transition hover:border-indigo-200 hover:text-indigo-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ================= EXPERIENCE ================= */}

        <section
          id="experience"
          className="mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28"
        >
          <div className="mb-10">
            <div data-swarm-item>
              <Badge>Experience</Badge>
            </div>

            <h2
              data-swarm-item
              className="mt-5 text-4xl font-semibold tracking-[-0.055em] text-stone-100 sm:text-5xl"
            >
              Experience across the stack.
            </h2>

            <p
              data-swarm-item
              className="mt-5 max-w-lg text-sm leading-7 text-stone-400"
            >
              My journey, responsibilities, and experience building
              meaningful digital products.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {experience.slice(0, 3).map((item, index) => (
              <div
                key={item.role}
                data-swarm-item
                className="group grid gap-3 py-7 transition sm:grid-cols-[140px_1fr] sm:gap-8 sm:py-8"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-indigo-600">
                  0{index + 1} / {item.period}
                </p>

                <div>
                  <h3 className="text-xl font-semibold text-stone-100 transition group-hover:text-indigo-700">
                    {item.role}
                  </h3>

                  <p className="mt-2 max-w-3xl text-sm leading-7 text-stone-400">
                    {item.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= CONTACT ================= */}

        <section
          id="contact"
          className="mx-auto w-full max-w-7xl px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32"
        >
          <div className="editorial-card relative overflow-hidden rounded-[2rem] p-8 sm:p-12 lg:p-16">
            <div
              className="pointer-events-none absolute -right-10 -top-32 h-80 w-80 rounded-full border border-indigo-200/30"
              aria-hidden="true"
            />

            <div
              className="pointer-events-none absolute -right-2 -top-24 h-64 w-64 rounded-full border border-indigo-200/30"
              aria-hidden="true"
            />

            <div className="relative max-w-3xl">
              <p
                data-swarm-item
                className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600"
              >
                Get in touch
              </p>

              <h2
                data-swarm-item
                className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.06em] text-stone-100 sm:text-6xl"
              >
                Have a project
                <br />
                in mind?
              </h2>

              <p
                data-swarm-item
                data-swarm-type
                className="mt-6 max-w-xl text-sm leading-8 text-stone-400"
              >
                Have an idea, a project, or an interesting opportunity?
                I'd love to hear from you and explore what we can build
                together.
              </p>

              <div data-swarm-item className="mt-8 flex flex-wrap gap-3">
                <ButtonLink
                  href={contactLinks[0].href}
                  size="lg"
                  className="bg-stone-900 text-white hover:bg-stone-800"
                >
                  Get in touch
                  <span aria-hidden="true" className="ml-2">↗</span>
                </ButtonLink>

                <ButtonLink
                  href="/experience"
                  size="lg"
                  variant="outline"
                  className="border-slate-300 text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                >
                  See my experience
                </ButtonLink>
              </div>

              <div
                data-swarm-item
                className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6"
              >
                {contactLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className="text-xs text-stone-400 transition hover:text-indigo-700"
                  >
                    {item.label} ↗
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

       

      </main>
    </MouseSwarm>
  );
}
