import type { HorizontalCopy } from "../../fragtium-ad-horizontal/horizontal-i18n";
import { buildMenuQrSubtitleCues } from "../menu-qr-timeline";
import type { MenuQrLocaleBundle } from "../menu-qr-locale-types";

const subtitlesFr = [
  "Scannez le code : la carte interactive s’ouvre aussitôt.",
  "Menu QR intelligent : photos, vidéos et traduction automatique.",
  "Sans application : accès direct et carte toujours à jour.",
  "Un QR par établissement, prêt à imprimer et à poser sur les tables.",
  "Catégories et produits illimités sur la carte numérique.",
  "Traduction automatique en quatre langues : ES, EN, FR et IT.",
  "Photos, vidéos, prix et descriptions pour chaque plat.",
  "Filtres allergènes et préférences alimentaires.",
  "Mise à jour en temps réel des produits, prix et promotions.",
  "Personnalisation de votre marque : logo, couleurs et style.",
  "Commencez maintenant : créez votre compte gratuit en moins d’une minute.",
] as const;

const copy: HorizontalCopy = {
  subtitles: buildMenuQrSubtitleCues(subtitlesFr),
  voiceoverScript: `Scannez le code. Votre carte s’ouvre instantanément.

Le menu QR numérique est au cœur de l’expérience à table : une carte interactive façon fil d’actualité avec photos et vidéos, où le client parcourt les plats et enchaîne la commande dans le même parcours.

Aucune application à télécharger. Un code QR unique par établissement, prêt à imprimer et à utiliser sur la table.

Vous proposez des catégories et des produits illimités, avec photos, vidéos, prix et descriptions par plat.

Le contenu s’adapte automatiquement à la langue du client : espagnol, anglais, français ou italien.

Des filtres allergènes et diététiques sont inclus, et vous pouvez mettre à jour produits, prix et disponibilité en temps réel sans réimprimer les menus.

Personnalisez avec votre marque : logo, couleurs et style. Le système intègre aussi un parcours d’avis pour gérer le retour des clients.

Photos, vidéos, commande fluide, avis et fidélisation travaillent ensemble pour améliorer l’expérience et faire croître le chiffre d’affaires durablement.

Un QR remplace des centaines de menus papier chaque année : moins de papier, des mises à jour instantanées.

Commencez gratuitement en moins d’une minute. Lancez-vous dès maintenant.`,
  hook: {
    ai: "SANS APP",
    words: ["SCANNEZ", "DÉCOUVREZ", "COMMANDEZ"],
    tagline:
      "Menu QR interactif avec photos, vidéos et traduction automatique. Accès sans application et carte toujours à jour.",
  },
  product: {
    shots: [
      {
        eyebrow: "Tableau",
        title: "Menu QR intelligent",
        body: "Menu QR interactif avec photos, vidéos et traduction automatique pour enrichir l’expérience et faciliter la commande.",
      },
      {
        eyebrow: "Carte",
        title: "Plats en photo et vidéo",
        body: "Photos, vidéos, prix et descriptions par plat. Catégories et produits illimités.",
      },
      {
        eyebrow: "Convive",
        title: "Des choix plus rapides et clairs",
        body: "Carte interactive façon fil : le client explore et poursuit la commande dans le même flux.",
      },
    ],
  },
  features: {
    shots: [
      {
        kicker: "Langues",
        title: "Quatre langues automatiques",
        body: "Traduction automatique en espagnol, anglais, français et italien, sans télécharger d’applications.",
      },
      {
        kicker: "Sécurité alimentaire",
        title: "Filtres allergènes et régimes",
        body: "Filtres allergènes et préférences alimentaires pour que chaque convive choisisse en toute confiance.",
      },
      {
        kicker: "Votre marque",
        title: "Personnalisation complète",
        body: "Personnalisation avec votre marque : logo, couleurs et style. Couverture avec image ou vidéo de l’établissement.",
      },
    ],
  },
  proof: {
    headline: "Le menu QR, cœur de l’expérience à table",
    subline:
      "Photos, vidéos, commande fluide, avis et fidélisation agissent ensemble pour améliorer l’expérience et faire croître vos revenus durablement.",
    stats: [
      {
        label: "Traduction automatique en quatre langues (ES, EN, FR, IT)",
        value: "4",
        accent: "mint",
      },
      {
        label: "Mise à jour en temps réel des produits, prix et promotions",
        value: "⟲",
        accent: "gold",
      },
      {
        label: "Menu accessible sans télécharger d’applications",
        value: "✓",
        accent: "mint",
      },
    ],
  },
  cta: {
    kicker: "Étape suivante",
    headline: "Menu QR intelligent",
    body: "Nouveau sur Fragtium ? Commencez gratuitement en moins d’1 minute.",
    button: "Commencer",
    url: "",
  },
};

