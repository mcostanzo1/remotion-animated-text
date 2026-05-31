import type { SubtitleCueLine } from "../fragtium-ad/components/Subtitles";

export type HorizontalLocale = "es" | "en" | "it" | "fr";

export type HorizontalCopy = {
  subtitles: SubtitleCueLine[];
  voiceoverScript: string;
  hook: {
    ai: string;
    words: readonly [string, string, string];
    tagline: string;
  };
  product: {
    shots: readonly { eyebrow: string; title: string; body: string }[];
  };
  features: {
    shots: readonly { kicker: string; title: string; body: string }[];
  };
  proof: {
    headline: string;
    subline: string;
    stats: readonly { label: string; value: string; accent: "mint" | "gold" }[];
  };
  cta: {
    kicker: string;
    headline: string;
    body: string;
    button: string;
    url: string;
  };
};

/** Segmentos de subtítulos compartidos por anuncios horizontales genéricos (~40 s @ 30 fps). El vídeo menú QR usa `buildMenuQrSubtitleCues` en `menu-qr-timeline.ts`. */
export const HORIZONTAL_SUBTITLE_FRAMES = [
  { from: 0, durationInFrames: 60 },
  { from: 60, durationInFrames: 90 },
  { from: 150, durationInFrames: 90 },
  { from: 240, durationInFrames: 105 },
  { from: 345, durationInFrames: 105 },
  { from: 450, durationInFrames: 120 },
  { from: 570, durationInFrames: 135 },
  { from: 705, durationInFrames: 120 },
  { from: 825, durationInFrames: 120 },
  { from: 945, durationInFrames: 120 },
  { from: 1065, durationInFrames: 135 },
] as const;

export function buildHorizontalSubtitleCues(
  texts: readonly string[],
): SubtitleCueLine[] {
  return HORIZONTAL_SUBTITLE_FRAMES.map((f, i) => ({
    from: f.from,
    durationInFrames: f.durationInFrames,
    text: texts[i] ?? "",
  }));
}

function cues(texts: readonly string[]): SubtitleCueLine[] {
  return buildHorizontalSubtitleCues(texts);
}

const subtitlesEs = [
  "Escanean. Ven. Piden.",
  "Fragtium: la plataforma todo en uno para restaurantes que quieren crecer.",
  "Menús QR con fotos y vídeo. Reservas, pedidos y cobros juntos.",
  "Un solo panel: sin encajar cinco herramientas distintas.",
  "Tu carta se traduce automáticamente a cuatro idiomas.",
  "La IA analiza el comportamiento y activa campañas que fidelizan.",
  "Hasta un 22 % más de clientes recurrentes, según equipos que ya usan Fragtium.",
  "−35 % de tiempo en tareas operativas y ticket medio más alto.",
  "Pagos con Stripe, RGPD y tu marca en cada interacción.",
  "Empieza gratis en menos de un minuto. Sin permanencia.",
  "Fragtium. Atrae. Vende. Haz que vuelvan.",
] as const;

const subtitlesEn = [
  "They scan. They see. They order.",
  "Fragtium: the all-in-one platform for restaurants ready to grow.",
  "QR menus with photo and video. Bookings, orders and payments together.",
  "One dashboard—no more juggling five different tools.",
  "Your menu translates automatically into four languages.",
  "AI reads behaviour and runs campaigns that build loyalty.",
  "Up to 22% more returning guests, from teams already on Fragtium.",
  "35% less time on ops work—and a higher average check.",
  "Stripe payments, GDPR-aware, your brand on every touchpoint.",
  "Start free in under a minute. No lock-in.",
  "Fragtium. Attract. Sell. Bring them back.",
] as const;

const subtitlesIt = [
  "Scansionano. Vedono. Ordinano.",
  "Fragtium: la piattaforma tutto-in-uno per ristoranti che vogliono crescere.",
  "Menu QR con foto e video. Prenotazioni, ordini e pagamenti insieme.",
  "Un solo pannello: niente più incastrare cinque strumenti diversi.",
  "Il menu si traduce automaticamente in quattro lingue.",
  "L’IA legge i comportamenti e attiva campagne che fidelizzano.",
  "Fino al +22% di ospiti che tornano, dai team che usano già Fragtium.",
  "−35% di tempo sulle attività operative e conto medio più alto.",
  "Pagamenti Stripe, GDPR e il tuo brand su ogni interazione.",
  "Inizia gratis in meno di un minuto. Senza vincoli.",
  "Fragtium. Attira. Vendi. Falli tornare.",
] as const;

