import { createFileRoute, Link } from "@tanstack/react-router";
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

const HERO_CARDS: (Card & { x: string; y: string; r: number; delay: number })[] = [
  // Fixed 250 × 245 cards ringing the perimeter — never cross the center.
  { label: "Need 800T TMT Steel",   meta: "Hyderabad · ₹5.8 Cr",        tone: "blue",   x: "2%",  y: "10%", r: -6, delay: 0 },
  { label: "Distributor Wanted",    meta: "Tamil Nadu · Exclusive",     tone: "white",  x: "22%", y: "2%",  r: 3,  delay: 1.0 },
  { label: "Warehouse Available",   meta: "Chennai · 42,000 sq ft",     tone: "white",  x: "72%", y: "2%",  r: 5,  delay: 0.4 },
  { label: "Factory For Sale",      meta: "Ahmedabad · 6.2 acres",      tone: "ink",    x: "auto",y: "12%", r: 4,  delay: 1.5 },
  { label: "Tender · NH Project",   meta: "Govt · ₹132 Cr · 12d left",  tone: "orange", x: "auto",y: "auto",r: -4, delay: 0.8 },
  { label: "Raising Seed Round",    meta: "Warehouse Robotics",         tone: "white",  x: "2%",  y: "auto",r: 6,  delay: 1.2 },
];
// override right/bottom positions
const HERO_CARD_POS: Record<string, React.CSSProperties> = {
  "Need 800T TMT Steel":   { left: "1.5%",  top: "10%" },
  "Distributor Wanted":    { left: "23%",   top: "2%"  },
  "Warehouse Available":   { right: "23%",  top: "2%"  },
  "Factory For Sale":      { right: "1.5%", top: "12%" },
  "Tender · NH Project":   { right: "1.5%", bottom: "6%" },
  "Raising Seed Round":    { left: "1.5%",  bottom: "6%" },
};

type Category = {
  icon: string;
  name: string;
  blurb: string;
  items: string[];
  tone: "white" | "blue" | "orange" | "ink";
  size: "sq" | "wide";
};

const CATEGORIES: Category[] = [
  { icon: "🏭", name: "Requirements",                blurb: "Businesses looking to buy products or services.",              items: ["Need 500 Tons Steel", "Packaging Supplier", "Transport Partner"],                                     tone: "white",  size: "sq"   },
  { icon: "📦", name: "Suppliers",                   blurb: "Manufacturers, wholesalers, distributors and service providers.", items: ["Cement Manufacturer", "Steel Supplier", "Bulk Chemical Supplier"],                                    tone: "blue",   size: "wide" },
  { icon: "📑", name: "Tenders",                     blurb: "Government and private tenders.",                              items: ["Government Projects", "Corporate Procurement", "Infrastructure"],                                     tone: "ink",    size: "wide" },
  { icon: "💰", name: "Investments",                 blurb: "Investment opportunities and fundraising.",                    items: ["Startup Funding", "Business Expansion", "Angel & VC"],                                                tone: "orange", size: "sq"   },
  { icon: "🤝", name: "Partnerships",                blurb: "Business collaborations and joint ventures.",                  items: ["Distributor", "Franchise", "Manufacturing"],                                                          tone: "blue",   size: "sq"   },
  { icon: "🚀", name: "Startups",                    blurb: "Startup ecosystem, MVP demos and pilot customers.",            items: ["Launches", "MVP Demo", "Co-founders", "Pilot"],                                                       tone: "white",  size: "wide" },
  { icon: "🌍", name: "Trade",                       blurb: "Import, export and international business leads.",             items: ["Export Ops", "Import Requests", "Global Buyers", "Trade Leads"],                                      tone: "orange", size: "wide" },
  { icon: "🏢", name: "Properties & Infra",          blurb: "Industrial and commercial assets across India.",               items: ["Factory Sale", "Warehouse Lease", "Industrial Land", "Office Space"],                                 tone: "white",  size: "wide" },
  { icon: "⚙️", name: "Machinery",                   blurb: "Industrial equipment marketplace.",                            items: ["Used Machinery", "CNC", "Heavy Equipment"],                                                           tone: "ink",    size: "sq"   },
  { icon: "💼", name: "Services",                    blurb: "Professional and industrial services.",                        items: ["Logistics", "Construction", "Marketing", "Software"],                                                 tone: "blue",   size: "sq"   },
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
  strength = 24,
}: {
  card: (typeof HERO_CARDS)[number];
  parallax: { x: number; y: number };
  strength?: number;
}) {
  const tx = parallax.x * strength;
  const ty = parallax.y * strength;
  const pos = HERO_CARD_POS[card.label] ?? { left: card.x, top: card.y };
  return (
    <div
      className="absolute float-card select-none"
      style={{
        ...pos,
        // @ts-expect-error CSS var
        "--r": `${card.r}deg`,
        transform: `translate3d(${tx}px, ${ty}px, 0)`,
        animationDelay: `${card.delay}s`,
      }}
    >
      <div
        className={`flex flex-col justify-between rounded-2xl border px-5 py-4 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md ${toneClass(
          card.tone,
        )}`}
        style={{ transform: `rotate(${card.r}deg)`, width: 250, height: 245 }}
      >
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-80">
            Opportunity
          </div>
          <div className="mt-3 text-lg font-bold leading-tight">{card.label}</div>
        </div>
        <div>
          <div className="text-[12px] opacity-80">{card.meta}</div>
          <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] opacity-90">
            View · Live
          </div>
        </div>
      </div>
    </div>
  );
}

