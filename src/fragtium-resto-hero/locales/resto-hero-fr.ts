import type { RestoHeroLocaleBundle } from "../resto-hero-copy-types";
import { MENU_DISHES_FR } from "./menu-dishes";

export const RESTO_HERO_LOCALE_FR: RestoHeroLocaleBundle = {
  copy: {
    hook: {
      line1: "Vous avez déjà un QR code.",
      line2: "Mais… vend-il pour votre restaurant ?",
    },
    problemsTitle: "Cela vous dit quelque chose ?",
    problems: [
      "Encore une mise à jour des prix.",
      "Qu'a commandé la table 4 ?",
      "J'ai demandé l'addition il y a 20 minutes.",
      "Quel est notre ticket moyen ?",
      "Trop d'outils. Pas assez de clarté.",
      "Salle, cuisine et client déconnectés.",
    ],
    transform: {
      line1: "Un PDF informe.",
      line2: "Fragtium connecte.",
      features: ["Vidéos", "Traductions", "Commandes", "Paiements", "Fidélisation", "Données"],
    },
    customer: {
      headline: "Que vos plats aient l'air aussi bons qu'ils le sont.",
      sub: "Menu visuel. Dans leur langue. Prêt à commander.",
      chips: ["Menu visuel", "Commande à table", "Paiements traçables"],
    },
    operations: {
      headline: "Client, salle, cuisine et gérant.",
      sub: "Tous sur la même plateforme.",
      steps: ["Table 4", "Commande reçue", "En cuisine", "Prêt", "Payé"],
    },
    data: {
      headline: "Mieux connaître vos clients.",
      sub: "Chaque expérience génère des données et de la fidélité.",
      phases: [
        "Ils arrivent au restaurant",
        "Ils scannent le QR code",
        "Vidéos, likes, photos, commandes et paiements",
        "Ils s'inscrivent pour une remise",
        "E-mail de remerciement automatique",
        "Ils reviennent et dépensent",
      ],
    },
    journey: {
      allGeneratesData: "Tout génère des données !",
      subscribeDiscount: "−10 % à l'inscription",
      thankYouEmail: "E-mail de remerciement automatique",
      returnsAndSpends: "Revient et dépense",
    },
    close: {
      brand: "Fragtium Resto",
      tagline: "Chaque table devient ventes, données et clients fidèles.",
      opportunity: "Chaque table devient une opportunité.",
      cta: "Essayer gratuitement",
      url: "fragtium.com",
    },
    restaurant: "Bistro Nova",
    menuLocale: "FR",
    menu: {
      orderFavorite: "Commander · ♥ Favori",
      viewDish: "Voir le plat",
      dishes: MENU_DISHES_FR,
    },
  },
  voiceoverScript: `Vous avez déjà un QR code. Mais… vend-il pour votre restaurant ?
Un PDF peut afficher votre carte, mais il ne vous aide pas à comprendre vos clients, réduire les erreurs ni les faire revenir.
Fragtium transforme chaque table en expérience connectée :
menu visuel, traductions, commandes, paiements, avis, fidélisation et données.
Client, salle, cuisine et gérant. Tous sur la même plateforme.
Fragtium Resto.
Chaque table devient ventes, données et clients fidèles.
Commencez gratuitement.`,
};
