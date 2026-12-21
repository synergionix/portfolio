import { Link } from "react-router-dom";
import { ArrowRight, Clock, LifeBuoy, Mail, MapPin } from "lucide-react";
import Seo, { breadcrumbSchema } from "@/components/Seo";
import PageHero from "@/components/common/PageHero";
import SectionHeading from "@/components/common/SectionHeading";
import ArrowLink from "@/components/common/ArrowLink";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { site } from "@/content/site";

const title = "Contact Synergionix | Start a Conversation";
const description =
  "Contact Synergionix Technologies in Bengaluru about SAP ECC to S/4HANA migration, Google Cloud migration, AI solutions or AIMS and ISMS compliance. Email info@synergionix.com.";

const contactCards = [
  {
    icon: Mail,
    title: "Email",
    lines: [{ text: site.email, href: `mailto:${site.email}` }],
    note: "For new enquiries, proposals and partnership questions.",
  },
  {
    icon: MapPin,
    title: "Office",
    lines: [{ text: site.address.full }],
    note: "We work with clients across geographies, online and on site.",
  },
  {
    icon: Clock,
    title: "Business Hours",
    lines: [{ text: "Monday – Friday · 9:00 AM – 6:00 PM IST" }],
    note: "Consultation calls can also be scheduled in EST.",
  },
  {
    icon: LifeBuoy,
    title: "Existing Clients",
    lines: [{ text: site.supportEmail, href: `mailto:${site.supportEmail}` }],
    note: "For support on active engagements and compliance queries.",
  },
];

export default function Contact() {
  return (
    <>
      <Seo
        title={title}
        description={description}
        path="/contact/"
        schema={[
          {
            "@type": "ContactPage",
            "@id": `${site.url}/contact/#webpage`,
            url: `${site.url}/contact/`,
            name: title,
            description,
            isPartOf: { "@id": `${site.url}/#website` },
            about: { "@id": `${site.url}/#organization` },
            inLanguage: "en",
          },
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Contact", href: "/contact/" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let's Co-Build Your{" "}
            <span className="display-italic font-normal text-primary">Future.</span>
          </>
        }
        intro="Ready to transform your business? Let's discuss how our expert team can help you achieve your technology and compliance objectives."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        aside={
          <div className="border border-border bg-white p-6 sm:p-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
              Prefer to Talk It Through?
            </p>
            <p className="mt-3 text-[15px] font-semibold leading-relaxed tracking-[-0.01em] text-ink">
              Book a 30–60 minute consultation with a senior consultant.
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
              Choose a date and time that suits you and tell us what you are trying to solve. We
              will confirm within 24 hours.
            </p>
            <Link
              to="/consultation/"
              className="group mt-5 inline-flex h-11 items-center gap-2 rounded-[3px] border border-ink/20 bg-paper px-5 text-[13px] font-bold text-ink transition-colors hover:border-ink/50 hover:bg-white"
            >
              Schedule a Consultation
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        }
      />

      <section className="section-y bg-paper">
        <div className="container-shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <div className="border border-border bg-white p-6 sm:p-8 lg:p-10">
              <p className="eyebrow">Send a Message</p>
              <h2 className="mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink">
                Tell Us What Needs to Change.
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                Share your current landscape, priorities and timeline. We will respond within 24
                hours with a clear view of the right next step.
              </p>
              <div className="mt-8">
                <EnquiryForm variant="contact" />
              </div>
            </div>
          </div>

          {/* Contact information */}
          <div className="lg:col-span-5">
            <p className="eyebrow">Contact Details</p>
            <h2 className="mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink">
              Other Ways to Reach{" "}
              <span className="display-italic font-normal text-primary">Us.</span>
            </h2>

            <div className="mt-8 border-t border-border">
              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="grid grid-cols-[42px_1fr] gap-4 border-b border-border py-6"
                  >
                    <span className="flex h-10 w-10 items-center justify-center border border-primary/20 bg-primary/[0.06] text-primary">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                        {card.title}
                      </h3>
                      <div className="mt-1.5 space-y-1">
                        {card.lines.map((line) =>
                          line.href ? (
                            <a
                              key={line.text}
                              href={line.href}
                              className="block break-words text-[16px] font-bold tracking-[-0.01em] text-ink transition-colors hover:text-primary"
                            >
                              {line.text}
                            </a>
                          ) : (
                            <p
                              key={line.text}
                              className="text-[15px] font-semibold leading-snug text-ink"
                            >
                              {line.text}
                            </p>
                          ),
                        )}
                      </div>
                      <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                        {card.note}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 border-l-2 border-primary bg-white p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
                What Happens Next
              </p>
              <ol className="mt-4 space-y-3.5">
                {[
                  "We review your enquiry and match it to the right senior practitioner.",
                  "A short introductory call to understand scope, constraints and goals.",
                  "A written summary of the recommended next step — with no obligation.",
                ].map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-[13.5px] leading-relaxed text-foreground/80">
                    <span className="pt-0.5 text-[11px] font-bold tracking-[0.14em] text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="border-t border-border bg-white">
        <div className="container-shell section-y">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionHeading
                eyebrow="Ready to Get Started?"
                title={
                  <>
                    Bring Us the Decision You Are Trying to{" "}
                    <span className="display-italic font-normal text-primary">Make.</span>
                  </>
                }
                intro="Schedule a consultation with our experts to discuss your specific requirements and learn how we can help transform your business."
              />
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <Link
                to="/consultation/"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-[3px] bg-primary px-6 text-sm font-bold text-white transition-colors hover:bg-blue-600"
              >
                Schedule Consultation
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <ArrowLink to="/services/">Explore Our Services</ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
