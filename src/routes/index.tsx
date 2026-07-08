import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

// ------------- data -------------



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
  { icon: "🤝", name: "Partnerships",                blurb: "Business collaborations and joint ventures.",                  items: ["Distributor", "Franchise", "Manufacturing"],                                                          tone: "ink",    size: "sq"   },
  { icon: "🚀", name: "Startups",                    blurb: "Startup ecosystem, MVP demos and pilot customers.",            items: ["Launches", "MVP Demo", "Co-founders", "Pilot"],                                                       tone: "white",  size: "wide" },
  { icon: "🌍", name: "Trade",                       blurb: "Import, export and international business leads.",             items: ["Export Ops", "Import Requests", "Global Buyers", "Trade Leads"],                                      tone: "orange", size: "wide" },
  { icon: "🏢", name: "Properties & Infra",          blurb: "Industrial and commercial assets across India.",               items: ["Factory Sale", "Warehouse Lease", "Industrial Land", "Office Space"],                                 tone: "white",  size: "wide" },
  { icon: "⚙️", name: "Machinery",                   blurb: "Industrial equipment marketplace.",                            items: ["Used Machinery", "CNC", "Heavy Equipment"],                                                           tone: "ink",    size: "sq"   },
  { icon: "💼", name: "Services",                    blurb: "Professional and industrial services.",                        items: ["Logistics", "Construction", "Marketing", "Software"],                                                 tone: "blue",   size: "sq"   },
];

// ------------- primitives -------------


const catToneClass = (t: Category["tone"]) => {
  switch (t) {
    case "blue":   return "bg-[#2F5BFF] text-white";
    case "orange": return "bg-[#2F5BFF] text-white";
    case "ink":    return "bg-[#1F1F1F] text-white";
    default:       return "bg-[#FAFAFA] text-[#1F1F1F]";
  }
};

