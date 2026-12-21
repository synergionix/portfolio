import { Link } from "react-router-dom";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Monitor,
  Users,
} from "lucide-react";
import Seo, { breadcrumbSchema } from "@/components/Seo";
import PageHero from "@/components/common/PageHero";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { site } from "@/content/site";

const title = "Schedule a Consultation | Synergionix";
const description =
  "Book a 30–60 minute consultation with Synergionix senior consultants on SAP S/4HANA migration, Google Cloud, AI adoption or ISO 42001 / ISO 27001 compliance.";

const consultationBenefits = [
  "Expert analysis of your current systems",
  "Customized solution recommendations",
  "Implementation roadmap planning",
  "ROI and projected growth estimates",
  "No-obligation assessment",
];

const whatToExpectPoints = [
  "45-minute consultation with our experts",
  "Detailed assessment of your requirements",
  "Project timeline and cost estimate",
];

const whyChoose = [
  "Dual expertise in AI & Compliance",
  "Certified and experienced professionals",
  "Custom solutions for your business",
  "Dedicated to long-term partnership",
];

export default function Consultation() {
  return (
    <>
      <Seo
        title={title}
        description={description}
        path="/consultation/"
        schema={[
          {
            "@type": "WebPage",
            "@id": `${site.url}/consultation/#webpage`,
            url: `${site.url}/consultation/`,
            name: title,
            description,
            isPartOf: { "@id": `${site.url}/#website` },
            about: { "@id": `${site.url}/#organization` },
            inLanguage: "en",
          },
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Consultation", href: "/consultation/" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Consultation"
        title={
          <>
            Schedule Your{" "}
            <span className="display-italic font-normal text-primary">Consultation.</span>
          </>
        }
        intro="Get expert advice tailored to your business needs. Our consultants will help you identify opportunities and create a roadmap for success."
        crumbs={[{ label: "Home", href: "/" }, { label: "Consultation" }]}
        aside={
          <div className="grid gap-px border border-border bg-border sm:grid-cols-3">
            {[
              { icon: Clock, label: "30–60 Minutes" },
              { icon: Users, label: "Expert Consultants" },
              { icon: Calendar, label: "Flexible Scheduling" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="bg-white px-4 py-5 text-center sm:px-3">
                  <Icon className="mx-auto h-5 w-5 text-primary" aria-hidden="true" />
                  <p className="mt-2.5 text-[12px] font-bold leading-snug text-ink">{item.label}</p>
                </div>
              );
            })}
          </div>
        }
      />

      <section className="section-y bg-paper">
        <div className="container-shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <div className="border border-border bg-white p-6 sm:p-8 lg:p-10">
              <p className="eyebrow">Book Your Consultation</p>
              <h2 className="mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink">
                A Focused Conversation, Built Around Your Priorities.
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                Fill out the form below and we'll get back to you within 24 hours to confirm the
                appointment.
              </p>
              <div className="mt-8">
                <EnquiryForm variant="consultation" />
              </div>
            </div>
          </div>

          {/* Side panels */}
          <div className="space-y-5 lg:col-span-5">
            <div className="border border-border bg-white p-6 sm:p-7">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                What to Expect
              </p>
              <ul className="mt-5 space-y-3">
                {[...consultationBenefits, ...whatToExpectPoints].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-foreground/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-ink relative overflow-hidden p-6 sm:p-7">
              <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-70" aria-hidden="true" />
              <div className="relative">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-blue-300">
                  Why Choose Synergionix Technologies?
                </p>
                <ul className="mt-5 space-y-3">
                  {whyChoose.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-white/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
              <div className="bg-white p-6">
                <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  Available Times
                </p>
                <p className="mt-3 text-[13.5px] font-semibold leading-snug text-ink">
                  Monday – Friday: 9:00 AM – 6:00 PM
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
                  Time zones: IST, EST
                </p>
              </div>
              <div className="bg-white p-6">
                <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                  <Monitor className="h-4 w-4" aria-hidden="true" />
                  Format
                </p>
                <p className="mt-3 text-[13.5px] font-semibold leading-snug text-ink">
                  Online Meeting
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
                  Meeting details are shared once your slot is confirmed.
                </p>
              </div>
            </div>

            <div className="border border-border bg-white p-6 sm:p-7">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
                <Users className="h-4 w-4" aria-hidden="true" />
                Who You'll Meet
              </p>
              <p className="mt-4 text-[15px] font-semibold leading-relaxed tracking-[-0.01em] text-ink">
                Senior consultants with 30+ years of experience in Software and Business
                Transformation.
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                Prefer to send a written brief first?{" "}
                <Link to="/contact/" className="font-semibold text-primary hover:underline">
                  Use the Contact Form
                </Link>{" "}
                or email{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-primary hover:underline"
                >
                  {site.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>

      </section>
    </>
  );
}
