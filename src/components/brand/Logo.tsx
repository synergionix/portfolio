import { cn } from "@/lib/utils";

type LogoMarkProps = {
  className?: string;
  title?: string;
  tone?: "inherit" | "brand" | "light";
};

const HEX_POINTS = [
  "10,0 30,0 40,17.32 30,34.64 10,34.64 0,17.32",
  "25,0 45,0 55,17.32 45,34.64 25,34.64 15,17.32",
  "40,0 60,0 70,17.32 60,34.64 40,34.64 30,17.32",
];

export function LogoMark({ className, title, tone = "inherit" }: LogoMarkProps) {
  const isBrand = tone === "brand";
  const isLight = tone === "light";
  const fill = isBrand ? "#60A5FA" : isLight ? "#FFFFFF" : "currentColor";
  const stroke = isBrand ? "#2563EB" : isLight ? "#FFFFFF" : "currentColor";
  const opacity = [1, 0.72, 0.45];

  return (
    <svg
      viewBox="0 0 70 35"
      className={cn("h-8 w-auto", className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {HEX_POINTS.map((points, index) => (
        <polygon
          key={points}
          points={points}
          fill={fill}
          fillOpacity={opacity[index]}
          stroke={stroke}
          strokeWidth={0}
          strokeLinejoin="round"
          strokeOpacity={opacity[index]}
        />
      ))}
    </svg>
  );
}

type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
  markClassName?: string;
};

export default function Logo({ variant = "dark", className, markClassName }: LogoProps) {
  const isLight = variant === "light";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark
        tone={isLight ? "light" : "brand"}
        className={cn("h-[25px] w-auto shrink-0", markClassName)}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[1.3rem] font-extrabold tracking-[-0.045em] sm:text-[1.4rem]",
            isLight ? "text-white" : "text-[#2563EB]",
          )}
        >
          Synergionix
        </span>
        <span
          className={cn(
            "mt-[3px] text-[7px] font-bold uppercase tracking-[0.36em]",
            isLight ? "text-blue-200/80" : "text-muted-foreground",
          )}
        >
          Technologies
        </span>
      </span>
    </span>
  );
}