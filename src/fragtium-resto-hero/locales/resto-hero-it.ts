import type { RestoHeroLocaleBundle } from "../resto-hero-copy-types";
import { MENU_DISHES_IT } from "./menu-dishes";

export const RESTO_HERO_LOCALE_IT: RestoHeroLocaleBundle = {
  copy: {
    hook: {
      line1: "Hai già un QR code.",
      line2: "Ma… sta vendendo per il tuo ristorante?",
    },
    problemsTitle: "Ti suona familiare?",
    problems: [
      "Di nuovo bisogna cambiare i prezzi.",
      "Cosa ha ordinato il tavolo 4?",
      "Ho chiesto il conto 20 minuti fa.",
      "Qual è il nostro scontrino medio?",
      "Troppi strumenti. Poca chiarezza.",
      "Sala, cucina e cliente disconnessi.",
    ],
    transform: {
      line1: "Un PDF informa.",
      line2: "Fragtium connette.",
      features: ["Video", "Traduzioni", "Ordini", "Pagamenti", "Fidelizzazione", "Dati"],
    },
    customer: {
      headline: "Fai sembrare i piatti buoni quanto lo sono.",
      sub: "Menu visivo. Nella loro lingua. Pronto per ordinare.",
      chips: ["Menu visivo", "Ordini dal tavolo", "Pagamenti tracciabili"],
    },
    operations: {
      headline: "Cliente, sala, cucina e titolare.",
      sub: "Tutti sulla stessa piattaforma.",
      steps: ["Tavolo 4", "Ordine ricevuto", "In cucina", "Pronto", "Pagato"],
    },
    data: {
      headline: "Conosci meglio i tuoi clienti.",
      sub: "Ogni esperienza genera dati e fedeltà.",
      phases: [
        "Arrivano al ristorante",
        "Scansionano il QR code",
        "Video, like, foto, ordini e pagamenti",
        "Si iscrivono per uno sconto",
        "Email di ringraziamento automatica",
        "Tornano e spendono",
      ],
    },
    journey: {
      allGeneratesData: "Tutto genera dati!",
      subscribeDiscount: "−10% all'iscrizione",
      thankYouEmail: "Email di ringraziamento automatica",
      returnsAndSpends: "Torna e spende",
    },
    close: {
      brand: "Fragtium Resto",
      tagline: "Ogni tavolo diventa vendite, dati e clienti che tornano.",
      opportunity: "Ogni tavolo diventa un'opportunità.",
      cta: "Prova gratis",
      url: "fragtium.com",
    },
    restaurant: "Bistro Nova",
    menuLocale: "IT",
    menu: {
      orderFavorite: "Ordina · ♥ Preferito",
      viewDish: "Vedi piatto",
      dishes: MENU_DISHES_IT,
    },
  },
  voiceoverScript: `Hai già un QR code. Ma… sta vendendo per il tuo ristorante?
Un PDF può mostrare il menu, ma non ti aiuta a capire i clienti, ridurre errori o farli tornare.
Fragtium trasforma ogni tavolo in un'esperienza connessa:
menu visivo, traduzioni, ordini, pagamenti, feedback, fedeltà e dati.
Cliente, sala, cucina e titolare. Tutti sulla stessa piattaforma.
Fragtium Resto.
Ogni tavolo diventa vendite, dati e clienti che tornano.
Inizia gratis.`,
};
