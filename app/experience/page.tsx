// import { PageHero } from "../components/page-hero";
// import { SkillShowcase } from "../components/skill-showcase";
// import { Reveal } from "../components/motion/reveal";
// import { experience } from "../site-data";

// export default function ExperiencePage() {
//   return (
//     <main className="pb-20">
//       <PageHero
//         eyebrow="Skills & experience"
//         title="Frontend is my focus. Full-stack is my toolkit."
//         description="I work primarily on frontend experiences and bring full-stack skills to the products I build—from interface components to backend services and data."
//       />

//       <section className="mx-auto w-full max-w-7xl px-5 py-5 sm:px-8 lg:px-12">
//         <div className="mb-8 max-w-2xl">
//           <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
//             Technical skills
//           </p>
//           <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-stone-100 sm:text-4xl">
//             Tools I use across the stack.
//           </h2>
//         </div>
//         <SkillShowcase />
//       </section>

//       <section className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
//         <div className="mb-9 max-w-2xl">
//           <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
//             Professional background
//           </p>
//           <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-stone-100 sm:text-4xl">
//             Work, education, and projects.
//           </h2>
//         </div>

//         <div className="divide-y divide-white/10 border-y border-white/10">
//           {experience.map((item, index) => (
//             <Reveal key={item.role} delay={index * 0.1}>
//             <article
//               className="grid gap-3 py-7 sm:grid-cols-[180px_1fr] sm:gap-10 sm:py-9"
//             >
//               <p className="text-xs font-medium uppercase tracking-[0.16em] text-indigo-700">
//                 0{index + 1} <span className="mx-1.5 text-stone-600">/</span>{" "}
//                 {item.period}
//               </p>
//               <div>
//                 <h3 className="text-xl font-semibold text-stone-100 sm:text-2xl">
//                   {item.role}
//                 </h3>
//                 <p className="mt-3 max-w-3xl text-sm leading-7 text-stone-400 sm:text-base">
//                   {item.details}
//                 </p>
//               </div>
//             </article>
//             </Reveal>
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }


import { PageHero } from "../components/page-hero";
import { SkillShowcase } from "../components/skill-showcase";
import MouseSwarm from "../components/MouseSwarm";
import { experience } from "../site-data";

