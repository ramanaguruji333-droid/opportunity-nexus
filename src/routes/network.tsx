import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";

export const Route = createFileRoute("/network")({
  component: NetworkPage,
  head: () => ({
    meta: [
      { title: "Network — MAKE THE DEAL" },
      { name: "description", content: "The business network — factories, manufacturers, distributors, investors and startups." },
    ],
  }),
});

const TYPES = [
  "Companies", "Factories", "Manufacturers", "Distributors",
  "Suppliers", "Investors", "Government", "MSMEs", "Startups",
];

const COMPANIES = [
  { name: "JSW Steel", type: "Manufacturer", location: "Mumbai", followers: "128K", tags: ["Steel", "Iron", "Alloys"], score: 96 },
  { name: "Sri Lakshmi Steels", type: "Distributor", location: "Hyderabad", followers: "12K", tags: ["Steel", "Pipes"], score: 91 },
  { name: "GreenLeaf FMCG", type: "Brand", location: "Chennai", followers: "38K", tags: ["Organic", "FMCG"], score: 88 },
  { name: "RouteMind Labs", type: "Startup", location: "Bengaluru", followers: "4.1K", tags: ["AI", "Logistics"], score: 82 },
  { name: "Industrial Growth Fund", type: "Investor", location: "Delhi", followers: "22K", tags: ["Manufacturing", "Climate"], score: 94 },
  { name: "AP Government", type: "Government", location: "Andhra Pradesh", followers: "210K", tags: ["Tenders", "Infra"], score: 98 },
  { name: "PicoBot Robotics", type: "Startup", location: "Pune", followers: "3.4K", tags: ["Robotics", "Warehousing"], score: 79 },
  { name: "Al Nour Trading", type: "Importer", location: "Dubai", followers: "9K", tags: ["Spices", "Export"], score: 87 },
];

function NetworkPage() {
  return (
    <div className="min-h-screen bg-background text-brand-ink">
      <SiteNav />
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
          <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            The business network
          </div>
          <h1 className="mt-3 text-4xl font-black leading-[1] tracking-[-0.02em] sm:text-6xl">
            LinkedIn — but for <span className="text-brand">companies</span>.
          </h1>
          <p className="mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
            Factories, manufacturers, distributors, suppliers, investors, government departments, MSMEs and startups — all in one professional network.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {TYPES.map((t) => (
              <span key={t} className="rounded-full bg-secondary px-3 py-1 text-[12px] font-medium text-brand-ink">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMPANIES.map((c, i) => (
            <article
              key={c.name}
              style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
              className="fade-up relative overflow-hidden rounded-[20px] border border-border bg-card p-6 shadow-[0_2px_10px_-4px_rgba(17,24,39,0.06)] transition-all duration-[250ms] hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(17,24,39,0.18)]"
            >
              <span className="absolute left-0 top-0 h-full w-1 bg-brand" />
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand text-lg font-black text-white">
                    {c.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-base font-bold">{c.name}</div>
                    <div className="text-[12px] text-muted-foreground">{c.type} · {c.location}</div>
                  </div>
                </div>
                <div className="rounded-full bg-brand-success/10 px-2 py-0.5 text-[11px] font-semibold text-brand-success">
                  {c.score}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {c.tags.map((t) => (
                  <span key={t} className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-brand-ink">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-[12px] text-muted-foreground">
                <span>{c.followers} followers</span>
                <Link to="/profile" className="font-semibold text-brand hover:underline">
                  View profile →
                </Link>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <button className="rounded-lg bg-brand px-2 py-1.5 text-[12px] font-semibold text-white hover:bg-brand-hover">Follow</button>
                <button className="rounded-lg border border-border bg-white px-2 py-1.5 text-[12px] font-semibold text-brand-ink hover:bg-secondary">Connect</button>
                <button className="rounded-lg border border-border bg-white px-2 py-1.5 text-[12px] font-semibold text-brand-ink hover:bg-secondary">Message</button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}