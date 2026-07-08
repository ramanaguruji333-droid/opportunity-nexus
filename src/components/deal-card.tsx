import { useState } from "react";
import { DEALS, type Deal, kindAccent, kindIcon } from "@/lib/deals-data";

function Chip({ kind }: { kind: Deal["kind"] }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-ink">
      <span>{kindIcon[kind]}</span>
      {kind}
    </span>
  );
}

export function DealCard({ deal, onOpen, index = 0 }: { deal: Deal; onOpen: (d: Deal) => void; index?: number }) {
  return (
    <article
      onClick={() => onOpen(deal)}
      style={{ animationDelay: `${Math.min(index, 8) * 80}ms` }}
      className={
        "fade-up group relative cursor-pointer overflow-hidden rounded-[20px] border border-border bg-card p-5 shadow-[0_2px_10px_-4px_rgba(17,24,39,0.06)] transition-all duration-[250ms] hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(17,24,39,0.18)] sm:p-6"
      }
    >
      <span className={`absolute left-0 top-0 h-full w-1 ${kindAccent[deal.kind]}`} />
      <div className="flex items-center justify-between gap-3">
        <Chip kind={deal.kind} />
        {deal.verified && (
          <span className="rounded-full bg-brand-success/10 px-2 py-0.5 text-[10px] font-semibold text-brand-success">
            Verified
          </span>
        )}
      </div>
      <h3 className="mt-3 text-lg font-semibold leading-tight text-brand-ink sm:text-xl">
        {deal.title}
      </h3>
      <div className="mt-2 text-[13px] text-muted-foreground">
        {deal.company} · {deal.location}
      </div>
      {(deal.value || deal.meta) && (
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-brand-ink">
          {deal.value && <span className="font-semibold">{deal.value}</span>}
          {deal.meta && <span className="text-muted-foreground">{deal.meta}</span>}
        </div>
      )}
      <div className="mt-4 flex items-center justify-between text-[12px] text-muted-foreground">
        <span>{deal.posted}</span>
        <span className="flex items-center gap-4">
          <span>♡ {deal.likes}</span>
          <span>💬 {deal.comments}</span>
          <span>↗</span>
        </span>
      </div>
      <div className="mt-4 text-[12px] font-semibold text-brand group-hover:underline">
        View Details →
      </div>
    </article>
  );
}

export function DealModal({ deal, onClose }: { deal: Deal | null; onClose: () => void }) {
  if (!deal) return null;
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 grid place-items-center bg-brand-ink/40 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-[20px] border border-border bg-card p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-ink">
            <span>{kindIcon[deal.kind]}</span>
            {deal.kind}
          </span>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-muted-foreground hover:bg-secondary hover:text-brand-ink"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <h2 className="mt-4 text-2xl font-bold text-brand-ink">{deal.title}</h2>
        <div className="mt-1 text-sm text-muted-foreground">
          {deal.company} · {deal.location}
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
          {deal.value && (
            <div>
              <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">Value</dt>
              <dd className="mt-0.5 font-semibold text-brand-ink">{deal.value}</dd>
            </div>
          )}
          <div>
            <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">Location</dt>
            <dd className="mt-0.5 font-semibold text-brand-ink">{deal.location}</dd>
          </div>
          {deal.meta && (
            <div className="col-span-2">
              <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">Details</dt>
              <dd className="mt-0.5 text-brand-ink">{deal.meta}</dd>
            </div>
          )}
        </dl>

        <div className="mt-5">
          <div className="text-[11px] uppercase tracking-wide text-muted-foreground">Description</div>
          <p className="mt-1 text-sm leading-relaxed text-brand-ink">{deal.description}</p>
        </div>

        {deal.docs && (
          <div className="mt-5">
            <div className="text-[11px] uppercase tracking-wide text-muted-foreground">Required Documents</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {deal.docs.map((d) => (
                <span key={d} className="rounded-full bg-secondary px-3 py-1 text-[12px] font-medium text-brand-ink">
                  {d}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <button className="rounded-xl bg-brand px-3 py-2.5 text-[13px] font-semibold text-white hover:bg-brand-hover">
            Send Quote
          </button>
          <button className="rounded-xl border border-border bg-white px-3 py-2.5 text-[13px] font-semibold text-brand-ink hover:bg-secondary">
            Chat
          </button>
          <button className="rounded-xl border border-border bg-white px-3 py-2.5 text-[13px] font-semibold text-brand-ink hover:bg-secondary">
            Call
          </button>
          <button className="rounded-xl border border-border bg-white px-3 py-2.5 text-[13px] font-semibold text-brand-ink hover:bg-secondary">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export function useDealModal() {
  const [open, setOpen] = useState<Deal | null>(null);
  return { open, setOpen };
}

export { DEALS };