const catChipClass = (t: Category["tone"]) => {
  return t === "white"
    ? "bg-[#ECECEC] text-[#1F1F1F]"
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


// ------------- page -------------

function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-brand-ink text-white">
      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-brand-ink/70 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-5 sm:h-16 sm:px-8">
          <a href="#home" className="flex items-center gap-3">
            <img src="/mtd.png" alt="MAKE THE DEAL" className="h-10 w-10 sm:h-12 sm:w-12 object-contain" />
            <span className="text-[12px] font-semibold tracking-[0.18em] font-display sm:text-[15px]">MAKE·THE·DEAL</span>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-white/70 md:flex">
            <Link to="/deals" className="hover:text-white">Deals</Link>
            <a href="#network" className="hover:text-white">Network</a>
            <a href="#trust" className="hover:text-white">Trust</a>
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
              className="hidden rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-brand-ink transition-colors hover:bg-white/90 sm:inline-flex"
            >
              Enter network
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex flex-col gap-1.5 p-2 md:hidden"
              aria-label="Toggle menu"
            >
              <span className={`h-0.5 w-6 bg-white transition-all ${mobileMenuOpen ? 'translate-y-2 rotate-45' : ''}`}></span>
              <span className={`h-0.5 w-6 bg-white transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`h-0.5 w-6 bg-white transition-all ${mobileMenuOpen ? '-translate-y-2 -rotate-45' : ''}`}></span>
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/5 bg-brand-ink/95 backdrop-blur-md">
            <nav className="flex flex-col gap-4 px-5 py-6">
              <Link to="/deals" className="text-[15px] font-semibold text-white hover:text-white/80" onClick={() => setMobileMenuOpen(false)}>Deals</Link>
              <a href="#network" className="text-[15px] font-semibold text-white hover:text-white/80" onClick={() => setMobileMenuOpen(false)}>Network</a>
              <a href="#trust" className="text-[15px] font-semibold text-white hover:text-white/80" onClick={() => setMobileMenuOpen(false)}>Trust</a>
              <div className="h-px bg-white/10"></div>
              <a href="#enter" className="text-[15px] font-semibold text-white hover:text-white/80" onClick={() => setMobileMenuOpen(false)}>Sign in</a>
              <a href="#enter" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-brand-ink transition-colors hover:bg-white/90" onClick={() => setMobileMenuOpen(false)}>Enter network</a>
            </nav>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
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

        {/* content */}
        <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1400px] flex-col items-center justify-center px-5 py-10 sm:px-8">
          <div className="w-full text-center">
            <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium tracking-wide text-white/70 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-success" />
              Every scroll is a business opportunity.
            </div>

            <h1 className="fade-up mx-auto font-display font-black leading-[0.9] tracking-[-0.04em] text-[16vw] sm:text-[12vw] md:text-[9vw] lg:text-[8.5rem]">
              <span className="block">MAKE</span>
              <span
                className="block italic font-normal text-white/75"
                style={{ fontFamily: '"Instrument Serif", ui-serif, Georgia, serif' }}
              >
                the
              </span>
              <span className="block">
                DEAL<span className="text-brand-orange">.</span>
              </span>
            </h1>

            <div className="fade-up mt-6 flex flex-col items-center justify-center gap-3 px-4 sm:flex-row sm:mt-8" style={{ animationDelay: "0.25s" }}>
              <Link
                to="/deals"
                className="w-full rounded-xl bg-brand px-6 py-3.5 text-[14px] font-bold tracking-wide text-center text-white shadow-[0_20px_50px_-15px_rgba(51,92,255,0.75)] transition-colors hover:bg-brand-hover sm:w-auto sm:px-7 sm:py-4"
              >
                Make the deal
              </Link>
              <a
                id="enter"
                href="#network"
                className="w-full rounded-xl border border-white/20 bg-white/[0.02] px-6 py-3.5 text-[14px] font-bold tracking-wide text-center text-white hover:bg-white/10 sm:w-auto sm:px-7 sm:py-4"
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

          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((c, i) => (
              <Link
                key={c.name}
                to="/deals"
                className={`group relative flex flex-col overflow-hidden rounded-2xl p-3 transition-transform hover:-translate-y-1 ${catToneClass(c.tone)} ${i < 2 ? "sm:col-span-2" : ""}`}
              >
                <div className="flex items-start justify-between">
                  <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${catChipClass(c.tone)}`}>
                    <span>{c.icon}</span>
                    <span className="tabular-nums opacity-70">0{i + 1}</span>
                  </span>
                  <span className={`grid h-8 w-8 place-items-center rounded-full text-sm ${
                    c.tone === "white" ? "bg-[#ECECEC] text-[#1F1F1F]" : "bg-white/15 text-white"
                  } transition-transform group-hover:translate-x-0.5`}>
                    →
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-black leading-[1.05] tracking-[-0.02em] sm:text-xl">
                  {c.name}
                </h3>
                <p className={`mt-1 line-clamp-3 text-[11px] leading-snug ${c.tone === "white" ? "text-[#1F1F1F]/60" : "text-white/75"}`}>
                  {c.blurb}
                </p>
                <ul className="mt-auto flex flex-wrap gap-1 pt-2 text-[9px] font-medium">
                  {c.items.slice(0, 3).map((it) => (
                    <li key={it} className={`rounded-md px-1.5 py-0.5 ${catChipClass(c.tone)}`}>{it}</li>
                  ))}
                </ul>
              </Link>
            ))}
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                  className="col-span-1 rounded-2xl border border-white/10 bg-brand/10 p-6 sm:col-span-1"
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
          <div className="mt-8 flex flex-col items-center justify-center gap-3 px-4 sm:flex-row sm:mt-10">
            <a
              href="#home"
              className="w-full rounded-full bg-brand px-6 py-3 text-sm font-semibold text-center text-white shadow-[0_20px_60px_-20px_rgba(51,92,255,0.9)] hover:bg-brand-hover sm:w-auto sm:px-7 sm:py-3.5"
            >
              ENTER NETWORK
            </a>
            <a
              href="#opportunities"
              className="w-full rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-center text-white/90 hover:bg-white/10 sm:w-auto sm:px-7 sm:py-3.5"
            >
              EXPLORE OPPORTUNITIES
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-brand-ink py-14">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:flex sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <img src="/mtd.png" alt="MAKE THE DEAL" className="h-8 w-8 object-contain" />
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
          </div>
        </div>
      </footer>
    </div>
  );
}
