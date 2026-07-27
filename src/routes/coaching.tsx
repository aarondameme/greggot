import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Dumbbell, HeartPulse, MapPin, Swords, Target } from "lucide-react";

const coachImg = "https://www.greggot.com/wp-content/uploads/2021/04/Greggot-accueil-profil.png";

export const Route = createFileRoute("/coaching")({
  head: () => ({
    meta: [
      { title: "Coaching privé à Bordeaux — Greggot" },
      { name: "description", content: "Coaching à la carte, 100 % adapté à tes objectifs. Cours particuliers arts martiaux, préparation physique et bien-être dans ma salle privée à Bègles." },
      { property: "og:title", content: "Coaching Bordeaux métropole avec Greggot" },
      { property: "og:description", content: "Le chemin le plus rapide pour obtenir des résultats : cours particuliers dans ma salle perso à Bègles." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Coaching,
});

const OBJECTIFS = [
  {
    icon: Swords,
    title: "Arts martiaux & sports de combat",
    body: "Boxe anglaise, boxe pieds poings, Wing Chun Kung Fu (applications, tao, mannequin de bois), stratégie de combat, self-defense.",
    tags: ["Boxe Anglaise", "Boxe Pieds Poings", "Wing Chun", "Combat", "Self-defense"],
  },
  {
    icon: Dumbbell,
    title: "Préparation physique",
    body: "Un programme unique conçu pour tes objectifs et ta condition : prise de masse, sèche, perte de poids, force, explosivité, endurance, souplesse, kettlebells.",
    tags: ["Force", "Explosivité", "Endurance", "Kettlebells"],
  },
  {
    icon: HeartPulse,
    title: "Bien-être",
    body: "Améliorer ta vie au quotidien : gestion du poids, dos, postures, amplitude articulaire, souffle, souplesse, stress et niveau d'énergie.",
    tags: ["Posture", "Souplesse", "Anti-stress", "Énergie"],
  },
];

const AVANTAGES = [
  "Ma salle perso 100 % privée à Bègles — seul avec moi, sans regard extérieur.",
  "Sauna à disposition (sans supplément) à la fin de la séance.",
  "Attention 100 % dédiée à toi et à tes objectifs.",
  "Plus de 20 ans d'expérience de coach et de directeur de club à Paris.",
];

function Coaching() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <MapPin className="h-3.5 w-3.5" /> Bordeaux métropole — Bègles
            </span>
            <h1 className="mt-5 text-6xl md:text-7xl leading-[0.9]">
              Un accompagnement <span className="text-primary">à la carte</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Tu habites Bordeaux ou sa région proche et cherches un accompagnement 100 % adapté à tes objectifs et à ton emploi du temps ? Tu ne te retrouves pas dans l'apprentissage collectif ? Alors ce que j'ai à te présenter devrait fortement t'intéresser.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://www.greggot.com/coaching-bordeaux-metropole/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)]">
                Demander un coaching <ArrowRight className="h-4 w-4" />
              </a>
              <a href="https://www.greggot.com/qui-suis-je/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold hover:bg-surface-2">
                En apprendre plus sur moi
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Salle privée à Bègles</span>
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Sauna offert</span>
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> 20+ ans d'expérience</span>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-border">
            <img src={coachImg} alt="Greg — Coach et formateur" loading="lazy" className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/70 to-transparent p-6">
              <div className="font-display text-xl tracking-wide">Greg — Ton coach</div>
              <div className="text-sm text-muted-foreground">Coach & directeur de club pendant 19 ans • 300k abonnés YouTube</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pourquoi le coaching */}
      <section className="container-x py-20 md:py-28">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Pourquoi choisir le coaching ?</p>
          <h2 className="mt-3 text-5xl md:text-6xl leading-none">Le chemin le plus <span className="text-primary">rapide</span> pour obtenir des résultats</h2>
          <p className="mt-4 text-muted-foreground">
            Tes objectifs seront les miens. Avec plus de 20 ans d'expérience en tant que coach et directeur d'un club d'arts martiaux parisien, je sais m'adapter à tous les profils. Les échanges quotidiens avec ma communauté sur le web m'ont permis de faire face à toutes les problématiques possibles.
          </p>
          <p className="mt-3 text-muted-foreground">
            Mon rôle est d'être là pour toi et de te garder motivé toute l'année. <strong className="text-foreground">Les vrais résultats s'inscrivent dans la durée.</strong> En prenant un engagement avec moi, tu ne pourras pas te laisser aller et abandonner.
          </p>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {AVANTAGES.map((a) => (
            <li key={a} className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-5">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <span className="text-sm">{a}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Objectifs */}
      <section className="container-x pb-20 md:pb-28">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Les différents objectifs</p>
          <h2 className="mt-3 text-5xl md:text-6xl leading-none">Choisis ta <span className="text-primary">direction</span></h2>
          <p className="mt-4 text-muted-foreground">
            Pas sûr que le programme soit fait pour toi ? Aucune crainte, c'est normal quand on n'a pas encore commencé. Je suis là aussi pour t'aider à bien choisir tes objectifs et définir tes motivations.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {OBJECTIFS.map((o) => (
            <article key={o.title} className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 transition hover:border-primary/50">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-primary">
                <o.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-2xl tracking-wide">{o.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{o.body}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {o.tags.map((t) => (
                  <li key={t} className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs text-muted-foreground">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Tarif / CTA */}
      <section className="container-x pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-surface p-10 md:p-14">
          <div className="absolute inset-0 opacity-70" style={{ background: "var(--gradient-ember)" }} aria-hidden />
          <div className="absolute inset-0 bg-background/50" aria-hidden />
          <div className="relative grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">1 jour ou jour 1 ?</p>
              <h2 className="mt-3 text-4xl md:text-5xl leading-none">On avance <span className="text-primary">ensemble</span> ?</h2>
              <ul className="mt-5 space-y-2 text-sm text-foreground/90">
                <li className="flex items-start gap-2"><Target className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Uniquement dans ma salle perso de Bègles (pas de domicile).</li>
                <li className="flex items-start gap-2"><Target className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Prévenir idéalement une semaine à l'avance — mon planning est en général bien rempli.</li>
              </ul>
              <a
                href="https://www.greggot.com/coaching-bordeaux-metropole/#contact"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-background px-5 py-3 text-sm font-semibold hover:bg-surface-2"
              >
                Faire une demande de coaching <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="rounded-2xl border border-border bg-background/70 p-6 text-center backdrop-blur">
              <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Tarif</div>
              <div className="mt-2 font-display text-6xl leading-none text-primary">80 €</div>
              <div className="mt-1 text-sm text-muted-foreground">par heure</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
