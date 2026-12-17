import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BookOpen, Bot, Check, Download, GraduationCap } from "lucide-react";
import { CtaBand } from "@/components/SiteLayout";
import { ThemeGrid, PackCards } from "@/components/Blocks";
import { CONTACT, PILLARS } from "@/lib/site";

const URL = "https://cap-intelia.lovable.app/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Formation IA et agents IA pour TPE et PME | Cap-intelia" },
      { name: "description", content: "Formations IA pour vos salariés et agents IA sur mesure pour votre entreprise. Conférences, ateliers, déploiement et test de maturité IA gratuit." },
      { property: "og:title", content: "Cap-intelia — Formation IA et agents IA pour votre entreprise" },
      { property: "og:description", content: "Formez vos équipes et automatisez vos tâches répétitives avec un accompagnement IA concret, sans jargon." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: Home,
});

function Home() {
  return (
    <main>
      <section className="relative overflow-hidden py-14 md:py-20">
        <div className="container-site relative">
          <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="eyebrow">L’IA utile aux TPE et PME françaises</p>
            <h1 className="mt-5 text-4xl font-bold leading-[1.08] text-primary md:text-6xl">Formation IA et agents IA pour votre entreprise.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">Donnez à vos salariés les bons réflexes, puis confiez les tâches répétitives à des agents IA bien encadrés. Nous vous accompagnons du premier atelier au premier cas d’usage en production.</p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Link to="/formation-ia" className="group relative flex min-h-[430px] flex-col overflow-hidden rounded-3xl border bg-card p-8 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-accent md:p-10">
              <div className="absolute -right-5 -top-10 font-display text-[12rem] font-bold leading-none text-primary/5 transition group-hover:text-accent/10">01</div>
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                <GraduationCap className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="eyebrow relative mt-8">Apprendre et pratiquer</p>
              <h2 className="relative mt-3 text-4xl font-bold text-primary md:text-5xl">FORMATION IA</h2>
              <p className="relative mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">Des formations concrètes pour que chaque salarié sache utiliser l’IA dans son travail, avec ses outils et ses cas réels.</p>
              <ul className="relative mt-6 space-y-3 text-foreground">
                {["Des exercices sur vos métiers, pas une démonstration générique", "8 thématiques, du SEO / GEO à l’IA au quotidien", "Conférence, atelier ou journée pratique, sans prérequis technique"].map((item) => (
                  <li key={item} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
              <span className="btn btn-primary relative mt-auto self-start md:mt-8">Découvrir les formations <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" /></span>
            </Link>

            <Link to="/agents-ia" className="group relative flex min-h-[430px] flex-col overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground shadow-soft transition duration-300 hover:-translate-y-1 md:p-10">
              <div className="absolute -right-5 -top-10 font-display text-[12rem] font-bold leading-none text-primary-foreground/5">02</div>
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                <Bot className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="relative mt-8 text-xs font-bold uppercase tracking-[0.14em] text-accent-soft">Automatiser et déployer</p>
              <h2 className="relative mt-3 text-4xl font-bold md:text-5xl">AGENTS IA</h2>
              <p className="relative mt-4 max-w-lg text-lg leading-relaxed text-primary-foreground/75">Des assistants connectés à vos processus pour exécuter les tâches répétitives, avec des règles claires et une validation humaine.</p>
              <ul className="relative mt-6 space-y-3 text-primary-foreground/90">
                {["Qualification des demandes, relances, veille et reporting", "Des scénarios conçus autour de vos outils et de vos règles", "Tests, droits d’accès et suivi de l’adoption inclus"].map((item) => (
                  <li key={item} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-accent-soft" aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
              <span className="btn btn-accent relative mt-auto self-start md:mt-8">Explorer les agents IA <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" /></span>
            </Link>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border bg-card p-6 md:flex-row md:items-center">
            <div>
              <p className="font-display text-xl font-bold text-primary">Vous ne savez pas encore par où commencer ?</p>
              <p className="mt-1 text-muted-foreground">Situez votre entreprise en 5 questions et recevez une première orientation.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="ghost" className="h-auto"><Link to="/test" className="btn btn-accent">Tester ma maturité IA</Link></Button>
              <Button asChild variant="ghost" className="h-auto"><a href={CONTACT.rdv} className="btn btn-outline">Prendre rendez-vous</a></Button>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-site">
          <div className="grid overflow-hidden rounded-3xl border bg-card lg:grid-cols-[1.4fr_1fr]">
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-3 text-accent"><BookOpen className="h-6 w-6" aria-hidden="true" /><span className="eyebrow">Guide pratique gratuit</span></div>
              <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight text-primary md:text-5xl">GEO : rendez votre PME visible dans les réponses des IA.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Comprenez comment ChatGPT et Google choisissent leurs sources, appliquez 6 actions concrètes et lancez votre plan GEO sur 30 jours.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="ghost" className="h-auto"><Link to="/ressources/guide-geo-tpe-pme" className="btn btn-primary">Lire le guide <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link></Button>
                <Button asChild variant="ghost" className="h-auto"><a href="/guide-geo-tpe-pme.pdf" download className="btn btn-outline"><Download className="mr-2 h-4 w-4" aria-hidden="true" /> Télécharger le PDF</a></Button>
              </div>
            </div>
            <div className="relative flex min-h-72 items-center justify-center overflow-hidden bg-primary p-10 text-primary-foreground">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-primary-foreground/10" />
              <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-accent/40" />
              <div className="relative w-full max-w-xs rounded-2xl border border-primary-foreground/15 bg-primary-soft p-7 shadow-soft">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent-soft">À l’intérieur</p>
                <ul className="mt-5 space-y-4">
                  {["Les bases du GEO, sans jargon", "6 actions prioritaires", "Les fausses bonnes idées", "Un plan d’action sur 30 jours"].map((item, index) => (
                    <li key={item} className="flex items-center gap-3 border-b border-primary-foreground/10 pb-3 last:border-0 last:pb-0"><span className="font-display text-xl font-bold text-accent-soft">0{index + 1}</span><span className="text-sm text-primary-foreground/85">{item}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-site">
          <h2 className="text-3xl font-bold text-primary md:text-5xl">8 thématiques pour votre quotidien d’entreprise</h2>
          <p className="mt-4 text-muted-foreground">Chaque thématique se décline en pack sur les quatre piliers : choisissez votre point d’entrée.</p>
          <ThemeGrid />
        </div>
      </section>

      <section className="bg-primary py-24 text-primary-foreground">
        <div className="container-site">
          <h2 className="text-3xl font-bold md:text-5xl">Des packs lisibles, par niveau de maturité</h2>
          <p className="mt-4 text-primary-foreground/70">Un format pour chaque étape. Préparation incluse, jusqu’à 30 personnes, hors frais de déplacement.</p>
          <PackCards />
        </div>
      </section>

      <section className="py-24">
        <div className="container-site">
          <h2 className="text-3xl font-bold text-primary md:text-5xl">4 piliers pour un accompagnement sur mesure</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p) => (
              <div key={p.name} className="card-site p-7">
                <div className="font-display text-4xl font-bold text-accent">{p.num}</div>
                <h3 className="mt-4 text-2xl font-bold text-primary">{p.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