// ------------- page -------------

function Index() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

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
          <a href="#home" className="flex items-center gap-3">
            <img src={logoAsset.url} alt="MAKE THE DEAL" className="h-12 w-12 object-contain" />
            <span className="text-[15px] font-semibold tracking-[0.18em] font-display">MAKE·THE·DEAL</span>
          </a>
          <nav className="hidden items-center gap-8 text-[13px] text-white/70 md:flex">
            <Link to="/deals" className="hover:text-white">Deals</Link>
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
        <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1400px] flex-col items-center justify-center px-5 py-10 sm:px-8">
          <div className="w-full text-center">
            <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium tracking-wide text-white/70 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-success" />
              Every scroll is a business opportunity.
            </div>

            <h1 className="fade-up mx-auto font-display font-black leading-[0.86] tracking-[-0.04em] text-[14vw] sm:text-[10vw] md:text-[7.5vw] lg:text-[7rem]">
              <span className="block">
                MAKE{" "}
                <span
                  className="italic font-normal text-white/75"
                  style={{ fontFamily: '"Instrument Serif", ui-serif, Georgia, serif' }}
                >
                  the
                </span>
              </span>
              <span className="block">
                DEAL<span className="text-brand-orange">.</span>
              </span>
            </h1>

            <div className="fade-up mt-8 flex flex-col flex-wrap items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: "0.25s" }}>
              <Link
                to="/deals"
                className="rounded-xl bg-brand px-7 py-4 text-[14px] font-bold tracking-wide text-white shadow-[0_20px_50px_-15px_rgba(51,92,255,0.75)] transition-colors hover:bg-brand-hover"
              >
                Make the deal
              </Link>
              <a
                id="enter"
                href="#network"
                className="rounded-xl border border-white/20 bg-white/[0.02] px-7 py-4 text-[14px] font-bold tracking-wide text-white hover:bg-white/10"
              >
                Enter network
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

      {/* TOP 10 CATEGORIES */}
      <section id="categories" className="relative bg-brand-ink py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">
                Every opportunity, one network
              </div>
              <h2 className="mt-3 max-w-3xl text-[10vw] font-black leading-[0.92] tracking-[-0.03em] sm:text-6xl md:text-7xl">
                Top 10<br />
                <span className="text-brand-orange">Categories</span>.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-white/60">
              Ten ways businesses meet on MAKE THE DEAL — from requirements and suppliers to tenders, investments and services.
            </p>
          </div>

          <div className="mt-14 flex flex-wrap justify-center gap-4">
            {CATEGORIES.map((c, i) => (
              <Link
                key={c.name}
                to="/deals"
                className={`group relative flex shrink-0 flex-col overflow-hidden rounded-2xl p-5 transition-transform hover:-translate-y-1 ${catToneClass(c.tone)}`}
                style={{
                  width: c.size === "wide" ? 430 : 250,
                  height: c.size === "wide" ? 180 : 245,
                  maxWidth: "100%",
                }}
              >
                <div className="flex items-start justify-between">
                  <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${catChipClass(c.tone)}`}>
                    <span>{c.icon}</span>
                    <span className="tabular-nums opacity-70">0{i + 1}</span>
                  </span>
                  <span className={`grid h-8 w-8 place-items-center rounded-full text-sm ${
                    c.tone === "white" ? "bg-brand-ink/5 text-brand-ink" : "bg-white/15 text-white"
                  } transition-transform group-hover:translate-x-0.5`}>
                    →
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-black leading-[1.05] tracking-[-0.02em] sm:text-2xl">
                  {c.name}
                </h3>
                <p className={`mt-1.5 line-clamp-2 text-[12px] leading-snug ${c.tone === "white" ? "text-brand-ink/60" : "text-white/75"}`}>
                  {c.blurb}
                </p>
                {c.size === "sq" && (
                  <ul className="mt-auto flex flex-wrap gap-1 pt-2 text-[10px] font-medium">
                    {c.items.slice(0, 3).map((it) => (
                      <li key={it} className={`rounded-md px-1.5 py-0.5 ${catChipClass(c.tone)}`}>{it}</li>
                    ))}
                  </ul>
                )}
              </Link>
            ))}
          </div>

          {/* Justified full-width rectangle */}
          <Link
            to="/deals"
            className="mt-8 flex w-full flex-col items-start justify-between gap-4 rounded-2xl bg-brand p-8 text-white transition-transform hover:-translate-y-0.5 sm:flex-row sm:items-center"
          >
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
                One feed · Every opportunity
              </div>
              <div className="mt-2 text-2xl font-black tracking-[-0.02em] sm:text-3xl">
                See all 12,480 live opportunities across India →
              </div>
            </div>
            <span className="rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-brand-ink">
              Open the feed
            </span>
          </Link>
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
                <img src={logoAsset.url} alt="MAKE THE DEAL" className="h-8 w-8 object-contain" />
                <span className="text-[13px] font-semibold tracking-[0.18em] font-display">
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
