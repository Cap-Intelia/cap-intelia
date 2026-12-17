import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { CtaBand } from "@/components/SiteLayout";

const TITLE = "GEO : comment rendre votre TPE ou PME visible dans les réponses des IA";
const DESCRIPTION =
  "Guide pratique du GEO (Generative Engine Optimization) pour les dirigeants de TPE et PME : comment les IA choisissent leurs sources, 6 actions concrètes, ce que vous pouvez ignorer et comment mesurer.";
const PUBLISHED = "2026-12-14";
const URL = "https://cap-intelia.lovable.app/ressources/guide-geo-tpe-pme";

const ACTIONS = [
  {
    title: "Vérifier que les IA peuvent lire votre site",
    text: "C'est le prérequis le plus souvent oublié. Pour Google, vos pages doivent être autorisées à l'exploration dans le fichier robots.txt, mais aussi par votre hébergeur ou votre CDN, et être indexées. Pour ChatGPT, le robot qui compte est OAI-SearchBot : un site qui le bloque n'apparaît pas dans les réponses de recherche de ChatGPT, sauf éventuellement sous forme de simple lien. Il est distinct de GPTBot, qui sert à l'entraînement des modèles : vous pouvez autoriser l'un et refuser l'autre.",
    todo: "Ouvrez votresite.fr/robots.txt, vérifiez qu'aucune règle ne bloque Googlebot ou OAI-SearchBot, puis contrôlez l'indexation de vos pages clés dans Search Console.",
  },
  {
    title: "Répondre aux vraies questions de vos clients",
    text: "Les assistants IA reçoivent des questions longues et précises : « Quel expert-comptable à Bordeaux pour une SAS de 10 salariés ? », « Combien coûte la rénovation d'une toiture de 100 m² ? ». Google indique d'ailleurs que ses réponses IA lancent plusieurs recherches connexes pour construire une réponse. Une page qui répond clairement à une question réelle a plus de chances d'être utilisée qu'une page de présentation générique.",
    todo: "Listez 10 questions posées en rendez-vous ou par e-mail. Pour chacune, une page ou une section : réponse courte d'abord, puis critères, limites et prochaine étape.",
  },
  {
    title: "Apporter ce que personne d'autre ne peut écrire",
    text: "Google distingue désormais explicitement le contenu « banal », qui reformule des connaissances communes, du contenu qui apporte un point de vue issu d'une expérience réelle. Un article « 7 conseils pour… » ressemble à mille autres ; vos fourchettes de prix, votre méthode, vos cas clients autorisés et vos réponses aux objections, non. L'IA peut vous aider à structurer et à rédiger, mais la matière doit venir de vous.",
    todo: "Pour chaque page importante, ajoutez au moins un élément propre à votre entreprise : un exemple chiffré réel, une photo de chantier, un retour d'expérience, une règle de décision.",
  },
  {
    title: "Soigner votre fiche Google et la cohérence de vos informations",
    text: "Pour une entreprise locale, la fiche Google Business Profile est l'une des sources que les réponses IA de Google peuvent mobiliser pour présenter des commerces et des services. Nom, adresse, horaires, services, zone d'intervention et avis doivent être complets et identiques partout : site, fiche Google, annuaires, réseaux sociaux.",
    todo: "Mettez à jour votre fiche (services, photos, horaires), répondez aux avis récents et alignez les informations de votre site sur celles de la fiche.",
  },
  {
    title: "Garder un site simple à comprendre, pour les humains comme pour les machines",
    text: "Les bonnes pratiques SEO restent la base : contenu important en texte (pas seulement dans des images), titres clairs, liens internes entre vos services et vos guides, pages rapides et lisibles sur mobile. Un HTML propre et sémantique aide aussi les agents IA qui naviguent sur les sites pour le compte de leurs utilisateurs. Les images et vidéos de qualité peuvent elles aussi apparaître dans les réponses IA.",
    todo: "Vérifiez que chaque page de service est accessible en deux clics depuis l'accueil et qu'elle renvoie vers les guides qui y répondent.",
  },
  {
    title: "Mesurer les contacts, pas seulement les citations",
    text: "Côté Google, Search Console intègre le trafic issu des AI Overviews et du mode IA, et Google documente désormais un rapport dédié aux performances dans ses fonctionnalités d'IA générative. Côté ChatGPT, les visites arrivent avec le paramètre utm_source=chatgpt.com, visible dans Google Analytics ou tout autre outil d'analyse. L'indicateur qui compte reste le nombre de demandes de devis ou de rendez-vous.",
    todo: "Créez un segment « trafic IA » dans votre outil d'analyse (chatgpt.com, perplexity.ai, gemini…) et suivez-le chaque mois avec vos prises de contact.",
  },
];

