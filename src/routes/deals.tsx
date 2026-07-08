import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import logoAsset from "@/assets/mtd-logo.png.asset.json";

export const Route = createFileRoute("/deals")({
  head: () => ({
    meta: [
      { title: "Deals · MAKE THE DEAL" },
      { name: "description", content: "Scroll through live business opportunities — one deal at a time." },
    ],
  }),
  component: DealsPage,
});

type Deal = {
  tag: string;
  icon: string;
  title: string;
  who: string;
  location: string;
  lines: { label: string; value: string }[];
  cta: string;
  time: string;
};

const DEALS: Deal[] = [
  {
    tag: "Requirement", icon: "🏗", title: "Need 800 Tons of TMT Steel",
    who: "ABC Infrastructure Pvt Ltd", location: "Hyderabad",
    lines: [{ label: "Budget", value: "₹5.4 Cr" }, { label: "Delivery", value: "10 days" }, { label: "Grade", value: "Fe 500D · ISI" }],
    cta: "Send quote", time: "12 min ago",
  },
  {
    tag: "Supplier", icon: "🏭", title: "Sri Lakshmi Steels — Available this week",
    who: "Manufacturer · 18 yrs", location: "Hyderabad",
    lines: [{ label: "Products", value: "Steel · Iron · Pipes" }, { label: "Capacity", value: "2,400 T / month" }, { label: "Rating", value: "★★★★★ (312)" }],
    cta: "View profile", time: "38 min ago",
  },
  {
    tag: "Investment", icon: "💰", title: "AI Logistics Startup — Raising ₹3 Cr",
    who: "Verified Startup · Seed round", location: "Hyderabad",
    lines: [{ label: "Equity", value: "18%" }, { label: "Traction", value: "₹42L ARR" }, { label: "Round closes", value: "24 days" }],
    cta: "View pitch", time: "1 hr ago",
  },
  {
    tag: "Tender", icon: "📑", title: "Road Construction — NH Phase 3",
    who: "AP Government", location: "Andhra Pradesh",
    lines: [{ label: "Value", value: "₹124 Cr" }, { label: "EMD", value: "₹2.4 Cr" }, { label: "Closes in", value: "8 days" }],
    cta: "View tender", time: "2 hr ago",
  },
  {
    tag: "Business", icon: "🏭", title: "JSR Industries opened a new manufacturing unit",
    who: "JSR Industries", location: "Vizag",
    lines: [{ label: "Capacity", value: "12,000 sq ft" }, { label: "Hiring", value: "42 roles" }, { label: "Launch", value: "Today" }],
    cta: "Congratulate", time: "3 hr ago",
  },
  {
    tag: "Partnership", icon: "🤝", title: "Distributor Wanted — Tamil Nadu Exclusive",
    who: "Aakash Consumer Foods", location: "Tamil Nadu",
    lines: [{ label: "Territory", value: "Full state" }, { label: "Margin", value: "22%" }, { label: "Deposit", value: "₹8 L refundable" }],
    cta: "Apply now", time: "5 hr ago",
  },
  {
    tag: "Export", icon: "🌍", title: "Buyer in Dubai — 40 containers cement / month",
    who: "Al Faraj Trading LLC", location: "Dubai · UAE",
    lines: [{ label: "Volume", value: "40 × 20ft / mo" }, { label: "Terms", value: "CFR Jebel Ali" }, { label: "Contract", value: "12 months" }],
    cta: "Send offer", time: "6 hr ago",
  },
  {
    tag: "Warehouse", icon: "📦", title: "42,000 sq ft warehouse — available Chennai",
    who: "Coromandel Logistics Park", location: "Chennai",
    lines: [{ label: "Rate", value: "₹22 / sq ft" }, { label: "Docks", value: "8 truck bays" }, { label: "Ready", value: "Immediately" }],
    cta: "Schedule visit", time: "8 hr ago",
  },
];

const COLORS = [
  { bg: "bg-brand", fg: "text-white", chip: "bg-white/20 text-white", accent: "bg-white" },
  { bg: "bg-brand-orange", fg: "text-white", chip: "bg-white/20 text-white", accent: "bg-white" },
  { bg: "bg-white", fg: "text-brand-ink", chip: "bg-brand-ink/10 text-brand-ink", accent: "bg-brand" },
  { bg: "bg-[#111111]", fg: "text-white", chip: "bg-white/15 text-white", accent: "bg-brand-orange" },
  { bg: "bg-[#0f2a52]", fg: "text-white", chip: "bg-white/15 text-white", accent: "bg-brand-orange" },
];

