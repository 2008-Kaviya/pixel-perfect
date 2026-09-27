import { Linkedin, ArrowUpRight } from "lucide-react";
import { LINKEDIN_URL } from "@/lib/portfolio-data";

export function Connect() {
  return (
    <section className="border-t border-border/70 px-6 py-20 sm:px-8">
      <div className="reveal mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-border" />
            <span className="eyebrow">Social</span>
          </div>
          <h2 className="mt-5 font-display text-3xl font-light tracking-tight sm:text-4xl">Connect With Me</h2>
        </div>

        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-4 rounded-full border border-border bg-card px-5 py-3 transition-colors duration-300 hover:bg-secondary"
        >
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Linkedin className="size-4" />
          </span>
          <span className="text-sm font-medium">LinkedIn</span>
          <ArrowUpRight className="size-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}
