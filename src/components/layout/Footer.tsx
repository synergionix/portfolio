import { Link } from "react-router-dom";
import { ArrowRight, ArrowUp, Mail, MapPin, Clock } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { services } from "@/content/services";
import { legalPages } from "@/content/legal";
import { site } from "@/content/site";

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[10px] font-bold uppercase tracking-[0.24em] text-blue-300">{children}</h2>
  );
}

export default function Footer() {
  const year = site.copyrightYear;

  return (
    <footer className="surface-ink relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-50" aria-hidden="true" />
      <div className="container-shell relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link
              to="/"
              aria-label="Synergionix Technologies — home"
              className="inline-block rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              <Logo variant="light" />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed muted-ink">
              Enterprise Technology Consulting for SAP Transformation, Google Cloud Migration,
              Applied AI and Information Security Governance — Delivered with Specialist Partners
              and Senior Oversight.
            </p>

            <div className="mt-7 space-y-3 text-sm">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2.5 text-white/80 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
                {site.email}
              </a>
              <p className="flex items-start gap-2.5 text-white/65">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
                {site.address.full}
              </p>
              <p className="flex items-start gap-2.5 text-white/65">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
                {site.hours}
              </p>
            </div>

            <Link
              to="/contact/"
              className="group mt-7 inline-flex h-11 items-center gap-2 rounded-[3px] bg-primary px-5 text-[12px] font-bold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              Start a Conversation
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="lg:col-span-3">
            <FooterHeading>Services</FooterHeading>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}/`}
                    className="text-[13px] leading-snug text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                  >
                    {service.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <FooterHeading>Company</FooterHeading>
            <ul className="mt-5 space-y-3">
              {[
                { label: "About Us", href: "/about/" },
                { label: "All Services", href: "/services/" },
                { label: "Case Studies", href: "/case-studies/" },
                { label: "Consultation", href: "/consultation/" },
                { label: "Contact", href: "/contact/" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-[13px] text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <FooterHeading>Legal</FooterHeading>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {legalPages.map((page) => (
                <li key={page.slug}>
                  <Link
                    to={`/${page.slug}/`}
                    className="text-[13px] text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                  >
                    {page.title}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[11px] leading-relaxed text-white/35">
              Synergionix Provides Assessment, Strategy and Programme Coordination. Specialist
              Implementation Is Delivered Through Vetted Partner Organisations.
            </p>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-shell flex flex-col gap-4 py-6 text-[11px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {year} Synergionix Technologies. All rights reserved.</p>
          <p className="hidden md:block">Certified ISO 27001 · AIMS Compliant · AI Ethics Committed</p>
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 self-start text-white/60 transition-colors hover:text-white md:self-auto"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
