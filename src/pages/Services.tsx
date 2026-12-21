import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Seo, { breadcrumbSchema } from "@/components/Seo";
import PageHero from "@/components/common/PageHero";
import CtaBand from "@/components/common/CtaBand";
import { services } from "@/content/services";
import { site } from "@/content/site";

const title = "Enterprise Technology Services | Synergionix";
const description =
  "Explore Synergionix services: AI and agentic AI solutions, AI transformation, ISMS compliance, AIMS compliance, SAP ECC to S/4HANA migration and Google Cloud migration.";

const engagementModels = [
  {
    number: "01",
    title: "Advisory",
    description:
      "A focused assessment, business case or roadmap to help leadership make a confident decision before committing to a larger programme.",
  },
  {
    number: "02",
    title: "Programme Coordination",
    description:
      "Synergionix leads governance, planning, partner coordination, risk management and quality assurance across a multi-party transformation.",
  },
  {
    number: "03",
    title: "Specialist Delivery",
    description:
      "For AI, compliance and audit engagements, our practitioners work directly with your teams to design, implement and build capability.",
  },
];

export default function Services() {
  return (
    <>
      <Seo
        title={title}
        description={description}
        path="/services/"
        schema={[
          {
            "@type": "CollectionPage",
            "@id": `${site.url}/services/#webpage`,
            url: `${site.url}/services/`,
            name: title,
            description,
            isPartOf: { "@id": `${site.url}/#website` },
            about: { "@id": `${site.url}/#organization` },
            inLanguage: "en",
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: services.length,
              itemListElement: services.map((service, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: service.name,
                url: `${site.url}/services/${service.slug}/`,
              })),
            },
          },
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Services", href: "/services/" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Services"
        title={
          <>
            Six Independent Offerings. One Connected{" "}
            <span className="display-italic font-normal text-primary">Enterprise View.</span>
          </>
        }
        intro="Start with AI and assurance or with platform transformation — every offering is scoped, priced and delivered independently, and can be combined when your programme calls for it."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        aside={
          <div className="border border-border bg-white p-6 sm:p-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
              On This Page
            </p>
            <ul className="mt-4 divide-y divide-border">
              {services.map((service, index) => (
                <li key={service.slug}>
                  <a
                    href={`#${service.slug}`}
                    className="flex items-center justify-between gap-3 py-3 text-[13.5px] font-bold text-ink transition-colors hover:text-primary"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-[10px] font-bold tracking-[0.16em] text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {service.navLabel}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-border pt-4">
              <p className="text-[12px] leading-relaxed text-muted-foreground">
                Not Sure Which Service Fits? A Short Conversation Is Usually the Fastest Way to
                Find Out.
              </p>
              <Link
                to="/contact/"
                className="mt-2 inline-flex items-center gap-2 text-[12px] font-bold text-primary hover:text-ink"
              >
                Talk to Our Team
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        }
      />

      <section className="bg-paper">
        <div className="container-shell">
          <div className="divide-y divide-border">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.slug}
                  id={service.slug}
                  className="grid scroll-mt-28 gap-8 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16"
                >
                  <div className="lg:col-span-5">
                    <div className="relative overflow-hidden border border-border bg-white">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading={index < 2 ? "eager" : "lazy"}
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center border border-primary/20 bg-primary/[0.06] text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                        {service.eyebrow}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground/70">
                        {String(index + 1).padStart(2, "0")} / 06
                      </span>
                      {service.featured && (
                        <span className="border border-primary/25 bg-primary/[0.06] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-primary">
                          Featured Service
                        </span>
                      )}
                    </div>

                    <h2 className="mt-4 max-w-2xl text-[clamp(1.65rem,3vw,2.35rem)] font-extrabold leading-[1.1] tracking-[-0.035em] text-ink">
                      {service.name}
                    </h2>
                    <p className="mt-3 max-w-2xl text-[15px] font-semibold leading-relaxed text-foreground/80">
                      {service.tagline}
                    </p>
                    <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">
                      {service.summary}
                    </p>

                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {service.capabilities.slice(0, 4).map((capability) => (
                        <li key={capability.title} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          <span className="text-[13.5px] font-semibold leading-snug text-foreground/80">
                            {capability.title}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-muted-foreground">
                      {service.technologies.slice(0, 4).map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>

                    <div className="mt-7">
                      <Link
                        to={`/services/${service.slug}/`}
                        className="group inline-flex items-center gap-2 border-b border-primary/40 pb-1 text-[13px] font-bold text-primary transition-colors hover:border-ink hover:text-ink"
                      >
                        Explore {service.navLabel}
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className="border-t border-border bg-white">
        <div className="container-shell section-y">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow">Engagement Models</p>
              <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.06] tracking-[-0.04em] text-ink">
                Choose the Level of{" "}
                <span className="display-italic font-normal text-primary">Support</span> You Need.
              </h2>
            </div>
            <p className="text-[14px] leading-relaxed text-muted-foreground lg:col-span-4">
              Engagements are shaped around your internal capability, risk appetite and timeline.
              We will recommend the lightest model that gives you the confidence to proceed.
            </p>
          </div>

          <div className="mt-11 grid gap-px border border-border bg-border md:grid-cols-3">
            {engagementModels.map((model) => (
              <article key={model.number} className="bg-paper p-7 sm:p-8">
                <span className="text-[11px] font-bold tracking-[0.18em] text-primary">
                  {model.number}
                </span>
                <h3 className="mt-4 text-[1.4rem] font-bold tracking-[-0.025em] text-ink">
                  {model.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                  {model.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Start a Conversation"
        heading="Not Sure Where to Start? Start with the Problem."
        body="Tell us what is changing, what is stuck or what you need to decide. We will help you frame the right next step."
      />
    </>
  );
}
