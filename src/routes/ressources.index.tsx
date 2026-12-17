import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Check, Download } from "lucide-react";
import { CtaBand, PageHero } from "@/components/SiteLayout";

const URL = "https://cap-intelia.lovable.app/ressources";

export const Route = createFileRoute("/ressources/")({
  head: () => ({
    meta: [
      { title: "Guide GEO et ressources IA pour PME | Cap-intelia" },
      { name: "description", content: "Téléchargez le guide GEO pour TPE et PME, testez votre maturité IA et accédez à des conseils concrets pour vos équipes." },
      { property: "og:title", content: "Guide GEO et ressources IA pour PME | Cap-intelia" },
      { property: "og:description", content: "Un guide GEO complet et un test de maturité pour passer à l’action avec l’IA." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: ResourcesPage,
});

function ResourcesPage() {
  return (
    <main>
      <PageHero eyebrow="Ressources" title="Des repères clairs pour avancer à votre rythme"><p className="mt-6 max-w-2xl text-lg text-muted-foreground">Guides pratiques et outils gratuits pour comprendre l’IA, choisir vos priorités et engager vos équipes.</p></PageHero>
      <section className="pb-20">
        <div className="container-site">
          <article className="grid overflow-hidden rounded-3xl border bg-card lg:grid-cols-[1.35fr_0.65fr]">
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-3 text-accent"><BookOpen className="h-6 w-6" aria-hidden="true" /><span className="eyebrow">Guide gratuit · SEO / GEO</span></div>
              <h2 className="mt-5 text-3xl font-bold leading-tight text-primary md:text-5xl">GEO : comment rendre votre TPE ou PME visible dans les réponses des IA</h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">ChatGPT, Gemini, Perplexity et les réponses IA de Google changent la recherche. Ce guide vous donne une méthode réaliste pour être mieux compris, cité et recommandé.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">{["6 actions concrètes", "Les idées reçues à éviter", "Un plan sur 30 jours", "Des sources officielles"].map((item) => <span key={item} className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-accent" aria-hidden="true" />{item}</span>)}</div>
              <div className="mt-8 flex flex-wrap gap-3"><Button asChild variant="ghost" className="h-auto"><Link to="/ressources/guide-geo-tpe-pme" className="btn btn-primary">Lire le guide en ligne <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link></Button><Button asChild variant="ghost" className="h-auto"><a href="/guide-geo-tpe-pme.pdf" download className="btn btn-outline"><Download className="mr-2 h-4 w-4" aria-hidden="true" /> Télécharger le PDF</a></Button></div>
              <p className="mt-4 text-sm text-muted-foreground">8 minutes de lecture · Conçu pour les dirigeants et équipes de TPE / PME</p>
            </div>
            <div className="relative flex min-h-80 items-center justify-center overflow-hidden bg-primary p-10 text-primary-foreground">
              <div className="relative w-full max-w-xs rotate-2 rounded-2xl border border-primary-foreground/20 bg-primary-soft p-7 shadow-soft transition hover:rotate-0"><BookOpen className="h-9 w-9 text-accent-soft" aria-hidden="true" /><p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-accent-soft">Guide pratique</p><p className="mt-3 font-display text-3xl font-bold leading-tight">Le GEO pour les TPE & PME</p><p className="mt-6 text-sm text-primary-foreground/70">Comprendre · Agir · Mesurer</p></div>
            </div>
          </article>
        </div>
      </section>
      <section className="pb-24"><div className="container-site grid gap-5 md:grid-cols-3"><Link to="/test" className="rounded-3xl bg-primary p-8 text-primary-foreground transition hover:-translate-y-1 md:col-span-2"><div className="text-xs font-bold uppercase tracking-[0.14em] text-accent-soft">Outil gratuit</div><h2 className="mt-3 text-3xl font-bold">Test de maturité IA</h2><p className="mt-3 text-primary-foreground/75">5 questions, un score sur 100 et des recommandations adaptées.</p><span className="btn btn-accent mt-6">Faire le test →</span></Link><div className="card-site p-8"><div className="eyebrow">Bientôt</div><h2 className="mt-3 text-2xl font-bold text-primary">Prochains guides</h2><p className="mt-3 text-muted-foreground">AI Act, RGPD, choix des outils : nos prochains guides pratiques sont en préparation.</p></div></div></section>
      <CtaBand />
    </main>
  );
}
