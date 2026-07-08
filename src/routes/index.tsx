import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { SiteNav } from "@/components/site-nav";
import { CATEGORIES } from "@/lib/deals-data";

export const Route = createFileRoute("/")({
  component: Home,
});

type FloatCard = {
  kind: string;
  title: string;
  meta: string;
  tone: "green" | "amber" | "purple" | "blue" | "ink";
  x: string;
  y: string;
  r: number;
  delay: number;
};

const FLOATING: FloatCard[] = [
  { kind: "Opportunity", title: "Warehouse Partner Wanted", meta: "Hyderabad", tone: "green",  x: "4%",  y: "20%", r: -6, delay: 0 },
  { kind: "Tender",      title: "National Highway",          meta: "₹132 Cr",   tone: "amber",  x: "78%", y: "14%", r: 5,  delay: 0.3 },
  { kind: "Investment",  title: "SaaS Startup",              meta: "₹5 Cr",     tone: "purple", x: "82%", y: "60%", r: -4, delay: 0.6 },
  { kind: "Requirement", title: "Need 2,000T Steel",         meta: "7 Days",    tone: "blue",   x: "6%",  y: "62%", r: 6,  delay: 0.9 },
  { kind: "Supplier",    title: "JSW Steel",                 meta: "Verified",  tone: "ink",    x: "48%", y: "8%",  r: 3,  delay: 1.2 },
];

const toneClass = (t: FloatCard["tone"]) => {
  switch (t) {
    case "green":  return "bg-brand-success text-white";
    case "amber":  return "bg-brand-warning text-brand-ink";
    case "purple": return "bg-brand-purple text-white";
    case "blue":   return "bg-brand text-white";
    case "ink":    return "bg-brand-ink text-white border border-white/10";
  }
};

function DealTicket({ card, parallax }: { card: FloatCard; parallax: { x: number; y: number } }) {
  const tx = parallax.x * 24;
  const ty = parallax.y * 24;
  return (
    <div
      className="absolute float-card select-none"
      style={{
        left: card.x,
        top: card.y,
        // @ts-expect-error CSS var
        "--r": `${card.r}deg`,
        transform: `translate3d(${tx}px, ${ty}px, 0)`,
        animationDelay: `${card.delay}s`,
      }}
    >
      <div
        className={`min-w-[180px] rounded-[14px] px-4 py-3 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)] ${toneClass(card.tone)}`}
        style={{ transform: `rotate(${card.r}deg)` }}
      >
        <div className="text-[10px] font-semibold uppercase tracking-[0.16em] opacity-80">
          {card.kind}
        </div>
        <div className="mt-1 text-sm font-bold leading-tight">{card.title}</div>
        <div className="mt-0.5 text-[11px] opacity-80">{card.meta}</div>
      </div>
    </div>
  );
}

