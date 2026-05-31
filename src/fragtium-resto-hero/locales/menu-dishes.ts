import type { MenuDish } from "../resto-hero-copy-types";

const EMOJIS = [
  "🥗",
  "🦐",
  "🍝",
  "🍚",
  "🥐",
  "🥑",
  "☕",
  "☕",
  "🍸",
  "🍹",
  "🫒",
  "🍷",
  "🍋",
  "🍰",
] as const;

const withEmojis = (dishes: Omit<MenuDish, "emoji">[]): MenuDish[] =>
  dishes.map((d, i) => ({ ...d, emoji: EMOJIS[i] }));

export const MENU_DISHES_ES = withEmojis([
  { name: "Burrata mediterránea", tag: "Tapas" },
  { name: "Gambas al ajillo", tag: "Tapas" },
  { name: "Pasta al limone", tag: "Pasta" },
  { name: "Risotto del día", tag: "Pasta" },
  { name: "Brunch Nova", tag: "Brunch" },
  { name: "Tostada aguacate", tag: "Brunch" },
  { name: "Café cortado", tag: "Café" },
  { name: "Flat white", tag: "Café" },
  { name: "Cóctel Nova", tag: "Bar" },
  { name: "Spritz mediterráneo", tag: "Bar" },
  { name: "Gin & tónica", tag: "Bar" },
  { name: "Vino tinto copa", tag: "Vinos" },
  { name: "Limonada casera", tag: "Refrescos" },
  { name: "Tiramisù", tag: "Postres" },
]);

export const MENU_DISHES_EN = withEmojis([
  { name: "Mediterranean burrata", tag: "Tapas" },
  { name: "Garlic prawns", tag: "Tapas" },
  { name: "Lemon pasta", tag: "Pasta" },
  { name: "Risotto of the day", tag: "Pasta" },
  { name: "Nova brunch", tag: "Brunch" },
  { name: "Avocado toast", tag: "Brunch" },
  { name: "Cortado", tag: "Coffee" },
  { name: "Flat white", tag: "Coffee" },
  { name: "Nova cocktail", tag: "Bar" },
  { name: "Mediterranean spritz", tag: "Bar" },
  { name: "Gin & tonic", tag: "Bar" },
  { name: "Red wine glass", tag: "Wines" },
  { name: "Homemade lemonade", tag: "Soft drinks" },
  { name: "Tiramisu", tag: "Desserts" },
]);

export const MENU_DISHES_FR = withEmojis([
  { name: "Burrata méditerranéenne", tag: "Tapas" },
  { name: "Crevettes à l'ail", tag: "Tapas" },
  { name: "Pâtes au citron", tag: "Pâtes" },
  { name: "Risotto du jour", tag: "Pâtes" },
  { name: "Brunch Nova", tag: "Brunch" },
  { name: "Toast avocat", tag: "Brunch" },
  { name: "Café noisette", tag: "Café" },
  { name: "Flat white", tag: "Café" },
  { name: "Cocktail Nova", tag: "Bar" },
  { name: "Spritz méditerranéen", tag: "Bar" },
  { name: "Gin tonic", tag: "Bar" },
  { name: "Verre de rouge", tag: "Vins" },
  { name: "Limonade maison", tag: "Boissons" },
  { name: "Tiramisu", tag: "Desserts" },
]);

export const MENU_DISHES_IT = withEmojis([
  { name: "Burrata mediterranea", tag: "Tapas" },
  { name: "Gamberi all'aglio", tag: "Tapas" },
  { name: "Pasta al limone", tag: "Pasta" },
  { name: "Risotto del giorno", tag: "Pasta" },
  { name: "Brunch Nova", tag: "Brunch" },
  { name: "Toast avocado", tag: "Brunch" },
  { name: "Caffè macchiato", tag: "Caffè" },
  { name: "Flat white", tag: "Caffè" },
  { name: "Cocktail Nova", tag: "Bar" },
  { name: "Spritz mediterraneo", tag: "Bar" },
  { name: "Gin tonic", tag: "Bar" },
  { name: "Calice di rosso", tag: "Vini" },
  { name: "Limonata fatta in casa", tag: "Bevande" },
  { name: "Tiramisù", tag: "Dolci" },
]);
