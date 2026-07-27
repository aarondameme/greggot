import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";

export const Route = createFileRoute("/articles")({
  head: () => ({
    meta: [
      { title: "Articles & Podcasts — Greggot" },
      { name: "description", content: "Mes meilleurs contenus pour progresser, quelque soit ton niveau ou ta discipline. Boxe anglaise, pieds-poings, MMA, Wing Chun." },
      { property: "og:title", content: "Articles Greggot — Progresse en sports de combat" },
      { property: "og:description", content: "Décryptages techniques, conseils et podcasts d'experts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Articles,
});

const ARTICLES = [
  { cat: "Boxe Anglaise", title: "Pivot du pied en boxe : quand pivoter et quand rester ancré", href: "https://www.greggot.com/pivot-pied-boxe/", img: "https://www.greggot.com/wp-content/uploads/2026/07/Pivot-du-pied-en-boxe-quand-pivoter-quand-rester-ancre-V2-600x338.webp", read: "7 min" },
  { cat: "Boxe Anglaise", title: "Fatigue en Boxe : pourquoi ton cardio n'est pas le vrai problème", href: "https://www.greggot.com/cardio-boxe-fatigue/", img: "https://www.greggot.com/wp-content/uploads/2026/07/Tu-te-crames-en-boxe-et-cest-pas-ton-cardio-le-probleme-600x338.webp", read: "6 min" },
  { cat: "Boxe Anglaise", title: "Comment avoir des appuis légers en boxe : la méthode complète", href: "https://www.greggot.com/appuis-legers-boxe/", img: "https://www.greggot.com/wp-content/uploads/2026/07/Si-tu-reves-dappuis-legers-regarde-cette-video-600x338.webp", read: "8 min" },
  { cat: "Boxe Anglaise", title: "En Boxe, le sac de frappe est ton terrain de jeu", href: "https://www.greggot.com/boxe-progresser-sac-frappe-plaisir/", img: "https://www.greggot.com/wp-content/uploads/2026/06/Ce-combo-redoutable-au-sac-te-rend-imprevisible-600x338.webp", read: "5 min" },
  { cat: "Boxe Anglaise", title: "Sparring : pourquoi tes élèves ne progressent pas", href: "https://www.greggot.com/sparring-eleves-stagnent/", img: "https://www.greggot.com/wp-content/uploads/2026/06/eleves-resteront-nuls-sparring-coach-boxe-600x338.webp", read: "9 min" },
  { cat: "Boxe Anglaise", title: "Garde haute en boxe : t'en servir au bon moment", href: "https://www.greggot.com/garde-haute-boxe-anglaise/", img: "https://www.greggot.com/wp-content/uploads/2026/06/La-garde-qui-te-sauve-quand-tes-dans-le-rouge-800px-600x339.webp", read: "6 min" },
  { cat: "Boxe Anglaise", title: "Défense du jab en boxe : le guide complet", href: "https://www.greggot.com/defense-jab-boxe-guide-complet/", img: "https://www.greggot.com/wp-content/uploads/2026/05/Defense-du-Jab-Masterclass-pour-frustrer-tes-adversaires-750px-600x335.webp", read: "10 min" },
  { cat: "Boxe Pieds Poings", title: "Coup de pied indétectable en Boxe Pieds Poings", href: "https://www.greggot.com/coup-de-pied-indetectable-kick-boxing/", img: "https://www.greggot.com/wp-content/uploads/2026/05/Kick-Boxing-Greggot-Van-Damme-600x335.webp", read: "5 min" },
  { cat: "Boxe Pieds Poings", title: "Blocage du middle kick : la bonne technique", href: "https://www.greggot.com/blocage-middle-kick-deux-bras/", img: "https://www.greggot.com/wp-content/uploads/2026/05/kick-boxing-blocage-deux-bras-800-600x338.webp", read: "6 min" },
];

const PODCASTS = [
  { cat: "Podcast", title: "STOP à ces méthodes d'entraînement !", href: "https://www.greggot.com/stop-methodes-entrainement-dangereuses/" },
  { cat: "Podcast", title: "Ismael Padavia : « j'ai commencé le MMA grâce à une VHS »", href: "https://www.greggot.com/ismael-padavia-podcast/" },
  { cat: "Podcast", title: "Entraînement Primal, Virilité, Performance — Vincent Issartel", href: "https://www.greggot.com/podcast-vincent-issartel/" },
  { cat: "Podcast", title: "De Toulouse à Miami, la préparation physique dans la NFL", href: "https://www.greggot.com/nfl-greg-valu/" },
];

function Articles() {
  const [featured, ...rest] = ARTICLES;
  return (
    <div className="container-x py-16 md:py-24">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Le blog</p>
        <h1 className="mt-3 text-6xl md:text-7xl leading-none">Mes meilleurs contenus pour <span className="text-primary">progresser</span></h1>
        <p className="mt-4 text-muted-foreground">
          Quelque soit ton niveau ou ta discipline. Pour devenir un meilleur combattant, il ne te suffit pas de savoir mettre des coups. Tu vas trouver ici énormément de contenu gratuit qui va t'aider à devenir un meilleur pratiquant. À consommer sans modération !
        </p>
      </div>

      {/* Featured */}
      <a href={featured.href} target="_blank" rel="noopener noreferrer" className="group mt-12 grid gap-8 overflow-hidden rounded-3xl border border-border bg-surface p-4 md:grid-cols-[1.2fr_1fr] md:p-6">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
          <img src={featured.img} alt={featured.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
          <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground">Dernier article</span>
        </div>
        <div className="flex flex-col justify-center p-2 md:p-6">
          <div className="text-xs uppercase tracking-widest text-primary">{featured.cat}</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight">{featured.title}</h2>
          <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">Lire l'article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
        </div>
      </a>

      {/* Grid */}
      <h2 className="mt-16 font-display text-4xl md:text-5xl">Les <span className="text-primary">articles</span></h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p) => (
          <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer" className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-[var(--shadow-glow)]">
            <div className="aspect-video overflow-hidden">
              <img src={p.img} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-widest text-muted-foreground">
                <span className="text-primary">{p.cat}</span>
                <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{p.read}</span>
              </div>
              <h3 className="font-display text-2xl leading-tight">{p.title}</h3>
              <div className="mt-auto inline-flex items-center gap-1 pt-2 text-xs font-semibold text-primary">Lire <ArrowRight className="h-3 w-3 transition group-hover:translate-x-1" /></div>
            </div>
          </a>
        ))}
      </div>

      {/* Podcasts */}
      <h2 className="mt-20 font-display text-4xl md:text-5xl">Les <span className="text-primary">podcasts</span></h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {PODCASTS.map((p) => (
          <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-6 rounded-2xl border border-border bg-surface p-6 transition hover:border-primary/50">
            <div>
              <div className="text-[11px] uppercase tracking-widest text-primary">{p.cat}</div>
              <h3 className="mt-2 font-display text-xl leading-tight">{p.title}</h3>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-primary transition group-hover:translate-x-1" />
          </a>
        ))}
      </div>
    </div>
  );
}
