import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Bot, Check, Headphones, Mail, Radar, ShieldCheck, ShoppingBag, Users, X } from "lucide-react";
import { CtaBand } from "@/components/SiteLayout";
import { CONTACT } from "@/lib/site";

const URL = "https://cap-intelia.lovable.app/agents-ia";
const DESCRIPTION = "Agents IA sur mesure pour les PME : qualification des demandes, support client, prospection, contenus, veille et reporting, avec supervision humaine et déploiement encadré.";

const USE_CASES = [
  { icon: Mail, title: "Demandes entrantes", text: "Lire une demande, extraire les informations utiles, la classer et préparer la prochaine action.", examples: ["Qualification de formulaires et e-mails", "Création d’une fiche synthétique", "Brouillon de réponse à valider"] },
  { icon: Headphones, title: "Support et service client", text: "Aider vos équipes à retrouver la bonne information et à répondre plus vite, sans inventer.", examples: ["Recherche dans votre base documentaire", "Réponse guidée par vos procédures", "Transfert à un humain si nécessaire"] },
  { icon: Users, title: "Prospection et relances", text: "Préparer le travail commercial et sécuriser le suivi, tout en gardant la validation humaine.", examples: ["Synthèse avant rendez-vous", "Personnalisation d’un brouillon", "Rappels et comptes rendus structurés"] },
  { icon: ShoppingBag, title: "Marketing et contenus", text: "Passer d’un brief à des déclinaisons cohérentes avec votre marque, vos offres et votre calendrier.", examples: ["Briefs et plans de contenus", "Déclinaisons pour plusieurs canaux", "Contrôle de cohérence avant publication"] },
  { icon: Radar, title: "Veille et synthèse", text: "Rassembler les informations à surveiller et produire une synthèse exploitable par vos équipes.", examples: ["Veille sectorielle ou concurrentielle", "Résumé de sources sélectionnées", "Alertes selon vos critères"] },
  { icon: BarChart3, title: "Reporting et opérations", text: "Transformer des données et documents récurrents en tableaux de suivi et comptes rendus lisibles.", examples: ["Consolidation d’informations", "Compte rendu d’activité", "Préparation d’un point hebdomadaire"] },
];

const STEPS = [
  ["Cadrer", "Choisir un cas d’usage utile, mesurable et suffisamment répétitif pour mériter un agent."],
  ["Prototyper", "Définir les entrées, les règles, le résultat attendu et les cas où l’agent doit s’arrêter."],
  ["Connecter", "Relier uniquement les outils et sources nécessaires, avec des droits d’accès limités."],
  ["Tester", "Essayer des cas normaux, incomplets et sensibles. Faire valider les résultats par vos équipes."],
  ["Déployer et suivre", "Former les utilisateurs, observer l’adoption et améliorer l’agent à partir des retours réels."],
];

