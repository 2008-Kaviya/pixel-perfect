import { EMAIL, LINKEDIN_URL, WHATSAPP_URL } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="border-t border-border/70 px-6 py-14 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-2xl font-light tracking-tight">Kaviyadharshini R</p>
          <p className="mt-2 text-sm text-muted-foreground">Electronics &amp; Communication Engineering Student</p>
        </div>

        <nav className="flex flex-wrap gap-6 text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            LinkedIn
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            WhatsApp
          </a>
          <a href={`mailto:${EMAIL}`} className="hover:text-foreground">
            Email
          </a>
        </nav>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-border/70 pt-6">
        <p className="text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
          © 2026 Kaviyadharshini R. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
