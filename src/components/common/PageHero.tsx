import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs?: Crumb[];
  aside?: ReactNode;
  tone?: "paper" | "ink";
  children?: ReactNode;
  className?: string;
};

export default function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  aside,
  tone = "paper",
  children,
  className,
}: PageHeroProps) {
  const isInk = tone === "ink";

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b",
        isInk ? "surface-ink border-white/10" : "border-border bg-paper",
        className,
      )}
    >
      {isInk && <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-70" aria-hidden="true" />}
      <div
        className={cn(
          "pointer-events-none absolute -right-24 top-0 h-full w-[46%] opacity-[0.55]",
          isInk ? "bg-blueprint" : "bg-grid-light",
        )}
        aria-hidden="true"
      />
      <div className="container-shell relative py-12 md:py-16 lg:py-20">
        {crumbs && (
          <div className={isInk ? "text-blue-100 [&_span]:text-blue-50 [&_a:hover]:text-white" : ""}>
            <Breadcrumbs crumbs={crumbs} />
          </div>
        )}
        <div
          className={cn(
            "grid gap-10 lg:gap-16",
            aside ? "lg:grid-cols-12 lg:items-end" : "max-w-5xl",
          )}
        >
          <div className={aside ? "lg:col-span-7" : ""}>
            <p className={isInk ? "eyebrow-light" : "eyebrow"}>{eyebrow}</p>
            <h1
              className={cn(
                "mt-5 text-[clamp(2.4rem,5.2vw,4.4rem)] font-extrabold leading-[1.02] tracking-[-0.045em]",
                isInk ? "text-white" : "text-ink",
              )}
            >
              {title}
            </h1>
            {intro && (
              <div
                className={cn(
                  "mt-6 max-w-2xl text-[1.05rem] leading-relaxed sm:text-lg",
                  isInk ? "muted-ink-strong" : "text-muted-foreground",
                )}
              >
                {intro}
              </div>
            )}
            {children}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
