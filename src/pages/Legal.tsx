import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, Clock, Mail, ShieldCheck } from "lucide-react";
import Seo, { breadcrumbSchema } from "@/components/Seo";
import PageHero from "@/components/common/PageHero";
import { getLegalPage, legalPages } from "@/content/legal";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export default function Legal() {
  const location = useLocation();
  const slug = location.pathname.replace(/^\/|\/$/g, "");
  const page = getLegalPage(slug);

  if (!page) {
    return (
      <>
        <Seo
          title="Page not found | Synergionix"
          description="The page you requested could not be found."
          path="/"
          noindex
        />
        <section className="section-y bg-paper">
          <div className="container-shell max-w-2xl">
            <p className="eyebrow">Not Found</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-ink">
              We could not find that page.
            </h1>
            <p className="mt-4 text-muted-foreground">
              Return to the Homepage or Review Our Legal and Policy Pages Below.
            </p>
            <div className="mt-7">
              <Link
                to="/"
                className="inline-flex h-11 items-center gap-2 rounded-[3px] bg-primary px-5 text-sm font-bold text-white hover:bg-blue-600"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Home
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const path = `/${page.slug}/`;
  const title = `${page.title} | Synergionix Technologies`;
  const description = `${page.summary} Last updated ${page.lastUpdated}.`;

  return (
    <>
      <Seo
        title={title}
        description={description}
        path={path}
        schema={[
          {
            "@type": "WebPage",
            "@id": `${site.url}${path}#webpage`,
            url: `${site.url}${path}`,
            name: title,
            description,
            isPartOf: { "@id": `${site.url}/#website` },
            publisher: { "@id": `${site.url}/#organization` },
            inLanguage: "en",
          },
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: page.title, href: path },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Legal & Policies"
        title={page.title}
        intro={page.summary}
        crumbs={[{ label: "Home", href: "/" }, { label: page.title }]}
        aside={
          <div className="border border-border bg-white p-6 sm:p-7">
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
              <Clock className="h-4 w-4" aria-hidden="true" />
              Last Updated
            </p>
            <p className="mt-2 text-[18px] font-bold tracking-[-0.02em] text-ink">
              {page.lastUpdated}
            </p>
            <div className="mt-5 flex items-start gap-3 border-t border-border pt-5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                Questions about this policy? Contact{" "}
                <a
                  href={`mailto:${site.supportEmail}`}
                  className="font-semibold text-primary hover:underline"
                >
                  {site.supportEmail}
                </a>
                .
              </p>
            </div>
            <div className="mt-4 flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                See also our{" "}
                <Link to="/compliance/" className="font-semibold text-primary hover:underline">
                  Compliance Statement
                </Link>{" "}
                and{" "}
                <Link to="/privacy/" className="font-semibold text-primary hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        }
      />

      <section className="section-y bg-paper">
        <div className="container-shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:col-span-4">
            <div className="border border-border bg-white p-6 lg:sticky lg:top-28">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
                Policies & Legal
              </p>
              <nav aria-label="Legal pages" className="mt-4">
                <ul className="divide-y divide-border">
                  {legalPages.map((item) => {
                    const active = item.slug === page.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          to={`/${item.slug}/`}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex items-center justify-between gap-3 py-3 text-[13.5px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                            active ? "text-primary" : "text-ink hover:text-primary",
                          )}
                        >
                          {item.title}
                          {active && (
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <div className="mt-5 border-t border-border pt-5">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 text-[12px] font-bold text-ink transition-colors hover:text-primary"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Back to Homepage
                </Link>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <article className="legal-prose border border-border bg-white p-7 sm:p-10 lg:p-12">
              <p className="!mb-8 border-b border-border pb-5 text-[12px] uppercase tracking-[0.18em] text-muted-foreground">
                Last Updated: <strong className="font-bold text-ink">{page.lastUpdated}</strong>
              </p>

              {page.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.list && (
                    <ul>
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {page.slug === "privacy" && (
                <p>
                  You can also email us at{" "}
                  <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.
                </p>
              )}
            </article>

            <p className="mt-6 text-[12px] leading-relaxed text-muted-foreground">
              This page is provided for general information about how Synergionix Technologies
              handles its website, services and obligations. For questions about a specific
              engagement or contract, contact{" "}
              <a
                href={`mailto:${site.supportEmail}`}
                className="font-semibold text-primary hover:underline"
              >
                {site.supportEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
