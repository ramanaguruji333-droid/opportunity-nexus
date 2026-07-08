import { Link } from "@tanstack/react-router";

type Variant = "dark" | "light";

const LINKS = [
  { to: "/deals", label: "Deals" },
  { to: "/network", label: "Network" },
  { to: "/discover", label: "Discover" },
  { to: "/categories", label: "Categories" },
  { to: "/profile", label: "Profile" },
] as const;

export function SiteNav({ variant = "light" }: { variant?: Variant }) {
  const dark = variant === "dark";
  return (
    <header
      className={
        "sticky top-0 z-40 border-b backdrop-blur-md " +
        (dark
          ? "border-white/5 bg-brand-ink/70 text-white"
          : "border-border bg-white/80 text-brand-ink")
      }
    >
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-brand text-white">
            <span className="text-[13px] font-black">M</span>
          </span>
          <span className="text-[13px] font-semibold tracking-[0.18em]">
            MAKE·THE·DEAL
          </span>
        </Link>
        <nav className="hidden items-center gap-7 text-[13px] md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={dark ? "text-white/70 hover:text-white" : "text-brand-ink/70 hover:text-brand-ink"}
              activeProps={{ className: dark ? "text-white font-semibold" : "text-brand font-semibold" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            to="/profile"
            className={
              "hidden rounded-full border px-4 py-2 text-[12px] font-semibold sm:inline-flex " +
              (dark
                ? "border-white/15 text-white/80 hover:bg-white/5"
                : "border-border text-brand-ink/80 hover:bg-secondary")
            }
          >
            Sign in
          </Link>
          <Link
            to="/deals"
            className="rounded-full bg-brand px-4 py-2 text-[12px] font-semibold text-white hover:bg-brand-hover"
          >
            Enter network
          </Link>
        </div>
      </div>
    </header>
  );
}