const FILTERS = ["All", "Requirement", "Supplier", "Investment", "Tender", "Partnership", "Export", "Warehouse", "Business"];

function DealsPage() {
  const [filter, setFilter] = useState("All");

  // Repeat pool so it feels endless.
  const feed = useMemo(() => {
    const pool = filter === "All" ? DEALS : DEALS.filter((d) => d.tag === filter);
    const base = pool.length ? pool : DEALS;
    return Array.from({ length: 4 }).flatMap((_, r) =>
      base.map((d, i) => ({ ...d, _k: `${r}-${i}`, _c: COLORS[(r * base.length + i) % COLORS.length] }))
    );
  }, [filter]);

  return (
    <div className="min-h-screen bg-brand-ink text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-brand-ink/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[720px] items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoAsset.url} alt="MAKE THE DEAL" className="h-10 w-10 object-contain" />
            <span className="text-[13px] font-semibold tracking-[0.18em] font-display">MAKE·THE·DEAL</span>
          </Link>
          <Link
            to="/"
            className="rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-semibold text-white/80 hover:bg-white/5"
          >
            ← Home
          </Link>
        </div>

        {/* Filters */}
        <div className="mx-auto max-w-[720px] overflow-x-auto px-4 pb-3">
          <div className="flex gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                  filter === f
                    ? "border-white bg-white text-brand-ink"
                    : "border-white/15 bg-white/[0.03] text-white/70 hover:bg-white/10"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Reel Feed */}
      <main
        className="mx-auto h-[calc(100vh-7.5rem)] max-w-[720px] snap-y snap-mandatory overflow-y-scroll scroll-smooth"
        style={{ scrollbarWidth: "none" }}
      >
        {feed.map((d) => (
          <DealReelCard key={d._k} deal={d} color={d._c} />
        ))}
      </main>
    </div>
  );
}

function DealReelCard({
  deal,
  color,
}: {
  deal: Deal;
  color: (typeof COLORS)[number];
}) {
  const isLight = color.fg === "text-brand-ink";
  return (
    <section className="flex h-[calc(100vh-7.5rem)] snap-start snap-always items-stretch p-3 sm:p-4">
      <article
        className={`relative flex w-full flex-col overflow-hidden rounded-[20px] border ${
          isLight ? "border-brand-ink/10" : "border-white/10"
        } ${color.bg} ${color.fg} p-6 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.5)] sm:p-10`}
      >
        {/* left accent line */}
        <div className={`absolute left-0 top-0 h-full w-1 ${color.accent}`} />

        <div className="flex items-center justify-between">
          <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${color.chip}`}>
            <span>{deal.icon}</span>
            {deal.tag}
          </div>
          <div className={`text-[11px] font-medium ${isLight ? "text-brand-ink/60" : "text-white/60"}`}>
            {deal.time}
          </div>
        </div>

        <div className="mt-6 sm:mt-8">
          <div className={`text-[12px] font-semibold uppercase tracking-[0.18em] ${isLight ? "text-brand-ink/60" : "text-white/70"}`}>
            {deal.who} · {deal.location}
          </div>
          <h2 className="mt-3 text-3xl font-black leading-[1.05] tracking-[-0.02em] sm:text-5xl">
            {deal.title}
          </h2>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-3">
          {deal.lines.map((l) => (
            <div
              key={l.label}
              className={`rounded-xl px-4 py-3 ${
                isLight ? "bg-brand-ink/5" : "bg-white/10"
              }`}
            >
              <dt className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${isLight ? "text-brand-ink/50" : "text-white/60"}`}>
                {l.label}
              </dt>
              <dd className="mt-1 text-base font-bold sm:text-lg">{l.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto pt-6">
          <div className={`flex items-center gap-4 text-[13px] ${isLight ? "text-brand-ink/60" : "text-white/70"}`}>
            <button className="inline-flex items-center gap-1.5 hover:opacity-100">♡ 24</button>
            <button className="inline-flex items-center gap-1.5 hover:opacity-100">💬 8</button>
            <button className="inline-flex items-center gap-1.5 hover:opacity-100">↗ Share</button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              className={`rounded-xl px-5 py-3 text-[13px] font-bold ${
                isLight
                  ? "bg-brand-ink text-white hover:bg-brand-ink/90"
                  : "bg-white text-brand-ink hover:bg-white/90"
              }`}
            >
              {deal.cta} →
            </button>
            <button
              className={`rounded-xl border px-5 py-3 text-[13px] font-bold ${
                isLight
                  ? "border-brand-ink/20 text-brand-ink hover:bg-brand-ink/5"
                  : "border-white/25 text-white hover:bg-white/10"
              }`}
            >
              Save
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}