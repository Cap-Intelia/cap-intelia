import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaBand, PageHero } from "@/components/SiteLayout";

export const Route = createFileRoute("/ressources/")({
  head: () => ({
    meta: [
      { title: "Ressources IA pour dirigeants de PME | Cap-intelia" },
      { name: "description", content: "Test de maturité IA, guide GEO et outils pour avancer sur l'IA dans votre TPE ou PME." },
      { property: "og:title", content: "Ressources IA | Cap-intelia" },
      { property: "og:description", content: "Outils et guides pour démarrer avec l'IA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <main>
      <PageHero eyebrow="Ressources" title="Des outils pour avancer à votre rythme" />
      <section className="pb-24">
        <div className="container-site grid gap-5 md:grid-cols-3">
          <Link to="/test" className="rounded-3xl bg-primary p-8 text-primary-foreground transition hover:-translate-y-1 md:col-span-2">
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-accent-soft">Outil gratuit</div>
            <h2 className="mt-3 text-3xl font-bold">Test de maturité IA</h2>
            <p className="mt-3 text-primary-foreground/75">5 questions, un score sur 100 et des recommandations adaptées.</p>
            <span className="btn btn-accent mt-6">Faire le test →</span>
          </Link>
          <div className="card-site p-8">
            <div className="eyebrow">Bientôt</div>
            <h2 className="mt-3 text-2xl font-bold text-primary">Prochains guides</h2>
            <p className="mt-3 text-muted-foreground">AI Act, RGPD, choix des outils : nos prochains guides pratiques sont en préparation.</p>
          </div>
        </div>
        <div className="container-site mt-16">
          <h2 className="text-3xl font-bold text-primary">Guides & articles</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <Link to="/ressources/guide-geo-tpe-pme" className="card-site flex flex-col p-8 transition hover:-translate-y-1 hover:border-accent">
              <div className="eyebrow">Guide · SEO / GEO</div>
              <h3 className="mt-3 text-2xl font-bold text-primary">GEO : rendre votre TPE ou PME visible dans les réponses des IA</h3>
              <p className="mt-3 flex-1 text-muted-foreground">Comment ChatGPT et Google choisissent leurs sources, 6 actions concrètes, ce que vous pouvez ignorer et un plan sur 30 jours.</p>
              <span className="mt-6 font-semibold text-accent">Lire le guide →</span>
            </Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </main>
  ),
});
