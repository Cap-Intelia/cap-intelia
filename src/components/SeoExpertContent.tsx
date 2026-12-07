const PRACTICES = [
  {
    title: "Partir des questions de vos clients",
    text: "Rassemblez les questions reçues en rendez-vous, par e-mail ou par votre équipe commerciale. Pour chaque page, choisissez une question précise et donnez une réponse directe avant de détailler les critères de choix, les limites et la prochaine étape.",
    action: "À préparer : une liste de questions réelles, classées par service et par intention — comprendre, comparer ou demander un devis.",
  },
  {
    title: "Rendre votre expertise vérifiable",
    text: "L'IA peut proposer un plan, mais vos informations métier font la différence : périmètre de la prestation, méthode, conditions, exemples documentés et réponses aux objections. N'inventez ni témoignages, ni résultats, ni certifications pour remplir une page.",
    action: "À ajouter : un auteur identifié, une date de mise à jour et des sources lorsque la réponse repose sur des données externes.",
  },
  {
    title: "Conserver des fondations SEO solides",
    text: "Pour les fonctionnalités IA de Google, les bonnes pratiques SEO restent pertinentes : pages accessibles à l'exploration, contenu important disponible en texte et liens internes vers les pages utiles. Google n'exige ni fichier spécial pour l'IA ni balisage spécifique pour apparaître dans ces réponses.",
    action: "À vérifier : l'indexation dans Search Console, les liens entre vos services et vos guides, et la cohérence des informations de votre entreprise.",
  },
  {
    title: "Mesurer les contacts, pas seulement les citations",
    text: "Suivez les clics depuis la recherche, les visites sur vos pages de services et les demandes reçues. Dans Search Console, le trafic des fonctionnalités IA de Google est inclus dans le rapport Performance, avec le type de recherche Web : ce n'est pas un rapport GEO séparé.",
    action: "À comparer : les mêmes indicateurs d'une période à l'autre. Une citation observée dans un assistant est un signal ponctuel, pas une garantie de visibilité pour tous les utilisateurs.",
  },
];

export function SeoExpertContent() {
  return (
    <section id="expert-ia" className="scroll-mt-24 py-20">
      <div className="container-site">
        <div className="max-w-3xl">
          <p className="eyebrow">Expert IA · SEO / GEO</p>
          <h2 className="mt-4 text-3xl font-bold text-primary md:text-4xl">Utiliser l'IA pour créer des contenus utiles, pas des pages en série</h2>
          <p className="mt-5 text-lg text-muted-foreground">Pour une TPE ou une PME, le bon objectif est de répondre aux questions qui précèdent une prise de contact. L'IA aide à organiser et à rédiger ; votre connaissance du terrain et une relecture humaine restent indispensables.</p>
        </div>

        <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {PRACTICES.map((practice, index) => (
            <article key={practice.title} className="border-t pt-6">
              <p className="text-sm font-bold text-accent">0{index + 1}</p>
              <h3 className="mt-2 text-xl font-bold text-primary">{practice.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{practice.text}</p>
              <p className="mt-4 text-sm font-medium leading-relaxed text-foreground">{practice.action}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 border-y py-8">
          <h3 className="text-2xl font-bold text-primary">Un brief IA à adapter à votre activité</h3>
          <blockquote className="mt-5 max-w-4xl border-l-2 border-accent pl-5 leading-relaxed text-muted-foreground">
            « À partir des informations métier que je te fournis, propose le plan d'une page qui répond à une question fréquente de nos clients. Commence par une réponse courte, puis détaille les critères de choix, les limites de notre service et les questions à poser avant un devis. N'invente aucun chiffre, avis client ou résultat. Signale les informations manquantes et les affirmations à vérifier. »
          </blockquote>
          <p className="mt-5 max-w-4xl text-sm text-muted-foreground">Avant publication, vérifiez chaque affirmation, ajoutez vos exemples autorisés et relisez les titres et descriptions. Ne transmettez pas de données personnelles ou confidentielles à un outil IA sans avoir vérifié ses conditions d'utilisation et les autorisations nécessaires.</p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold text-primary">Ce que le GEO ne garantit pas</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">Aucune méthode ne peut garantir une citation dans ChatGPT, Perplexity, Gemini ou les réponses IA de Google. Les recommandations officielles citées ici concernent Google : elles ne prouvent pas que tous les assistants sélectionnent leurs sources de la même façon. Produire beaucoup de pages avec l'IA sans valeur ajoutée peut aussi enfreindre les règles antispam de Google.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-primary">Passer du conseil à l'action</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">La conférence présente les enjeux. La conférence + atelier permet un mini-audit et une priorisation des chantiers. La formation pratique vous aide à travailler vos contenus avec l'IA ; le déploiement sur mesure concerne les agents et workflows intégrés à vos outils.</p>
            <a href="#packs" className="mt-4 inline-block font-semibold text-accent underline underline-offset-4">Comparer les packs SEO / GEO →</a>
          </div>
        </div>

        <aside className="mt-10 border-t pt-6 text-sm text-muted-foreground" aria-label="Sources du contenu expert">
          <p className="font-semibold text-primary">Sources : documentation officielle Google Search Central</p>
          <ul className="mt-3 space-y-2">
            <li><a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-accent">Fonctionnalités IA et votre site : conditions d'apparition et mesure du trafic</a></li>
            <li><a href="https://developers.google.com/search/docs/fundamentals/using-gen-ai-content" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-accent">Utiliser l'IA générative : exactitude, qualité et règles antispam</a></li>
          </ul>
          <p className="mt-3">Sources consultées le 7 décembre 2026.</p>
        </aside>
      </div>
    </section>
  );
}