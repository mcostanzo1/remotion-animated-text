import type { RestoHeroLocaleBundle } from "../resto-hero-copy-types";
import { MENU_DISHES_EN } from "./menu-dishes";

export const RESTO_HERO_LOCALE_EN: RestoHeroLocaleBundle = {
  copy: {
    hook: {
      line1: "You already have a QR code.",
      line2: "But… is it selling for your restaurant?",
    },
    problemsTitle: "Does this sound familiar?",
    problems: [
      "Time to update the prices again.",
      "What did table 4 order?",
      "I asked for the bill 20 minutes ago.",
      "What's our average check?",
      "Too many tools. Not enough clarity.",
      "Dining room, kitchen and guests disconnected.",
    ],
    transform: {
      line1: "A PDF informs.",
      line2: "Fragtium connects.",
      features: ["Videos", "Translations", "Orders", "Payments", "Loyalty", "Data"],
    },
    customer: {
      headline: "Make your dishes look as good as they taste.",
      sub: "Visual menu. In their language. Ready to order.",
      chips: ["Visual menu", "Table-side ordering", "Traceable payments"],
    },
    operations: {
      headline: "Guest, floor, kitchen and owner.",
      sub: "Everyone on the same platform.",
      steps: ["Table 4", "Order received", "In the kitchen", "Ready", "Paid"],
    },
    data: {
      headline: "Know your guests better.",
      sub: "Every experience builds data and loyalty.",
      phases: [
        "They arrive at the restaurant",
        "They scan the QR code",
        "Videos, likes, photos, orders and payments",
        "They subscribe for a discount",
        "Automatic thank-you email",
        "They come back and spend",
      ],
    },
    journey: {
      allGeneratesData: "Everything generates data!",
      subscribeDiscount: "−10% when they subscribe",
      thankYouEmail: "Automatic thank-you email",
      returnsAndSpends: "Comes back and spends",
    },
    close: {
      brand: "Fragtium Resto",
      tagline: "Turn every table into sales, data and guests who return.",
      opportunity: "Turn every table into an opportunity.",
      cta: "Try for free",
      url: "fragtium.com",
    },
    restaurant: "Bistro Nova",
    menuLocale: "EN",
    menu: {
      orderFavorite: "Order · ♥ Favorite",
      viewDish: "View dish",
      dishes: MENU_DISHES_EN,
    },
  },
  voiceoverScript: `You already have a QR code. But… is it selling for your restaurant?
A PDF can show your menu, but it won't help you understand guests, cut mistakes or bring them back.
Fragtium turns every table into a connected experience:
visual menu, translations, orders, payments, feedback, loyalty and data.
Guest, floor, kitchen and owner. All on one platform.
Fragtium Resto.
Turn every table into sales, data and guests who return.
Start free.`,
};