const subtitlesFr = [
  "Ils scannent. Ils voient. Ils commandent.",
  "Fragtium : la plateforme tout-en-un pour les restaurants qui veulent grandir.",
  "Menus QR avec photo et vidéo. Réservations, commandes et paiements réunis.",
  "Un seul tableau de bord : fini de jongler avec cinq outils différents.",
  "Votre carte se traduit automatiquement en quatre langues.",
  "L’IA analyse le comportement et lance des campagnes qui fidélisent.",
  "Jusqu’à +22 % de clients qui reviennent, selon les équipes sur Fragtium.",
  "−35 % de temps sur les tâches opérationnelles et addition moyenne plus élevée.",
  "Paiements Stripe, RGPD et votre marque à chaque interaction.",
  "Commencez gratuitement en moins d’une minute. Sans engagement.",
  "Fragtium. Attirez. Vendez. Faites revenir vos clients.",
] as const;

export const HORIZONTAL_I18N: Record<HorizontalLocale, HorizontalCopy> = {
  es: {
    subtitles: cues(subtitlesEs),
    voiceoverScript: `Escanean. Ven. Piden.

Fragtium es la plataforma todo en uno para restaurantes y negocios de hostelería que quieren crecer.

Menús QR con fotos y vídeo. Reservas, pedidos y cobros en un solo lugar.

Un solo panel: olvídate de encajar cinco herramientas distintas.

Tu carta se traduce automáticamente a cuatro idiomas.

La IA analiza el comportamiento y lanza campañas que traen de vuelta a tus clientes.

Equipos que reportan hasta un veintidós por ciento más de clientes recurrentes.

Treinta y cinco por ciento menos tiempo en tareas operativas, y tickets más altos.

Pagos con Stripe. Cumplimiento RGPD. Tu marca en cada interacción.

Empieza gratis en menos de un minuto, sin permanencia. Escala cuando quieras.

Fragtium. Atrae. Vende. Haz que vuelvan.`,
    hook: {
      ai: "Con IA",
      words: ["ESCANEAN", "VEN", "PIDEN"],
      tagline:
        "La plataforma todo en uno para que tu negocio de hostelería crezca.",
    },
    product: {
      shots: [
        {
          eyebrow: "Producto",
          title: "Todo visible desde el panel",
          body: "Vista general del negocio: claridad al instante para sala y administración.",
        },
        {
          eyebrow: "Carta",
          title: "Platos que se venden solos",
          body: "Fotos, vídeo y categorías para que cada mesa decida más rápido.",
        },
        {
          eyebrow: "Clientes",
          title: "Datos accionables, sin hojas de cálculo",
          body: "Origen, idioma y estado: todo en una tabla clara.",
        },
      ],
    },
    features: {
      shots: [
        {
          kicker: "Operación",
          title: "Reservas en tiempo real",
          body: "Huecos, depósitos anti no-show y sala y cocina siempre alineadas.",
        },
        {
          kicker: "Reputación",
          title: "Reseñas bajo control",
          body: "Gestiona la experiencia y convierte feedback en clientes que vuelven.",
        },
        {
          kicker: "Cobros",
          title: "Pagos integrados",
          body: "Varios métodos y cupones en el mismo flujo—menos fricción en la cuenta.",
        },
      ],
    },
    proof: {
      headline: "Resultados desde el primer día",
      subline:
        "Cuando el cliente entiende mejor, compra más. Cuando automatizas, escalas sin ruido.",
      stats: [
        { label: "Clientes que vuelven con más frecuencia", value: "+22%", accent: "mint" },
        { label: "Menos tiempo en tareas operativas", value: "−35%", accent: "gold" },
        { label: "Ticket medio por comensal", value: "+17%", accent: "mint" },
      ],
    },
    cta: {
      kicker: "Empieza ya",
      headline: "Haz crecer tu restaurante con Fragtium",
      body: "Crea tu cuenta gratis en menos de un minuto: sin hardware extra ni apps para el cliente.",
      button: "Empezar gratis",
      url: "testing.fragtium.com",
    },
  },
  en: {
    subtitles: cues(subtitlesEn),
    voiceoverScript: `They scan. They see. They order.

Fragtium is the all-in-one platform for restaurants and food businesses that want to grow.

QR menus with photo and video. Bookings, orders and payments in one place.

One dashboard—stop duct-taping five different tools.

Your menu translates automatically into four languages.

AI reads behaviour and launches campaigns that bring guests back.

Teams report up to twenty-two percent more returning guests.

Thirty-five percent less time on operational work—and a stronger average check.

Stripe payments. GDPR-aware. Your brand on every interaction.

Start free in under a minute. No lock-in. Scale when you are ready.

Fragtium. Attract. Sell. Bring them back.`,
    hook: {
      ai: "AI-powered",
      words: ["SCAN", "SEE", "ORDER"],
      tagline: "The all-in-one platform so your hospitality business can grow.",
    },
    product: {
      shots: [
        {
          eyebrow: "Product",
          title: "Everything visible from one dashboard",
          body: "A clear snapshot of the business—for the floor and admin, instantly.",
        },
        {
          eyebrow: "Menu",
          title: "Dishes that sell themselves",
          body: "Photo, video and categories so every table decides faster.",
        },
        {
          eyebrow: "Guests",
          title: "Actionable data—no spreadsheets",
          body: "Source, language and status: all in one clean table.",
        },
      ],
    },
    features: {
      shots: [
        {
          kicker: "Operations",
          title: "Live reservations",
          body: "Slots, no-show deposits, dining room and kitchen always in sync.",
        },
        {
          kicker: "Reputation",
          title: "Reviews under control",
          body: "Shape the experience and turn feedback into repeat visits.",
        },
        {
          kicker: "Payments",
          title: "Built-in checkout",
          body: "Multiple methods and coupons in one flow—less friction at the bill.",
        },
      ],
    },
    proof: {
      headline: "Results from day one",
      subline:
        "When guests understand faster, they spend more. When you automate, you scale quietly.",
      stats: [
        { label: "Guests who return more often", value: "+22%", accent: "mint" },
        { label: "Less time on operational tasks", value: "−35%", accent: "gold" },
        { label: "Higher average check per guest", value: "+17%", accent: "mint" },
      ],
    },
    cta: {
      kicker: "Get started",
      headline: "Grow your restaurant with Fragtium",
      body: "Create your free account in under a minute—no extra hardware and no guest app required.",
      button: "Start free",
      url: "testing.fragtium.com",
    },
  },
  it: {
    subtitles: cues(subtitlesIt),
    voiceoverScript: `Scansionano. Vedono. Ordinano.

Fragtium è la piattaforma tutto-in-uno per ristoranti e attività di ristorazione che vogliono crescere.

Menu QR con foto e video. Prenotazioni, ordini e pagamenti in un unico posto.

Un solo pannello: niente più incastrare cinque strumenti diversi.

Il tuo menu si traduce automaticamente in quattro lingue.

L’intelligenza artificiale analizza i comportamenti e lancia campagne che fanno tornare gli ospiti.

I team segnalano fino al ventidue per cento in più di ospiti ricorrenti.

Trentacinque per cento in meno di tempo sulle attività operative e conto medio più alto.

Pagamenti Stripe. Conformità GDPR. Il tuo brand su ogni interazione.

Inizia gratis in meno di un minuto, senza vincoli. Scala quando vuoi.

Fragtium. Attira. Vendi. Falli tornare.`,
    hook: {
      ai: "Con IA",
      words: ["SCANSIONANO", "VEDONO", "ORDINANO"],
      tagline:
        "La piattaforma tutto-in-uno per far crescere la tua attività di ristorazione.",
    },
    product: {
      shots: [
        {
          eyebrow: "Prodotto",
          title: "Tutto visibile dal pannello",
          body: "Panoramica chiara del locale—instantanea per sala e amministrazione.",
        },
        {
          eyebrow: "Menu",
          title: "Piatti che si vendono da soli",
          body: "Foto, video e categorie perché ogni tavolo decida più in fretta.",
        },
        {
          eyebrow: "Clienti",
          title: "Dati operativi, senza fogli di calcolo",
          body: "Origine, lingua e stato: tutto in una tabella ordinata.",
        },
      ],
    },
    features: {
      shots: [
        {
          kicker: "Operazioni",
          title: "Prenotazioni in tempo reale",
          body: "Slot, caparre anti no-show, sala e cucina sempre allineate.",
        },
        {
          kicker: "Reputazione",
          title: "Recensioni sotto controllo",
          body: "Gestisci l’esperienza e trasforma il feedback in clienti che tornano.",
        },
        {
          kicker: "Incassi",
          title: "Pagamenti integrati",
          body: "Metodi multipli e coupon nello stesso flusso—meno attrito al conto.",
        },
      ],
    },
    proof: {
      headline: "Risultati fin dal primo giorno",
      subline:
        "Quando l’ospite capisce prima, spende di più. Quando automatizzi, cresci senza rumore.",
      stats: [
        { label: "Ospiti che tornano più spesso", value: "+22%", accent: "mint" },
        { label: "Meno tempo sulle attività operative", value: "−35%", accent: "gold" },
        { label: "Conto medio per coperto più alto", value: "+17%", accent: "mint" },
      ],
    },
    cta: {
      kicker: "Inizia ora",
      headline: "Fai crescere il tuo ristorante con Fragtium",
      body: "Crea il tuo account gratuito in meno di un minuto: niente hardware extra né app per l’ospite.",
      button: "Inizia gratis",
      url: "testing.fragtium.com",
    },
  },
  fr: {
    subtitles: cues(subtitlesFr),
    voiceoverScript: `Ils scannent. Ils voient. Ils commandent.

Fragtium est la plateforme tout-en-un pour les restaurants et métiers de bouche qui veulent grandir.

Menus QR avec photo et vidéo. Réservations, commandes et paiements au même endroit.

Un seul tableau de bord : fini de bricoler cinq outils différents.

Votre carte se traduit automatiquement en quatre langues.

L’IA analyse les comportements et lance des campagnes qui ramènent les clients.

Les équipes constatent jusqu’à vingt-deux pour cent de clients qui reviennent plus souvent.

Trente-cinq pour cent de temps en moins sur les tâches opérationnelles—et une addition moyenne plus élevée.

Paiements Stripe. Conformité RGPD. Votre marque sur chaque interaction.

Commencez gratuitement en moins d’une minute, sans engagement. Évoluez quand vous le souhaitez.

Fragtium. Attirez. Vendez. Faites revenir vos clients.`,
    hook: {
      ai: "Avec IA",
      words: ["SCANNENT", "VOIENT", "COMMANDENT"],
      tagline:
        "La plateforme tout-en-un pour faire grandir votre activité de restauration.",
    },
    product: {
      shots: [
        {
          eyebrow: "Produit",
          title: "Tout visible depuis le tableau de bord",
          body: "Vue d’ensemble du lieu—clairvoyance immédiate pour la salle et l’administration.",
        },
        {
          eyebrow: "Carte",
          title: "Des plats qui se vendent tout seuls",
          body: "Photo, vidéo et catégories pour que chaque table décide plus vite.",
        },
        {
          eyebrow: "Clients",
          title: "Des données actionnables, sans tableurs",
          body: "Origine, langue et statut : le tout dans un tableau clair.",
        },
      ],
    },
    features: {
      shots: [
        {
          kicker: "Exploitation",
          title: "Réservations en temps réel",
          body: "Créneaux, acomptes anti no-show, salle et cuisine toujours alignées.",
        },
        {
          kicker: "Réputation",
          title: "Avis sous contrôle",
          body: "Pilotez l’expérience et transformez les retours en clients fidèles.",
        },
        {
          kicker: "Encaissement",
          title: "Paiements intégrés",
          body: "Plusieurs moyens et bons dans le même flux—moins de friction à l’addition.",
        },
      ],
    },
    proof: {
      headline: "Des résultats dès le premier jour",
      subline:
        "Quand le client comprend plus vite, il dépense plus. Quand vous automatisez, vous scalez sans bruit.",
      stats: [
        { label: "Clients qui reviennent plus souvent", value: "+22%", accent: "mint" },
        { label: "Moins de temps sur les tâches opérationnelles", value: "−35%", accent: "gold" },
        { label: "Addition moyenne par convive plus élevée", value: "+17%", accent: "mint" },
      ],
    },
    cta: {
      kicker: "Commencez",
      headline: "Développez votre restaurant avec Fragtium",
      body: "Créez votre compte gratuit en moins d’une minute : pas de matériel supplémentaire ni d’appli pour le client.",
      button: "Commencer gratuitement",
      url: "testing.fragtium.com",
    },
  },
};