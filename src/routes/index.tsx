import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import logoAsset from "@/assets/mtd-logo.png.asset.json";

export const Route = createFileRoute("/")({
  component: Index,
});

// ------------- data -------------

type Card = {
  label: string;
  meta: string;
  tone: "blue" | "orange" | "green" | "purple" | "white" | "ink";
};

const HERO_CARDS: (Card & { x: string; y: string; r: number; delay: number; scale?: number })[] = [
  // Cards ring the outside of the hero — nothing crosses the center title.
  { label: "Need 800T TMT Steel",   meta: "Hyderabad · ₹5.8 Cr",        tone: "blue",   x: "3%",  y: "14%", r: -6, delay: 0 },
  { label: "Distributor Wanted",    meta: "Tamil Nadu · Exclusive",     tone: "white",  x: "20%", y: "4%",  r: 3,  delay: 1.0, scale: 0.9 },
  { label: "Warehouse Available",   meta: "Chennai · 42,000 sq ft",     tone: "white",  x: "74%", y: "6%",  r: 5,  delay: 0.4 },
  { label: "Factory For Sale",      meta: "Ahmedabad · 6.2 acres",      tone: "ink",    x: "86%", y: "30%", r: 4,  delay: 1.5, scale: 0.95 },
  { label: "Tender · NH Project",   meta: "Govt · ₹132 Cr · 12d left",  tone: "orange", x: "82%", y: "68%", r: -4, delay: 0.8 },
  { label: "Investment · ₹2–20 Cr", meta: "Industrial Growth Fund",     tone: "blue",   x: "68%", y: "86%", r: -3, delay: 0.6, scale: 0.95 },
  { label: "Need Cement · 2,000T",  meta: "Pune · Deliver 7 days",      tone: "orange", x: "24%", y: "88%", r: -5, delay: 0.2, scale: 0.9 },
  { label: "Raising Seed Round",    meta: "Warehouse Robotics",         tone: "white",  x: "4%",  y: "68%", r: 6,  delay: 1.2 },
];

type Category = {
  icon: string;
  name: string;
  blurb: string;
  items: string[];
  tone: "white" | "blue" | "orange" | "ink";
  size: "sq" | "wide";
};

const CATEGORIES: Category[] = [
  { icon: "🏭", name: "Requirements",             blurb: "Businesses looking to buy products or services.",              items: ["Need 500 Tons Steel", "Need Packaging Supplier", "Need Transport Partner"],                                tone: "white",  size: "wide" },
  { icon: "📦", name: "Suppliers",                blurb: "Manufacturers, wholesalers, distributors and service providers.", items: ["Cement Manufacturer", "Steel Supplier", "Bulk Chemical Supplier"],                                    tone: "blue",   size: "sq"   },
  { icon: "📑", name: "Tenders",                  blurb: "Government and private tenders.",                              items: ["Government Projects", "Corporate Procurement", "Infrastructure Contracts"],                          tone: "ink",    size: "sq"   },
  { icon: "💰", name: "Investments",              blurb: "Investment opportunities and fundraising.",                    items: ["Startup Funding", "Business Expansion", "Angel & VC Deals"],                                          tone: "orange", size: "wide" },
  { icon: "🤝", name: "Partnerships",             blurb: "Business collaborations.",                                     items: ["Distributor Wanted", "Franchise Opportunity", "Manufacturing Partner", "Joint Venture"],              tone: "blue",   size: "wide" },
  { icon: "🚀", name: "Startups",                 blurb: "Startup ecosystem.",                                           items: ["Startup Launches", "MVP Demo", "Hiring Co-founders", "Pilot Customers"],                             tone: "white",  size: "sq"   },
  { icon: "🌍", name: "Trade",                    blurb: "Import, export and international business.",                   items: ["Export Opportunities", "Import Requests", "Global Buyers", "Trade Leads"],                            tone: "orange", size: "sq"   },
  { icon: "🏢", name: "Properties & Infrastructure", blurb: "Industrial and commercial assets.",                         items: ["Factory for Sale", "Warehouse Lease", "Industrial Land", "Office Space"],                             tone: "white",  size: "sq"   },
  { icon: "⚙️", name: "Machinery & Equipment",    blurb: "Industrial equipment marketplace.",                            items: ["Used Machinery", "CNC Machines", "Heavy Equipment", "Plant Machinery"],                              tone: "ink",    size: "wide" },
  { icon: "💼", name: "Services",                 blurb: "Professional and industrial services.",                        items: ["Logistics", "Construction", "Marketing", "Software Development", "Finance & Legal", "HR & Recruitment"], tone: "blue",   size: "wide" },
];

