import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Seo, { webPageSchema } from "@/components/Seo";
import { HeroCapabilityMap } from "@/components/visuals/Diagrams";
import ClientMarquee from "@/components/common/ClientMarquee";
import SectionHeading from "@/components/common/SectionHeading";
import ArrowLink from "@/components/common/ArrowLink";
import CtaBand from "@/components/common/CtaBand";
import { services } from "@/content/services";
import { caseStudies } from "@/content/case-studies";
import { teamMembers } from "@/content/team";
import {
  approachSteps,
  differentiators,
  legacyMetrics,
  partnerModel,
  principles,
  site,
} from "@/content/site";

const homeDescription = site.description;

const heroBenefits = [
  "AIMS & ISMS Compliance Expertise",
  "AI-Powered Business Solutions",
  "Expert Auditing and Audit Training",
  "Digital Transformation Leadership",
];

export default function Home() {
  return (
    <>
      <Seo
        title="Synergionix Technologies | Enterprise Technology Consulting"
        description={homeDescription}
        path="/"
        schema={[
          webPageSchema(
            "Synergionix Technologies | Enterprise Technology Consulting",
            homeDescription,
            "/",
          ),
        ]}
      />

      {/* ------------------------------------------------------------------
          1. Hero
      ------------------------------------------------------------------ */}
      <section className="relative overflow-hidden border-b border-border bg-paper">
        <div
          className="pointer-events-none absolute right-0 top-0 hidden h-full w-[48%] bg-grid-light opacity-70 lg:block"
          aria-hidden="true"
        />
        <div className="container-shell relative grid gap-12 py-14 md:py-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-24">
          <div className="lg:col-span-6 xl:col-span-7">
            <p className="animate-fade-up inline-flex items-center gap-2 border border-primary/20 bg-primary/[0.05] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              AI-Powered Compliance &amp; Transformation
            </p>
            <h1 className="animate-fade-up animation-delay-100 mt-6 max-w-[760px] text-[clamp(2.5rem,5.5vw,4.85rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-ink">
              Build with AI to Break Barriers
              <span className="display-italic mt-2 block font-normal text-primary">
                Backed by Compliance
              </span>
            </h1>
            <p className="animate-fade-up animation-delay-200 mt-7 max-w-xl text-[1.02rem] leading-relaxed text-muted-foreground sm:text-lg">
              Synergionix Tech empowers your business with expert AIMS/ISMS compliance, audit
              training, and cutting-edge AI implementations. We deliver comprehensive solutions that
              ensure regulatory excellence while driving innovation.
            </p>

            <ul className="animate-fade-up animation-delay-200 mt-7 grid gap-2.5 sm:grid-cols-2">
              {heroBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-[13px] font-semibold leading-snug text-foreground/80"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>

            <div className="animate-fade-up animation-delay-300 mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/services/"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-[3px] bg-primary px-6 text-sm font-bold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Discover Our Services
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/case-studies/"
                className="inline-flex h-12 items-center justify-center rounded-[3px] border border-ink/20 bg-white/60 px-6 text-sm font-bold text-ink transition-colors hover:border-ink/50 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                View Case Studies
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 xl:col-span-5">
            <HeroCapabilityMap />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          2. Client marquee
      ------------------------------------------------------------------ */}
      <ClientMarquee />

      {/* ------------------------------------------------------------------
          3. Company introduction
      ------------------------------------------------------------------ */}
      <section className="section-y bg-paper">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="eyebrow">Who We Are</p>
              <h2 className="mt-5 text-[clamp(2.1rem,4.2vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.04em] text-ink">
                A Consultancy Built for the Work Between{" "}
                <span className="display-italic font-normal text-primary">Strategy</span> and
                Delivery.
              </h2>
              <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
                At Synergionix Technologies, we help organisations navigate enterprise technology
                change with a combination of deep compliance expertise, practical AI capability and
                experienced transformation leadership.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                Our team of experienced practitioners and specialist partners delivers end-to-end
                support that keeps organisations ahead of regulatory requirements while making
                technology work in the real operating environment.
              </p>
              <div className="mt-7">
                <ArrowLink to="/about/">More About Synergionix</ArrowLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="max-w-2xl text-xl font-semibold leading-relaxed tracking-[-0.02em] text-ink sm:text-[1.35rem]">
                Technology decisions are business decisions. We bring the structure, specialist
                knowledge and delivery discipline to make them with confidence.
              </p>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
                Whether you are planning a move from SAP ECC to S/4HANA, migrating workloads to
                Google Cloud, putting AI into production or strengthening an ISMS, the challenge is
                rarely the technology alone. It is sequencing the work, owning the risk and bringing
                the right expertise to the table.
              </p>

              <div className="mt-9 grid gap-px border border-border bg-border sm:grid-cols-3">
                {principles.map((principle) => (
                  <div key={principle.number} className="bg-white p-5 sm:p-6">
                    <span className="text-[11px] font-bold tracking-[0.16em] text-primary">
                      {principle.number}
                    </span>
                    <h3 className="mt-3 text-[15px] font-bold leading-snug tracking-[-0.01em] text-ink">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Reported track record */}
          <div className="mt-16">
            <div className="grid grid-cols-2 border-y border-border lg:grid-cols-4">
              {legacyMetrics.map((metric, index) => (
                <div
                  key={metric.label}
                  className={[
                    "px-5 py-7 sm:px-8",
                    index % 2 === 1 ? "border-l border-border" : "",
                    index > 1 ? "border-t border-border lg:border-t-0" : "",
                    "lg:border-l lg:border-border",
                    index === 0 ? "lg:border-l-0" : "",
                  ].join(" ")}
                >
                  <p className="text-[clamp(2rem,3.4vw,2.75rem)] font-extrabold leading-none tracking-[-0.05em] text-ink">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-muted-foreground">
              Track-record figures as reported by Synergionix.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          4. Capabilities
      ------------------------------------------------------------------ */}
      <section className="border-y border-border bg-white" aria-labelledby="capabilities-heading" id="capabilities">
        <div className="container-shell section-y">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow">Capabilities</p>
                <h2
                  id="capabilities-heading"
                  className="mt-5 text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.04em] text-ink"
                >
                  Six Capabilities. One Connected{" "}
                  <span className="display-italic font-normal text-primary">Enterprise</span> View.
                </h2>
                <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
                  From platform migration to AI governance, our services are designed to work
                  together — and to be engaged independently when that is what the moment calls for.
                </p>
                <div className="mt-7">
                  <ArrowLink to="/services/">Explore All Services</ArrowLink>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ol className="border-t border-border">
                {services.map((service, index) => (
                  <li key={service.slug} className="border-b border-border">
                    <Link
                      to={`/services/${service.slug}/`}
                      className="group grid grid-cols-[34px_1fr] gap-x-3 gap-y-4 py-7 sm:grid-cols-[44px_1fr_128px_auto] sm:items-center sm:gap-x-5 sm:py-8"
                    >
                      <span className="pt-1 text-[11px] font-bold tracking-[0.16em] text-primary sm:pt-0">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                            {service.eyebrow}
                          </span>
                          {service.featured && (
                            <span className="border border-primary/25 bg-primary/[0.06] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-primary">
                              Featured Service
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2 text-[clamp(1.35rem,2.3vw,1.9rem)] font-bold leading-tight tracking-[-0.03em] text-ink transition-colors group-hover:text-primary">
                          {service.name}
                        </h3>
                        <p className="mt-2.5 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
                          {service.summary}
                        </p>
                        <div className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1">
                          {service.heroPoints.slice(0, 2).map((point) => (
                            <span
                              key={point}
                              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-foreground/65"
                            >
                              <span className="h-1 w-1 rounded-full bg-primary" aria-hidden="true" />
                              {point}
                            </span>
                          ))}
                        </div>
                      </div>
                      <span className="hidden h-[78px] w-[128px] overflow-hidden border border-border bg-paper sm:block">
                        <img
                          src={service.image}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </span>
                      <span className="col-start-2 hidden h-10 w-10 items-center justify-center border border-border text-ink transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white sm:col-start-auto sm:flex">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          5. Approach
      ------------------------------------------------------------------ */}
      <section className="section-y bg-paper" aria-labelledby="approach-heading">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Our Approach"
            title={
              <>
                A Disciplined Path from{" "}
                <span className="display-italic font-normal text-primary">Ambition</span> to
                Operation.
              </>
            }
            intro="We do not begin with a technology answer. We begin with the facts, make the decisions explicit and then deliver in controlled phases."
          />

          <ol className="mt-12 grid border-t border-border md:grid-cols-4">
            {approachSteps.map((step, index) => (
              <li
                key={step.number}
                className={[
                  "border-b border-border py-8",
                  "md:border-b-0 md:border-r md:px-6",
                  index === 0 ? "md:pl-0" : "",
                  index === approachSteps.length - 1 ? "md:border-r-0 md:pr-0" : "",
                ].join(" ")}
              >
                <span className="inline-flex h-8 items-center text-[11px] font-bold tracking-[0.18em] text-primary">
                  {step.number}
                </span>
                <h3 className="mt-3 text-[1.35rem] font-bold tracking-[-0.02em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          6. Partner ecosystem
      ------------------------------------------------------------------ */}
      <section className="border-y border-border bg-white" id="partners">
        <div className="container-shell section-y">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="eyebrow">Partner Ecosystem</p>
              <h2 className="mt-5 text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.04em] text-ink">
                Specialist Delivery, Without the{" "}
                <span className="display-italic font-normal text-primary">Blind Spots.</span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                No single firm does everything well. Our model combines Synergionix's assessment,
                strategy and programme governance with specialist partners who deliver deep platform
                expertise.
              </p>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                We help you define the problem, choose the right partner and keep the programme
                honest — without adding layers that slow decisions down.
              </p>
              <div className="mt-7">
                <ArrowLink to="/about/#partners">How We Work with Partners</ArrowLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <article className="flex flex-col border border-border bg-paper p-6 sm:p-7">
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
                    SAP
                  </span>
                  <h3 className="mt-3 text-xl font-bold leading-snug tracking-[-0.02em] text-ink">
                    {partnerModel.sap.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                    {partnerModel.sap.description}
                  </p>
                  <p className="mt-auto border-t border-border pt-4 text-[12px] leading-relaxed text-muted-foreground">
                    {partnerModel.sap.note}
                  </p>
                </article>

                <article className="flex flex-col border border-border bg-paper p-6 sm:p-7">
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
                    Google Cloud
                  </span>
                  <h3 className="mt-3 text-xl font-bold leading-snug tracking-[-0.02em] text-ink">
                    {partnerModel.gcp.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                    {partnerModel.gcp.description}
                  </p>
                  <p className="mt-auto border-t border-border pt-4 text-[12px] leading-relaxed text-muted-foreground">
                    {partnerModel.gcp.note}
                  </p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          7. Why Synergionix
      ------------------------------------------------------------------ */}
      <section className="section-y bg-paper">
        <div className="container-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">Why Synergionix</p>
            <h2 className="mt-5 text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.04em] text-ink">
              Senior Judgement. Specialist Delivery. Clear{" "}
              <span className="display-italic font-normal text-primary">Accountability.</span>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
              Enterprise programmes fail on unmanaged dependencies, unclear ownership and
              overconfidence — not usually on the technology itself. Our role is to reduce that
              uncertainty.
            </p>
            <div className="mt-8 border-l-2 border-primary bg-white p-6">
              <p className="text-[17px] font-semibold leading-relaxed tracking-[-0.01em] text-ink">
                Technology decisions should be traceable to a business outcome, a risk owner and a
                plan the organisation can sustain.
              </p>
            </div>
            <div className="mt-8 hidden items-center gap-3 text-[12px] text-muted-foreground sm:flex">
              <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              Independent Advice, Coordinated Delivery
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="border-t border-border">
              {differentiators.map((item, index) => (
                <li
                  key={item.title}
                  className="grid grid-cols-[34px_1fr] gap-x-4 border-b border-border py-6 sm:grid-cols-[44px_1fr]"
                >
                  <span className="pt-1 text-[11px] font-bold tracking-[0.16em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[1.1rem] font-bold tracking-[-0.02em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          8. Selected case studies
      ------------------------------------------------------------------ */}
      <section className="border-y border-border bg-white" id="selected-work">
        <div className="container-shell section-y">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Selected Work"
              title={
                <>
                  Outcomes, Not Just{" "}
                  <span className="display-italic font-normal text-primary">Deliverables.</span>
                </>
              }
              intro="A selection of compliance, AI and security programmes delivered for enterprise clients."
            />
            <div className="shrink-0 pb-1">
              <ArrowLink to="/case-studies/">View All Case Studies</ArrowLink>
            </div>
          </div>

          <div className="mt-11 grid gap-7 lg:grid-cols-3">
            {caseStudies.slice(0, 3).map((study, index) => (
              <article
                key={study.slug}
                className="group flex flex-col border border-border bg-paper transition-shadow hover:shadow-[0_24px_50px_-32px_rgba(11,23,38,0.4)]"
              >
                <Link
                  to={`/case-studies/${study.slug}/`}
                  className="block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label={`Read case study: ${study.title}`}
                >
                  <img
                    src={study.image}
                    alt={study.imageAlt}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                    <span>{study.client}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.duration}</span>
                  </div>
                  <h3 className="mt-3 text-[1.2rem] font-bold leading-snug tracking-[-0.025em] text-ink">
                    <Link
                      to={`/case-studies/${study.slug}/`}
                      className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {study.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
                    {study.summary}
                  </p>
                  <div className="mt-auto pt-6">
                    <ArrowLink to={`/case-studies/${study.slug}/`}>Read Case Study</ArrowLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          9. Team preview
      ------------------------------------------------------------------ */}
      <section className="section-y bg-paper" id="leadership">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Leadership"
              title={
                <>
                  Senior Practitioners,{" "}
                  <span className="display-italic font-normal text-primary">Directly Involved.</span>
                </>
              }
              intro="The people you meet are the people accountable for the work. Our leadership team brings decades of delivery experience across technology, security and transformation."
            />
            <div className="shrink-0 pb-1">
              <ArrowLink to="/about/#team">Meet the Team</ArrowLink>
            </div>
          </div>

          <div className="mt-11 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <article key={member.name} className="flex flex-col bg-white p-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground/70">
                  Synergionix Leadership
                </span>
                <h3 className="mt-4 text-[1.1rem] font-bold leading-snug tracking-[-0.02em] text-ink">
                  {member.name}
                </h3>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.15em] text-primary">
                  {member.role}
                </p>
                <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
                  {member.bio}
                </p>
                <a
                  href={`mailto:${member.email}`}
                  className="mt-auto inline-flex items-center gap-2 pt-5 text-[12px] font-bold text-ink transition-colors hover:text-primary"
                >
                  <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Email
                  <span className="sr-only">{member.name}</span>
                </a>
              </article>
            ))}
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
            Biographies and roles are as published by Synergionix.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
