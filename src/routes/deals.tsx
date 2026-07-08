import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";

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
  verified: boolean;
  description: string;
  budget: string;
  delivery: string;
  grade: string;
  locationDetail: string;
  requiredBefore: string;
  paymentTerms: string;
  quoteCount: string;
  likes: string;
  comments: string;
  views: string;
  cta: string;
  time: string;
};

const DEALS: Deal[] = [
  {
    tag: "Requirement", icon: "🏗", title: "Need 800 Tons of TMT Steel",
    who: "ABC Infrastructure Pvt Ltd", location: "Hyderabad", verified: true,
    description: "Need Fe500D TMT bars for residential project in Hyderabad. Looking for reliable suppliers with ISI certification.",
    budget: "₹5.4 Cr", delivery: "10 days", grade: "Fe 500D · ISI", locationDetail: "Hyderabad, Telangana",
    requiredBefore: "15 days", paymentTerms: "30% advance, 70% on delivery", quoteCount: "6 quotes",
    likes: "24", comments: "8", views: "520",
    cta: "Send quote", time: "12 min ago",
  },
  {
    tag: "Supplier", icon: "🏭", title: "Sri Lakshmi Steels — Available this week",
    who: "Manufacturer · 18 yrs", location: "Hyderabad", verified: true,
    description: "Leading steel manufacturer with 18 years of experience. Quality products with competitive pricing.",
    budget: "N/A", delivery: "Immediate", grade: "Fe 500D · Fe 550", locationDetail: "Hyderabad, Telangana",
    requiredBefore: "N/A", paymentTerms: "100% advance", quoteCount: "N/A",
    likes: "156", comments: "42", views: "1,240",
    cta: "View profile", time: "38 min ago",
  },
  {
    tag: "Investment", icon: "💰", title: "AI Logistics Startup — Raising ₹3 Cr",
    who: "Verified Startup · Seed round", location: "Hyderabad", verified: true,
    description: "AI-powered logistics optimization platform. Seeking seed funding for expansion.",
    budget: "₹3 Cr", delivery: "N/A", grade: "Seed Round", locationDetail: "Hyderabad, Telangana",
    requiredBefore: "24 days", paymentTerms: "Equity 18%", quoteCount: "12 investors",
    likes: "89", comments: "23", views: "2,100",
    cta: "View pitch", time: "1 hr ago",
  },
  {
    tag: "Tender", icon: "📑", title: "Road Construction — NH Phase 3",
    who: "AP Government", location: "Andhra Pradesh", verified: true,
    description: "National Highway Phase 3 construction project. Large-scale infrastructure development.",
    budget: "₹124 Cr", delivery: "18 months", grade: "A", locationDetail: "Andhra Pradesh",
    requiredBefore: "8 days", paymentTerms: "As per govt norms", quoteCount: "24 bids",
    likes: "312", comments: "67", views: "5,420",
    cta: "View tender", time: "2 hr ago",
  },
  {
    tag: "Business", icon: "🏭", title: "JSR Industries opened a new manufacturing unit",
    who: "JSR Industries", location: "Vizag", verified: true,
    description: "New manufacturing facility inaugurated with 12,000 sq ft capacity. Expanding operations.",
    budget: "N/A", delivery: "N/A", grade: "N/A", locationDetail: "Vizag, Andhra Pradesh",
    requiredBefore: "N/A", paymentTerms: "N/A", quoteCount: "N/A",
    likes: "78", comments: "15", views: "890",
    cta: "Congratulate", time: "3 hr ago",
  },
  {
    tag: "Partnership", icon: "🤝", title: "Distributor Wanted — Tamil Nadu Exclusive",
    who: "Aakash Consumer Foods", location: "Tamil Nadu", verified: true,
    description: "Looking for exclusive distributors across Tamil Nadu for our consumer food products.",
    budget: "₹8 L deposit", delivery: "N/A", grade: "N/A", locationDetail: "Tamil Nadu",
    requiredBefore: "30 days", paymentTerms: "22% margin", quoteCount: "15 applications",
    likes: "45", comments: "12", views: "670",
    cta: "Apply now", time: "5 hr ago",
  },
  {
    tag: "Export", icon: "🌍", title: "Buyer in Dubai — 40 containers cement / month",
    who: "Al Faraj Trading LLC", location: "Dubai · UAE", verified: true,
    description: "Regular buyer of cement. Looking for reliable suppliers for monthly shipments.",
    budget: "40 containers", delivery: "Monthly", grade: "Grade 53", locationDetail: "Dubai, UAE",
    requiredBefore: "Ongoing", paymentTerms: "CFR Jebel Ali", quoteCount: "8 suppliers",
    likes: "67", comments: "19", views: "1,120",
    cta: "Send offer", time: "6 hr ago",
  },
  {
    tag: "Warehouse", icon: "📦", title: "42,000 sq ft warehouse — available Chennai",
    who: "Coromandel Logistics Park", location: "Chennai", verified: true,
    description: "Modern warehouse facility with 8 truck bays. Available immediately for lease.",
    budget: "₹22/sq ft", delivery: "Immediate", grade: "A", locationDetail: "Chennai, Tamil Nadu",
    requiredBefore: "Immediate", paymentTerms: "Monthly", quoteCount: "12 inquiries",
    likes: "134", comments: "28", views: "2,340",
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
        <div className="mx-auto flex h-14 max-w-[85%] items-center justify-between px-3 sm:h-16 sm:px-4">
          <Link to="/" className="flex items-center gap-2 sm:gap-3">
            <img src="/mtd.png" alt="MAKE THE DEAL" className="h-8 w-8 sm:h-10 sm:w-10 object-contain" />
            <span className="text-[11px] font-semibold tracking-[0.18em] font-display sm:text-[13px]">MAKE·THE·DEAL</span>
          </Link>
          <Link
            to="/"
            className="rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-semibold text-white/80 hover:bg-white/5"
          >
            ← Home
          </Link>
        </div>

        {/* Filters */}
        <div className="mx-auto max-w-[85%] overflow-x-auto px-3 pb-2 sm:px-4 sm:pb-3" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
          <div className="flex gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] sm:px-3.5 sm:py-1.5 sm:text-[12px] font-semibold transition-colors ${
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
        className="mx-auto h-[calc(100vh-7.5rem)] max-w-[85%] snap-y snap-mandatory overflow-y-scroll scroll-smooth"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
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
    <section className="flex h-[calc(100vh-7.5rem)] snap-start snap-always items-stretch p-2 sm:p-3 md:p-4">
      <article
        className={`relative flex w-full flex-col overflow-hidden rounded-[16px] sm:rounded-[20px] border ${
          isLight ? "border-brand-ink/10" : "border-white/10"
        } ${color.bg} ${color.fg} p-4 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.5)] sm:p-6 md:p-8`}
      >
        {/* left accent line */}
        <div className={`absolute left-0 top-0 h-full w-1 ${color.accent}`} />

        {/* Header */}
        <div className="flex items-center justify-between">
          <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${color.chip}`}>
            <span>{deal.icon}</span>
            {deal.tag}
          </div>
          <div className={`text-[10px] font-medium ${isLight ? "text-brand-ink/60" : "text-white/60"}`}>
            {deal.time}
          </div>
        </div>

        {/* Company & Verified */}
        <div className="mt-4 flex items-center gap-2">
          <span className={`text-[11px] font-semibold ${isLight ? "text-brand-ink" : "text-white"}`}>
            {deal.who}
          </span>
          {deal.verified && (
            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${
              isLight ? "bg-brand-success/20 text-brand-success" : "bg-brand-success/30 text-brand-success"
            }`}>
              ✓ Verified
            </span>
          )}
        </div>

        {/* Title */}
        <h2 className="mt-3 text-xl font-black leading-[1.05] tracking-[-0.02em] sm:text-2xl md:text-4xl">
          {deal.title}
        </h2>

        {/* Description */}
        <p className={`mt-3 line-clamp-2 text-[11px] leading-relaxed ${isLight ? "text-brand-ink/70" : "text-white/80"}`}>
          {deal.description}
        </p>

        {/* Divider */}
        <div className={`my-4 h-px ${isLight ? "bg-brand-ink/20" : "bg-white/20"}`} />

        {/* First Row: Budget, Delivery, Grade, Location */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <div className={`rounded-lg px-3 py-2 ${isLight ? "bg-brand-ink/5" : "bg-white/10"}`}>
            <dt className={`text-[9px] font-semibold uppercase tracking-[0.14em] ${isLight ? "text-brand-ink/50" : "text-white/60"}`}>
              Budget
            </dt>
            <dd className="mt-1 text-sm font-bold">{deal.budget}</dd>
          </div>
          <div className={`rounded-lg px-3 py-2 ${isLight ? "bg-brand-ink/5" : "bg-white/10"}`}>
            <dt className={`text-[9px] font-semibold uppercase tracking-[0.14em] ${isLight ? "text-brand-ink/50" : "text-white/60"}`}>
              Delivery
            </dt>
            <dd className="mt-1 text-sm font-bold">{deal.delivery}</dd>
          </div>
          <div className={`rounded-lg px-3 py-2 ${isLight ? "bg-brand-ink/5" : "bg-white/10"}`}>
            <dt className={`text-[9px] font-semibold uppercase tracking-[0.14em] ${isLight ? "text-brand-ink/50" : "text-white/60"}`}>
              Grade
            </dt>
            <dd className="mt-1 text-sm font-bold">{deal.grade}</dd>
          </div>
          <div className={`rounded-lg px-3 py-2 ${isLight ? "bg-brand-ink/5" : "bg-white/10"}`}>
            <dt className={`text-[9px] font-semibold uppercase tracking-[0.14em] ${isLight ? "text-brand-ink/50" : "text-white/60"}`}>
              Location
            </dt>
            <dd className="mt-1 text-sm font-bold">{deal.locationDetail}</dd>
          </div>
        </div>

        {/* Divider */}
        <div className={`my-4 h-px ${isLight ? "bg-brand-ink/20" : "bg-white/20"}`} />

        {/* Second Row: Required Before, Payment Terms, Quote Count */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
          <div className={`rounded-lg px-3 py-2 ${isLight ? "bg-brand-ink/5" : "bg-white/10"}`}>
            <dt className={`text-[9px] font-semibold uppercase tracking-[0.14em] ${isLight ? "text-brand-ink/50" : "text-white/60"}`}>
              Required Before
            </dt>
            <dd className="mt-1 text-sm font-bold">{deal.requiredBefore}</dd>
          </div>
          <div className={`rounded-lg px-3 py-2 ${isLight ? "bg-brand-ink/5" : "bg-white/10"}`}>
            <dt className={`text-[9px] font-semibold uppercase tracking-[0.14em] ${isLight ? "text-brand-ink/50" : "text-white/60"}`}>
              Payment Terms
            </dt>
            <dd className="mt-1 text-sm font-bold">{deal.paymentTerms}</dd>
          </div>
          <div className={`rounded-lg px-3 py-2 ${isLight ? "bg-brand-ink/5" : "bg-white/10"}`}>
            <dt className={`text-[9px] font-semibold uppercase tracking-[0.14em] ${isLight ? "text-brand-ink/50" : "text-white/60"}`}>
              Quote Count
            </dt>
            <dd className="mt-1 text-sm font-bold">{deal.quoteCount}</dd>
          </div>
        </div>

        {/* Divider */}
        <div className={`my-4 h-px ${isLight ? "bg-brand-ink/20" : "bg-white/20"}`} />

        {/* Engagement Stats */}
        <div className={`flex flex-wrap items-center gap-3 text-[11px] sm:text-[12px] ${isLight ? "text-brand-ink/60" : "text-white/70"}`}>
          <button className="inline-flex items-center gap-1.5 hover:opacity-100">❤ {deal.likes}</button>
          <button className="inline-flex items-center gap-1.5 hover:opacity-100">💬 {deal.comments}</button>
          <button className="inline-flex items-center gap-1.5 hover:opacity-100">👁 {deal.views}</button>
          <button className="inline-flex items-center gap-1.5 hover:opacity-100">Share</button>
        </div>

        {/* Action Buttons */}
        <div className="mt-auto pt-3 sm:pt-4 flex flex-wrap gap-2">
          <button
            className={`rounded-xl px-4 py-2.5 text-[11px] sm:px-5 sm:py-3 sm:text-[12px] font-bold ${
              isLight
                ? "bg-brand-ink text-white hover:bg-brand-ink/90"
                : "bg-white text-brand-ink hover:bg-white/90"
            }`}
          >
            {deal.cta} →
          </button>
          <button
            className={`rounded-xl border px-4 py-2.5 text-[11px] sm:px-5 sm:py-3 sm:text-[12px] font-bold ${
              isLight
                ? "border-brand-ink/20 text-brand-ink hover:bg-brand-ink/5"
                : "border-white/25 text-white hover:bg-white/10"
            }`}
          >
            Save
          </button>
        </div>
      </article>
    </section>
  );
}