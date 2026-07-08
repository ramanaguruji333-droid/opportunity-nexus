import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
  head: () => ({
    meta: [
      { title: "Settings — MAKE THE DEAL" },
      { name: "description", content: "Account, business, payments, subscription, privacy and notification settings." },
    ],
  }),
});

const SECTIONS = [
  { key: "Account", desc: "Name, email, password, two-factor authentication." },
  { key: "Business", desc: "Company details, industry, team members." },
  { key: "Payments", desc: "Bank account, invoicing, GST details." },
  { key: "Subscription", desc: "Plan, billing history, upgrade or cancel." },
  { key: "Privacy", desc: "Profile visibility, data sharing, blocked companies." },
  { key: "Notifications", desc: "Email, push and in-app notification preferences." },
  { key: "Language", desc: "Interface language and regional preferences." },
  { key: "Theme", desc: "Light or dark mode, accent color." },
  { key: "Security", desc: "Sessions, devices, verification uploads." },
];

const VERIFY = ["GST", "PAN", "MSME", "Factory License", "ISO", "Certificates"];

function SettingsPage() {
  return (
    <div className="min-h-screen bg-background text-brand-ink">
      <SiteNav />
      <main className="mx-auto max-w-[1000px] px-5 py-12 sm:px-8">
        <h1 className="text-4xl font-black tracking-[-0.02em] sm:text-5xl">Settings</h1>
        <p className="mt-2 text-sm text-muted-foreground">Manage your account, business and preferences.</p>

        <section className="mt-8 rounded-[20px] border border-border bg-card p-6">
          <h2 className="text-lg font-bold">Company Verification</h2>
          <p className="mt-1 text-sm text-muted-foreground">Upload documents to earn your verified badge.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {VERIFY.map((v) => (
              <button key={v} className="rounded-xl border border-dashed border-border bg-background p-4 text-left text-sm hover:border-brand hover:text-brand">
                <div className="font-semibold">{v}</div>
                <div className="mt-1 text-[12px] text-muted-foreground">Upload document</div>
              </button>
            ))}
          </div>
          <button className="mt-4 rounded-full bg-brand px-5 py-2 text-[13px] font-semibold text-white hover:bg-brand-hover">
            Get Verified Badge
          </button>
        </section>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((s, i) => (
            <button
              key={s.key}
              style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}
              className="fade-up rounded-[20px] border border-border bg-card p-5 text-left shadow-[0_2px_10px_-4px_rgba(17,24,39,0.06)] transition-all duration-[250ms] hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(17,24,39,0.18)]"
            >
              <div className="text-base font-bold">{s.key}</div>
              <div className="mt-1 text-[13px] text-muted-foreground">{s.desc}</div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}