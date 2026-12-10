import { useState } from "react";

const linkedInUrl = "https://www.linkedin.com/in/iftakharul-islam-ifat/";

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? "h-4 w-4" : "h-5 w-5"}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={diagonal ? "M7 17 17 7M7 7h10v10" : "M5 12h14M13 6l6 6-6 6"} />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.5 8.25H3.25V18.7H6.5V8.25ZM4.88 3.05a1.88 1.88 0 1 0 0 3.76 1.88 1.88 0 0 0 0-3.76ZM18.7 12.7c0-3.15-1.68-4.62-3.93-4.62a3.4 3.4 0 0 0-3.1 1.7V8.25H8.42V18.7h3.25v-5.17c0-1.36.26-2.68 1.95-2.68 1.67 0 1.69 1.56 1.69 2.77v5.08h3.25l.14-6Z" />
    </svg>
  );
}

const capabilities = [
  {
    number: "01",
    title: "Product engineering",
    description:
      "Turning ambitious ideas into focused, dependable digital products with equal attention to user needs and technical quality.",
    tags: ["Web applications", "Product strategy", "Prototyping"],
  },
  {
    number: "02",
    title: "Frontend systems",
    description:
      "Building expressive interfaces and scalable component systems that feel fast, clear, and considered on every screen.",
    tags: ["React", "TypeScript", "Design systems"],
  },
  {
    number: "03",
    title: "Technical leadership",
    description:
      "Creating clarity across product and engineering—from early trade-offs to delivery, iteration, and long-term maintainability.",
    tags: ["Architecture", "Team enablement", "Delivery"],
  },
];

