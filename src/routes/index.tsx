import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Flame, PlayCircle, Quote, Star, Users, Zap } from "lucide-react";

const heroImg = "https://www.greggot.com/wp-content/uploads/2020/03/Greggot-Coach-Boxe-Kick-Boxing-Wing-Chun.jpg";
const coachImg = "https://www.greggot.com/wp-content/uploads/2021/04/Greggot-accueil-profil.png";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Greggot — Révèle ton potentiel en arts martiaux" },
      { name: "description", content: "Formations en ligne de boxe, MMA, Wing Chun et self-defense. 20 ans d'expérience, 10 000+ élèves formés, 300k+ abonnés YouTube." },
      { property: "og:title", content: "Greggot — Coach en arts martiaux & sports de combat" },
      { property: "og:description", content: "Progresse depuis chez toi grâce à des programmes ultra-complets." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const TESTIMONIALS = [
  { name: "Delphine C.", program: "Apprendre le Wing Chun : Bil Gee", text: "Formation très constructive, décortiquée qui nous permet d'apprendre les déplacements avec une grande précision. Très dynamique, je recommande vivement." },
  { name: "Axel G.", program: "Sparring comme un pro", text: "Toujours très claire, tu prends le temps de décomposer les enchaînements. Je pratique le Krav Maga depuis 4 ans et tes tutos me sont d'une grande aide." },
  { name: "Lionel P.", program: "Kick Boxing SYSTEM 5", text: "Très bonne pédagogie. Un système très bien pensé et facile à remettre en place à l'entraînement. Merci pour cette formation." },
  { name: "Alexandre V.", program: "Coach Pattes d'Ours Mayweather", text: "Superbe méthode pour améliorer les défenses et remises. J'ai déjà testé avec mes élèves : les résultats sont bluffants." },
];

const STATS = [
  { k: "20", suffix: " ans", v: "d'expérience" },
  { k: "10k+", v: "élèves formés" },
  { k: "300k", v: "abonnés YouTube" },
  { k: "50+", v: "formations" },
];


function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <img src={heroImg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" width={1600} height={1200} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/70 to-background" />
        <div className="container-x relative py-24 md:py-36 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <Flame className="h-3.5 w-3.5" /> Coaching en ligne
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-6xl md:text-8xl leading-[0.9]">
            Révèle ton <span className="text-primary">potentiel</span><br /> physique et mental
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            « Celui qui croit savoir n'apprend plus. » Deviens un combattant affûté grâce
            à mes programmes conçus pour tous les niveaux.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/boutique" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:brightness-110">
              Commence dès maintenant <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/coaching" className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-7 py-3.5 text-sm font-semibold backdrop-blur hover:bg-surface-2">
              <PlayCircle className="h-4 w-4" /> Découvrir le coaching
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-border/60 bg-surface/50">
        <div className="container-x grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.v} className="text-center md:text-left">
              <div className="font-display text-5xl text-foreground">{s.k}<span className="text-primary">{s.suffix ?? ""}</span></div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MISSION */}
      <section className="container-x py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Ma mission</p>
          <h2 className="mt-3 text-5xl md:text-6xl leading-none">
            T'aider à <span className="text-primary">progresser</span> et à t'éclater
          </h2>
          <p className="mt-4 text-muted-foreground">
            Que ton objectif soit de devenir un combattant compétitif, d'apprendre à te défendre
            ou simplement de te remettre en forme, tu es le bienvenu ici.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { icon: Zap, title: "Démarre gratuitement", body: "Crée ton compte, découvre les contenus gratuits et rejoins la communauté." },
            { icon: Users, title: "Progresse à ton rythme", body: "Trouve la formation qui te fera vraiment progresser, sur tous les supports." },
            { icon: Award, title: "Dépasse tes objectifs", body: "Programmes structurés, challenges annuels en direct, accès 24/7." },
          ].map((f) => (
            <div key={f.title} className="group rounded-2xl border border-border bg-surface p-8 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-[var(--shadow-glow)]">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-primary">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COACH */}
      <section className="container-x pb-20 md:pb-28">
        <div className="grid gap-10 rounded-3xl border border-border bg-surface p-6 md:grid-cols-[1fr_1.2fr] md:p-10">
          <div className="relative overflow-hidden rounded-2xl">
            <img src={coachImg} alt="Greg, coach en arts martiaux" loading="lazy" width={1200} height={1400} className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Ton coach</p>
            <h2 className="mt-3 text-5xl md:text-6xl leading-none">
              Salut, moi c'est <span className="text-primary">Greg</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              En 2002 j'ai ouvert Fushan Kwoon, mon propre club d'arts martiaux et sports de combats
              où j'ai enseigné pendant 19 ans. J'ai lancé ma chaîne YouTube en 2006 : plus de 300 000
              abonnés aujourd'hui.
            </p>
            <p className="mt-3 text-muted-foreground">
              J'ai déjà aidé plus de 10 000 élèves à prendre confiance en eux et à se
              dépasser grâce à mes programmes en ligne.

            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/coaching" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">
                Travailler avec moi <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/articles" className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-5 py-3 text-sm font-semibold">
                Lire les articles
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DISCIPLINES */}
      <section className="container-x pb-20 md:pb-28">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Disciplines</p>
            <h2 className="mt-3 text-5xl md:text-6xl leading-none">5 arts, <span className="text-primary">un seul coach</span></h2>
          </div>
          <Link to="/boutique" className="hidden md:inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            Toutes les formations <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {["Boxe Anglaise", "Pieds / Poings", "MMA", "Wing Chun", "Self Defense"].map((d, i) => (
            <Link key={d} to="/boutique" className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 transition hover:border-primary/50 hover:bg-surface-2">
              <div className="font-display text-2xl leading-tight">{d}</div>
              <div className="mt-8 flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-muted-foreground">0{i + 1}</span>
                <ArrowRight className="h-4 w-4 text-primary transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-x pb-20 md:pb-28">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Témoignages</p>
          <h2 className="mt-3 text-5xl md:text-6xl leading-none">Ce que <span className="text-primary">mes élèves</span> en pensent</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-2xl border border-border bg-surface p-6">
              <Quote className="h-6 w-6 text-primary" />
              <blockquote className="mt-4 flex-1 text-sm text-foreground/90">{t.text}</blockquote>
              <div className="mt-6 flex items-center gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
              </div>
              <figcaption className="mt-3">
                <div className="font-display text-lg tracking-wide">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.program}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="container-x pb-20 md:pb-28">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-surface p-10 md:p-16">
          <div className="absolute inset-0 opacity-70" style={{ background: "var(--gradient-ember)" }} aria-hidden />
          <div className="absolute inset-0 bg-background/40" aria-hidden />
          <div className="relative grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <h2 className="text-5xl md:text-6xl leading-none">Rejoins le <span className="text-primary">Padawan Club</span></h2>
              <p className="mt-3 max-w-lg text-foreground/90">
                5 à 6 emails par semaine : histoires vécues, conseils, promos réservées, coulisses de mon quotidien.
              </p>
            </div>
            <form className="flex flex-col gap-3 sm:flex-row">
              <input type="email" placeholder="ton@email.com" className="flex-1 rounded-full border border-border bg-background/80 px-5 py-3.5 text-sm outline-none focus:border-primary" />
              <button className="rounded-full bg-background px-6 py-3.5 text-sm font-semibold text-foreground hover:bg-surface-2">Je m'inscris</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