const IGNORE = [
  ["Le fichier llms.txt", "Google indique ne pas l'utiliser : le créer n'aide ni ne nuit à votre visibilité dans Google Search."],
  ["Découper vos textes en petits blocs « pour l'IA »", "Il n'existe pas de longueur idéale. Écrivez pour vos lecteurs."],
  ["Réécrire vos pages avec des mots-clés « IA »", "Les systèmes comprennent les synonymes et le sens général."],
  ["Acheter ou fabriquer des mentions", "Les systèmes antispam les écartent, et le risque pour votre réputation est réel."],
  ["Tout miser sur les données structurées", "Elles ne sont pas requises pour les réponses IA, même si elles restent utiles pour les résultats enrichis."],
];

const PLAN = [
  ["Semaine 1", "Contrôle d'accès : robots.txt, indexation Search Console, fiche Google à jour."],
  ["Semaine 2", "Collecte des 10 questions clients les plus fréquentes avec votre équipe commerciale."],
  ["Semaine 3", "Rédaction (avec l'IA, relue par vous) des 3 premières pages-réponses, avec vos exemples réels."],
  ["Semaine 4", "Liens internes, segment « trafic IA » dans l'analyse, et premier point de mesure."],
];

const SOURCES = [
  ["Google Search Central — Optimiser son site pour les fonctionnalités d'IA générative (mis à jour le 2 décembre 2026)", "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"],
  ["Google Search Central — Les fonctionnalités d'IA et votre site", "https://developers.google.com/search/docs/appearance/ai-features"],
  ["OpenAI — Présentation des robots d'exploration d'OpenAI", "https://developers.openai.com/api/docs/bots"],
  ["OpenAI — FAQ éditeurs et développeurs (ChatGPT search)", "https://help.openai.com/en/articles/12627856-publishers-and-developers-faq"],
];

export const Route = createFileRoute("/ressources/guide-geo-tpe-pme")({
  head: () => ({
    meta: [
      { title: `${TITLE} | Cap-intelia` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "article:published_time", content: PUBLISHED },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: TITLE,
          description: DESCRIPTION,
          datePublished: PUBLISHED,
          dateModified: PUBLISHED,
          inLanguage: "fr-FR",
          author: { "@type": "Organization", name: "Cap-intelia" },
          publisher: { "@type": "Organization", name: "Cap-intelia" },
        }),
      },
    ],
  }),
  component: GeoGuide,
});

