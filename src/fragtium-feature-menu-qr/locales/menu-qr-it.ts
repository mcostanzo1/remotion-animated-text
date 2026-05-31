import type { HorizontalCopy } from "../../fragtium-ad-horizontal/horizontal-i18n";
import { buildMenuQrSubtitleCues } from "../menu-qr-timeline";
import type { MenuQrLocaleBundle } from "../menu-qr-locale-types";

const subtitlesIt = [
  "Scansiona il codice: il menu interattivo si apre all’istante.",
  "Menu QR intelligente: foto, video e traduzione automatica.",
  "Senza app: accesso diretto e menu sempre aggiornato.",
  "Un QR per locale, pronto da stampare e usare sui tavoli.",
  "Categorie e prodotti illimitati sul menu digitale.",
  "Traduzione automatica in quattro lingue: ES, EN, FR e IT.",
  "Foto, video, prezzi e descrizioni per ogni piatto.",
  "Filtri per allergeni e preferenze alimentari.",
  "Aggiornamento in tempo reale di prodotti, prezzi e promozioni.",
  "Personalizzazione del brand: logo, colori e stile.",
  "Inizia ora: crea il tuo account gratuito in meno di un minuto.",
] as const;

const copy: HorizontalCopy = {
  subtitles: buildMenuQrSubtitleCues(subtitlesIt),
  voiceoverScript: `Scansiona il codice. Il tuo menu si apre in un attimo.

Il menu QR digitale è il cuore dell’esperienza al tavolo: una carta interattiva in stile feed con foto e video, in cui il cliente esplora i piatti e procede con l’ordine nello stesso flusso.

Non serve scaricare alcuna app. C’è un codice QR unico per locale, pronto da stampare e usare al tavolo.

Puoi offrire categorie e prodotti illimitati, con foto, video, prezzi e descrizioni per ogni piatto.

I contenuti si adattano automaticamente alla lingua del cliente: spagnolo, inglese, francese o italiano.

Include filtri per allergeni e preferenze alimentari e puoi aggiornare prodotti, prezzi e disponibilità in tempo reale senza ristampare i menu.

Personalizza con il tuo brand: logo, colori e stile. Il sistema integra anche un flusso di recensioni per gestire il feedback.

Foto, video, ordini senza attriti, recensioni e fidelizzazione lavorano insieme per migliorare l’esperienza e far crescere i ricavi in modo costante.

Un QR sostituisce centinaia di menu cartacei all’anno: meno carta, aggiornamenti immediati.

Inizia gratis in meno di un minuto. Comincia ora.`,
  hook: {
    ai: "SENZA APP",
    words: ["SCANSIONA", "ESPLORA", "ORDINA"],
    tagline:
      "Menu QR interattivo con foto, video e traduzione automatica. Accesso senza app e menu sempre aggiornato.",
  },
  product: {
    shots: [
      {
        eyebrow: "Pannello",
        title: "Menu QR intelligente",
        body: "Menu QR interattivo con foto, video e traduzione automatica per migliorare l’esperienza e facilitare l’ordine.",
      },
      {
        eyebrow: "Carta",
        title: "Piatti con immagine e video",
        body: "Foto, video, prezzi e descrizioni per piatto. Categorie e prodotti illimitati.",
      },
      {
        eyebrow: "Ospite",
        title: "Scelte più rapide e chiare",
        body: "Menu interattivo in stile feed: l’ospite esplora e continua l’ordine nello stesso flusso.",
      },
    ],
  },
  features: {
    shots: [
      {
        kicker: "Lingue",
        title: "Quattro lingue automatiche",
        body: "Traduzione automatica in spagnolo, inglese, francese e italiano, senza scaricare app.",
      },
      {
        kicker: "Sicurezza alimentare",
        title: "Filtri per allergeni e dieta",
        body: "Filtri per allergeni e preferenze alimentari perché ogni ospite scelga con sicurezza.",
      },
      {
        kicker: "Il tuo brand",
        title: "Personalizzazione completa",
        body: "Personalizzazione con il tuo brand: logo, colori e stile. Copertina con immagine o video del locale.",
      },
    ],
  },
  proof: {
    headline: "Il menu QR, nucleo dell’esperienza al tavolo",
    subline:
      "Foto, video, ordini senza attriti, recensioni e fidelizzazione lavorano insieme per migliorare l’esperienza e far crescere i ricavi in modo costante.",
    stats: [
      {
        label: "Traduzione automatica in quattro lingue (ES, EN, FR, IT)",
        value: "4",
        accent: "mint",
      },
      {
        label: "Aggiornamento in tempo reale di prodotti, prezzi e promozioni",
        value: "⟲",
        accent: "gold",
      },
      {
        label: "Menu accessibile senza scaricare applicazioni",
        value: "✓",
        accent: "mint",
      },
    ],
  },
  cta: {
    kicker: "Passo successivo",
    headline: "Menu QR intelligente",
    body: "Nuovo su Fragtium? Inizia gratis in meno di 1 minuto.",
    button: "Inizia ora",
    url: "",
  },
};