function Home() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      setParallax({
        x: (e.clientX - r.left) / r.width - 0.5,
        y: (e.clientY - r.top) / r.height - 0.5,
      });
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="min-h-screen bg-brand-ink text-white">
      <SiteNav variant="dark" />

      {/* HERO */}
      <section ref={heroRef} className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" aria-hidden />
        <div className="pointer-events-none absolute inset-0 hidden md:block">
          {FLOATING.map((c) => (
            <DealTicket key={c.title} card={c} parallax={parallax} />
          ))}
        </div>

        <div className="relative mx-auto grid min-h-[86vh] max-w-[1200px] place-items-center px-5 py-24 text-center sm:px-8">
          <div className="w-full">
            <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium tracking-wide text-white/70 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-success" />
              The business opportunity network · Live
            </div>

            <h1 className="fade-up mx-auto max-w-4xl text-[14vw] font-black leading-[0.88] tracking-[-0.04em] sm:text-[9rem]">
              MAKE THE DEAL<span className="text-brand">.</span>
            </h1>

            <p className="fade-up mx-auto mt-6 max-w-lg text-sm text-white/70 sm:text-base" style={{ animationDelay: "0.15s" }}>
              Every scroll is a business opportunity. Discover customers, suppliers, tenders, investors and partnerships — one network.
            </p>

            {/* Centered Deal ticket */}
            <button
              onClick={() => navigate({ to: "/deals" })}
              className="fade-up mx-auto mt-12 block w-full max-w-xs rounded-[20px] bg-brand p-6 text-left text-white shadow-[0_30px_80px_-20px_rgba(51,92,255,0.7)] transition-transform hover:scale-[1.02]"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80">
                Today's
              </div>
              <div className="mt-1 text-3xl font-black leading-none">Top Deal</div>
              <div className="mt-4 text-[13px] text-white/85">
                Tender · National Highway · ₹132 Cr · closing in 12 days
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold">
                Open Network →
              </div>
            </button>

            <div className="fade-up mt-10 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "0.45s" }}>
              <Link
                to="/deals"
                className="rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-brand-ink hover:bg-white/90"
              >
                Make the Deal
              </Link>
              <Link
                to="/network"
                className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-[13px] font-semibold text-white hover:bg-white/10"
              >
                Enter Network
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES STRIP */}
      <section className="border-y border-white/5 bg-brand-ink py-5">
        <div className="overflow-hidden">
          <div className="marquee flex whitespace-nowrap text-[13px] font-medium uppercase tracking-[0.22em] text-white/40">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex shrink-0 items-center gap-10 pr-10">
                {CATEGORIES.map((c) => (
                  <span key={c.key} className="flex items-center gap-10">
                    {c.key}
                    <span className="h-1 w-1 rounded-full bg-white/25" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOP 10 CATEGORIES */}
      <section className="bg-background py-24 text-brand-ink sm:py-32">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Every scroll · every industry
              </div>
              <h2 className="mt-3 text-5xl font-black leading-[0.95] tracking-[-0.02em] sm:text-6xl">
                Top 10 <span className="text-brand">Categories</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              Ten categories cover everything a serious business does — from steel and tenders to startups and services.
            </p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c, i) => (
              <Link
                key={c.key}
                to="/deals"
                style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
                className="fade-up group relative overflow-hidden rounded-[20px] border border-border bg-card p-6 shadow-[0_2px_10px_-4px_rgba(17,24,39,0.06)] transition-all duration-[250ms] hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(17,24,39,0.18)]"
              >
                <span className="absolute left-0 top-0 h-full w-1 bg-brand" />
                <div className="text-3xl">{c.icon}</div>
                <h3 className="mt-3 text-xl font-bold">{c.key}</h3>
                <p className="mt-1 text-[13px] text-muted-foreground">{c.desc}</p>
                <ul className="mt-4 space-y-1.5 text-[13px] text-brand-ink">
                  {c.items.slice(0, 4).map((it) => (
                    <li key={it} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-brand" />
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 text-[12px] font-semibold text-brand group-hover:underline">
                  Explore →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-brand-ink py-24 sm:py-32">
        <div className="absolute inset-0 grid-bg opacity-60" aria-hidden />
        <div className="relative mx-auto max-w-[1000px] px-5 text-center sm:px-8">
          <h2 className="text-5xl font-black leading-[0.95] tracking-[-0.03em] sm:text-7xl">
            Your next deal is <span className="text-brand">already posted.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-sm text-white/60 sm:text-base">
            Join the operating system where serious business gets done. Free to enter. Verified in 24 hours.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link to="/deals" className="rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white hover:bg-brand-hover">
              Make the Deal
            </Link>
            <Link to="/network" className="rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10">
              Enter Network
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 bg-brand-ink py-12">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 text-[12px] text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} MAKE THE DEAL. Built for business.</span>
          <span className="tracking-[0.18em] uppercase">Every scroll is a business opportunity</span>
        </div>
      </footer>
    </div>
  );
}