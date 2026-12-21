import { Link, useParams } from "react-router-dom";
import { ArrowRight, Check, Mail } from "lucide-react";
import Seo, { breadcrumbSchema } from "@/components/Seo";
import PageHero from "@/components/common/PageHero";
import SectionHeading from "@/components/common/SectionHeading";
import ArrowLink from "@/components/common/ArrowLink";
import CtaBand from "@/components/common/CtaBand";
import { CloudMigrationDiagram, SapTimelineDiagram } from "@/components/visuals/Diagrams";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getRelatedServices, getService } from "@/content/services";
import { site } from "@/content/site";

export default function ServiceDetail() {
  const { id } = useParams();
  const service = getService(id);

  if (!service) {
    return (
      <>
        <Seo
          title="Service not found | Synergionix"
          description="The service page you requested could not be found."
          path="/services/"
          noindex
        />
        <section className="section-y bg-paper">
          <div className="container-shell max-w-2xl">
            <p className="eyebrow">Service Not Found</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-ink">
              We could not find that service.
            </h1>
            <p className="mt-4 text-muted-foreground">
              The page may have moved. Explore our full service portfolio or contact the team and we
              will point you in the right direction.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/services/"
                className="inline-flex h-11 items-center gap-2 rounded-[3px] bg-primary px-5 text-sm font-bold text-white hover:bg-blue-600"
              >
                View All Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact/"
                className="inline-flex h-11 items-center rounded-[3px] border border-border bg-white px-5 text-sm font-bold text-ink hover:border-ink/40"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const Icon = service.icon;
  const related = getRelatedServices(service);
  const path = `/services/${service.slug}/`;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services/" },
    { name: service.name, href: path },
  ];

  const serviceSchema = {
    "@type": "Service",
    "@id": `${site.url}${path}#service`,
    name: service.name,
    serviceType: service.navLabel,
    description: service.metaDescription,
    provider: { "@id": `${site.url}/#organization` },
    url: `${site.url}${path}`,
    isPartOf: { "@id": `${site.url}/#website` },
  };

  const faqSchema = {
    "@type": "FAQPage",
    "@id": `${site.url}${path}#faq`,
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const webPageSchema = {
    "@type": "WebPage",
    "@id": `${site.url}${path}#webpage`,
    url: `${site.url}${path}`,
    name: service.metaTitle,
    description: service.metaDescription,
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#organization` },
    mainEntity: { "@id": `${site.url}${path}#service` },
    inLanguage: "en",
  };

  return (
    <>
      <Seo
        title={service.metaTitle}
        description={service.metaDescription}
        path={path}
        schema={[webPageSchema, serviceSchema, breadcrumbSchema(crumbs), faqSchema]}
      />

      <PageHero
        tone="ink"
        eyebrow={service.eyebrow}
        title={service.name}
        intro={service.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/" },
          { label: service.name },
        ]}
        aside={
          <div className="border border-white/15 bg-white/[0.04] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <span className="flex h-11 w-11 items-center justify-center border border-blue-300/30 bg-blue-400/10 text-blue-200">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                Independent Offering
              </span>
            </div>
            <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.22em] text-blue-300">
              At a Glance
            </p>
            <ul className="mt-3 space-y-3">
              {service.heroPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-[13.5px] leading-snug text-white/80">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-5">
              <Link
                to="/contact/"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-[3px] bg-primary px-5 text-[13px] font-bold text-white transition-colors hover:bg-blue-500"
              >
                Discuss This Service
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/consultation/"
                className="inline-flex h-11 items-center justify-center rounded-[3px] border border-white/20 px-5 text-[13px] font-bold text-white transition-colors hover:border-white/45 hover:bg-white/5"
              >
                Book a Consultation
              </Link>
            </div>
          </div>
        }
      />

      {/* Challenge */}
      <section className="section-y bg-paper">
        <div className="container-shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">The Challenge</p>
            <h2 className="mt-5 text-[clamp(2rem,3.8vw,3.2rem)] font-extrabold leading-[1.07] tracking-[-0.04em] text-ink">
              {service.challenge.title}
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
              {service.challenge.intro}
            </p>
            <div className="mt-7 border-l-2 border-primary bg-white p-5">
              <p className="text-[13px] font-semibold leading-relaxed text-foreground/80">
                {service.tagline}
              </p>
            </div>
            <figure className="mt-7 overflow-hidden border border-border bg-white">
              <img
                src={service.image}
                alt={service.imageAlt}
                loading="eager"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </figure>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
              What We Typically See
            </p>
            <ul className="mt-4 border-t border-border">
              {service.challenge.points.map((point, index) => (
                <li
                  key={point}
                  className="grid grid-cols-[34px_1fr] gap-4 border-b border-border py-4 text-[14px] leading-relaxed text-foreground/80 sm:grid-cols-[44px_1fr]"
                >
                  <span className="pt-0.5 text-[11px] font-bold tracking-[0.16em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-y border-border bg-white">
        <div className="container-shell section-y">
          <SectionHeading
            eyebrow="What We Do"
            title={
              <>
                Capabilities That Move the Programme{" "}
                <span className="display-italic font-normal text-primary">Forward.</span>
              </>
            }
            intro={service.description}
          />

          <div className="mt-11 grid gap-x-10 gap-y-0 md:grid-cols-2">
            {service.capabilities.map((capability, index) => (
              <div
                key={capability.title}
                className="grid grid-cols-[36px_1fr] gap-4 border-t border-border py-6 sm:grid-cols-[46px_1fr]"
              >
                <span className="pt-1 text-[11px] font-bold tracking-[0.16em] text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[1.12rem] font-bold leading-snug tracking-[-0.02em] text-ink">
                    {capability.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                    {capability.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Migration scenarios (GCP) */}
      {service.scenarios && (
        <section className="section-y bg-paper">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Migration Scenarios"
              title={
                <>
                  Wherever You Are Starting From, the Destination Is{" "}
                  <span className="display-italic font-normal text-primary">Google Cloud.</span>
                </>
              }
              intro="The migration path changes with your source environment, workload profile and operating model. These are the scenarios we structure most often."
            />
            <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {service.scenarios.map((scenario, index) => (
                <article key={scenario.title} className="bg-white p-6 sm:p-7">
                  <span className="text-[11px] font-bold tracking-[0.16em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-[1.15rem] font-bold leading-snug tracking-[-0.02em] text-ink">
                    {scenario.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                    {scenario.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Callout: SAP / GCP delivery or maintenance */}
      {service.callout && (
        <section className="border-y border-border bg-paper">
          <div className="container-shell section-y">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="eyebrow">{service.callout.eyebrow}</p>
                <h2 className="mt-5 text-[clamp(1.9rem,3.5vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-ink">
                  {service.callout.title}
                </h2>
                <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
                  {service.callout.body}
                </p>
                {service.callout.points && (
                  <ul className="mt-6 space-y-3 border-t border-border pt-5">
                    {service.callout.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-foreground/80">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
                {service.callout.note && (
                  <p className="mt-5 border-l-2 border-accent/70 bg-white p-4 text-[12px] leading-relaxed text-muted-foreground">
                    {service.callout.note}
                  </p>
                )}
              </div>
              <div className="lg:col-span-7">
                {service.slug === "sap-s4hana-migration" ? (
                  <SapTimelineDiagram />
                ) : service.slug === "google-cloud-migration" ? (
                  <CloudMigrationDiagram />
                ) : null}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Approach */}
      <section className="section-y bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="How We Work"
            title={service.approach.title}
            intro={service.approach.intro}
          />

          <ol className="mt-11 grid gap-x-8 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
            {service.approach.phases.map((phase) => (
              <li key={phase.number} className="border-t border-border pt-5">
                <span className="text-[11px] font-bold tracking-[0.18em] text-primary">
                  {phase.number}
                </span>
                <h3 className="mt-3 text-[1.2rem] font-bold tracking-[-0.02em] text-ink">
                  {phase.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                  {phase.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Outcomes + deliverables */}
      <section className="border-y border-border bg-paper">
        <div className="container-shell section-y">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="eyebrow">Business Outcomes</p>
              <h2 className="mt-5 text-[clamp(1.9rem,3.5vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-ink">
                What Changes for Your{" "}
                <span className="display-italic font-normal text-primary">Organisation.</span>
              </h2>
              <ul className="mt-7 space-y-4">
                {service.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3 text-[15px] leading-relaxed text-foreground/80">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center border border-primary/25 bg-primary/[0.06] text-primary">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-border bg-white p-7 sm:p-8">
                <p className="eyebrow">Typical Deliverables</p>
                <ul className="mt-5 divide-y divide-border">
                  {service.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-3 py-3 text-[14px] leading-snug text-foreground/80"
                    >
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
              Frameworks, Platforms and Technologies
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.technologies.map((technology) => (
                <span
                  key={technology}
                  className="border border-border bg-white px-3 py-1.5 text-[12px] font-semibold text-foreground/75"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-y bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">Frequently Asked</p>
            <h2 className="mt-5 text-[clamp(1.9rem,3.5vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-ink">
              Questions Worth Asking{" "}
              <span className="display-italic font-normal text-primary">Early.</span>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
              Have a question that is not covered here? Email{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-semibold text-primary hover:underline"
              >
                {site.email}
              </a>{" "}
              and we will respond directly.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-5 inline-flex items-center gap-2 text-[13px] font-bold text-primary hover:text-ink"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Ask a Question
            </a>
          </div>

          <div className="lg:col-span-8">
            <Accordion type="single" collapsible className="border-t border-border">
              {service.faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index}`} className="border-b border-border">
                  <AccordionTrigger className="py-5 text-left text-[15px] font-bold tracking-[-0.01em] text-ink hover:no-underline [&>svg]:text-primary">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pr-6 text-[14px] leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Related services */}
      {related.length > 0 && (
        <section className="border-t border-border bg-paper">
          <div className="container-shell section-y">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Connected Capabilities"
                title={
                  <>
                    Often Considered{" "}
                    <span className="display-italic font-normal text-primary">Together.</span>
                  </>
                }
              />
              <div className="shrink-0 pb-1">
                <ArrowLink to="/services/">View All Services</ArrowLink>
              </div>
            </div>

            <div className="mt-10 grid gap-px border border-border bg-border md:grid-cols-3">
              {related.map((item) => {
                const RelatedIcon = item.icon;
                return (
                  <Link
                    key={item.slug}
                    to={`/services/${item.slug}/`}
                    className="group flex flex-col bg-white p-6 transition-colors hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <RelatedIcon className="h-5 w-5 text-primary" aria-hidden="true" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                        {item.eyebrow}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[1.2rem] font-bold leading-snug tracking-[-0.025em] text-ink transition-colors group-hover:text-primary">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[12px] font-bold text-primary">
                      Explore Service
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        eyebrow={service.eyebrow}
        heading={`Let's Talk About Your ${service.navLabel} Priorities.`}
        body="Share where you are today and what you need to achieve. We will help you frame the problem, test the options and decide on a practical next step."
      />
    </>
  );
}
