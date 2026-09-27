import { SKILLS } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="border-t border-border/70 px-6 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="What I Work With" line1="Skills" line2="& tools.">
          Areas I&rsquo;m actively learning and practising through coursework, labs and personal prototypes.
        </SectionHeading>

        <ul className="mt-14 border-t border-border">
          {SKILLS.map((skill) => (
            <li
              key={skill.name}
              className="reveal group flex flex-col gap-1 border-b border-border py-6 transition-colors duration-300 hover:bg-secondary/60 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:py-7"
            >
              <div className="sm:flex sm:min-w-0 sm:flex-1 sm:items-baseline sm:gap-8">
                <h3 className="font-display text-2xl font-light tracking-tight transition-transform duration-300 sm:w-64 sm:shrink-0 sm:group-hover:translate-x-2">
                  {skill.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground sm:mt-0">{skill.note}</p>
              </div>
              <span className="mt-2 text-[0.6rem] uppercase tracking-[0.25em] text-muted-foreground sm:mt-0">
                {skill.tag}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
