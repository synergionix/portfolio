import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Seo, { breadcrumbSchema } from "@/components/Seo";
import PageHero from "@/components/common/PageHero";
import CtaBand from "@/components/common/CtaBand";
import { caseStudies } from "@/content/case-studies";
import { site } from "@/content/site";

const title = "Case Studies | Synergionix";
const description =
  "Explore Synergionix case studies across ISO 42001 AIMS, ISO 27001 ISMS, cloud security and AI-powered information security for enterprise and SaaS organisations.";

export default function CaseStudies() {
  return (
    <>
      <Seo
        title={title}
        description={description}
        path="/case-studies/"
        schema={[
          {
            "@type": "CollectionPage",
            "@id": `${site.url}/case-studies/#webpage`,
            url: `${site.url}/case-studies/`,
            name: title,
            description,
            isPartOf: { "@id": `${site.url}/#website` },
            about: { "@id": `${site.url}/#organization` },
            inLanguage: "en",
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: caseStudies.length,
              itemListElement: caseStudies.map((study, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: study.title,
                url: `${site.url}/case-studies/${study.slug}/`,
              })),
            },
          },
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Case studies", href: "/case-studies/" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Case Studies"
        title={
          <>
            Selected Work. Measurable{" "}
            <span className="display-italic font-normal text-primary">Outcomes.</span>
          </>
        }
        intro="A Selection of Compliance, AI and Security Programmes Delivered for Enterprise Clients — From Integrated AIMS and ISMS Rollouts to AI-Powered Cloud Security."
        crumbs={[{ label: "Home", href: "/" }, { label: "Case Studies" }]}
        aside={
          <div className="border border-border bg-white p-6 sm:p-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
              On This Page
            </p>
            <ul className="mt-4 divide-y divide-border">
              {caseStudies.map((study, index) => (
                <li key={study.slug}>
                  <a
                    href={`#${study.slug}`}
                    className="group flex items-start gap-3 py-3.5"
                  >
                    <span className="pt-0.5 text-[11px] font-bold tracking-[0.16em] text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-[13px] font-bold leading-snug text-ink transition-colors group-hover:text-primary">
                      {study.title}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-border pt-4 text-[12px] leading-relaxed text-muted-foreground">
              Results and Figures Are as Reported for Each Engagement.
            </p>
          </div>
        }
      />

      <section className="section-y bg-paper">
        <div className="container-shell space-y-10 lg:space-y-14">
          {caseStudies.map((study, index) => (
            <article
              key={study.slug}
              id={study.slug}
              className="grid scroll-mt-28 gap-0 border border-border bg-white lg:grid-cols-12"
            >
              <div className="order-1 h-full lg:col-span-5">
                <Link
                  to={`/case-studies/${study.slug}/`}
                  className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                  aria-label={`Read case study: ${study.title}`}
                  tabIndex={-1}
                >
                  <img
                    src={study.image}
                    alt={study.imageAlt}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full min-h-[240px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
              </div>

              <div className="order-2 flex flex-col p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  <span className="text-primary">{study.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.duration}</span>
                </div>

                <h2 className="mt-3 max-w-2xl text-[clamp(1.45rem,2.6vw,2.1rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink">
                  <Link
                    to={`/case-studies/${study.slug}/`}
                    className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {study.title}
                  </Link>
                </h2>

                <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">
                  {study.summary}
                </p>

                <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {study.results.slice(0, 2).map((result) => (
                    <li key={result} className="flex items-start gap-2.5 text-[13px] leading-snug text-foreground/80">
                      <span
                        className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      {result}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {study.technologies.slice(0, 3).map((technology) => (
                    <span
                      key={technology}
                      className="border border-border bg-paper px-2.5 py-1 text-[11px] font-semibold text-foreground/70"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-4 pt-7">
                  <Link
                    to={`/case-studies/${study.slug}/`}
                    className="group inline-flex items-center gap-2 text-[13px] font-bold text-primary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Read Case Study
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <span className="flex h-9 w-9 items-center justify-center border border-border text-muted-foreground">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Your Programme"
        heading="Let's Talk About the Outcome You Need."
        body="Every engagement starts with the same question: what needs to change, and what is the most credible way to get there? Share your context and we will help you frame the next step."
      />
    </>
  );
}