export const MENU_QR_LOCALE_IT: MenuQrLocaleBundle = {
  copy,
  narratives: {
    practiceCardTitle: "Cosa succede in pratica",
    overlayFeatureTagline: "Menu QR",
    hookHighlights: [
      {
        emoji: "📲",
        title: "Scansiona il QR del tavolo",
        detail: "Un codice per locale: lo stampi e lo riutilizzi su tutti i tavoli.",
      },
      {
        emoji: "🍽️",
        title: "Apri una carta in stile feed",
        detail: "Vedi piatti con foto e video, prezzi e descrizioni nella propria lingua.",
      },
      {
        emoji: "✅",
        title: "Resta nello stesso percorso",
        detail: "Esplora, aggiungi al carrello e prosegui l’ordine senza saltare a schermate strane.",
      },
    ],
    productHighlights: [
      [
        {
          emoji: "🖥️",
          title: "Demo visibile sul tuo sito",
          detail:
            "La pagina del menu QR mostra la carta in un mock-up da laptop: vetrina di ciò che l’ospite vedrà dopo la scansione.",
        },
        {
          emoji: "🌍",
          title: "Video che segue la lingua del visitatore",
          detail:
            "Il player cambia con la lingua del browser (spagnolo, inglese, francese o italiano), come il testo della landing.",
        },
        {
          emoji: "📋",
          title: "Testo e elenco «cosa include» accanto",
          detail:
            "Lead, descrizione estesa e punti elenco su categorie illimitate, allergeni, quattro lingue, brand e aggiornamenti live.",
        },
      ],
      [
        {
          emoji: "📱",
          title: "Menu in stile feed",
          detail:
            "Piatti in scroll verticale con immagine o video, prezzo e descrizione: l’ospite scorre l’offerta come su un social.",
        },
        {
          emoji: "📂",
          title: "Catalogo senza tetto artificiale",
          detail:
            "Organizzi categorie e prodotti senza limite per coprire tutta la carta, dagli antipasti ai dolci.",
        },
        {
          emoji: "🎨",
          title: "Coerente con il tuo brand",
          detail:
            "Logo, colori e stile accompagnano la navigazione così che sia parte del tuo locale digitale, non un template generico.",
        },
      ],
      [
        {
          emoji: "🛒",
          title: "Dallo sguardo al carrello",
          detail:
            "L’ospite esplora, capisce il piatto con foto o video e aggiunge all’ordine senza altre app o siti strani.",
        },
        {
          emoji: "💬",
          title: "Meno avanti e indietro con la sala",
          detail:
            "Prezzi e allergeni a schermo riducono i dubbi prima di chiamare il cameriere.",
        },
        {
          emoji: "🔲",
          title: "Un QR per tutti i tavoli",
          detail:
            "Un solo codice per locale: stampi e riutilizzi; modifiche a carta o prezzo si vedono al refresh.",
        },
      ],
    ],
    featuresHighlights: [
      [
        {
          emoji: "🗣️",
          title: "Quattro lingue senza app",
          detail:
            "Spagnolo, inglese, francese e italiano: l’ospite legge il menu nella lingua del browser, senza installazioni.",
        },
        {
          emoji: "🤝",
          title: "Stessa base, tavoli diversi",
          detail:
            "Turisti e locali condividono il QR: ciascuno vede testi adattati mentre tu mantieni un solo catalogo nel pannello.",
        },
        {
          emoji: "🔗",
          title: "Allineato al resto del sito",
          detail:
            "La landing della funzione e il menu pubblico parlano la stessa lingua che scegli per promuovere il prodotto.",
        },
      ],
      [
        {
          emoji: "🥗",
          title: "Filtri per allergeni e dieta",
          detail:
            "Il cliente restringe la carta a ciò che può mangiare: meno sorprese e ordini più sicuri.",
        },
        {
          emoji: "⏱️",
          title: "Informazioni prima di chiamare la sala",
          detail:
            "Ingredienti e avvertenze a schermo alleggeriscono il team nei momenti di punta.",
        },
        {
          emoji: "⚡",
          title: "Si aggiorna con il tuo catalogo",
          detail:
            "Se modifichi un piatto o le info dietetiche nel pannello, il menu digitale riflette il cambio subito.",
        },
      ],
      [
        {
          emoji: "✨",
          title: "Il tuo look & feel",
          detail:
            "Logo, colori e stile aziendale avvolgono la carta così che richiami il sito e la sala.",
        },
        {
          emoji: "🎬",
          title: "Copertina con immagine o video",
          detail:
            "Apri con una foto o una clip del locale o del piatto forte: prima impressione controllata.",
        },
        {
          emoji: "⭐",
          title: "Integrato con ordini e reputazione",
          detail:
            "Il percorso si collega all’ecosistema Fragtium: ordini, prenotazioni e recensioni senza spezzare l’esperienza.",
        },
      ],
    ],
  },
};
