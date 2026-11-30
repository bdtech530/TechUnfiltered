import { Link, useLocation } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EVENT } from "@/lib/event";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const NAV = [
  { to: "/", label: "Register" },
  { to: "/about", label: "Why attend" },
  { to: "/agenda", label: "Agenda" },
  { to: "/speakers", label: "Speakers" },
  { to: "/venue", label: "Venue" },
] as const;

export function SiteHeader() {
  const { pathname } = useLocation();
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-5">
      <Link to="/"><img src="/nawelogo.png" alt="NaWe" className="h-12 w-40 rounded-md object-cover" /></Link>
      <nav aria-label="Main navigation" className="hidden flex-wrap items-center gap-1 text-sm md:flex">
        {NAV.map((n) => {
          const isActive = pathname === n.to;
          return (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "bg-secondary text-foreground" }}
              aria-current={isActive ? "page" : undefined}
              className="rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="flex items-center gap-1.5">
                {isActive && (
                  <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                  </span>
                )}
                {n.label}
              </span>
            </Link>
          );
        })}
      </nav>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" className="md:hidden" aria-label="Open navigation menu">
            <Menu aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48 md:hidden">
          {NAV.map((n) => (
            <DropdownMenuItem key={n.to} asChild>
              <Link
                to={n.to}
                activeOptions={{ exact: true }}
                activeProps={{ className: "bg-secondary text-foreground" }}
                className="cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  {pathname === n.to && (
                    <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                    </span>
                  )}
                  {n.label}
                </span>
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-muted-foreground md:flex-row md:justify-between">
        <span className="font-display font-semibold text-foreground">Build, Belong, Become</span>
        <span>TECH UNFILTERED: Beyond the Hype. Discover the Paths. Take Your First Step.</span>
      </div>
    </footer>
  );
}

export function PageBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in oklch, var(--color-primary) 14%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--color-primary) 14%, transparent) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 90% 70% at 50% 0%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 50% 0%, black 30%, transparent 75%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in oklch, var(--color-accent) 9%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--color-accent) 9%, transparent) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 60% 45% at 50% 8%, black 20%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 45% at 50% 8%, black 20%, transparent 70%)",
        }}
      />
      <div className="absolute -top-40 left-1/2 h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-primary/18 blur-[130px]" />
      <div className="absolute -left-40 top-1/3 h-[26rem] w-[26rem] rounded-full bg-accent/12 blur-[110px]" />
      <div className="absolute -right-40 top-2/3 h-[26rem] w-[26rem] rounded-full bg-primary/10 blur-[110px]" />
      <img
        src="/Logo%20Mark.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-10 w-80 opacity-10 md:w-[28rem]"
      />
    </div>
  );
}

export function PageShell({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro: string; children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background font-sans text-foreground">
      <PageBackdrop />
      <div className="relative z-10 flex min-h-screen flex-col">
      <SiteHeader />
      <section className="mx-auto w-full max-w-5xl px-6 pb-10 pt-8">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{intro}</p>
      </section>
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 pb-24">{children}</main>
      <SiteFooter />
      </div>
    </div>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-border bg-card p-6 md:p-8 ${className}`}>{children}</div>;
}

export function RegisterCta() {
  return (
    <Panel className="mt-12 text-center">
      <h2 className="font-display text-2xl font-semibold">{EVENT.dateLabel} · {EVENT.timeLabel} · {EVENT.venue}</h2>
      <p className="mt-2 text-muted-foreground">No advanced technical knowledge or previous project-building experience required.</p>
      <Link to="/" className="mt-6 inline-flex h-12 items-center rounded-md bg-brand-gradient px-8 font-display font-semibold text-primary-foreground hover:opacity-90">Save my seat</Link>
    </Panel>
  );
}
