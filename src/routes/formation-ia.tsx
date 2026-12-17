import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, GraduationCap, MessageSquare, ShieldCheck, Users, Wrench } from "lucide-react";
import { CtaBand } from "@/components/SiteLayout";
import { CONTACT, THEMES } from "@/lib/site";

const URL = "https://cap-intelia.lovable.app/formation-ia";
const DESCRIPTION = "Formations IA concrètes pour les salariés de TPE et PME : conférences, ateliers, journées pratiques, 8 thématiques métier et exercices sur vos cas réels.";

const FORMATS = [
  { name: "Conférence", duration: "2 h · jusqu’à 30 personnes", price: "800 € HT", text: "Pour créer un déclic collectif, comprendre les usages et repartir avec des actions immédiates.", items: ["Un panorama adapté à votre secteur", "Des démonstrations sur des cas concrets", "Un temps de questions-réponses"] },
  { name: "Conférence + atelier", duration: "1/2 journée", price: "1 500 € HT", text: "Pour sensibiliser vos équipes puis transformer les idées en premiers cas d’usage prioritaires.", items: ["Une ouverture inspirante", "Un diagnostic de vos pratiques", "Une feuille de route à 90 jours"] },
  { name: "Formation pratique", duration: "1 journée · jusqu’à 30 personnes", price: "2 000 € HT", text: "Pour apprendre en faisant, avec les outils, les documents et les situations de vos équipes.", items: ["Des exercices guidés pas à pas", "Des gabarits de prompts réutilisables", "Les bons réflexes de contrôle et de confidentialité"] },
  { name: "Parcours sur mesure", duration: "Rythme et format adaptés", price: "Sur devis", text: "Pour former plusieurs métiers ou prolonger la formation jusqu’à l’adoption dans le quotidien.", items: ["Des parcours différenciés par fonction", "Des ateliers de suivi", "Un accompagnement au déploiement"] },
];

const ROLE_PROGRAMS = [
  { role: "Dirigeants et managers", goal: "Décider où l’IA crée vraiment de la valeur.", items: ["Repérer et prioriser les cas d’usage", "Fixer des règles d’usage pour les équipes", "Mesurer les gains sans se fier aux seuls effets de démonstration"] },
  { role: "Marketing et communication", goal: "Produire mieux et rester visible partout.", items: ["SEO / GEO, réseaux sociaux et newsletters", "Briefs, visuels et déclinaisons de contenus", "Relecture, cohérence de marque et calendrier éditorial"] },
  { role: "Ventes et relation client", goal: "Personnaliser sans perdre le contact humain.", items: ["Préparation des rendez-vous et synthèses", "Messages de prospection et relances", "Réponses aux objections et suivi des opportunités"] },
  { role: "Tous les salariés", goal: "Gagner du temps sur les tâches du quotidien.", items: ["Rédiger, résumer, rechercher et structurer", "Choisir le bon outil et formuler une demande claire", "Vérifier les résultats et protéger les informations sensibles"] },
];

