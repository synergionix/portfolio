import { Link } from "react-router-dom";
import { ArrowRight, Mail } from "lucide-react";
import { site } from "@/content/site";
import { LogoMark } from "@/components/brand/Logo";

type CtaBandProps = {
  eyebrow?: string;
  heading?: string;
  body?: string;
};

export default function CtaBand({
  eyebrow = "Next Step",
  heading = "Let's Solve Your Next Technology Challenge.",
  body = "Tell us where you are today and what needs to change. We will help you frame the problem, identify the right path and decide what happens next — without obligation.",
}: CtaBandProps) {
  return (
    <section className="surface-ink relative overflow-hidden border-y border-white/10">
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-60" aria-hidden="true" />
      <LogoMark
        className="pointer-events-none absolute -bottom-16 right-[-40px] h-[280px] w-auto text-white/[0.055] sm:right-6 lg:right-16"
      />
      <div className="container-shell relative py-20 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow-light">
              <span className="inline-block h-px w-5 bg-blue-300/70" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 className="mt-5 max-w-2xl text-[clamp(2.1rem,4.4vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-white">
              {heading}
            </h2>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed muted-ink-strong">{body}</p>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact/"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-[3px] bg-primary px-6 text-sm font-bold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                Start a Conversation
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/services/"
                className="inline-flex h-12 items-center justify-center rounded-[3px] border border-white/25 px-6 text-sm font-bold text-white transition-colors hover:border-white/50 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                Explore Services
              </Link>
            </div>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 text-sm text-blue-100/80 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
