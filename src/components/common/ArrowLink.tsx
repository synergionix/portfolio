import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ArrowLinkProps = {
  to: string;
  children: ReactNode;
  className?: string;
  light?: boolean;
};

export default function ArrowLink({ to, children, className, light = false }: ArrowLinkProps) {
  return (
    <Link
      to={to}
      className={cn(
        "group inline-flex items-center gap-2 text-sm font-bold tracking-[-0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4",
        light
          ? "text-blue-200 hover:text-white focus-visible:ring-blue-300 focus-visible:ring-offset-ink"
          : "text-primary hover:text-ink",
        className,
      )}
    >
      {children}
      <ArrowRight
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  );
}
