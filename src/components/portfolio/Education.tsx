import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section className="border-t border-border/70 px-6 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Background" line1="Education." />

        <div className="reveal mt-14 border-l border-border pl-8">
          <span className="relative -left-[2.3rem] inline-block size-2 rounded-full border border-border bg-background" />
          <p className="-mt-2 text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground">Engineering Student</p>
          <h3 className="mt-4 font-display text-3xl font-light leading-tight tracking-tight sm:text-4xl">
            Electronics and Communication Engineering
          </h3>
          <p className="mt-3 text-sm text-muted-foreground">
            Velammal College of Engineering and Technology (VCET), Madurai
          </p>
        </div>
      </div>
    </section>
  );
}