export const MENU_QR_LOCALE_FR: MenuQrLocaleBundle = {
  copy,
  narratives: {
    practiceCardTitle: "Ce qui se passe concrètement",
    overlayFeatureTagline: "Menu QR",
    hookHighlights: [
      {
        emoji: "📲",
        title: "Scannez le QR de table",
        detail: "Un code par établissement : vous l’imprimez et le réutilisez sur toutes les tables.",
      },
      {
        emoji: "🍽️",
        title: "Ouvrez une carte façon fil",
        detail: "Voir les plats en photo et vidéo, prix et descriptions, dans sa langue.",
      },
      {
        emoji: "✅",
        title: "Restez dans le même parcours",
        detail: "Parcourez, ajoutez au panier et poursuivez la commande sans changer d’écran incongru.",
      },
    ],
    productHighlights: [
      [
        {
          emoji: "🖥️",
          title: "Démo visible sur votre site",
          detail:
            "La page du menu QR présente la carte dans un ordinateur portable : une vitrine de ce que le convive verra après scan.",
        },
        {
          emoji: "🌍",
          title: "Vidéo selon la langue du visiteur",
          detail:
            "Le lecteur suit la langue du navigateur (espagnol, anglais, français ou italien), comme le texte de la page.",
        },
        {
          emoji: "📋",
          title: "Texte et liste « ce qui est inclus » à côté",
          detail:
            "Accroche, description longue et puces détaillent catégories illimitées, allergènes, quatre langues, marque et mises à jour en direct.",
        },
      ],
      [
        {
          emoji: "📱",
          title: "Carte façon fil d’actualité",
          detail:
            "Plats en défilement vertical avec image ou vidéo, prix et description : le client parcourt l’offre comme sur un réseau social.",
        },
        {
          emoji: "📂",
          title: "Catalogue sans plafond artificiel",
          detail:
            "Organisez catégories et produits sans limite pour couvrir toute la carte, des tapas aux desserts.",
        },
        {
          emoji: "🎨",
          title: "Aligné sur votre marque",
          detail:
            "Logo, couleurs et style accompagnent la navigation pour qu’elle fasse partie de votre lieu numérique, pas un modèle générique.",
        },
      ],
      [
        {
          emoji: "🛒",
          title: "Du coup d’œil au panier",
          detail:
            "Le convive explore, comprend le plat en photo ou vidéo et ajoute à la commande sans autre application ni site étrange.",
        },
        {
          emoji: "💬",
          title: "Moins d’aller-retour avec la salle",
          detail:
            "Prix et allergènes visibles à l’écran réduisent les doutes avant d’appeler le serveur.",
        },
        {
          emoji: "🔲",
          title: "Un QR pour toutes les tables",
          detail:
            "Un seul code par établissement : imprimez et réutilisez ; les changements de carte ou de prix apparaissent au rafraîchissement.",
        },
      ],
    ],
    featuresHighlights: [
      [
        {
          emoji: "🗣️",
          title: "Quatre langues sans application",
          detail:
            "Espagnol, anglais, français et italien : le convive lit la carte dans la langue du navigateur, sans rien installer.",
        },
        {
          emoji: "🤝",
          title: "Une base, des tables différentes",
          detail:
            "Touristes et habitués partagent le QR : chacun voit des textes adaptés pendant que vous gardez un seul catalogue dans le tableau de bord.",
        },
        {
          emoji: "🔗",
          title: "Cohérent avec le reste du site",
          detail:
            "La page fonctionnalité et la carte publique parlent la même langue que celle choisie pour promouvoir le produit.",
        },
      ],
      [
        {
          emoji: "🥗",
          title: "Filtres allergènes et régime",
          detail:
            "Le client restreint la carte à ce qu’il peut manger : moins de surprises et des commandes plus sûres.",
        },
        {
          emoji: "⏱️",
          title: "Informations avant d’appeler la salle",
          detail:
            "Ingrédients et mentions visibles à l’écran soulagent l’équipe aux heures de pointe.",
        },
        {
          emoji: "⚡",
          title: "Synchronisé avec votre catalogue",
          detail:
            "Si vous modifiez un plat ou son info diététique dans le panneau, le menu numérique reflète le changement immédiatement.",
        },
      ],
      [
        {
          emoji: "✨",
          title: "Votre look & feel",
          detail:
            "Logo, couleurs et style d’entreprise enveloppent la carte pour rappeler votre site et votre salle.",
        },
        {
          emoji: "🎬",
          title: "Couverture image ou vidéo",
          detail:
            "Ouvrez avec une photo ou un clip du lieu ou de votre plat signature : une première impression maîtrisée.",
        },
        {
          emoji: "⭐",
          title: "Lié aux commandes et à la réputation",
          detail:
            "Le parcours s’inscrit dans l’écosystème Fragtium : commandes, réservations et avis sans casser l’expérience.",
        },
      ],
    ],
  },
};
