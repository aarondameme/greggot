import { Link } from "@tanstack/react-router";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";

const NAV = [
  { to: "/", label: "Accueil" },
  { to: "/boutique", label: "Boutique" },
  { to: "/coaching", label: "Coaching" },
  { to: "/stage", label: "Stages" },
  { to: "/articles", label: "Articles" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primary font-display text-xl text-primary-foreground">
            G
          </span>
          <span className="font-display text-2xl tracking-wider">GREGGOT</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="text-foreground/75 transition hover:text-foreground"
              activeProps={{ className: "text-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/boutique"
            className="relative grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-glow)]"
            aria-label="Boutique"
          >
            <ShoppingBag className="h-4 w-4" />
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface lg:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background lg:hidden">
          <div className="container-x flex flex-col py-3">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: n.to === "/" }}
                className="rounded-md px-3 py-3 text-sm font-medium text-foreground/80 hover:bg-surface"
                activeProps={{ className: "text-primary" }}
              >
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border/60 bg-surface/50">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-primary font-display text-lg text-primary-foreground">
              G
            </span>
            <span className="font-display text-xl tracking-wider">GREGGOT</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">
            20 ans d'expérience en arts martiaux et sports de combat. Ta progression, ma mission.
          </p>
        </div>
        <FooterCol title="Explorer" links={[
          { to: "/boutique", label: "Boutique" },
          { to: "/coaching", label: "Coaching privé" },
          { to: "/stage", label: "Stages" },
          { to: "/articles", label: "Articles" },
        ]} />
        <FooterCol title="Ressources" links={[
          { to: "/contact", label: "Contact" },
          { to: "/", label: "Padawan Club" },
          { to: "/", label: "YouTube" },
          { to: "/", label: "Newsletter" },
        ]} />
        <div>
          <h4 className="font-display text-lg tracking-wide">Rejoins la newsletter</h4>
          <p className="mt-2 text-sm text-muted-foreground">Reçois conseils, promos et exclusivités chaque semaine.</p>
          <form className="mt-4 flex gap-2">
            <input
              type="email"
              placeholder="ton@email.com"
              className="flex-1 rounded-full border border-border bg-surface px-4 py-2 text-sm outline-none focus:border-primary"
            />
            <button className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
              OK
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Greggot — Tous droits réservés.</span>
          <div className="flex gap-5">
            <Link to="/" className="hover:text-foreground">Mentions légales</Link>
            <Link to="/" className="hover:text-foreground">CGV</Link>
            <Link to="/contact" className="hover:text-foreground">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <h4 className="font-display text-lg tracking-wide">{title}</h4>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="hover:text-foreground">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