export const Route = createFileRoute("/agents-ia")({
  head: () => ({
    meta: [
      { title: "Agents IA sur mesure pour les entreprises | Cap-intelia" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Agents IA pour PME : automatisez les tâches répétitives, gardez le contrôle" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: AgentsPage,
});

function AgentsPage() {
  return (
    <main>
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="container-site relative grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="eyebrow">Agents IA pour les entreprises</p>
            <h1 className="mt-5 text-5xl font-bold leading-[1.03] text-primary md:text-7xl">Confiez les tâches répétitives à l’IA. Gardez les décisions entre vos mains.</h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">Nous concevons des agents IA autour d’un processus précis : ils lisent des informations, appliquent vos règles, produisent un résultat et sollicitent une personne lorsque c’est nécessaire.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Button asChild variant="ghost" className="h-auto"><a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Diagnostic d’un cas d’usage pour un agent IA")}`} className="btn btn-accent">Décrire mon cas d’usage <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></a></Button><Button asChild variant="ghost" className="h-auto"><a href="#cas-usage" className="btn btn-outline">Voir ce qu’un agent peut faire</a></Button></div>
          </div>
          <div className="rounded-3xl bg-primary p-8 text-primary-foreground shadow-soft md:p-10">
            <Bot className="h-10 w-10 text-accent-soft" aria-hidden="true" />
            <h2 className="mt-6 text-3xl font-bold">Un agent IA, simplement</h2>
            <div className="mt-7 space-y-3">
              {["1. Il reçoit une demande ou un déclencheur", "2. Il consulte les sources autorisées", "3. Il applique vos règles métier", "4. Il produit une action ou un brouillon", "5. Un humain valide les étapes sensibles"].map((step, index) => <div key={step} className="rounded-xl border border-primary-foreground/10 bg-primary-soft px-4 py-3 text-sm text-primary-foreground/85">{step}{index === 4 && <Check className="ml-2 inline h-4 w-4 text-accent-soft" aria-hidden="true" />}</div>)}
            </div>
            <p className="mt-5 text-sm text-primary-foreground/65">Le niveau d’autonomie est défini avec vous, étape par étape.</p>
          </div>
        </div>
      </section>

      <section id="cas-usage" className="scroll-mt-24 bg-card py-20">
        <div className="container-site">
          <p className="eyebrow">Cas d’usage</p><h2 className="mt-4 max-w-3xl text-3xl font-bold text-primary md:text-5xl">Un agent n’est pas un gadget. C’est un maillon utile dans un processus.</h2><p className="mt-5 max-w-2xl text-lg text-muted-foreground">Voici des exemples de ce que nous pouvons construire. Le périmètre exact dépend de vos outils, de vos données et de vos règles internes.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {USE_CASES.map(({ icon: Icon, title, text, examples }) => (
              <article key={title} className="flex flex-col rounded-2xl border bg-background p-7 transition hover:-translate-y-1 hover:border-accent"><Icon className="h-8 w-8 text-accent" aria-hidden="true" /><h3 className="mt-5 text-2xl font-bold text-primary">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p><ul className="mt-5 flex-1 space-y-2 border-t pt-5 text-sm">{examples.map((item) => <li key={item} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />{item}</li>)}</ul></article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-site">
          <p className="eyebrow">Trois scénarios concrets</p><h2 className="mt-4 text-3xl font-bold text-primary md:text-5xl">Ce qui se passe, du déclencheur au résultat.</h2>
          <div className="mt-10 space-y-5">
            {[
              { number: "01", title: "Une demande de devis arrive", flow: ["L’agent lit la demande", "Il repère le besoin et les informations manquantes", "Il prépare une fiche et une réponse", "Votre équipe valide et envoie"], result: "Moins de saisie, une réponse préparée plus vite." },
              { number: "02", title: "Un rendez-vous commercial se termine", flow: ["Le compte rendu est transmis", "L’agent extrait les actions et échéances", "Il prépare le suivi et la relance", "Le commercial contrôle avant envoi"], result: "Des suites mieux documentées et moins de relances oubliées." },
              { number: "03", title: "Votre veille hebdomadaire arrive", flow: ["Les sources autorisées sont consultées", "Les nouveautés sont comparées à vos critères", "Une synthèse sourcée est produite", "Vous décidez des actions à mener"], result: "Une information triée, prête à être discutée en équipe." },
            ].map((scenario) => (
              <article key={scenario.number} className="card-site grid gap-6 p-8 lg:grid-cols-[90px_1fr_0.55fr]"><span className="font-display text-5xl font-bold text-accent">{scenario.number}</span><div><h3 className="text-2xl font-bold text-primary">{scenario.title}</h3><div className="mt-5 grid gap-3 sm:grid-cols-2">{scenario.flow.map((step, index) => <div key={step} className="flex gap-3 rounded-xl bg-background p-3 text-sm text-muted-foreground"><span className="font-bold text-accent">{index + 1}</span>{step}</div>)}</div></div><div className="flex items-center rounded-2xl bg-primary p-5 text-primary-foreground"><p><span className="block text-xs font-bold uppercase tracking-[0.14em] text-accent-soft">Résultat visé</span><span className="mt-2 block">{scenario.result}</span></p></div></article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-soft">Notre méthode de déploiement</p><h2 className="mt-4 text-3xl font-bold md:text-5xl">Commencer petit. Prouver l’utilité. Étendre ensuite.</h2><p className="mt-5 text-lg text-primary-foreground/70">Le déploiement est réalisé sur mesure. Nous privilégions un premier périmètre lisible, avec des utilisateurs impliqués dès les tests.</p><Button asChild variant="ghost" className="h-auto"><Link to="/thematiques/$slug" params={{ slug: "agents-ia" }} className="btn btn-accent mt-8">Voir le pack Agents IA <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link></Button></div>
          <div className="space-y-3">{STEPS.map(([title, text], index) => <div key={title} className="grid gap-3 rounded-2xl border border-primary-foreground/15 bg-primary-soft p-5 sm:grid-cols-[48px_130px_1fr] sm:items-center"><span className="font-display text-2xl font-bold text-accent-soft">0{index + 1}</span><h3 className="text-xl font-bold">{title}</h3><p className="text-sm leading-relaxed text-primary-foreground/75">{text}</p></div>)}</div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <div><ShieldCheck className="h-9 w-9 text-accent" aria-hidden="true" /><p className="eyebrow mt-5">Contrôle et confiance</p><h2 className="mt-4 text-3xl font-bold text-primary md:text-5xl">Les garde-fous font partie du produit.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">Un agent utile doit aussi savoir s’arrêter, demander une validation et laisser une trace de ce qu’il a fait.</p><div className="mt-7 grid gap-3 sm:grid-cols-2">{["Validation humaine des actions sensibles", "Droits limités au strict nécessaire", "Sources et règles documentées", "Tests sur les erreurs et cas limites", "Suivi des résultats et de l’adoption", "Possibilité de reprendre la main"].map((item) => <div key={item} className="flex gap-2 rounded-xl border bg-card p-4 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />{item}</div>)}</div></div>
          <div className="rounded-3xl border bg-card p-8"><h2 className="text-3xl font-bold text-primary">Ce qu’un agent peut faire — et ne doit pas faire seul.</h2><div className="mt-7 space-y-6"><div><h3 className="flex items-center gap-2 font-display text-xl font-bold text-primary"><Check className="h-5 w-5 text-accent" aria-hidden="true" /> Un bon périmètre</h3><ul className="mt-3 space-y-2 text-muted-foreground">{["Classer, résumer, rechercher et préparer", "Appliquer des règles explicites et répétables", "Signaler les informations manquantes", "Passer la main lorsque le doute est trop grand"].map((item) => <li key={item}>— {item}</li>)}</ul></div><div className="border-t pt-6"><h3 className="flex items-center gap-2 font-display text-xl font-bold text-primary"><X className="h-5 w-5 text-accent" aria-hidden="true" /> À garder sous décision humaine</h3><ul className="mt-3 space-y-2 text-muted-foreground">{["Les engagements contractuels ou financiers", "Les décisions sensibles concernant une personne", "Les réponses sans source fiable", "Toute action sortant du périmètre validé"].map((item) => <li key={item}>— {item}</li>)}</ul></div></div></div>
        </div>
      </section>

      <section className="pb-20"><div className="container-site rounded-3xl border bg-card p-8 md:p-12"><div className="grid items-center gap-8 md:grid-cols-[1fr_auto]"><div><p className="eyebrow">Votre premier agent</p><h2 className="mt-3 text-3xl font-bold text-primary md:text-4xl">Quelle tâche répétitive vous ferait gagner le plus de temps ?</h2><p className="mt-4 max-w-2xl text-muted-foreground">Décrivez-la simplement : déclencheur, étapes, outils utilisés et résultat attendu. Nous vous aidons à vérifier si elle se prête à un agent IA. Déploiement sur devis.</p></div><div className="flex flex-col gap-3"><Button asChild variant="ghost" className="h-auto"><a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Mon cas d’usage pour un agent IA")}&body=${encodeURIComponent("La tâche à automatiser :\nLes étapes actuelles :\nLes outils utilisés :\nLe résultat attendu :")}`} className="btn btn-accent">Décrire ma tâche <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></a></Button><Button asChild variant="ghost" className="h-auto"><Link to="/test" className="btn btn-outline">Tester ma maturité IA</Link></Button></div></div></div></section>
      <CtaBand />
    </main>
  );
}
