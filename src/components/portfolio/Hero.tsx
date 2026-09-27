import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, UserRound } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/portfolio-data";

export function Hero() {
  const [imgFailed, setImgFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Catch a load failure that happened before hydration attached onError.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setImgFailed(true);
  }, []);

  return (
    <section id="home" className="relative overflow-hidden px-6 pb-16 pt-32 sm:px-8 md:pt-44">
      <span className="pointer-events-none absolute left-3 top-1/2 hidden -rotate-90 text-[0.6rem] uppercase tracking-[0.35em] text-muted-foreground 2xl:block">
        ECE Student
      </span>

      <div className="mx-auto grid max-w-6xl items-end gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <div className="reveal">
          <p className="eyebrow">Hardware Prototyping · Embedded Systems</p>
          <h1 className="mt-6 font-display text-[3.25rem] font-light leading-[0.95] tracking-tight sm:text-7xl md:text-[5.5rem]">
            Kaviyadharshini
            <br />
            <span className="text-muted-foreground">R</span>
          </h1>
          <p className="mt-8 max-w-md font-display text-lg font-light leading-snug text-foreground/90 sm:text-xl">
            Electronics &amp; Communication Engineering Student
          </p>
          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Hardware Prototyping | Embedded Systems | Arduino | Verilog
          </p>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground">
            — Building practical hardware prototypes and exploring embedded systems through hands-on engineering
            projects.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              View My Work <ArrowDown className="size-4" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm font-medium text-foreground transition-colors duration-300 hover:bg-secondary"
            >
              Hire Me <ArrowUpRight className="size-4" />
            </a>
          </div>

          <div className="mt-14 flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground">
            Scroll down <ArrowDown className="size-3" />
          </div>
        </div>

        <div className="reveal">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] border border-border/70 bg-surface shadow-soft">
            {imgFailed ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-muted-foreground">
                <UserRound className="size-12" strokeWidth={1} />
                <p className="text-[0.6rem] uppercase tracking-[0.25em]">Add public/profile.jpg</p>
              </div>
            ) : (
              <img
                ref={imgRef}
                src="/profile.jpg"
                alt="Kaviyadharshini R"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
          <p className="mt-4 text-center text-[0.6rem] uppercase tracking-[0.25em] text-muted-foreground md:text-right">
            VCET, Madurai · 2026
          </p>
        </div>
      </div>
    </section>
  );
}
