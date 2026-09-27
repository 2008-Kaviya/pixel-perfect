import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="border-t border-border/70 px-6 py-24 sm:px-8 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading eyebrow="About Me" line1="Built" line2="with intent." />

        <div className="reveal space-y-6 text-sm leading-relaxed text-muted-foreground">
          <p>
            Hi, I&rsquo;m Kaviyadharshini R, an Electronics and Communication Engineering student at Velammal College of
            Engineering and Technology (VCET), Madurai. I&rsquo;m interested in building practical hardware prototypes
            that solve real-world problems.
          </p>
          <p>
            I enjoy working with microcontrollers, embedded systems, sensors, digital electronics, and hardware-software
            integration. Through academic projects, hackathons, and hands-on experiments, I&rsquo;m developing my
            ability to turn ideas into working prototypes.
          </p>
          <p>
            I&rsquo;m particularly interested in creating simple, low-cost and practical electronic solutions by
            combining sensors, microcontrollers and embedded technologies.
          </p>

          <p className="border-l border-foreground/80 pl-5 font-display text-xl font-light leading-snug tracking-tight text-foreground">
            Turning ideas into practical hardware prototypes.
          </p>
        </div>
      </div>
    </section>
  );
}