export const Route = createFileRoute("/formation-ia")({
  head: () => ({
    meta: [
      { title: "Formation IA pour salariés et équipes de PME | Cap-intelia" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Formation IA pour salariés : des acquis directement utiles au travail" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: FormationPage,
});

function FormationPage() {
  return (
    <main>
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="container-site relative grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p className="eyebrow">Formation IA pour les salariés</p>
            <h1 className="mt-5 text-5xl font-bold leading-[1.03] text-primary md:text-7xl">Vos équipes ne viennent pas écouter parler d’IA. Elles viennent apprendre à travailler avec.</h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">Des formations pratiques, adaptées à votre secteur et à vos outils, pour transformer les essais isolés en compétences utiles et partagées. Aucun prérequis technique.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="ghost" className="h-auto"><a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Demande de formation IA pour mes équipes")}`} className="btn btn-accent">Construire ma formation <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></a></Button>
              <Button asChild variant="ghost" className="h-auto"><a href="#formats" className="btn btn-outline">Voir les formats et tarifs</a></Button>
            </div>
          </div>
          <aside className="rounded-3xl bg-primary p-8 text-primary-foreground shadow-soft md:p-10">
            <GraduationCap className="h-10 w-10 text-accent-soft" aria-hidden="true" />
            <h2 className="mt-6 text-3xl font-bold">À la fin de la formation</h2>
            <ul className="mt-6 space-y-5">
              {["Chacun sait choisir un usage pertinent pour son poste.", "Chacun pratique avec une méthode et des gabarits simples.", "Chacun sait contrôler une réponse et protéger les données.", "L’équipe repart avec des cas d’usage à appliquer dès le lendemain."].map((item) => (
                <li key={item} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-accent-soft" aria-hidden="true" /><span className="text-primary-foreground/85">{item}</span></li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="container-site">
          <div className="grid items-end gap-6 md:grid-cols-2">
            <div><p className="eyebrow">Pour qui ?</p><h2 className="mt-4 text-3xl font-bold text-primary md:text-5xl">Un langage commun, des exercices propres à chaque métier.</h2></div>
            <p className="text-lg leading-relaxed text-muted-foreground">Nous adaptons le niveau, les exemples et le rythme. Une même entreprise peut sensibiliser tous ses salariés, puis approfondir avec les équipes marketing, commerciales ou de direction.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { icon: Users, title: "Toute l’entreprise", text: "Créer une culture commune, rassurer et transmettre les bons réflexes à tous les postes." },
              { icon: Wrench, title: "Les équipes métier", text: "Travailler sur leurs documents, leurs outils et les tâches qui leur prennent du temps." },
              { icon: MessageSquare, title: "Les référents internes", text: "Leur donner les moyens d’accompagner leurs collègues et de partager les bonnes pratiques." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border bg-background p-7"><Icon className="h-7 w-7 text-accent" aria-hidden="true" /><h3 className="mt-5 text-2xl font-bold text-primary">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="formats" className="scroll-mt-24 py-20">
        <div className="container-site">
          <p className="eyebrow">Formats et tarifs</p>
          <h2 className="mt-4 text-3xl font-bold text-primary md:text-5xl">Du premier déclic à l’autonomie des équipes.</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">Préparation incluse. Tarifs HT, hors frais de déplacement. Le contenu est adapté à vos objectifs et à votre niveau de maturité.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {FORMATS.map((format, index) => (
              <article key={format.name} className={`flex flex-col rounded-3xl border p-8 ${index === 2 ? "bg-primary text-primary-foreground" : "bg-card"}`}>
                <div className="flex items-start justify-between gap-4"><span className={`font-display text-4xl font-bold ${index === 2 ? "text-accent-soft" : "text-accent"}`}>0{index + 1}</span><span className={`text-sm ${index === 2 ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{format.duration}</span></div>
                <h3 className={`mt-5 text-3xl font-bold ${index === 2 ? "" : "text-primary"}`}>{format.name}</h3>
                <p className={`mt-3 leading-relaxed ${index === 2 ? "text-primary-foreground/75" : "text-muted-foreground"}`}>{format.text}</p>
                <ul className={`mt-6 flex-1 space-y-2 text-sm ${index === 2 ? "text-primary-foreground/85" : "text-foreground"}`}>{format.items.map((item) => <li key={item} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />{item}</li>)}</ul>
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-current/10 pt-6"><span className="font-display text-2xl font-bold">{format.price}</span><Button asChild variant="ghost" className="h-auto"><a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Formation IA — ${format.name}`)}`} className={`btn ${index === 2 ? "btn-accent" : "btn-primary"}`}>Demander ce format</a></Button></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="container-site">
          <p className="eyebrow">8 thématiques de formation</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold text-primary md:text-5xl">Choisissez un sujet. Nous le traduisons en gestes de travail.</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {THEMES.map((theme) => (
              <Link key={theme.slug} to="/thematiques/$slug" params={{ slug: theme.slug }} className="group flex flex-col rounded-2xl border bg-background p-6 transition hover:-translate-y-1 hover:border-accent">
                <span className="text-sm font-bold text-accent">{theme.num}</span><h3 className="mt-2 text-xl font-bold text-primary">{theme.title}</h3><p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{theme.desc}</p><span className="mt-5 inline-flex items-center text-sm font-semibold text-accent">Voir le programme <ArrowRight className="ml-1 h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-site">
          <p className="eyebrow">Exemples de programmes</p><h2 className="mt-4 text-3xl font-bold text-primary md:text-5xl">Ce que vos salariés peuvent apprendre.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {ROLE_PROGRAMS.map((program) => (
              <article key={program.role} className="card-site p-8"><h3 className="text-2xl font-bold text-primary">{program.role}</h3><p className="mt-2 font-semibold text-accent">{program.goal}</p><ul className="mt-5 space-y-3">{program.items.map((item) => <li key={item} className="flex gap-3 text-muted-foreground"><Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />{item}</li>)}</ul></article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-soft">Notre déroulé</p><h2 className="mt-4 text-3xl font-bold md:text-5xl">La formation commence avant la salle et continue après.</h2><div className="mt-8 space-y-6">{[
            ["Avant", "Un échange de cadrage, quelques exemples de vos documents et une adaptation des exercices à votre niveau."],
            ["Pendant", "Des démonstrations courtes, beaucoup de pratique et une réponse concrète aux questions des participants."],
            ["Après", "Des supports et gabarits réutilisables, puis si besoin un atelier de suivi pour ancrer les nouveaux réflexes."],
          ].map(([title, text], index) => <div key={title} className="flex gap-5"><span className="font-display text-3xl font-bold text-accent-soft">0{index + 1}</span><div><h3 className="text-xl font-bold">{title}</h3><p className="mt-2 text-primary-foreground/75">{text}</p></div></div>)}</div></div>
          <div className="rounded-3xl border border-primary-foreground/15 bg-primary-soft p-8"><ShieldCheck className="h-9 w-9 text-accent-soft" aria-hidden="true" /><h2 className="mt-5 text-3xl font-bold">Pratiquer sans prendre de risques inutiles.</h2><p className="mt-4 text-primary-foreground/75">Les exercices intègrent des règles simples pour une utilisation responsable de l’IA.</p><ul className="mt-6 space-y-4 text-primary-foreground/85">{["Utiliser des données anonymisées ou autorisées", "Choisir des outils validés par l’entreprise", "Relire les faits, les chiffres et les formulations", "Garder une décision humaine sur les sujets sensibles", "Partager les prompts et les erreurs pour progresser ensemble"].map((item) => <li key={item} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-accent-soft" aria-hidden="true" />{item}</li>)}</ul></div>
        </div>
      </section>

      <section className="py-20"><div className="container-site flex flex-col items-start justify-between gap-6 rounded-3xl border bg-card p-8 md:flex-row md:items-center md:p-10"><div><p className="eyebrow">Première étape</p><h2 className="mt-3 text-3xl font-bold text-primary">Quel niveau de formation pour vos équipes ?</h2><p className="mt-3 max-w-2xl text-muted-foreground">Le test de maturité vous donne un premier repère. Un échange permet ensuite de construire le programme adapté.</p></div><div className="flex flex-wrap gap-3"><Button asChild variant="ghost" className="h-auto"><Link to="/test" className="btn btn-outline">Faire le test</Link></Button><Button asChild variant="ghost" className="h-auto"><a href={CONTACT.rdv} className="btn btn-accent">Prendre rendez-vous</a></Button></div></div></section>
      <CtaBand />
    </main>
  );
}