const principles = [
  [
    "Clarity over complexity",
    "The best solution is understandable, maintainable, and directly tied to the problem.",
  ],
  [
    "Quality is holistic",
    "Performance, accessibility, reliability, and visual craft are all part of the same experience.",
  ],
  [
    "Build, learn, refine",
    "Ship thoughtfully, observe real use, and turn feedback into meaningful improvement.",
  ],
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-[#f2f0e9] text-[#151713]">
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between rounded-full border border-black/10 bg-[#f2f0e9]/90 px-5 py-3.5 shadow-[0_10px_40px_rgba(20,24,16,0.06)] backdrop-blur-xl md:px-7">
          <a
            href="#top"
            className="group flex items-center gap-3"
            onClick={closeMenu}
            aria-label="Ifat, home"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#151713] text-[11px] font-bold tracking-[-0.03em] text-white transition-transform group-hover:rotate-6">
              IF
            </span>
            <span className="text-sm font-semibold tracking-[-0.02em]">Iftakharul Islam</span>
          </a>

          <nav
            className="hidden items-center gap-8 text-[13px] font-medium text-black/60 md:flex"
            aria-label="Main navigation"
          >
            <a className="nav-link" href="#about">
              About
            </a>
            <a className="nav-link" href="#expertise">
              Expertise
            </a>
            <a className="nav-link" href="#approach">
              Approach
            </a>
          </nav>

          <a
            href={linkedInUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#d8ff52] px-5 py-2.5 text-[13px] font-semibold transition hover:bg-[#c8ef43] md:flex"
          >
            Let’s connect
            <ArrowIcon diagonal />
          </a>

          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-black/15 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="relative block h-3.5 w-4">
              <span
                className={`menu-line top-0 ${menuOpen ? "translate-y-[6px] rotate-45" : ""}`}
              />
              <span
                className={`menu-line bottom-0 ${menuOpen ? "-translate-y-[6px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>

        {menuOpen && (
          <nav
            className="mx-auto mt-2 flex max-w-[1440px] flex-col gap-1 rounded-[24px] border border-black/10 bg-[#f2f0e9] p-3 text-lg font-medium shadow-xl md:hidden"
            aria-label="Mobile navigation"
          >
            {[
              ["About", "#about"],
              ["Expertise", "#expertise"],
              ["Approach", "#approach"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={closeMenu}
                className="rounded-2xl px-4 py-3 hover:bg-black/5"
              >
                {label}
              </a>
            ))}
            <a
              href={linkedInUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1 flex items-center justify-between rounded-2xl bg-[#d8ff52] px-4 py-3"
            >
              Let’s connect <ArrowIcon diagonal />
            </a>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="relative mx-auto flex min-h-screen max-w-[1440px] flex-col justify-end px-5 pb-10 pt-32 sm:px-8 lg:px-12 lg:pb-14">
          <div className="pointer-events-none absolute right-[-150px] top-[100px] h-[430px] w-[430px] rounded-full border border-black/10 sm:right-[-70px] lg:right-[4%] lg:top-[15%] lg:h-[580px] lg:w-[580px]">
            <div className="absolute inset-[15%] rounded-full border border-dashed border-black/20" />
            <div className="orbit-dot absolute left-[8%] top-1/2 h-5 w-5 rounded-full bg-[#d8ff52] shadow-[0_0_0_8px_rgba(216,255,82,0.22)]" />
            <div className="absolute inset-[34%] grid place-items-center rounded-full bg-[#151713] text-4xl font-semibold tracking-[-0.08em] text-white sm:text-6xl">
              if.
            </div>
          </div>

          <div className="relative z-10 mb-auto mt-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-black/55">
            <span className="h-2 w-2 rounded-full bg-[#84a900] shadow-[0_0_0_5px_rgba(132,169,0,0.12)]" />
            Developer &amp; product builder
          </div>

          <div className="relative z-10 max-w-[1120px]">
            <h1 className="hero-title max-w-[1000px] text-[clamp(4rem,10.5vw,9.6rem)] font-semibold leading-[0.82] tracking-[-0.085em]">
              Building with
              <span className="block pl-[7vw] font-serif font-normal italic tracking-[-0.06em] text-[#546414]">
                purpose.
              </span>
            </h1>
            <div className="mt-9 flex flex-col gap-8 border-t border-black/15 pt-6 md:flex-row md:items-end md:justify-between">
              <p className="max-w-xl text-lg leading-relaxed tracking-[-0.02em] text-black/60 sm:text-xl">
                I’m <strong className="font-semibold text-black">Iftakharul Islam Ifat</strong>. I
                shape complex ideas into useful, human-centered digital products—where thoughtful
                engineering meets intentional design.
              </p>
              <a
                href="#about"
                className="group flex shrink-0 items-center gap-3 text-sm font-semibold"
              >
                Explore my work
                <span className="grid h-11 w-11 place-items-center rounded-full border border-black/20 transition group-hover:translate-x-1 group-hover:bg-black group-hover:text-white">
                  <ArrowIcon />
                </span>
              </a>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-black/15 to-transparent" />
        </section>

        <section id="about" className="scroll-mt-24 bg-[#151713] text-white">
          <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24 lg:px-12">
            <div>
              <p className="section-label text-white/45">About / 01</p>
              <div className="mt-12 hidden h-44 w-44 place-items-center rounded-full border border-white/15 lg:grid">
                <div className="grid h-28 w-28 place-items-center rounded-full bg-[#d8ff52] text-3xl font-semibold tracking-[-0.08em] text-[#151713]">
                  IF
                </div>
              </div>
            </div>
            <div>
              <p className="max-w-4xl text-[clamp(2.1rem,5vw,4.8rem)] font-medium leading-[1.02] tracking-[-0.055em]">
                I care about the space where{" "}
                <span className="font-serif font-normal italic text-[#d8ff52]">
                  technology, people,
                </span>{" "}
                and business meet.
              </p>
              <div className="mt-14 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-2">
                <p className="text-base leading-relaxed text-white/55">
                  My approach starts with understanding the real problem, then finding the simplest
                  path to a solution that can grow.
                </p>
                <p className="text-base leading-relaxed text-white/55">
                  I enjoy moving between big-picture product thinking and the details that make an
                  experience feel effortless.
                </p>
              </div>
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-10 inline-flex items-center gap-3 border-b border-[#d8ff52] pb-2 text-sm font-semibold text-[#d8ff52] transition hover:gap-4"
              >
                View my full profile <ArrowIcon diagonal />
              </a>
            </div>
          </div>
        </section>

        <section id="expertise" className="scroll-mt-20">
          <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 md:py-32 lg:px-12">
            <div className="mb-14 flex flex-col gap-7 sm:mb-20 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-label">Expertise / 02</p>
                <h2 className="mt-5 text-[clamp(3rem,7vw,6.4rem)] font-semibold leading-[0.92] tracking-[-0.075em]">
                  How I create
                  <span className="block font-serif font-normal italic text-[#66791d]">value.</span>
                </h2>
              </div>
              <p className="max-w-sm text-base leading-relaxed text-black/55">
                Connecting strategy, craft, and technology to move from unclear challenges to
                confident outcomes.
              </p>
            </div>

            <div className="grid border-t border-black/15 lg:grid-cols-3">
              {capabilities.map((capability) => (
                <article
                  key={capability.number}
                  className="capability-card group flex min-h-[430px] flex-col border-b border-black/15 py-8 lg:min-h-[500px] lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-black/40">{capability.number}</span>
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-black/15 transition duration-300 group-hover:rotate-45 group-hover:bg-[#d8ff52]">
                      <ArrowIcon diagonal />
                    </span>
                  </div>
                  <div className="mt-auto pt-20">
                    <h3 className="max-w-xs text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">
                      {capability.title}
                    </h3>
                    <p className="mt-5 max-w-sm leading-relaxed text-black/55">
                      {capability.description}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-2">
                      {capability.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-black/15 px-3 py-1.5 text-xs font-medium text-black/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="scroll-mt-20 px-3 pb-3 sm:px-5 sm:pb-5">
          <div className="rounded-[28px] bg-[#d8ff52] sm:rounded-[40px]">
            <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
              <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
                <div>
                  <p className="section-label">Approach / 03</p>
                  <h2 className="mt-5 text-[clamp(3rem,6vw,5.7rem)] font-semibold leading-[0.92] tracking-[-0.07em]">
                    Principles,
                    <span className="block font-serif font-normal italic">not process.</span>
                  </h2>
                </div>
                <div className="border-t border-black/20">
                  {principles.map(([title, description], index) => (
                    <div
                      key={title}
                      className="grid gap-4 border-b border-black/20 py-7 sm:grid-cols-[44px_1fr_1.2fr] sm:items-start"
                    >
                      <span className="font-mono text-xs text-black/45">0{index + 1}</span>
                      <h3 className="text-lg font-semibold tracking-[-0.025em]">{title}</h3>
                      <p className="leading-relaxed text-black/60">{description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#151713] text-white">
          <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-24 sm:px-8 md:pt-32 lg:px-12">
            <div className="flex flex-col gap-10 border-b border-white/15 pb-20 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-label text-white/40">Let’s work together</p>
                <h2 className="mt-6 max-w-4xl text-[clamp(3.5rem,9vw,8.8rem)] font-semibold leading-[0.83] tracking-[-0.085em]">
                  Have an idea?
                  <span className="block font-serif font-normal italic text-[#d8ff52]">
                    Let’s talk.
                  </span>
                </h2>
              </div>
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noreferrer"
                className="group grid h-28 w-28 shrink-0 place-items-center rounded-full bg-[#d8ff52] text-[#151713] transition hover:rotate-6 hover:scale-105 sm:h-36 sm:w-36"
                aria-label="Connect with Ifat on LinkedIn"
              >
                <ArrowIcon diagonal />
                <span className="-mt-8 text-xs font-bold uppercase tracking-[0.12em]">Connect</span>
              </a>
            </div>

            <footer className="flex flex-col gap-6 py-8 text-xs font-medium text-white/45 sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} Iftakharul Islam Ifat</p>
              <p className="text-white/30">Built with curiosity and care.</p>
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-white transition hover:text-[#d8ff52]"
              >
                <LinkedInIcon />
                LinkedIn
              </a>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
