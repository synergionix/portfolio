import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, Layers, Mail, User } from "lucide-react";
import Seo, { breadcrumbSchema } from "@/components/Seo";
import PageHero from "@/components/common/PageHero";
import CtaBand from "@/components/common/CtaBand";
import ArrowLink from "@/components/common/ArrowLink";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function CaseStudyDetail() {
  const { id } = useParams();
  const study = getCaseStudy(id);

  if (!study) {
    return (
      <>
        <Seo
          title="Case study not found | Synergionix"
          description="The case study you requested could not be found."
          path="/case-studies/"
          noindex
        />
        <section className="section-y bg-paper">
          <div className="container-shell max-w-2xl">
            <p className="eyebrow">Case Study Not Found</p>
            <h1 className="mt-4 text-[clamp(2.2rem,5vw,3.4rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-ink">
              We could not find that case study.
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              The page may have moved. Explore the full set of case studies or get in touch and we
              will point you to the right work.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/case-studies/"
                className="inline-flex h-11 items-center gap-2 rounded-[3px] bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-blue-600"
              >
                View All Case Studies
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact/"
                className="inline-flex h-11 items-center rounded-[3px] border border-border bg-white px-5 text-sm font-bold text-ink transition-colors hover:border-ink/40"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const path = `/case-studies/${study.slug}/`;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Case Studies", href: "/case-studies/" },
    { name: study.title, href: path },
  ];
  const currentIndex = caseStudies.findIndex((item) => item.slug === study.slug);
  const nextStudy = caseStudies[(currentIndex + 1) % caseStudies.length];
  const related = study.relatedServices
    .map((slug) => getService(slug))
    .filter((service): service is NonNullable<ReturnType<typeof getService>> => Boolean(service));

  return (
    <>
      <Seo
        title={study.metaTitle}
        description={study.metaDescription}
        path={path}
        type="article"
        schema={[
          {
            "@type": "WebPage",
            "@id": `${site.url}${path}#webpage`,
            url: `${site.url}${path}`,
            name: study.metaTitle,
            description: study.metaDescription,
            isPartOf: { "@id": `${site.url}/#website` },
            about: { "@id": `${site.url}/#organization` },
            inLanguage: "en",
          },
          {
            "@type": "Article",
            "@id": `${site.url}${path}#article`,
            headline: study.title,
            description: study.metaDescription,
            articleSection: study.category,
            author: { "@id": `${site.url}/#organization` },
            publisher: { "@id": `${site.url}/#organization` },
            mainEntityOfPage: { "@id": `${site.url}${path}#webpage` },
            isPartOf: { "@id": `${site.url}/#website` },
            inLanguage: "en",
          },
          breadcrumbSchema(crumbs),
        ]}
      />

      <PageHero
        tone="ink"
        eyebrow={study.category}
        title={study.title}
        intro={study.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Case studies", href: "/case-studies/" },
          { label: study.category },
        ]}
        aside={
          <div className="border border-white/15 bg-white/[0.04] p-6 sm:p-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-blue-300">
              Engagement at a Glance
            </p>
            <dl className="mt-4 divide-y divide-white/10 text-[13px]">
              <div className="flex items-start gap-3 py-3.5">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
                    Client
                  </dt>
                  <dd className="mt-1 font-semibold text-white">{study.client}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3 py-3.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
                    Duration
                  </dt>
                  <dd className="mt-1 font-semibold text-white">{study.duration}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3 py-3.5">
                <Layers className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
                    Focus
                  </dt>
                  <dd className="mt-1 font-semibold text-white">{study.category}</dd>
                </div>
              </div>
            </dl>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-5">
              <Link
                to="/consultation/"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-[3px] bg-primary px-5 text-[13px] font-bold text-white transition-colors hover:bg-blue-500"
              >
                Discuss a Similar Programme
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/case-studies/"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[3px] border border-white/20 px-5 text-[13px] font-bold text-white transition-colors hover:border-white/45 hover:bg-white/5"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                All Case Studies
              </Link>
            </div>
          </div>
        }
      />

      {/* Results band */}
      <section className="border-b border-border bg-white" aria-labelledby="results-heading">
        <div className="container-shell py-12 md:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Key Results</p>
              <h2
                id="results-heading"
                className="mt-3 text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-[1.1] tracking-[-0.035em] text-ink"
              >
                What the Programme{" "}
                <span className="display-italic font-normal text-primary">Delivered.</span>
              </h2>
            </div>
            <p className="text-[11px] text-muted-foreground sm:pb-1">
              Results as Reported for This Engagement.
            </p>
          </div>

          <ul className="mt-9 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {study.results.map((result, index) => (
              <li key={result} className="flex flex-col bg-paper p-6">
                <span className="text-[11px] font-bold tracking-[0.16em] text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-[14.5px] font-semibold leading-snug tracking-[-0.01em] text-ink">
                  {result}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Narrative */}
      <section className="section-y bg-paper">
        <div className="container-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow">Project Overview</p>
            <h2 className="mt-4 text-[clamp(1.9rem,3.4vw,2.8rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-ink">
              From Initial Challenge to Lasting{" "}
              <span className="display-italic font-normal text-primary">Change.</span>
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-foreground/80">{study.summary}</p>

            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              <div className="border-t-2 border-ink pt-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
                  The Challenge
                </p>
                <h3 className="mt-3 text-[1.35rem] font-bold leading-snug tracking-[-0.025em] text-ink">
                  Where the Organisation Started
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">
                  {study.challenge}
                </p>
              </div>
              <div className="border-t-2 border-primary pt-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
                  Our Solution
                </p>
                <h3 className="mt-3 text-[1.35rem] font-bold leading-snug tracking-[-0.025em] text-ink">
                  What We Designed and Delivered
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">
                  {study.solution}
                </p>
              </div>
            </div>

            <div className="mt-12 border-l-2 border-primary bg-white p-6 sm:p-7">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
                Long-Term Outcomes
              </p>
              <p className="mt-3 text-[16px] font-medium leading-relaxed tracking-[-0.01em] text-ink">
                {study.outcomes}
              </p>
            </div>
          </div>

          {/* Side: visual + technologies */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <figure className="overflow-hidden border border-border">
                <img
                  src={study.detailImage ?? study.image}
                  alt={study.detailImageAlt ?? study.imageAlt}
                  loading="eager"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </figure>

              <div className="mt-6 border border-border bg-white p-6 sm:p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
                  Technologies &amp; Frameworks
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {study.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="border border-border bg-paper px-3 py-1.5 text-[12px] font-semibold text-foreground/75"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border border-border bg-white p-6 sm:p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
                  Related Capabilities
                </p>
                <ul className="mt-4 divide-y divide-border">
                  {related.map((service) => (
                    <li key={service.slug}>
                      <Link
                        to={`/services/${service.slug}/`}
                        className="group flex items-center justify-between gap-4 py-3 text-[13.5px] font-bold text-ink transition-colors hover:text-primary"
                      >
                        {service.name}
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Explore other case studies (compact accordion for small sets) */}
      <section className="border-t border-border bg-white">
        <div className="container-shell section-y">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="eyebrow">More Selected Work</p>
              <h2 className="mt-4 text-[clamp(1.9rem,3.4vw,2.8rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-ink">
                Other Programmes Worth{" "}
                <span className="display-italic font-normal text-primary">Exploring.</span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                Explore how integrated governance, risk and security work comes together across
                different cloud and AI environments.
              </p>
              <div className="mt-7">
                <ArrowLink to="/case-studies/">View All Case Studies</ArrowLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Accordion type="single" collapsible className="border-t border-border">
                {caseStudies
                  .filter((item) => item.slug !== study.slug)
                  .map((item) => (
                    <AccordionItem key={item.slug} value={item.slug} className="border-b border-border">
                      <AccordionTrigger className="py-5 text-left text-[15px] font-bold tracking-[-0.01em] text-ink hover:no-underline [&>svg]:text-primary">
                        <span className="flex flex-col gap-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                            {item.category} · {item.duration}
                          </span>
                          {item.title}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="pb-5 pr-4">
                        <p className="text-[14px] leading-relaxed text-muted-foreground">
                          {item.summary}
                        </p>
                        <Link
                          to={`/case-studies/${item.slug}/`}
                          className="group mt-4 inline-flex items-center gap-2 text-[13px] font-bold text-primary transition-colors hover:text-ink"
                        >
                          Read Case Study
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
              </Accordion>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-border bg-paper p-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    Next Case Study
                  </p>
                  <p className="mt-1 text-[14px] font-bold leading-snug text-ink">
                    {nextStudy.title}
                  </p>
                </div>
                <Link
                  to={`/case-studies/${nextStudy.slug}/`}
                  className="group inline-flex h-10 items-center gap-2 rounded-[3px] border border-ink/20 bg-white px-4 text-[12px] font-bold text-ink transition-colors hover:border-primary hover:text-primary"
                >
                  Read Next
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Start Your Project"
        heading="Ready for Your Transformation?"
        body="Let's discuss how we can help your organisation achieve comparable outcomes. Share your challenge and we will help you frame the path."
      />

      {/* Utility link back to all case studies for keyboard users after long page */}
      <div className="bg-paper">
        <div className="container-shell flex flex-wrap items-center justify-between gap-3 py-5 text-[12px] text-muted-foreground">
          <Link
            to="/case-studies/"
            className="inline-flex items-center gap-2 font-bold text-primary hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to All Case Studies
          </Link>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 font-semibold hover:text-ink"
          >
            <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            {site.email}
          </a>
        </div>
      </div>
    </>
  );
}
