import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { CATEGORIES } from "@/lib/deals-data";

export const Route = createFileRoute("/categories")({
  component: CategoriesPage,
  head: () => ({
    meta: [
      { title: "Categories — MAKE THE DEAL" },
      { name: "description", content: "Every industry — from steel and cement to IT and real estate." },
    ],
  }),
});

const INDUSTRIES = [
  "Construction", "Steel", "Cement", "Chemicals", "Plastic", "Electronics",
  "Machinery", "Agriculture", "Mining", "Energy", "Oil", "Logistics",
  "Packaging", "Textiles", "Healthcare", "Automobile", "Furniture", "Food",
  "Pharma", "Education", "Government", "IT", "Real Estate",
];

function CategoriesPage() {
  return (
    <div className="min-h-screen bg-background text-brand-ink">
      <SiteNav />
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
          <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">Categories</div>
          <h1 className="mt-3 text-4xl font-black leading-[1] tracking-[-0.02em] sm:text-6xl">
            Every <span className="text-brand">industry</span>. One network.
          </h1>
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <Link
              key={c.key}
              to="/deals"
              style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
              className="fade-up relative overflow-hidden rounded-[20px] border border-border bg-card p-6 shadow-[0_2px_10px_-4px_rgba(17,24,39,0.06)] transition-all duration-[250ms] hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(17,24,39,0.18)]"
            >
              <span className="absolute left-0 top-0 h-full w-1 bg-brand" />
              <div className="text-3xl">{c.icon}</div>
              <h3 className="mt-3 text-xl font-bold">{c.key}</h3>
              <p className="mt-1 text-[13px] text-muted-foreground">{c.desc}</p>
              <ul className="mt-4 space-y-1.5 text-[13px]">
                {c.items.map((it) => (
                  <li key={it} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-brand" />
                    {it}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>

        <div className="mt-14">
          <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">All industries</div>
          <div className="mt-4 flex flex-wrap gap-2">
            {INDUSTRIES.map((i) => (
              <span key={i} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-[13px] font-medium text-brand-ink hover:border-brand hover:text-brand">
                {i}
              </span>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}