import Image from "next/image";
import { ThemeToggle } from "./theme-toggle";

const projects = [
  {
    title: "UAS Embedded Subteam Member",
    description:
      "I developed firmware for an ESP32 tracker that shares a moving object’s GPS position over LTE and LoRa so a drone can follow it. The firmware keeps reading GPS while handling radio traffic, and simulated peripherals let me test that behavior on a laptop before running it on the device.",
    stack: ["C++", "Python"],
    href: "https://ubcuas.com/",
    image: "/ubc-uas-logo.png",
    logo: true,
    info: "UBC UAS",
    accent: "bg-sky-300/25",
  },
  {
    title: "Lumi",
    description:
      "Lumi is an iPhone alarm that keeps ringing until you get up and scan a paired NFC dock. It also blocks selected apps at bedtime and during focus sessions, which can require another dock scan to end early.",
    stack: ["Swift", "SwiftUI", "Kotlin"],
    href: "https://www.lumialarmclock.com/",
    image: "/lumi-website.jpg",
    info: "50+ paying users",
    accent: "bg-cyan-300/25",
  },
  {
    title: "Physics Roadmap",
    description:
      "A free AP Physics C study platform with interactive roadmaps for Mechanics and Electricity & Magnetism. Students can watch video lessons, answer practice questions with math input, and sign in to save their progress.",
    stack: ["Next.js", "TypeScript", "Express", "PostgreSQL"],
    href: "https://www.physicsroadmap.com/",
    image: "/physics-roadmap-website.jpg",
    info: "3000+ monthly active users",
    accent: "bg-violet-300/25",
  },
  {
    title: "Quadruped Robot",
    description:
      "A lightweight, Raspberry Pi–powered quadruped built to explore how language models could interact with the physical world. A browser dashboard controls its servo-driven legs and facial expressions and shows a live feed from the onboard camera.",
    stack: ["Python", "FastAPI"],
    href: "https://github.com/falldownstairs/quadruped-robot",
    image: "/quadruped-turn.jpg",
    video: "/quadruped-turn.mp4",
    info: "Project",
    accent: "bg-emerald-300/25",
  },
  {
    title: "Re-Vision",
    description:
      "Re-Vision estimates carbon emissions from daily activities captured by a device camera. It filters out near-duplicate frames before sending them to Gemini, then shows a seven-day emissions trend and lets users ask about it by voice.",
    stack: ["Next.js", "MongoDB"],
    href: "https://devpost.com/software/re-vision-ujhc19",
    image: "/revision.png",
    info: "Hack the Coast Winner",
    accent: "bg-amber-300/25",
  },
  {
    title: "Handy Andy",
    description:
      "A mechanical hand that turns spoken or typed input into American Sign Language gestures. A browser app sends sign commands to an Arduino over serial, and the hand fingerspells words without a programmed sign.",
    stack: ["C++", "JavaScript"],
    href: "https://github.com/falldownstairs/Handy-Andy",
    image: "/handy-andy-demo.jpg",
    video: "/handy-andy-demo.mp4",
    info: "Project",
    accent: "bg-rose-300/25",
  },
];

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <div className="group relative h-full w-full">
      <div className="flex h-full w-full flex-col border border-border/70 bg-[var(--control-bg)] py-5 transition-colors hover:border-foreground/20 hover:bg-[var(--project-media)] min-[960px]:flex-row-reverse min-[960px]:items-center">
        <div className="relative aspect-[2/1] overflow-hidden bg-[var(--project-media)] min-[960px]:w-[352px] min-[960px]:shrink-0">
          {project.video ? (
            <video
              aria-label={`${project.title} demo`}
              className="h-full w-full object-cover"
              src={project.video}
              poster={project.image}
              autoPlay
              loop
              muted
              playsInline
            />
          ) : project.image ? (
            <Image
              src={project.image}
              alt={project.logo ? "UBC Uncrewed Aircraft Systems logo" : `${project.title} preview`}
              fill
              sizes="(min-width: 960px) 352px, calc(100vw - 50px)"
              className={`transition-all duration-300 select-none group-hover:saturate-150 ${project.logo ? "bg-white object-contain px-[8%]" : "object-cover"}`}
            />
          ) : (
            <>
              <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--project-grid)_1px,transparent_1px),linear-gradient(to_bottom,var(--project-grid)_1px,transparent_1px)] bg-[size:32px_32px]" />
              <div className="absolute inset-6 border border-border bg-[var(--project-panel)] md:inset-8" />
              <div className="absolute left-8 right-8 top-8 flex items-center gap-2 border-b border-border pb-3 md:left-12 md:right-12 md:top-12">
                <span className={`h-2.5 w-2.5 rounded-full ${project.accent}`} />
                <span className="h-2 w-20 bg-[var(--project-skeleton-strong)]" />
                <span className="h-2 w-12 bg-[var(--project-skeleton)]" />
              </div>
              <div className="absolute left-8 right-8 top-20 grid grid-cols-4 gap-3 md:left-12 md:right-12 md:top-24">
                <span className="col-span-3 h-12 bg-[var(--project-skeleton)] md:h-16" />
                <span className="h-12 bg-[var(--project-skeleton-soft)] md:h-16" />
                <span className="h-8 bg-[var(--project-skeleton-soft)] md:h-10" />
                <span className="col-span-3 h-8 bg-[var(--project-skeleton)] md:h-10" />
              </div>
            </>
          )}
          {!project.video && (
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-full bg-[var(--project-overlay)] transition-opacity duration-300 group-hover:opacity-0" />
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col px-4 pt-4 min-[960px]:pt-0">
          <div className="flex items-center justify-between gap-4">
            <h3 className="min-w-0 text-sm">
              <a
                className="after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-foreground"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.title}
              </a>
            </h3>
            <p className="max-w-1/2 shrink-0 text-right text-sm text-secondary">
              {project.info}
            </p>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            {project.description}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            <span className="mr-2 font-medium text-foreground">Tech stack</span>{" "}
            {project.stack.join(" · ")}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-[960px] items-center justify-between gap-6 px-6 py-8">
        <nav aria-label="Social links" className="flex items-center gap-6">
          <a
            href="https://github.com/falldownstairs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-secondary transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
          >
            <svg
              aria-hidden="true"
              className="h-[22px] w-[22px] sm:h-[26px] sm:w-[26px]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.58.11.79-.25.79-.56v-2.14c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18A10.9 10.9 0 0 1 12 6.04c.98 0 1.96.13 2.88.39 2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.23 2.75.12 3.04.73.8 1.17 1.83 1.17 3.08 0 4.42-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/junericchen/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-secondary transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
          >
            <svg
              aria-hidden="true"
              className="h-[22px] w-[22px] sm:h-[26px] sm:w-[26px]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.68H9.34V8.98h3.42v1.57h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.29ZM5.32 7.41a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.04H3.54V8.98H7.1v11.47ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
            </svg>
          </a>
        </nav>

        <ThemeToggle />
      </header>

      <main className="mx-auto w-full max-w-[960px] pb-24">
        <section aria-label="Introduction" className="w-full px-6 pt-6">
          <h1 className="text-5xl font-semibold text-foreground">Eric Chen</h1>
          <p className="mt-8 w-full text-lg font-normal leading-tight text-secondary md:text-2xl">
            Hi, I&apos;m Eric, a computer engineering student at UBC. I&apos;m interested in{" "}
            <span className="font-medium text-foreground">full-stack applications</span>
            , <span className="font-medium text-foreground">mobile experiences</span>,
            and <span className="font-medium text-foreground">embedded/hardware projects</span>.
          </p>
        </section>

        <section
          aria-labelledby="projects-heading"
          className="mt-8 w-full px-6 md:mt-12"
        >
          <h2
            id="projects-heading"
            className="text-2xl font-semibold text-foreground"
          >
            What I&apos;ve worked on
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
