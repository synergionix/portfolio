import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
  titleClassName?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className,
      )}
    >
      {eyebrow && (
        <p className={light ? "eyebrow-light" : "eyebrow"}>
          <span
            className={cn(
              "inline-block h-px w-5",
              light ? "bg-blue-300/70" : "bg-primary/60",
            )}
            aria-hidden="true"
          />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "mt-4 text-[clamp(2rem,4vw,3.35rem)] font-extrabold leading-[1.06] tracking-[-0.04em]",
          light ? "text-white" : "text-ink",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {intro && (
        <div
          className={cn(
            "mt-5 text-[1.02rem] leading-relaxed sm:text-lg",
            light ? "muted-ink-strong" : "text-muted-foreground",
          )}
        >
          {intro}
        </div>
      )}
    </div>
  );
}
