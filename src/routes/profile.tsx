import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
  head: () => ({
    meta: [
      { title: "Profile — MAKE THE DEAL" },
      { name: "description", content: "Your company profile — timeline, products, certifications, reviews and deals." },
    ],
  }),
});

const TABS = ["About", "Timeline", "Products", "Services", "Certificates", "Reviews", "Projects", "Posts", "Contact"];

function ProfilePage() {
  return (
    <div className="min-h-screen bg-background text-brand-ink">
      <SiteNav />
      <div className="relative h-40 w-full bg-gradient-to-br from-brand to-brand-purple sm:h-56" />
      <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
        <div className="-mt-14 flex flex-col gap-6 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-4">
            <div className="grid h-24 w-24 shrink-0 place-items-center rounded-3xl border-4 border-background bg-brand-ink text-3xl font-black text-white shadow-lg sm:h-28 sm:w-28">
              J
            </div>
            <div>
              <h1 className="text-2xl font-black sm:text-3xl">JSR Industries</h1>
              <div className="text-sm text-muted-foreground">Manufacturer · Vizag · jsr.makethedeal.in</div>
              <div className="mt-2 flex items-center gap-2 text-[12px]">
                <span className="rounded-full bg-brand-success/10 px-2 py-0.5 font-semibold text-brand-success">Verified · 96</span>
                <span className="text-muted-foreground">12.4K followers · 84 deals closed</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="rounded-full bg-brand px-4 py-2 text-[13px] font-semibold text-white hover:bg-brand-hover">Follow</button>
            <button className="rounded-full border border-border bg-white px-4 py-2 text-[13px] font-semibold text-brand-ink hover:bg-secondary">Message</button>
          </div>
        </div>

        <div className="mt-8 flex gap-1 overflow-x-auto border-b border-border">
          {TABS.map((t, i) => (
            <button
              key={t}
              className={
                "shrink-0 border-b-2 px-3 py-2.5 text-[13px] font-semibold " +
                (i === 0 ? "border-brand text-brand" : "border-transparent text-muted-foreground hover:text-brand-ink")
              }
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid gap-6 py-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="space-y-6">
            <section className="rounded-[20px] border border-border bg-card p-6">
              <h2 className="text-lg font-bold">About</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                JSR Industries manufactures precision auto components at its 1.2 lakh sq ft facility in Vizag SEZ. Serving OEMs across India and exporting to 12 countries since 2004.
              </p>
            </section>
            <section className="rounded-[20px] border border-border bg-card p-6">
              <h2 className="text-lg font-bold">Products</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {["Bearings", "Shafts", "Gears", "Housings", "Couplings", "Bushings"].map((p) => (
                  <div key={p} className="rounded-xl border border-border bg-background p-4 text-sm font-medium">{p}</div>
                ))}
              </div>
            </section>
            <section className="rounded-[20px] border border-border bg-card p-6">
              <h2 className="text-lg font-bold">Timeline</h2>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="border-l-2 border-brand pl-4">
                  <div className="text-[11px] uppercase tracking-wide text-muted-foreground">Today</div>
                  <div className="font-semibold">Opened new manufacturing unit in Vizag SEZ</div>
                </li>
                <li className="border-l-2 border-border pl-4">
                  <div className="text-[11px] uppercase tracking-wide text-muted-foreground">Last week</div>
                  <div className="font-semibold">Signed export deal with Al Nour Trading (Dubai)</div>
                </li>
                <li className="border-l-2 border-border pl-4">
                  <div className="text-[11px] uppercase tracking-wide text-muted-foreground">May 2026</div>
                  <div className="font-semibold">ISO 9001:2015 recertification</div>
                </li>
              </ul>
            </section>
          </div>
          <aside className="space-y-6">
            <section className="rounded-[20px] border border-border bg-card p-6">
              <h2 className="text-lg font-bold">Certifications</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {["GST Verified", "PAN Verified", "MSME", "ISO 9001:2015", "Factory License"].map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-success" />
                    {c}
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-[20px] border border-border bg-card p-6">
              <h2 className="text-lg font-bold">Contact</h2>
              <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                <div>Vizag SEZ, Andhra Pradesh</div>
                <div>hello@jsr.co.in</div>
                <div>jsr.makethedeal.in</div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}