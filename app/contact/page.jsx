import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { Mail, MapPin, Globe, Clock, Phone, Linkedin } from "lucide-react";

export const metadata = {
  title: "Contact ASTF Metal Cast Solution | Request a Quote",
  description:
    "Contact ASTF Metal Cast Solution to request a quote for Ductile Iron Pipes, DI Fittings, Manhole Covers, TMT Bars, Valves, Stainless Steel Pipes, Woodpellets, Woodchar, and more.",
};

const contactDetails = [
  {
    icon: MapPin,
    label: "Head Office",
    value: "Near Ideal Center, Connaught Place, New Delhi 110001",
  },
  {
    icon: Mail,
    label: "Email",
    value: "enquiry@astfmetalcast.com",
    href: "mailto:enquiry@astfmetalcast.com",
  },
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: "+91 90461 40985",
    href: "tel:+919046140985",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/company/astf-trading",
    href: "https://linkedin.com/company/astf-trading",
    external: true,
  },
  {
    icon: Globe,
    label: "Markets Served",
    value: "US · UK · Europe · MENA · Southeast Asia",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "We aim to respond within 24 business hours",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero>
        <p className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-brand-orange">
          Get In Touch
        </p>
        <h1 className="font-display mt-4 max-w-3xl text-4xl leading-tight text-white md:text-6xl">
          Request a Quote
        </h1>
        <p className="mt-5 max-w-xl text-base leading-8 text-white/80">
          Tell us about your requirements and we'll respond with pricing, specifications, and shipping timelines.
        </p>
      </PageHero>

      <section className="bg-brand-light py-20 lg:py-24">
        <div className="section-shell grid gap-16 lg:grid-cols-[1fr_1.8fr]">
          <Reveal>
            <div>
              <SectionHeader
                label="Contact Us"
                title="Get in Touch with ASTF Metal Cast Solution"
                subtitle="Submit your product enquiry and our team will respond with pricing, availability, and technical details."
              />
              <div className="mt-8 space-y-5">
                {contactDetails.map(({ icon: Icon, label, value, href, external }) => (
                  <div key={label} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex shrink-0 rounded-lg border border-brand-orange/20 bg-brand-orange/8 p-2 text-brand-orange">
                      <Icon size={16} />
                    </span>
                    <div>
                      <p className="font-condensed text-[10px] font-bold uppercase tracking-[0.14em] text-brand-text-muted">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noopener noreferrer" : undefined}
                          className="mt-0.5 text-sm text-brand-dark hover:text-brand-orange transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-sm text-brand-dark">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl border border-brand-orange/20 bg-brand-orange/5 p-5">
                <p className="font-condensed text-xs font-bold uppercase tracking-[0.12em] text-brand-orange mb-2">
                  Products We Trade
                </p>
                <ul className="space-y-1.5">
                  {[
                    "Ductile Iron Pipe",
                    "DI Fittings",
                    "Manhole Cover",
                    "Stainless Steel Pipe",
                    "TMT Bar",
                    "Valves",

                    "Woodpellet",
                    "Woodchar",
                  ].map((p) => (
                    <li key={p} className="text-xs text-brand-text-muted flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-brand-orange shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-brand-dark/10 bg-brand-mid p-8">
              <h2 className="font-display text-2xl text-brand-dark mb-6">Send Your Enquiry</h2>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
