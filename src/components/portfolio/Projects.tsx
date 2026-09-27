import { CircuitBoard, Radar, Sprout } from "lucide-react";
import { PROJECTS } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";

const ICONS = [CircuitBoard, Radar, Sprout] as const;

export function Projects() {
  return (
    <section id="projects" className="border-t border-border/70 px-6 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Work" line1="Projects &" line2="hands-on work.">
          Student projects and prototypes built while learning electronics, embedded systems and programming.
        </SectionHeading>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PROJECTS.map((project, i) => {
            const Icon = ICONS[i % ICONS.length]!;
            return (
              <article
                key={project.title}
                className="reveal flex flex-col rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-float"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[0.6rem] uppercase tracking-[0.25em] text-muted-foreground">
                    {project.index}
                  </span>
                  <Icon className="size-5 text-muted-foreground" strokeWidth={1.25} />
                </div>

                <h3 className="mt-8 font-display text-2xl font-light leading-tight tracking-tight">{project.title}</h3>
                <p className="mt-2 text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">{project.kind}</p>
                <p className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

                <ul className="mt-7 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-border px-3 py-1 text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