// ------------- primitives -------------

const toneClass = (t: Card["tone"]) => {
  switch (t) {
    case "blue":   return "bg-brand text-white border-brand";
    case "orange": return "bg-brand-orange text-white border-brand-orange";
    case "green":  return "bg-brand-success text-white border-brand-success";
    case "purple": return "bg-brand-purple text-white border-brand-purple";
    case "ink":    return "bg-brand-ink text-white border-white/10";
    default:       return "bg-white text-brand-ink border-white/70";
  }
};

const catToneClass = (t: Category["tone"]) => {
  switch (t) {
    case "blue":   return "bg-brand text-white";
    case "orange": return "bg-brand-orange text-white";
    case "ink":    return "bg-[#1a1a1a] text-white";
    default:       return "bg-white text-brand-ink";
  }
};

const catChipClass = (t: Category["tone"]) => {
  return t === "white"
    ? "bg-black/5 text-brand-ink"
    : "bg-white/15 text-white";
};

const dotClass = (tag: string) => {
  const map: Record<string, string> = {
    Requirement: "bg-brand",
    Tender: "bg-brand-orange",
    Supplier: "bg-white ring-1 ring-white/40",
    Investment: "bg-brand-purple",
    Warehouse: "bg-brand-muted",
    Partnership: "bg-[oklch(0.72_0.16_50)]",
    Startup: "bg-brand-success",
    Export: "bg-[oklch(0.68_0.16_20)]",
    Factory: "bg-brand-ink ring-1 ring-white/30",
    Government: "bg-brand-orange",
  };
  return map[tag] ?? "bg-white";
};

// ------------- floating card -------------

function FloatCard({
  card,
  parallax,
  strength = 30,
}: {
  card: (typeof HERO_CARDS)[number];
  parallax: { x: number; y: number };
  strength?: number;
}) {
  const tx = parallax.x * strength;
  const ty = parallax.y * strength;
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
        scale: card.scale ?? 1,
      }}
    >
      <div
        className={`rounded-2xl border px-4 py-3 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md ${toneClass(
          card.tone,
        )}`}
        style={{ transform: `rotate(${card.r}deg)` }}
      >
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] opacity-80">
          Opportunity
        </div>
        <div className="mt-1 text-sm font-semibold sm:text-base">{card.label}</div>
        <div className="mt-0.5 text-[11px] opacity-80 sm:text-xs">{card.meta}</div>
      </div>
    </div>
  );
}

// ------------- page -------------

