import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, MapPin, ShieldCheck, Ticket } from "lucide-react";

export const Route = createFileRoute("/stage")({
  head: () => ({
    meta: [
      { title: "Prochains stages avec Greggot" },
      { name: "description", content: "Retrouve la liste des prochains stages de boxe anglaise et pieds poings animés par Greggot. Réserve ta place, les stages partent vite." },
      { property: "og:title", content: "Prochains stages — Greggot" },
      { property: "og:description", content: "Envie de faire un stage avec moi ? Voici la liste des prochains rendez-vous." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Stage,
});

type Stage = {
  title: string;
  date: string;
  location: string;
  price: string;
  image: string;
  url: string;
  soldOut?: boolean;
  theme: string;
};

const STAGES: Stage[] = [
  {
    title: "Deviens Inapprochable",
    theme: "Boxe Anglaise",
    date: "29 mars 2026",
    location: "Vanves (92)",
    price: "40 €",
    image: "https://www.greggot.com/wp-content/uploads/2026/01/Poster-Stage-Deviens-Inapprochable-700px-500x336.jpg",
    url: "https://www.greggot.com/produit/stage-boxe-29-03-26/",
    soldOut: true,
  },
  {
    title: "Système Mexicain",
    theme: "Boxe Anglaise",
    date: "8 mars 2026",
    location: "Bègles (33)",
    price: "40 €",
    image: "https://www.greggot.com/wp-content/uploads/2026/01/Minia-Stage-Systeme-Mexicain-500x281.jpg",
    url: "https://www.greggot.com/produit/stage-sys-mex-begles-08-03-26/",
    soldOut: true,
  },
  {
    title: "Défense Infranchissable",
    theme: "Boxe Anglaise",
    date: "11 janvier 2026",
    location: "Vanves (92)",
    price: "40 €",
    image: "https://www.greggot.com/wp-content/uploads/2025/12/Defense-infranchissable-poster-stage-800px-tiny-500x333.jpg",
    url: "https://www.greggot.com/produit/stage-boxe-defense-infranchissable/",
    soldOut: true,
  },
];

function Stage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0 opacity-40" style={{ background: "var(--gradient-ember)" }} aria-hidden />
        <div className="absolute inset-0 bg-background/70" aria-hidden />
        <div className="container-x relative py-20 md:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Prochains stages
          </span>
          <h1 className="mt-5 max-w-3xl text-6xl md:text-8xl leading-[0.9]">
            Envie de faire un <span className="text-primary">stage</span> avec moi ?
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Tu trouveras ici la liste des prochains stages. À très vite !
          </p>
        </div>
      </section>

      {/* Liste des stages */}
      <section className="container-x py-20 md:py-28">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {STAGES.map((s) => (
            <article key={s.url} className="group relative overflow-hidden rounded-3xl border border-border bg-surface transition hover:border-primary/50">
              <div className="relative aspect-[3/2] overflow-hidden">
                <img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                {s.soldOut && (
                  <span className="absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary backdrop-blur">
                    Rupture de stock
                  </span>
                )}
                <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  {s.theme}
                </span>
              </div>
              <div className="p-6">
                <h2 className="font-display text-2xl leading-tight tracking-wide">{s.title}</h2>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-primary" /> {s.date}</li>
                  <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> {s.location}</li>
                  <li className="flex items-center gap-2"><Ticket className="h-4 w-4 text-primary" /> {s.price}</li>
                </ul>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                    s.soldOut
                      ? "border border-border bg-surface-2 text-muted-foreground hover:text-foreground"
                      : "bg-primary text-primary-foreground shadow-[var(--shadow-glow)]"
                  }`}
                >
                  {s.soldOut ? "Voir la fiche" : "Réserver ma place"} <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Garantie */}
      <section className="container-x pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-surface p-10 md:p-14">
          <div className="absolute inset-0 opacity-70" style={{ background: "var(--gradient-ember)" }} aria-hidden />
          <div className="absolute inset-0 bg-background/50" aria-hidden />
          <div className="relative grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary/20 text-primary">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl leading-none">Ne rate pas le <span className="text-primary">prochain</span></h2>
              <p className="mt-3 max-w-2xl text-foreground/90">
                Mes stages partent souvent en rupture de stock rapidement. Abonne-toi à ma chaîne YouTube et suis-moi sur les réseaux pour être informé dès qu'une nouvelle date est ouverte.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
