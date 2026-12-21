import { clients } from "@/content/clients";
import { cn } from "@/lib/utils";

export default function ClientMarquee({ className }: { className?: string }) {
  return (
    <section
      className={cn("border-b border-border bg-white py-10 sm:py-12", className)}
      aria-labelledby="clients-heading"
    >
      <div className="container-shell">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-8">
          <div>
            <p className="eyebrow">Client Trust</p>
            <h2
              id="clients-heading"
              className="mt-3 text-[clamp(1.55rem,3vw,2.25rem)] font-extrabold leading-tight tracking-[-0.035em] text-ink"
            >
              Trusted by Industry Leaders
            </h2>
          </div>
          <p className="max-w-md text-[13.5px] leading-relaxed text-muted-foreground md:text-right">
            Join the Growing List of Organizations That Trust Synergionix
          </p>
        </div>

        <div className="relative mt-8 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-white via-white/80 to-transparent sm:w-24"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-white via-white/80 to-transparent sm:w-24"
            aria-hidden="true"
          />

          <div className="animate-marquee marquee-track flex w-max items-center hover:[animation-play-state:paused]">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 ? "true" : undefined}
                className="marquee-list flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
              >
                {clients.map((client) => (
                  <li
                    key={`${copy}-${client.name}`}
                    className="flex h-14 w-[150px] shrink-0 items-center justify-center sm:w-[170px]"
                  >
                    <img
                      src={client.logo}
                      alt={copy === 0 ? `${client.name} logo` : ""}
                      width={client.width}
                      height={client.height}
                      loading="eager"
                      decoding="async"
                      className="max-h-11 w-auto max-w-[140px] object-contain opacity-65 grayscale transition duration-300 hover:scale-105 hover:opacity-100 hover:grayscale-0 sm:max-h-12 sm:max-w-[155px]"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <p className="mt-7 text-center text-[13px] text-muted-foreground">
          <span className="font-bold text-primary">50+</span> Satisfied Clients Across Various
          Industries
        </p>
      </div>
    </section>
  );
}