function Index() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      setParallax({ x, y });
    };
    const onLeave = () => setParallax({ x: 0, y: 0 });
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className="min-h-screen bg-brand-ink text-white">
      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-brand-ink/70 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-5 sm:h-16 sm:px-8">
          <a href="#home" className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-brand text-white">
              <span className="text-[13px] font-black">M</span>
            </span>
            <span className="text-[13px] font-semibold tracking-[0.18em]">MAKE·THE·DEAL</span>
          </a>
          <nav className="hidden items-center gap-8 text-[13px] text-white/70 md:flex">
            <a href="#opportunities" className="hover:text-white">Opportunities</a>
            <a href="#network" className="hover:text-white">Network</a>
            <a href="#trust" className="hover:text-white">Trust</a>
            <a href="#feed" className="hover:text-white">Feed</a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#enter"
              className="hidden rounded-full border border-white/15 px-4 py-2 text-[12px] font-semibold text-white/80 hover:bg-white/5 sm:inline-flex"
            >
              Sign in
            </a>
            <a
              href="#enter"
              className="rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-brand-ink transition-colors hover:bg-white/90"
            >
              Enter network
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        ref={heroRef}
        className="noise relative overflow-hidden bg-brand-ink"
      >
        <div className="absolute inset-0 grid-bg" aria-hidden />
        <div className="noise-overlay" aria-hidden />

        {/* marquee */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden opacity-[0.09]">
          <div className="marquee flex whitespace-nowrap text-[18vw] font-black leading-none tracking-tighter text-white">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i} className="pr-16">
                OPPORTUNITY · OPPORTUNITY · OPPORTUNITY ·
              </span>
            ))}
          </div>
        </div>

        {/* floating cards */}
        <div className="pointer-events-none absolute inset-0 hidden md:block">
          {HERO_CARDS.map((c) => (
            <FloatCard key={c.label} card={c} parallax={parallax} />
          ))}
        </div>

        {/* content */}
        <div className="relative mx-auto grid min-h-[92vh] max-w-[1400px] place-items-center px-5 py-24 sm:px-8">
          <div className="w-full text-center">
            <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium tracking-wide text-white/70 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-success" />
              The business opportunity network · Live
            </div>

            <h1 className="fade-up mx-auto max-w-5xl text-[16vw] font-black leading-[0.86] tracking-[-0.04em] sm:text-[13vw] md:text-[10vw] lg:text-[9rem]">
              MAKE<br />THE<br />DEAL<span className="text-brand">.</span>
            </h1>

            <p className="fade-up mx-auto mt-8 max-w-xl text-sm text-white/70 sm:text-base" style={{ animationDelay: "0.15s" }}>
              Every scroll is a business opportunity.
              <br className="hidden sm:block" />
              Discover customers, suppliers, tenders, investors and partnerships. One network.
            </p>

            {/* Reveal patch */}
            <div className="fade-up mt-12 grid place-items-center" style={{ animationDelay: "0.3s" }}>
              <button
                onClick={() => setRevealed((v) => !v)}
                className="group relative h-40 w-40 sm:h-48 sm:w-48"
                aria-label="Reveal your first opportunity"
              >
                <span
                  className={`absolute inset-0 grid place-items-center rounded-[22px] bg-brand text-white shadow-[0_30px_80px_-20px_rgba(51,92,255,0.7)] transition-all duration-500 ${
                    revealed ? "scale-90 opacity-0" : "scale-100 opacity-100"
                  }`}
                  style={{
                    clipPath:
                      "polygon(0% 4%,6% 0%,12% 4%,18% 0%,24% 4%,30% 0%,36% 4%,42% 0%,48% 4%,54% 0%,60% 4%,66% 0%,72% 4%,78% 0%,84% 4%,90% 0%,96% 4%,100% 8%,96% 14%,100% 20%,96% 26%,100% 32%,96% 38%,100% 44%,96% 50%,100% 56%,96% 62%,100% 68%,96% 74%,100% 80%,96% 86%,100% 92%,96% 98%,90% 100%,84% 96%,78% 100%,72% 96%,66% 100%,60% 96%,54% 100%,48% 96%,42% 100%,36% 96%,30% 100%,24% 96%,18% 100%,12% 96%,6% 100%,0% 96%,4% 90%,0% 84%,4% 78%,0% 72%,4% 66%,0% 60%,4% 54%,0% 48%,4% 42%,0% 36%,4% 30%,0% 24%,4% 18%,0% 12%)",
                  }}
                >
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] opacity-80">Tap to reveal</span>
                    <span className="text-lg font-black tracking-tight">Your first deal</span>
                  </div>
                </span>
                <span
                  className={`absolute inset-0 grid place-items-center rounded-[22px] border border-white/10 bg-white/[0.03] backdrop-blur-md transition-all duration-500 ${
                    revealed ? "scale-100 opacity-100" : "scale-110 opacity-0"
                  }`}
                >
                  <div className="p-4 text-left">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-warning">
                      Tender · 12d left
                    </div>
                    <div className="mt-2 text-sm font-semibold leading-tight">
                      National Highway package
                    </div>
                    <div className="mt-1 text-[11px] text-white/60">MoRTH · ₹132 Cr</div>
                    <div className="mt-3 inline-flex items-center rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-brand-ink">
                      View deal →
                    </div>
                  </div>
                </span>
              </button>
            </div>

            <div className="fade-up mt-10 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "0.45s" }}>
              <a
                id="enter"
                href="#opportunities"
                className="rounded-full bg-brand px-6 py-3 text-[13px] font-semibold text-white shadow-[0_20px_50px_-15px_rgba(51,92,255,0.75)] transition-colors hover:bg-brand-hover"
              >
                ENTER NETWORK
              </a>
              <a
                href="#opportunities"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-[13px] font-semibold text-white/90 hover:bg-white/10"
              >
                EXPLORE OPPORTUNITIES
              </a>
            </div>
          </div>
        </div>

        {/* fade to next section */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-brand-ink" />
      </section>

      {/* MARQUEE STRIP */}
      <section className="border-y border-white/5 bg-brand-ink py-5">
        <div className="overflow-hidden">
          <div className="marquee flex whitespace-nowrap text-[13px] font-medium uppercase tracking-[0.22em] text-white/40">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex shrink-0 items-center gap-10 pr-10">
                {[
                  "Requirements",
                  "Suppliers",
                  "Manufacturers",
                  "Tenders",
                  "Investors",
                  "Warehouses",
                  "Factories",
                  "Import",
                  "Export",
                  "Partnerships",
                  "Government",
                  "Startups",
                ].map((w) => (
                  <span key={w} className="flex items-center gap-10">
                    {w}
                    <span className="h-1 w-1 rounded-full bg-white/25" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOP 10 OPPORTUNITIES */}
      <section id="opportunities" className="relative bg-brand-ink py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">
                Live on the network
              </div>
              <h2 className="mt-3 max-w-3xl text-[10vw] font-black leading-[0.92] tracking-[-0.03em] sm:text-6xl md:text-7xl">
                Top 10<br />
                <span className="text-brand">opportunities</span> this week.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-white/60">
              Ten real deals, hand-picked from thousands posted across MAKE THE DEAL. Scroll. Pick one. Reach the company in one tap.
            </p>
          </div>

          <ol className="mt-16 divide-y divide-white/10 border-y border-white/10">
            {OPPORTUNITIES.map((o) => (
              <li key={o.n} className="group">
                <a
                  href="#feed"
                  className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-6 transition-colors hover:bg-white/[0.03] sm:grid-cols-[64px_120px_minmax(0,1fr)_auto_auto] sm:gap-8 sm:py-8"
                >
                  <span className="text-2xl font-black tabular-nums text-white/30 sm:text-3xl">
                    {o.n}
                  </span>
                  <span className="col-start-2 hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60 sm:inline-flex">
                    <span className={`h-2 w-2 rounded-full ${dotClass(o.tag)}`} />
                    {o.tag}
                  </span>
                  <div className="col-span-2 col-start-2 min-w-0 sm:col-span-1 sm:col-start-3">
                    <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60 sm:hidden">
                      <span className={`h-2 w-2 rounded-full ${dotClass(o.tag)}`} />
                      {o.tag}
                    </div>
                    <div className="mt-1 truncate text-lg font-semibold text-white transition-colors group-hover:text-brand sm:mt-0 sm:text-xl">
                      {o.title}
                    </div>
                    <div className="mt-1 truncate text-[12px] text-white/50 sm:text-sm">
                      {o.who}
                    </div>
                  </div>
                  <span className="col-start-3 hidden text-right text-sm font-semibold text-white sm:col-start-4 sm:inline">
                    {o.value}
                  </span>
                  <span className="col-start-3 justify-self-end text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-white sm:col-start-5">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex justify-center">
            <a
              href="#enter"
              className="rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-brand-ink hover:bg-white/90"
            >
              See all 12,480 live opportunities →
            </a>
          </div>
        </div>
      </section>

      {/* NETWORK / VALUE */}
      <section id="network" className="border-t border-white/5 bg-[#0a0a0a] py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">
                One network
              </div>
              <h2 className="mt-3 text-4xl font-black leading-[1] tracking-[-0.02em] sm:text-6xl">
                Not social.<br />
                Not a marketplace.<br />
                <span className="text-brand">An operating system<br />for business.</span>
              </h2>
              <p className="mt-6 max-w-md text-sm text-white/60 sm:text-base">
                Suppliers, buyers, tenders, factories, warehouses, investors and partners — searchable, verifiable, contactable. Built for CEOs, founders, procurement managers, manufacturers and investors.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2">
              {[
                { k: "12,480", v: "Live opportunities" },
                { k: "84,200", v: "Verified companies" },
                { k: "₹1.4L Cr", v: "Deal value posted" },
                { k: "96", v: "Median trust score" },
              ].map((s) => (
                <div
                  key={s.v}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <div className="text-3xl font-black tracking-tight sm:text-5xl">{s.k}</div>
                  <div className="mt-2 text-[12px] uppercase tracking-[0.16em] text-white/50">
                    {s.v}
                  </div>
                </div>
              ))}

              {[
                { t: "AI Assistant", d: "Ask for verified cement suppliers in Hyderabad delivering in 7 days. Get ranked results." },
                { t: "Trust Score", d: "Verification, reviews, projects, delivery and response time — one honest number." },
              ].map((f) => (
                <div
                  key={f.t}
                  className="col-span-2 rounded-2xl border border-white/10 bg-brand/10 p-6 sm:col-span-1"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                    {f.t}
                  </div>
                  <div className="mt-2 text-lg font-semibold leading-snug">{f.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEED PREVIEW */}
      <section id="feed" className="relative overflow-hidden border-t border-white/5 bg-brand-ink py-24 sm:py-32">
        <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">
              The feed
            </div>
            <h2 className="mt-3 text-4xl font-black leading-[1] tracking-[-0.02em] sm:text-6xl">
              A feed built for business, not for scrolling.
            </h2>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {[
              {
                tag: "Requirement",
                who: "ABC Infrastructure · Hyderabad",
                title: "Need 800 Tons of TMT Steel",
                lines: ["Budget ₹5.8 Crore", "Delivery in 8 days", "6 verified quotes in 40 mins"],
                cta: "Send quote",
              },
              {
                tag: "Tender",
                who: "National Highway · Government",
                title: "NH-44 Phase 3 · ₹132 Crore",
                lines: ["Submission in 12 days", "EMD ₹2.4 Cr", "AI summary attached"],
                cta: "Read AI summary",
              },
              {
                tag: "Investment",
                who: "Industrial Growth Fund",
                title: "Investing ₹2–20 Cr in Manufacturing, Climate, AI",
                lines: ["Cheques in 6 weeks", "Board seat optional", "17 portfolio cos"],
                cta: "Request intro",
              },
            ].map((p) => (
              <article
                key={p.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
                    <span className={`h-2 w-2 rounded-full ${dotClass(p.tag)}`} />
                    {p.tag}
                  </div>
                  <span className="rounded-full bg-brand-success/15 px-2 py-0.5 text-[10px] font-semibold text-brand-success">
                    Verified
                  </span>
                </div>
                <div className="mt-4 text-[12px] text-white/50">{p.who}</div>
                <h3 className="mt-1 text-xl font-semibold leading-tight">{p.title}</h3>
                <ul className="mt-4 space-y-1.5 text-sm text-white/70">
                  {p.lines.map((l) => (
                    <li key={l} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-white/40" />
                      {l}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-brand-ink transition-transform group-hover:translate-x-0.5">
                  {p.cta} →
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section id="trust" className="border-t border-white/5 bg-[#0a0a0a] py-20">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">
              Trust, not followers
            </div>
            <h2 className="mt-3 max-w-2xl text-4xl font-black leading-[1] tracking-[-0.02em] sm:text-5xl">
              Every company on MAKE THE DEAL carries a <span className="text-brand">Trust Score</span>.
            </h2>
            <p className="mt-4 max-w-lg text-sm text-white/60">
              Verified GST. Real deliveries. Real reviews. Real response times. One honest number, updated daily — so procurement managers stop guessing.
            </p>
          </div>
          <div className="relative">
            <div className="grid h-44 w-44 place-items-center rounded-3xl border border-white/10 bg-white/[0.03]">
              <div className="text-center">
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50">
                  Trust score
                </div>
                <div className="mt-1 text-7xl font-black tabular-nums text-white">96</div>
                <div className="mt-1 text-[11px] text-brand-success">↑ 4 this month</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-brand-ink py-32">
        <div className="absolute inset-0 grid-bg opacity-60" aria-hidden />
        <div className="relative mx-auto max-w-[1400px] px-5 text-center sm:px-8">
          <h2 className="mx-auto max-w-4xl text-[12vw] font-black leading-[0.9] tracking-[-0.03em] sm:text-7xl md:text-8xl">
            Your next deal is <span className="text-brand">already posted.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-sm text-white/60 sm:text-base">
            Join the operating system where serious business gets done. Free to enter. Verified in 24 hours.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#home"
              className="rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-[0_20px_60px_-20px_rgba(51,92,255,0.9)] hover:bg-brand-hover"
            >
              ENTER NETWORK
            </a>
            <a
              href="#opportunities"
              className="rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white/90 hover:bg-white/10"
            >
              EXPLORE OPPORTUNITIES
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-brand-ink py-14">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-6 sm:flex sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-md bg-brand text-white">
                  <span className="text-[13px] font-black">M</span>
                </span>
                <span className="text-[13px] font-semibold tracking-[0.18em]">
                  MAKE·THE·DEAL
                </span>
              </div>
              <p className="mt-4 max-w-xs text-sm text-white/50">
                Every scroll is a business opportunity.
              </p>
            </div>
            <nav className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-white/60">
              <a href="#" className="hover:text-white">About</a>
              <a href="#" className="hover:text-white">Careers</a>
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
              <a href="#" className="hover:text-white">Contact</a>
            </nav>
          </div>
          <div className="mt-10 flex flex-col gap-2 border-t border-white/5 pt-6 text-[11px] text-white/30 sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} MAKE THE DEAL. Built for business.</span>
            <span className="tracking-[0.18em] uppercase">v1 · Preview build</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
