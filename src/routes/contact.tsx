import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, LifeBuoy } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Greg Gothelf" },
      { name: "description", content: "Contacte Greg Gothelf. Pour toute demande concernant une commande passée, rends-toi sur la page Support." },
      { property: "og:title", content: "Contacter Greg Gothelf" },
      { property: "og:description", content: "Formulaire de contact officiel." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="container-x py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Contact</p>
        <h1 className="mt-3 text-6xl md:text-7xl leading-none">Contacter <span className="text-primary">Greg Gothelf</span></h1>
        <p className="mt-4 text-muted-foreground">
          Merci de remplir le formulaire ci-dessous pour contacter Greg Gothelf. Pour toute
          demande concernant une commande passée, merci de te rendre sur la page Support.
        </p>

        <a
          href="https://www.greggot.com/support-boutique"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-4 text-sm transition hover:border-primary/50"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary">
            <LifeBuoy className="h-5 w-5" />
          </span>
          <span>
            <span className="block font-semibold">Support commande</span>
            <span className="text-muted-foreground">Un problème avec une commande ? Va sur le support boutique.</span>
          </span>
          <ArrowRight className="ml-auto h-4 w-4 text-primary" />
        </a>

        {sent ? (
          <div className="mt-10 rounded-2xl border border-primary/40 bg-primary/10 p-8">
            <h2 className="font-display text-3xl">Message envoyé !</h2>
            <p className="mt-2 text-sm text-muted-foreground">On revient vers toi très vite.</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="mt-10 grid gap-5 rounded-3xl border border-border bg-surface p-6 md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Prénom" name="firstName" required />
              <Field label="Nom" name="lastName" required />
            </div>
            <Field label="E-mail" name="email" type="email" required />
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">Ton message</label>
              <textarea rows={6} required className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
            </div>
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] hover:brightness-110">
              Envoyer <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</label>
      <input id={name} name={name} type={type} required={required} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
    </div>
  );
}