export default function ExperiencePage() {
  return (
    <MouseSwarm>
      <main data-swarm-item className="relative overflow-hidden pb-24">

        {/* BACKGROUND DETAILS */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px] site-grid opacity-50"
        />

        {/* HERO */}
        <div>
          <PageHero
                  eyebrow="Skills & experience"
            title="Frontend is my focus. Full-stack is my toolkit."
            description="I build thoughtful digital experiences with a strong focus on frontend development, supported by full-stack engineering skills. From polished interfaces to backend architecture, I enjoy turning ideas into working products."
          />
        </div>

        {/* SKILLS SECTION */}
        <section data-swarm-item className="mx-auto w-full max-w-7xl px-5 pt-12 sm:px-8 lg:px-12 lg:pt-20">
          <div data-swarm-item className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

            {/* SECTION INTRO */}
            <div className="lg:sticky lg:top-32 lg:self-start">
              <div data-swarm-item className="flex items-center gap-3">
                <span className="h-px w-8 bg-indigo-500" />
                <p data-swarm-item className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-600">
                  My toolbox
                </p>
              </div>

              <h2
                data-swarm-item
                className="mt-6 max-w-md text-4xl font-semibold leading-[1.08] tracking-[-0.06em] text-stone-100 sm:text-5xl"
              >
                The tools behind
                <span className="text-indigo-600"> the work.</span>
              </h2>

              <p
                data-swarm-item
                className="mt-6 max-w-sm text-sm leading-8 text-stone-400 sm:text-base"
              >
                A practical collection of technologies I use to design,
                develop, and deliver modern web applications.
              </p>

              <div
                data-swarm-item
                className="mt-9 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5"
              >
                <span data-swarm-item className="h-2 w-2 rounded-full bg-indigo-500" />
                <span data-swarm-item className="text-xs font-medium tracking-wide text-stone-400">
                  Always learning. Always building.
                </span>
              </div>
            </div>

            {/* SKILLS SHOWCASE */}
            <div data-swarm-item className="min-w-0">
              <div className="editorial-card rounded-3xl p-5 sm:p-8">
                <div data-swarm-item className="mb-7 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <p  data-swarm-item className="text-sm font-semibold text-stone-100">
                      Technologies & tools
                    </p>
                    <p data-swarm-item className="mt-1 text-xs text-stone-500">
                      My development toolkit
                    </p>
                  </div>

                  <span data-swarm-item className="rounded-full border border-indigo-200/20 bg-indigo-500/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-600">
                    Toolbox
                  </span>
                </div>

                <SkillShowcase />
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section data-swarm-item className="mx-auto w-full max-w-7xl px-5 pt-28 sm:px-8 lg:px-12 lg:pt-36">

          {/* SECTION HEADING */}
          <div data-swarm-item className="mb-14 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div data-swarm-item className="flex items-center gap-3">
                <span className="h-px w-8 bg-indigo-500" />
                <p data-swarm-item className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-600">
                  The journey
                </p>
              </div>

              <h2
                data-swarm-item
                className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.065em] text-stone-100 sm:text-6xl"
              >
                Experience that
                <br />
                <span className="text-stone-500">shapes the way I build.</span>
              </h2>
            </div>

            <p
              data-swarm-item
              className="max-w-xs text-sm leading-7 text-stone-400 lg:pb-2"
            >
              Every project and experience is another opportunity to improve
              my craft, solve problems, and build better products.
            </p>
          </div>

          {/* TIMELINE */}
          <div className="relative">

            {/* TIMELINE LINE */}
            <div
              data-swarm-item
              aria-hidden="true"
              className="absolute bottom-0 left-[19px] top-0 w-px bg-gradient-to-b from-indigo-500/70 via-white/10 to-transparent sm:left-[27px]"
            />

            <div className="space-y-5">
              {experience.map((item, index) => (
                <article
                  key={item.role}
                  data-swarm-item
                  className="group relative grid gap-5 pl-14 sm:grid-cols-[180px_1fr] sm:gap-10 sm:pl-20"
                >
                  {/* TIMELINE MARKER */}
                  <div data-swarm-item className="absolute left-[12px] top-8 z-10 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-indigo-400/50 bg-[#b7e451] shadow-[0_0_0_5px_rgba(99,102,241,0.08)] transition duration-300 group-hover:scale-125 group-hover:shadow-[0_0_0_8px_rgba(99,102,241,0.12)] sm:left-[20px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-stone-900" />
                  </div>

                  {/* PERIOD */}
                  <div data-swarm-item className="pt-7 sm:pt-9">
                    <p data-swarm-item className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
                      Experience / 0{index + 1}
                    </p>

                    <p data-swarm-item className="mt-2 text-sm text-stone-500">
                      {item.period}
                    </p>
                  </div>

                  {/* EXPERIENCE CARD */}
                  <div data-swarm-item className="editorial-card rounded-2xl p-6 transition duration-500 group-hover:-translate-y-1 group-hover:border-indigo-300/40 group-hover:shadow-[0_16px_50px_rgba(99,102,241,0.08)] sm:p-8">
                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                      <div>
                        <p data-swarm-item className="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500">
                          Position / Background
                        </p>

                        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.045em] text-stone-100 transition-colors duration-300 group-hover:text-indigo-600 sm:text-3xl">
                          {item.role}
                        </h3>
                      </div>

                      <span data-swarm-item className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-sm text-indigo-600 transition duration-300 group-hover:border-indigo-300/40 group-hover:bg-indigo-500/10">
                        ↗
                      </span>
                    </div>

                    <div className="mt-6 h-px w-full bg-white/10" />

                    <p data-swarm-item className="mt-6 max-w-3xl text-sm leading-8 text-stone-400 sm:text-base">
                      {item.details}
                    </p>

                    <div data-swarm-item className="mt-7 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                      Continuous growth
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BOTTOM STATEMENT */}
        <section data-swarm-item className="mx-auto w-full max-w-7xl px-5 pt-28 sm:px-8 lg:px-12 lg:pt-36">
          <div
            data-swarm-item
            className="editorial-card relative overflow-hidden rounded-[2rem] p-8 sm:p-12 lg:p-16"
          >
            <div
              data-swarm-item
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-indigo-300/20"
            />

            <div
              data-swarm-item
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-20 h-56 w-56 rounded-full border border-indigo-300/20"
            />

            <div data-swarm-item className="relative max-w-2xl px-20">
              <p data-swarm-item className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-600">
                What's next?
              </p>

              <h2 data-swarm-item className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.055em] text-stone-100 sm:text-5xl">
                Still learning.
                <br />
                Still building.
                <span data-swarm-item className="text-indigo-600"> Always improving.</span>
              </h2>

              <p data-swarm-item className="mt-6 max-w-lg text-sm leading-8 text-stone-400 sm:text-base">
                I'm always interested in exploring new technologies,
                improving my development skills, and creating meaningful
                digital experiences.
              </p>
            </div>
          </div>
        </section>
      </main>
    </MouseSwarm>
  );
}
