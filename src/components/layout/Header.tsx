import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Mail, MapPin, Menu } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { allServiceLinks, mainNav, site } from "@/content/site";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href);
}

export default function Header() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!servicesOpen) return;

    const onPointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [servicesOpen]);

  const closeServices = () => setServicesOpen(false);

  return (
    <>
      {/* Utility bar */}
      <div className="hidden bg-ink text-white md:block">
        <div className="container-shell flex h-9 items-center justify-between gap-6 text-[11px] font-medium tracking-[0.02em]">
          <div className="flex items-center gap-5 text-white/65">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3 w-3 text-blue-300" aria-hidden="true" />
              {site.address.full}
            </span>
            <span className="hidden lg:inline text-white/40">|</span>
            <span className="hidden lg:inline text-white/60">
              Partner-Led SAP &amp; Google Cloud Delivery
            </span>
          </div>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-1.5 text-white/75 transition-colors hover:text-white"
          >
            <Mail className="h-3 w-3 text-blue-300" aria-hidden="true" />
            {site.email}
          </a>
        </div>
      </div>

      <header
        ref={headerRef}
        className={cn(
          "sticky top-0 z-50 border-b bg-paper/95 backdrop-blur transition-shadow duration-200",
          scrolled ? "border-border shadow-[0_12px_32px_-24px_rgba(11,23,38,0.45)]" : "border-border/70",
        )}
        onMouseLeave={() => setServicesOpen(false)}
      >
        <div className="container-shell flex h-[70px] items-center justify-between gap-6 lg:h-[76px]">
          <Link
            to="/"
            aria-label="Synergionix Technologies — home"
            className="rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
          >
            <Logo />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden h-full items-center lg:flex">
            <ul className="flex h-full items-center gap-1">
              {mainNav.map((item) =>
                item.mega ? (
                  <li key={item.label} className="flex h-full items-center">
                    <button
                      ref={triggerRef}
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-controls="services-mega-menu"
                      onClick={() => setServicesOpen((value) => !value)}
                      onMouseEnter={() => setServicesOpen(true)}
                      className={cn(
                        "inline-flex h-full items-center gap-1.5 border-b-2 px-3.5 text-[13px] font-bold tracking-[0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset",
                        servicesOpen || isActivePath(location.pathname, item.href)
                          ? "border-primary text-ink"
                          : "border-transparent text-foreground/75 hover:text-ink",
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          servicesOpen && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ) : (
                  <li key={item.label} className="flex h-full items-center">
                    <Link
                      to={item.href}
                      aria-current={isActivePath(location.pathname, item.href) ? "page" : undefined}
                      className={cn(
                        "inline-flex h-full items-center border-b-2 px-3.5 text-[13px] font-bold tracking-[0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset",
                        isActivePath(location.pathname, item.href)
                          ? "border-primary text-ink"
                          : "border-transparent text-foreground/75 hover:text-ink",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <Link
              to="/consultation/"
              className="group inline-flex h-10 items-center gap-2 rounded-[3px] bg-ink px-5 text-[12px] font-bold tracking-[0.01em] text-white transition-colors hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Start a Conversation
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-border text-ink transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-[94vw] max-w-[420px] flex-col gap-0 overflow-y-auto border-l border-border bg-paper p-0"
            >
              <SheetHeader className="border-b border-border px-6 py-5 text-left">
                <SheetTitle className="flex items-center">
                  <span className="sr-only">Synergionix navigation</span>
                  <Logo />
                </SheetTitle>
              </SheetHeader>

              <div className="flex-1 px-6 py-4">
                <nav aria-label="Mobile">
                  <Accordion type="single" collapsible defaultValue="services" className="w-full">
                    <AccordionItem value="services" className="border-b border-border">
                      <AccordionTrigger className="py-5 text-[15px] font-bold hover:no-underline">
                        Services
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <div className="space-y-4">
                          <ul className="space-y-1">
                            {allServiceLinks.map((item) => (
                              <li key={item.href}>
                                <SheetClose asChild>
                                  <Link
                                    to={item.href}
                                    className="flex items-center justify-between gap-3 rounded-[3px] px-3 py-2.5 text-[14px] font-semibold text-ink transition-colors hover:bg-white"
                                  >
                                    {item.label}
                                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                                  </Link>
                                </SheetClose>
                              </li>
                            ))}
                          </ul>
                          <SheetClose asChild>
                            <Link
                              to="/services/"
                              className="inline-flex items-center gap-2 px-3 text-[13px] font-bold text-primary"
                            >
                              View All Services
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </SheetClose>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  <ul>
                    {mainNav
                      .filter((item) => !item.mega)
                      .map((item) => (
                        <li key={item.href} className="border-b border-border">
                          <SheetClose asChild>
                            <Link
                              to={item.href}
                              className="flex items-center justify-between py-5 text-[15px] font-bold text-ink"
                            >
                              {item.label}
                              <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
                            </Link>
                          </SheetClose>
                        </li>
                      ))}
                    <li className="border-b border-border">
                      <SheetClose asChild>
                        <Link
                          to="/consultation/"
                          className="flex items-center justify-between py-5 text-[15px] font-bold text-ink"
                        >
                          Consultation
                          <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
                        </Link>
                      </SheetClose>
                    </li>
                  </ul>
                </nav>

                <div className="mt-7 space-y-2.5 text-[13px] text-muted-foreground">
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-2 hover:text-ink"
                  >
                    <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                    {site.email}
                  </a>
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {site.address.full}
                  </p>
                </div>
              </div>

              <div className="border-t border-border bg-white p-6">
                <SheetClose asChild>
                  <Link
                    to="/consultation/"
                    className="group flex h-12 w-full items-center justify-center gap-2 rounded-[3px] bg-primary text-sm font-bold text-white transition-colors hover:bg-blue-600"
                  >
                    Start a Conversation
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </SheetClose>
                <p className="mt-3 text-center text-[11px] text-muted-foreground">
                  {site.hours}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Desktop mega menu */}
        {servicesOpen && (
          <div
            id="services-mega-menu"
            className="absolute left-0 right-0 top-full hidden border-b border-border bg-paper shadow-[0_30px_60px_-30px_rgba(11,23,38,0.35)] lg:block"
            onMouseEnter={() => setServicesOpen(true)}
          >
            <div className="container-shell py-8">
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-8">
                  <div className="flex items-center gap-3">
                    <span className="h-px w-7 bg-primary/50" aria-hidden="true" />
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
                      Six Independent Offerings
                    </p>
                  </div>
                  <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                    {allServiceLinks.map((item) => (
                      <li key={item.href}>
                        <Link
                          to={item.href}
                          onClick={closeServices}
                          className="group block rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          <span className="flex items-center gap-2 text-[14px] font-bold text-ink transition-colors group-hover:text-primary">
                            {item.label}
                            <ArrowRight
                              className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="mt-1 block text-[12px] leading-relaxed text-muted-foreground">
                            {item.description}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-span-4">
                  <div className="surface-ink relative h-full overflow-hidden p-7">
                    <div
                      className="pointer-events-none absolute inset-0 bg-blueprint opacity-70"
                      aria-hidden="true"
                    />
                    <div className="relative">
                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-blue-300">
                        Not Sure Where to Start?
                      </p>
                      <p className="mt-3 text-[22px] font-bold leading-tight tracking-[-0.03em] text-white">
                        Bring Us the Problem. We Will Help Frame the Path.
                      </p>
                      <p className="mt-3 text-[13px] leading-relaxed text-white/60">
                        A focused conversation is usually the fastest way to understand whether a
                        migration, AI initiative or compliance programme is ready to move.
                      </p>
                      <Link
                        to="/contact/"
                        onClick={closeServices}
                        className="group mt-5 inline-flex h-10 items-center gap-2 rounded-[3px] bg-white px-4 text-[12px] font-bold text-ink transition-colors hover:bg-blue-200"
                      >
                        Talk to Our Team
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-7 flex items-center justify-between border-t border-border pt-5">
                <p className="text-[12px] text-muted-foreground">
                  Partner-Led Delivery · Assessment, Strategy and Programme Governance by Synergionix
                </p>
                <Link
                  to="/services/"
                  onClick={closeServices}
                  className="inline-flex items-center gap-2 text-[12px] font-bold text-primary hover:text-ink"
                >
                  Explore All Services
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
