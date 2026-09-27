import { Phone, Mail, Linkedin, MessageCircle, ArrowUpRight } from "lucide-react";
import { EMAIL, LINKEDIN_URL, PHONE, WHATSAPP_URL } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";

const LINKS = [
  { icon: Phone, label: "Phone", value: PHONE, href: `tel:+91${PHONE}`, external: false },
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, external: false },
  { icon: Linkedin, label: "LinkedIn", value: "Kaviyadharshini R", href: LINKEDIN_URL, external: true },
  { icon: MessageCircle, label: "WhatsApp", value: "+91 9677322087", href: WHATSAPP_URL, external: true },
];

export function Contact() {
  return (
    <section id="contact" className="border-t border-border/70 px-6 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Get In Touch" line1="Contact" line2="me.">
          Open to internships, hardware projects and collaboration on embedded systems work.
        </SectionHeading>

        <div className="mt-14 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
          {LINKS.map(({ icon: Icon, label, value, href, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="reveal group flex min-w-0 items-center gap-4 rounded-3xl sm:gap-5 border border-border bg-card p-6 transition-all duration-400 hover:-translate-y-0.5 hover:shadow-soft"
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-background">
                <Icon className="size-4" strokeWidth={1.5} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.6rem] uppercase tracking-[0.25em] text-muted-foreground">{label}</span>
                <span className="mt-1 block truncate font-display text-base sm:text-lg font-light tracking-tight">{value}</span>
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