function GeoGuide() {
  return (
    <main>
      <article>
        <header className="py-16 md:py-20">
          <div className="container-site max-w-4xl">
            <p className="text-sm text-muted-foreground">
              <Link to="/ressources" className="hover:text-accent">Ressources</Link> / <span className="font-semibold text-foreground">Guide GEO</span>
            </p>
            <p className="eyebrow mt-5">Guide pratique · SEO / GEO</p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.08] text-primary md:text-5xl">{TITLE}</h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Vos clients ne se contentent plus de taper trois mots dans Google. Ils demandent à ChatGPT, Perplexity, Gemini ou au mode IA de Google de leur recommander un prestataire. Le GEO consiste à faire en sorte que votre entreprise soit comprise, citée et recommandée dans ces réponses. Bonne nouvelle : pour une TPE ou une PME, l'essentiel repose sur des actions simples.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button asChild variant="ghost" className="h-auto"><a href="/guide-geo-tpe-pme.pdf" download className="btn btn-primary"><Download className="mr-2 h-4 w-4" aria-hidden="true" /> Télécharger le guide en PDF</a></Button>
              <p className="text-sm text-muted-foreground">8 min de lecture · Plan d’action sur 30 jours</p>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Par l'équipe Cap-intelia · Publié le <time dateTime={PUBLISHED}>14 décembre 2026</time>
            </p>
          </div>
        </header>

        <section className="bg-card py-16">
          <div className="container-site max-w-4xl">
            <h2 className="text-3xl font-bold text-primary">Le GEO en bref</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {[
                ["Ce que c'est", "Generative Engine Optimization : optimiser sa présence dans les réponses générées par les assistants IA et les moteurs de recherche IA."],
                ["Ce que ça n'est pas", "Une technique secrète qui remplace le SEO. Google le dit clairement : les bonnes pratiques SEO restent la base."],
                ["Pourquoi maintenant", "Les réponses IA occupent une place croissante dans la recherche : un prospect peut choisir un prestataire sans jamais voir la liste de liens classique."],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl border bg-background p-6">
                  <div className="eyebrow">{k}</div>
                  <p className="mt-3 text-muted-foreground">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container-site max-w-4xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <h2 className="text-3xl font-bold text-primary">Comment les IA choisissent-elles leurs sources ?</h2>
            <p>
              Il n'y a pas « une » IA, mais plusieurs systèmes qui fonctionnent différemment. Les <strong className="text-foreground">AI Overviews et le mode IA de Google</strong> s'appuient sur l'index de Google Search : pour y apparaître comme lien source, votre page doit d'abord être indexée et éligible à un extrait. Pour construire leur réponse, ils peuvent lancer plusieurs recherches connexes sur des sous-thèmes de la question.
            </p>
            <p>
              <strong className="text-foreground">ChatGPT</strong>, de son côté, utilise son propre robot (OAI-SearchBot) pour trouver et citer des pages dans ses réponses de recherche. D'autres assistants ont leurs propres mécanismes, qui ne sont pas tous documentés publiquement.
            </p>
            <p>
              Point commun : ces systèmes cherchent des pages accessibles, claires et fiables, qui répondent précisément à la question posée. C'est exactement ce qu'un bon site d'entreprise devrait déjà offrir.
            </p>
          </div>
        </section>

        <section className="bg-card py-16">
          <div className="container-site max-w-4xl">
            <h2 className="text-3xl font-bold text-primary">6 actions concrètes pour votre TPE ou PME</h2>
            <div className="mt-8 space-y-10">
              {ACTIONS.map((a, i) => (
                <div key={a.title} className="border-t pt-6">
                  <p className="text-sm font-bold text-accent">0{i + 1}</p>
                  <h3 className="mt-2 text-2xl font-bold text-primary">{a.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{a.text}</p>
                  <p className="mt-4 rounded-xl border-l-2 border-accent bg-background p-4 text-sm font-medium leading-relaxed text-foreground">
                    <span className="font-bold text-accent">À faire : </span>
                    {a.todo}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container-site max-w-4xl">
            <h2 className="text-3xl font-bold text-primary">Ce que vous pouvez ignorer</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Beaucoup d'offres « GEO » vendent des recettes miracles. Dans son guide mis à jour en décembre 2026, Google liste plusieurs idées reçues qui n'aident pas votre visibilité dans Google Search :
            </p>
            <ul className="mt-6 divide-y border-y">
              {IGNORE.map(([k, v]) => (
                <li key={k} className="py-4">
                  <span className="font-semibold text-primary">{k}.</span> <span className="text-muted-foreground">{v}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              Ces recommandations concernent Google. Les autres assistants peuvent fonctionner différemment, mais aucun ne documente de raccourci qui remplacerait un contenu utile et accessible.
            </p>
          </div>
        </section>

        <section className="bg-card py-16">
          <div className="container-site max-w-4xl">
            <h2 className="text-3xl font-bold text-primary">Un plan d'action sur 30 jours</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {PLAN.map(([k, v]) => (
                <div key={k} className="rounded-2xl border bg-background p-6">
                  <div className="eyebrow">{k}</div>
                  <p className="mt-3 text-foreground">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container-site max-w-4xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <h2 className="text-3xl font-bold text-primary">Ce que le GEO ne garantit pas</h2>
            <p>
              Personne ne peut honnêtement garantir une citation dans ChatGPT, Perplexity, Gemini ou les réponses IA de Google. Les réponses varient selon la formulation de la question, l'utilisateur et le moment. Une citation observée une fois est un signal, pas une position acquise.
            </p>
            <p>
              Méfiez-vous aussi de la production de pages en série avec l'IA : Google rappelle qu'un contenu générique, sans valeur ajoutée, n'a pas d'intérêt et peut relever du spam. Mieux vaut cinq pages utiles qu'une centaine de pages interchangeables.
            </p>
            <div className="rounded-2xl border bg-card p-6 text-base">
              <p className="font-semibold text-primary">Envie d'aller plus loin ?</p>
              <p className="mt-2">
                Notre thématique SEO / GEO propose une conférence, un atelier avec mini-audit de votre visibilité, une formation pratique et un agent de suivi sur mesure.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button asChild variant="ghost" className="h-auto"><Link to="/thematiques/$slug" params={{ slug: "seo-geo" }} className="btn btn-primary">Voir le pack SEO / GEO</Link></Button>
                <Button asChild variant="ghost" className="h-auto"><Link to="/test" className="btn btn-outline">Tester ma maturité IA</Link></Button>
              </div>
            </div>
          </div>
        </section>

        <aside className="pb-16" aria-label="Sources de l'article">
          <div className="container-site max-w-4xl border-t pt-6 text-sm text-muted-foreground">
            <p className="font-semibold text-primary">Sources</p>
            <ul className="mt-3 space-y-2">
              {SOURCES.map(([label, href]) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-accent">{label}</a>
                </li>
              ))}
            </ul>
            <p className="mt-3">Sources consultées le 14 décembre 2026.</p>
          </div>
        </aside>
      </article>
      <CtaBand />
    </main>
  );
}
