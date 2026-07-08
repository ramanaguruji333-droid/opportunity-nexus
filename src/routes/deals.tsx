import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteNav } from "@/components/site-nav";
import { DealCard, DealModal } from "@/components/deal-card";
import { DEALS, type Deal, type DealKind } from "@/lib/deals-data";

export const Route = createFileRoute("/deals")({
  component: DealsPage,
  head: () => ({
    meta: [
      { title: "Deals — MAKE THE DEAL" },
      { name: "description", content: "Live feed of requirements, suppliers, tenders, investments, startups and partnerships." },
    ],
  }),
});

const FILTERS: (DealKind | "All")[] = [
  "All", "Requirement", "Supplier", "Investment", "Startup", "Tender", "Export", "Partnership", "Business",
];

const COMPOSER = ["Requirement", "Supplier", "Investment", "Startup", "Partnership", "Tender", "Business Update"];

function DealsPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [modal, setModal] = useState<Deal | null>(null);
  const [postType, setPostType] = useState(COMPOSER[0]);

  const list = useMemo(
    () => (filter === "All" ? DEALS : DEALS.filter((d) => d.kind === filter)),
    [filter],
  );

  return (
    <div className="min-h-screen bg-background text-brand-ink">
      <SiteNav />
      <div className="sticky top-14 z-30 border-b border-border bg-background/90 backdrop-blur sm:top-16">
        <div className="mx-auto max-w-[760px] px-4 py-3">
          <div className="flex gap-2 overflow-x-auto">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={
                  "shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors " +
                  (filter === f ? "bg-brand text-white" : "bg-secondary text-brand-ink hover:bg-border")
                }
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-[760px] px-4 py-6">
        <div className="mb-6 rounded-[20px] border border-border bg-card p-5 shadow-[0_2px_10px_-4px_rgba(17,24,39,0.06)]">
          <div className="text-sm font-semibold">What would you like to post today?</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {COMPOSER.map((t) => (
              <button
                key={t}
                onClick={() => setPostType(t)}
                className={
                  "rounded-full px-3 py-1 text-[12px] font-medium " +
                  (postType === t ? "bg-brand text-white" : "bg-secondary text-brand-ink hover:bg-border")
                }
              >
                {t}
              </button>
            ))}
          </div>
          <textarea
            placeholder={`Write your ${postType.toLowerCase()}...`}
            className="mt-4 w-full resize-none rounded-xl border border-border bg-background p-3 text-sm outline-none focus:border-brand"
            rows={2}
          />
          <div className="mt-3 flex items-center justify-between">
            <div className="flex gap-3 text-[12px] text-muted-foreground">
              <button className="hover:text-brand-ink">+ Image</button>
              <button className="hover:text-brand-ink">+ PDF</button>
              <button className="hover:text-brand-ink">+ Video</button>
            </div>
            <button className="rounded-full bg-brand px-5 py-2 text-[12px] font-semibold text-white hover:bg-brand-hover">
              Post
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {list.map((d, i) => (
            <DealCard key={d.id} deal={d} index={i} onOpen={setModal} />
          ))}
          {list.length === 0 && (
            <div className="rounded-[20px] border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
              No deals in this category yet.
            </div>
          )}
        </div>

        <div className="mt-8 text-center text-[12px] text-muted-foreground">Loading more deals…</div>
      </main>

      <DealModal deal={modal} onClose={() => setModal(null)} />
    </div>
  );
}