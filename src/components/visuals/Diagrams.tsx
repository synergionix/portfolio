import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Check,
  Cloud,
  Layers3,
  Shield,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Homepage hero illustration: independent offerings, no grouping
------------------------------------------------------------------ */

const mapRows = [
  {
    icon: BrainCircuit,
    title: "AI & Agentic AI Solutions",
    meta: "Custom AI Systems · RAG · Automation",
  },
  {
    icon: TrendingUp,
    title: "AI Transformation",
    meta: "Readiness · Strategy · Training",
  },
  {
    icon: Shield,
    title: "ISMS Compliance",
    meta: "ISO/IEC 27001 · Audit Training",
  },
  {
    icon: ShieldCheck,
    title: "AIMS Compliance",
    meta: "ISO/IEC 42001 · AI Governance",
  },
  {
    icon: Layers3,
    title: "SAP ECC to S/4HANA",
    meta: "Assessment · Roadmap · Partner Delivery",
  },
  {
    icon: Cloud,
    title: "Google Cloud Migration",
    meta: "Landing Zone · Migration · FinOps",
  },
];

export function HeroCapabilityMap({ className }: { className?: string }) {
  return (
    <figure className={cn("relative", className)}>
      <figcaption className="sr-only">
        Six independent Synergionix offerings: AI and Agentic AI Solutions, AI Transformation,
        ISMS Compliance, AIMS Compliance, SAP ECC to S/4HANA migration and Google Cloud Migration.
      </figcaption>
      <div className="surface-ink relative overflow-hidden rounded-[5px] border border-white/10 shadow-[0_32px_80px_-34px_rgba(11,23,38,0.65)]">
        <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-80" aria-hidden="true" />
        <div className="relative border-b border-white/10 px-6 py-5 sm:px-8 sm:py-6">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-blue-300">
              Independent Offerings
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
              AI &amp; ISMS First
            </span>
          </div>
          <p className="mt-3 max-w-md text-xl font-bold leading-snug tracking-[-0.02em] text-white sm:text-[1.35rem]">
            Six Independent Services. One Accountable Team.
          </p>
        </div>

        <ul className="relative">
          {mapRows.map((row) => {
            const Icon = row.icon;
            return (
              <li
                key={row.title}
                className="grid grid-cols-[34px_1fr] items-center gap-x-3 gap-y-1 border-b border-white/10 px-6 py-3.5 sm:grid-cols-[34px_1fr_auto] sm:gap-x-4 sm:px-8 sm:py-4"
              >
                <span className="flex h-8 w-8 items-center justify-center border border-blue-300/25 bg-blue-400/10 text-blue-200">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="min-w-0 text-[14px] font-semibold leading-snug text-white sm:text-[15px]">
                  {row.title}
                </p>
                <span className="col-start-2 text-[10px] font-medium uppercase tracking-[0.12em] text-white/40 sm:col-start-auto sm:max-w-[190px] sm:text-right">
                  {row.meta}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="relative flex flex-wrap items-center justify-between gap-3 px-6 py-4 sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span className="text-[11px] leading-snug text-white/65 sm:text-xs">
              Assess → Plan → Deliver → Stabilise
            </span>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
            <LogoMark tone="light" className="h-4 w-auto opacity-45" />
            Partner-Led Delivery
          </div>
        </div>
      </div>
    </figure>
  );
}

/* ------------------------------------------------------------------
   SAP maintenance timeline
------------------------------------------------------------------ */

const timeline = [
  {
    date: "31 Dec 2025",
    title: "EHP 0–5",
    detail: "No EHP or EHP 1–5: mainstream maintenance ended. Systems are in customer-specific maintenance.",
    tone: "muted",
  },
  {
    date: "31 Dec 2027",
    title: "EHP 6, 7 or 8",
    detail: "Mainstream maintenance ends for SAP ERP 6.0 on the latest three enhancement packages.",
    tone: "blue",
  },
  {
    date: "31 Dec 2030",
    title: "Extended Maintenance",
    detail: "Optional, paid extended maintenance available from 2028 through 2030 for EHP 6–8, subject to SAP terms.",
    tone: "brass",
  },
];

export function SapTimelineDiagram() {
  return (
    <figure className="border border-border bg-white p-6 sm:p-8">
      <figcaption className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
          SAP ERP 6.0 Maintenance Timeline
        </span>
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          By Enhancement Package
        </span>
      </figcaption>

      <div className="relative mt-8 grid gap-8 md:grid-cols-3 md:gap-6">
        <div
          className="absolute left-0 right-0 top-[7px] hidden h-px bg-border md:block"
          aria-hidden="true"
        />
        {timeline.map((item) => (
          <div key={item.date} className="relative pl-5 md:pl-0 md:pt-6">
            <span
              className={cn(
                "absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-white md:left-0 md:top-[2px]",
                item.tone === "blue" && "bg-primary",
                item.tone === "brass" && "bg-accent",
                item.tone === "muted" && "bg-slate-400",
              )}
              aria-hidden="true"
            />
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-ink">{item.date}</p>
            <p className="mt-1 text-sm font-bold text-primary">{item.title}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{item.detail}</p>
          </div>
        ))}
      </div>

      <p className="mt-8 border-t border-border pt-4 text-[12px] leading-relaxed text-muted-foreground">
        Summary based on SAP's published release and maintenance strategy. Verify your installed
        release and enhancement-pack level, and your contractual entitlements, with SAP or your
        appointed partner.
      </p>
    </figure>
  );
}

/* ------------------------------------------------------------------
   Google Cloud migration diagram
------------------------------------------------------------------ */

const sources = ["On-Premises", "AWS", "Microsoft Azure", "Hybrid / Multi-Cloud"];
const destinations = ["Landing Zone", "Compute & GKE", "Data & BigQuery", "Security & FinOps"];

export function CloudMigrationDiagram() {
  return (
    <figure className="surface-ink relative overflow-hidden border border-white/10 p-6 sm:p-8">
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-70" aria-hidden="true" />
      <div className="relative">
        <figcaption className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-blue-300">
            Migration Paths
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
            To Google Cloud
          </span>
        </figcaption>

        <div className="mt-7 grid items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
          <div className="grid grid-cols-2 gap-2">
            {sources.map((source) => (
              <div
                key={source}
                className="border border-white/15 bg-white/[0.04] px-3 py-2.5 text-[12px] font-semibold leading-tight text-white/85"
              >
                {source}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center py-1 text-blue-300" aria-hidden="true">
            <ArrowDown className="h-5 w-5 md:hidden" />
            <ArrowRight className="hidden h-5 w-5 md:block" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {destinations.map((destination) => (
              <div
                key={destination}
                className="flex items-center gap-2 border border-blue-300/25 bg-blue-400/[0.08] px-3 py-2.5 text-[12px] font-semibold leading-tight text-white"
              >
                <Check className="h-3.5 w-3.5 shrink-0 text-blue-300" aria-hidden="true" />
                {destination}
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 border-t border-white/10 pt-4 text-[12px] leading-relaxed text-white/50">
          Sequenced into migration waves, validated before cutover, and supported by cost and
          security governance from day one.
        </p>
      </div>
    </figure>
  );
}
