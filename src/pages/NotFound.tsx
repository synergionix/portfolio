import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Compass, FileQuestion, Mail } from "lucide-react";
import Seo from "@/components/Seo";
import { LogoMark } from "@/components/brand/Logo";
import { site } from "@/content/site";

const helpfulLinks = [
  { label: "Services", description: "AI, SAP, Google Cloud and Assurance Capabilities", href: "/services/" },
  { label: "Case Studies", description: "Selected Compliance, AI and Security Programmes", href: "/case-studies/" },
  { label: "About Us", description: "Our Approach, Partner Model and Leadership Team", href: "/about/" },
  { label: "Contact", description: "Start a Conversation with Our Team", href: "/contact/" },
  { label: "Consultation", description: "Schedule a 30–60 Minute Working Session", href: "/consultation/" },
];

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found | Synergionix Technologies"
        description="The page you requested could not be found. Explore Synergionix services, case studies or contact the team."
        path="/"
        noindex
      />

      <section className="relative overflow-hidden bg-paper">
        <div
          className="pointer-events-none absolute right-0 top-0 hidden h-full w-[46%] bg-grid-light opacity-70 lg:block"
          aria-hidden="true"
        />
        <div className="container-shell relative py-20 md:py-28 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="eyebrow">
                <span className="inline-block h-px w-5 bg-primary/60" aria-hidden="true" />
                Error 404
              </p>
              <div className="mt-6 flex items-center gap-3 text-primary">
                <FileQuestion className="h-7 w-7" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em]">
                  Page Not Found
                </span>
              </div>
              <h1 className="mt-5 max-w-2xl text-[clamp(2.6rem,6vw,4.8rem)] font-extrabold leading-[1.0] tracking-[-0.05em] text-ink">
                This Page Could Not Be{" "}
                <span className="display-italic font-normal text-primary">Found.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-muted-foreground sm:text-lg">
                The page may have moved, or the address may be incomplete. Use the links below to
                find what you need — or tell us what you were looking for and we will point you in
                the right direction.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-[3px] bg-primary px-6 text-sm font-bold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <ArrowLeft
                    className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                  Return to Homepage
                </Link>
                <Link
                  to="/services/"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[3px] border border-ink/20 bg-white px-6 text-sm font-bold text-ink transition-colors hover:border-ink/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <a
                href={`mailto:${site.email}`}
                className="mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-muted-foreground transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                {site.email}
              </a>
            </div>

            <div className="lg:col-span-5">
              <div className="surface-ink relative overflow-hidden border border-white/10 p-6 shadow-[0_30px_70px_-40px_rgba(11,23,38,0.6)] sm:p-8">
                <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-75" aria-hidden="true" />
                <LogoMark className="pointer-events-none absolute -bottom-10 -right-4 h-44 w-auto text-white/[0.06]" />
                <div className="relative">
                  <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-blue-300">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    Popular Destinations
                  </p>
                  <ul className="mt-5 divide-y divide-white/10">
                    {helpfulLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          to={link.href}
                          className="group flex items-start justify-between gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                        >
                          <span>
                            <span className="block text-[15px] font-bold text-white transition-colors group-hover:text-blue-200">
                              {link.label}
                            </span>
                            <span className="mt-0.5 block text-[12.5px] leading-snug text-white/50">
                              {link.description}
                            </span>
                          </span>
                          <ArrowRight
                            className="mt-1 h-4 w-4 shrink-0 text-blue-300 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
