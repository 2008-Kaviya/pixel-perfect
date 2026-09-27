import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  line1,
  line2,
  children,
}: {
  eyebrow: string;
  line1: string;
  line2?: string;
  children?: ReactNode;
}) {
  return (
    <div className="reveal">
      <div className="flex items-center gap-3">
        <span className="h-px w-10 bg-border" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="mt-6 font-display text-4xl font-light leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
        {line1}
        {line2 && (
          <>
            <br />
            <span className="italic text-muted-foreground">{line2}</span>
          </>
        )}
      </h2>
      {children && <div className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">{children}</div>}
    </div>
  );
}
