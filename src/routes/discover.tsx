import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteNav } from "@/components/site-nav";

export const Route = createFileRoute("/discover")({
  component: DiscoverPage,
  head: () => ({
    meta: [
      { title: "Discover — MAKE THE DEAL" },
      { name: "description", content: "Search everything — companies, products, factories, tenders, investors and more." },
    ],
  }),
});

const SEARCH_TYPES = [
  "Companies", "Products", "Factories", "Services", "Materials",
  "Investors", "Warehouses", "Distributors", "Government Schemes",
  "Tenders", "People",
];

const AI_EXAMPLES = [
  "Need steel supplier in Hyderabad",
  "Find textile manufacturers in Surat",
  "Chemical supplier under ₹50/kg",
  "Investor interested in manufacturing",
  "Warehouse near Chennai Port",
];

function DiscoverPage() {
  const [q, setQ] = useState("");
  return (
    <div className="min-h-screen bg-background text-brand-ink">
      <SiteNav />
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-[900px] px-5 py-16 text-center sm:px-8">
          <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">Discover</div>
          <h1 className="mt-3 text-4xl font-black leading-[1] tracking-[-0.02em] sm:text-6xl">
            Search <span className="text-brand">everything</span>.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
            One search bar for companies, products, factories, tenders, investors and materials — powered by AI.
          </p>
          <div className="mx-auto mt-8 flex w-full max-w-xl items-center gap-2 rounded-full border border-border bg-white p-2 shadow-[0_8px_30px_-10px_rgba(17,24,39,0.15)]">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Try: steel supplier in Hyderabad"
              className="w-full bg-transparent px-4 py-2 text-sm outline-none"
            />
            <button className="rounded-full bg-brand px-5 py-2 text-[13px] font-semibold text-white hover:bg-brand-hover">
              Search
            </button>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {AI_EXAMPLES.map((ex) => (
              <button
                key={ex}
                onClick={() => setQ(ex)}
                className="rounded-full border border-border bg-white px-3 py-1 text-[12px] text-brand-ink hover:border-brand hover:text-brand"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
        <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">Search across</div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {SEARCH_TYPES.map((t, i) => (
            <button
              key={t}
              style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}
              className="fade-up rounded-[20px] border border-border bg-card p-5 text-left shadow-[0_2px_10px_-4px_rgba(17,24,39,0.06)] transition-all duration-[250ms] hover:-translate-y-1 hover:border-brand hover:shadow-[0_18px_40px_-18px_rgba(17,24,39,0.18)]"
            >
              <div className="text-sm font-bold">{t}</div>
              <div className="mt-1 text-[12px] text-muted-foreground">Browse all →</div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}