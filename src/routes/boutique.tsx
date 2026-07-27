import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, Flame, Search, Sparkles, Star } from "lucide-react";
const heroImg = "https://www.greggot.com/wp-content/uploads/2020/03/Greggot-Coach-Boxe-Kick-Boxing-Wing-Chun.jpg";

export const Route = createFileRoute("/boutique")({
  head: () => ({
    meta: [
      { title: "Boutique Greggot — Programmes de boxe & arts martiaux" },
      {
        name: "description",
        content:
          "Plus de 50 formations de boxe anglaise, pieds-poings, MMA, Wing Chun et self-defense. Entraîne-toi chez toi, à ton rythme.",
      },
      { property: "og:title", content: "Boutique Greggot — Programmes de boxe" },
      {
        property: "og:description",
        content: "Programmes ultra-complets pour devenir un boxeur affûté et technique.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Boutique,
});

type Product = {
  slug: string;
  title: string;
  category: Category;
  price: number;
  oldPrice?: number;
  image: string;
  tag?: string;
  featured?: boolean;
};

type Category =
  | "Boxe Anglaise"
  | "Boxe Pieds Poings"
  | "MMA"
  | "Wing Chun"
  | "Self Defense";

const CATEGORIES: { name: Category | "Tout"; icon?: string }[] = [
  { name: "Tout" },
  { name: "Boxe Anglaise" },
  { name: "Boxe Pieds Poings" },
  { name: "MMA" },
  { name: "Wing Chun" },
  { name: "Self Defense" },
];

const IMG = "https://www.greggot.com/wp-content/uploads";

const PRODUCTS: Product[] = [
  { slug: "punching-bag-king", title: "Punching Bag King", category: "Boxe Anglaise", price: 179, image: `${IMG}/2021/06/Vignette-Punching-Bag-King-PBK-1024x576.jpg`, tag: "À la une", featured: true },
  { slug: "vole-comme-un-papillon", title: "Vole Comme Un Papillon", category: "Boxe Anglaise", price: 97, image: `${IMG}/2021/02/Vignette-Challenge-Vole-Comme-Un-Papillon-Tiny-1024x576.jpg`, tag: "Débutant" },
  { slug: "shadow-boxing-king", title: "Shadow Boxing King", category: "Boxe Anglaise", price: 179, image: `${IMG}/2020/07/Vignette-SBK-02-05-21-1200px-1024x576.jpg` },
  { slug: "pack-boxing-champ", title: "Pack Boxing CHAMP", category: "Boxe Anglaise", price: 297, oldPrice: 455, image: `${IMG}/2022/06/Vignette-Pack-Boxing-CHAMP-1200PX-1024x640.jpg`, tag: "Pack" },
  { slug: "pack-elite-fighter", title: "Pack Elite Fighter", category: "Boxe Pieds Poings", price: 159, oldPrice: 268, image: `${IMG}/2021/10/Vignette-Pack-Elite-Fighter-1024x576.jpg`, tag: "Pack" },
  { slug: "pack-boxing-gold", title: "Pack Boxing GOLD", category: "Boxe Anglaise", price: 219, oldPrice: 276, image: `${IMG}/2021/05/Vignette-Pack-Boxing-GOLD-V2-1024x576.jpg`, tag: "Pack" },
  { slug: "pack-wing-chun-solo", title: "Pack Wing Chun SOLO", category: "Wing Chun", price: 99, oldPrice: 201, image: `${IMG}/2020/11/Vignette-Pack-Wing-Chun-Solo-1024x576.jpg`, tag: "-50%" },
  { slug: "pack-super-combos", title: "Pack Super Combos", category: "Boxe Pieds Poings", price: 99, oldPrice: 201, image: `${IMG}/2020/11/Vignette-Pack-Super-Combos-1024x576.jpg`, tag: "-50%" },
  { slug: "pack-kick-boxer-pro", title: "Pack Kick Boxer Pro", category: "Boxe Pieds Poings", price: 134, oldPrice: 268, image: `${IMG}/2020/11/Vignette-Pack-Kick-Boxer-Pro-1024x576.jpg`, tag: "Pack" },
  { slug: "pack-super-boxeur", title: "Pack Super Boxeur", category: "Boxe Anglaise", price: 99, oldPrice: 201, image: `${IMG}/2020/11/Vignette-Pack-Super-Boxeur-1024x576.jpg`, tag: "-50%" },
  { slug: "pack-self-defense", title: "Pack Self Defense", category: "Self Defense", price: 119, oldPrice: 201, image: `${IMG}/2020/01/Vignette-Pack-Self-Defense-1024x576.png` },
  { slug: "pack-wing-chun-master", title: "Pack Wing Chun Master", category: "Wing Chun", price: 319, oldPrice: 536, image: `${IMG}/2019/11/Vignette-Pack-Wing-Chun-Master-1024x576.jpg`, tag: "Pack" },
  { slug: "pack-wing-chun-tao", title: "Pack Wing Chun Taos", category: "Wing Chun", price: 199, oldPrice: 335, image: `${IMG}/2019/11/Vignette-Pack-Wing-Chun-Tao-1024x576.jpg` },
  { slug: "pack-fighter-pro", title: "Pack Fighter Pro", category: "Boxe Pieds Poings", price: 359, oldPrice: 603, image: `${IMG}/2019/11/Vignette-Pack-Fighter-Pro-1024x576.jpg`, tag: "Best-seller" },
  { slug: "fk-fight-camp-2", title: "FK Fight Camp — 2ème édition", category: "MMA", price: 97, oldPrice: 470, image: `${IMG}/2019/12/Vignette-Fight-Camp-Deuxieme-Edition-1024x576.png`, tag: "-79%" },
  { slug: "fk-fight-camp-3", title: "FK Fight Camp — 3ème édition", category: "MMA", price: 129, image: `${IMG}/2019/12/Vignette-Fight-Camp-Troisieme-Edition-1024x576.png` },
  { slug: "fk-fight-camp-4", title: "FK Fight Camp — 4ème édition", category: "MMA", price: 149, image: `${IMG}/2019/12/Vignette-Fight-Camp-Quatrieme-Edition-1024x576.png` },
  { slug: "protocole-felin", title: "Protocole Félin", category: "Boxe Anglaise", price: 37, oldPrice: 47, image: `${IMG}/2025/09/Vignette-protocole-felin-800px.jpg`, tag: "Nouveau" },
  { slug: "biomeca-ko", title: "Biomécanique du KO", category: "Boxe Anglaise", price: 67, image: `${IMG}/2025/11/Biomecanique-KO-Minia-750px.png`, tag: "Nouveau" },
  { slug: "defense-inapprochable", title: "Deviens Inapprochable", category: "Boxe Anglaise", price: 67, image: `${IMG}/2026/04/Minia-Deviens-Inapprochable-formation-1000px.jpg`, tag: "Nouveau" },
];

function Boutique() {
  const [cat, setCat] = useState<Category | "Tout">("Tout");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    return PRODUCTS.filter(
      (p) =>
        (cat === "Tout" || p.category === cat) &&
        (q === "" || p.title.toLowerCase().includes(q.toLowerCase())),
    );
  }, [cat, q]);

  const featured = PRODUCTS.find((p) => p.featured)!;

  return (
    <div>
      <Hero featured={featured} />
      <CategoryStrip />
      <section id="catalogue" className="container-x py-16 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Catalogue
            </p>
            <h2 className="mt-2 text-5xl md:text-6xl leading-none">
              Toutes les <span className="text-primary">formations</span>
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Plus de 50 programmes dans 5 disciplines. Filtre par style, trouve ton prochain défi.
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Rechercher un programme…"
              className="w-full rounded-full border border-border bg-surface pl-10 pr-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
            const active = cat === c.name;
            return (
              <button
                key={c.name}
                onClick={() => setCat(c.name)}
                className={
                  "rounded-full border px-4 py-2 text-sm font-medium transition " +
                  (active
                    ? "border-primary bg-primary text-primary-foreground shadow-[var(--shadow-glow)]"
                    : "border-border bg-surface text-foreground hover:border-primary/60 hover:bg-surface-2")
                }
              >
                {c.name}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-16 text-center text-muted-foreground">
            Aucun programme ne correspond à ta recherche.
          </p>
        )}
      </section>

      <CTA />
    </div>
  );
}


function Hero({ featured }: { featured: Product }) {
  return (
    <section className="relative overflow-hidden">
      <img
        src={heroImg}
        alt="Gants de boxe rouges suspendus dans un gymnase"
        width={1600}
        height={1200}
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background" />

      <div className="container-x relative grid gap-12 py-20 md:py-28 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <Flame className="h-3.5 w-3.5" /> Nouvelle saison
          </span>
          <h1 className="mt-5 text-6xl md:text-8xl leading-[0.9]">
            Révèle ton <br />
            <span className="text-primary">potentiel</span> de boxeur
          </h1>
          <p className="mt-6 max-w-lg text-base md:text-lg text-muted-foreground">
            Des programmes ultra-complets pensés pour tous les niveaux. Entraîne-toi depuis chez toi,
            à ton rythme, avec ou sans matériel.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#catalogue"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:brightness-110"
            >
              Explorer les programmes <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-6 py-3 text-sm font-semibold backdrop-blur hover:bg-surface-2"
            >
              Par où commencer ?
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[
              { k: "50+", v: "Formations" },
              { k: "5", v: "Disciplines" },
              { k: "12k", v: "Élèves" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-4xl text-foreground">{s.k}</dt>
                <dd className="text-xs uppercase tracking-widest text-muted-foreground">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Featured card */}
        <a
          href="#"
          className="group relative block overflow-hidden rounded-3xl border border-border bg-surface shadow-[var(--shadow-card)]"
        >
          <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            <Sparkles className="h-3.5 w-3.5" /> À LA UNE
          </div>
          <div className="aspect-[4/3] w-full overflow-hidden">
            <img
              src={featured.image}
              alt={featured.title}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/85 to-transparent p-6">
            <p className="text-xs uppercase tracking-widest text-primary">{featured.category}</p>
            <h3 className="mt-1 font-display text-3xl">{featured.title}</h3>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-2xl font-bold">{featured.price} €</span>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Découvrir <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}

function CategoryStrip() {
  const items: { name: Category; blurb: string }[] = [
    { name: "Boxe Anglaise", blurb: "Le noble art, la base" },
    { name: "Boxe Pieds Poings", blurb: "Kick, muay-thaï, savate" },
    { name: "MMA", blurb: "Arts martiaux mixtes" },
    { name: "Wing Chun", blurb: "Précision & timing" },
    { name: "Self Defense", blurb: "Réagir en situation réelle" },
  ];
  return (
    <section className="border-y border-border/60 bg-surface/50">
      <div className="container-x grid grid-cols-2 divide-border md:grid-cols-5 md:divide-x">
        {items.map((it) => (
          <a
            key={it.name}
            href="#catalogue"
            className="group flex flex-col gap-1 px-6 py-6 transition hover:bg-surface-2"
          >
            <span className="font-display text-xl tracking-wide">{it.name}</span>
            <span className="text-xs text-muted-foreground">{it.blurb}</span>
            <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-primary opacity-0 transition group-hover:opacity-100">
              Voir <ArrowRight className="h-3 w-3" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function ProductCard({ p }: { p: Product }) {
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return (
    <a
      href="#"
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-[var(--shadow-glow)]"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={p.image}
          alt={p.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-background/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur">
            {p.category}
          </span>
          {p.tag && (
            <span className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
              {p.tag}
            </span>
          )}
        </div>
        {discount > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold text-accent-foreground">
            -{discount}%
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-2xl leading-tight tracking-wide">{p.title}</h3>
        <div className="mt-auto flex items-end justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-foreground">{p.price} €</span>
            {p.oldPrice && (
              <span className="text-sm text-muted-foreground line-through">{p.oldPrice} €</span>
            )}
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
            Voir <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </a>
  );
}

function CTA() {
  return (
    <section className="container-x py-20">
      <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-surface p-10 md:p-16">
        <div
          className="absolute inset-0 opacity-70"
          style={{ background: "var(--gradient-ember)" }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-background/40" aria-hidden />
        <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-1 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
              <span className="ml-2 text-xs uppercase tracking-widest text-foreground/90">
                Noté 4.9 / 5 par 3 200+ élèves
              </span>
            </div>
            <h2 className="mt-3 text-5xl md:text-6xl leading-none">
              Rejoins le Padawan Club
            </h2>
            <p className="mt-3 max-w-xl text-foreground/90">
              Accès illimité à toutes les formations, nouvelles sorties incluses. Un abonnement,
              tout le savoir.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground shadow-lg transition hover:bg-surface-2"
          >
            Découvrir le club <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
