import type { HorizontalCopy } from "../../fragtium-ad-horizontal/horizontal-i18n";
import { buildMenuQrSubtitleCues } from "../menu-qr-timeline";
import type { MenuQrLocaleBundle } from "../menu-qr-locale-types";

const subtitlesEn = [
  "Scan the code: your interactive menu opens instantly.",
  "Smart QR menu: photos, videos and automatic translation.",
  "No app required: direct access and a menu that stays up to date.",
  "One QR code per venue, ready to print and place on tables.",
  "Unlimited categories and items on the digital menu.",
  "Automatic translation in four languages: ES, EN, FR and IT.",
  "Photos, videos, prices and descriptions for every dish.",
  "Filters for allergens and dietary preferences.",
  "Real-time updates to items, prices and promotions.",
  "Branding you control: logo, colours and style.",
  "Get started now: create your free account in under a minute.",
] as const;

const copy: HorizontalCopy = {
  subtitles: buildMenuQrSubtitleCues(subtitlesEn),
  voiceoverScript: `Scan the code. Your menu opens in an instant.

The digital QR menu is the core of the table experience: a feed-style interactive menu with photos and videos, where guests explore dishes and move through ordering in one flow.

No app download is required. There is a single QR code per venue, ready to print and use at the table.

You can offer unlimited categories and products, with photos, videos, prices and descriptions per dish.

Content adapts automatically to the guest’s language: Spanish, English, French or Italian.

Allergen and dietary filters are included, and you can update items, prices and availability in real time without reprinting menus.

Brand it your way: logo, colours and style. The system also includes a review flow to manage feedback.

Photos, videos, low-friction ordering, reviews and loyalty work together to improve the experience and grow revenue steadily.

One QR code replaces hundreds of printed menus each year: less paper, updates in seconds.

Start free in under a minute. Get started now.`,
  hook: {
    ai: "NO APP",
    words: ["SCAN", "EXPLORE", "ORDER"],
    tagline:
      "Interactive QR menu with photos, videos and automatic translation. No app required and a menu that stays current.",
  },
  product: {
    shots: [
      {
        eyebrow: "Dashboard",
        title: "Smart QR menu",
        body: "An interactive QR menu with photos, videos and automatic translation to improve the experience and make ordering easier.",
      },
      {
        eyebrow: "Menu",
        title: "Dishes with photo and video",
        body: "Photos, videos, prices and descriptions per dish. Unlimited categories and products.",
      },
      {
        eyebrow: "Guest",
        title: "Faster, clearer choices",
        body: "Feed-style interactive menu: guests explore and continue ordering in the same flow.",
      },
    ],
  },
  features: {
    shots: [
      {
        kicker: "Languages",
        title: "Four automatic languages",
        body: "Automatic translation in Spanish, English, French and Italian—no app downloads.",
      },
      {
        kicker: "Food safety",
        title: "Allergen and diet filters",
        body: "Allergen and dietary filters so every guest can choose with confidence.",
      },
      {
        kicker: "Your brand",
        title: "Full branding",
        body: "Brand the experience: logo, colours and style. Cover image or video for your venue.",
      },
    ],
  },
  proof: {
    headline: "The QR menu at the heart of the table experience",
    subline:
      "Photos, videos, low-friction ordering, reviews and loyalty work together to improve the experience and grow revenue steadily.",
    stats: [
      {
        label: "Automatic translation in four languages (ES, EN, FR, IT)",
        value: "4",
        accent: "mint",
      },
      {
        label: "Real-time updates to products, prices and promotions",
        value: "⟲",
        accent: "gold",
      },
      {
        label: "Menu accessible with no app download",
        value: "✓",
        accent: "mint",
      },
    ],
  },
  cta: {
    kicker: "Next step",
    headline: "Smart QR menu",
    body: "New to Fragtium? Start free in under 1 minute.",
    button: "Get started",
    url: "",
  },
};

export const MENU_QR_LOCALE_EN: MenuQrLocaleBundle = {
  copy,
  narratives: {
    practiceCardTitle: "What happens in practice",
    overlayFeatureTagline: "QR menu",
    hookHighlights: [
      {
        emoji: "📲",
        title: "Scan the table QR",
        detail: "One code per venue: print once and reuse it on every table.",
      },
      {
        emoji: "🍽️",
        title: "Open a feed-style menu",
        detail: "See dishes with photo and video, prices and descriptions in their language.",
      },
      {
        emoji: "✅",
        title: "Stay in the same flow",
        detail: "Browse, add to cart and continue ordering without jumping to a strange screen.",
      },
    ],
    productHighlights: [
      [
        {
          emoji: "🖥️",
          title: "Demo visible on your own site",
          detail:
            "The QR menu page shows the menu inside a laptop mock-up: a shop window for what guests will see after scanning.",
        },
        {
          emoji: "🌍",
          title: "Video follows the visitor’s language",
          detail:
            "The player switches with the browser language (Spanish, English, French or Italian), matching the landing copy.",
        },
        {
          emoji: "📋",
          title: "Copy and “what’s included” beside it",
          detail:
            "Lead, long description and bullets spell out unlimited categories, allergens, four languages, branding and live updates.",
        },
      ],
      [
        {
          emoji: "📱",
          title: "Feed-style menu",
          detail:
            "Dishes in vertical scroll with image or video, price and description: guests browse the offer like a social feed.",
        },
        {
          emoji: "📂",
          title: "No artificial catalog cap",
          detail:
            "Organise categories and products without a hard limit so the full menu fits, from starters to desserts.",
        },
        {
          emoji: "🎨",
          title: "Aligned with your brand",
          detail:
            "Logo, colours and styling follow the journey so it feels part of your digital venue, not a generic template.",
        },
      ],
      [
        {
          emoji: "🛒",
          title: "From glance to cart",
          detail:
            "Guests explore, understand the dish with photo or video, and add to the order without another app or odd website.",
        },
        {
          emoji: "💬",
          title: "Fewer back-and-forths with the floor",
          detail:
            "Prices and allergens on screen reduce doubts before calling the server.",
        },
        {
          emoji: "🔲",
          title: "One QR for every table",
          detail:
            "A single code per venue: print and reuse; menu or price changes appear on refresh.",
        },
      ],
    ],
    featuresHighlights: [
      [
        {
          emoji: "🗣️",
          title: "Four languages, no app",
          detail:
            "Spanish, English, French and Italian: guests read the menu in the browser language, with nothing to install.",
        },
        {
          emoji: "🤝",
          title: "One catalog, different tables",
          detail:
            "Tourists and locals share the same QR while each sees adapted copy and you keep one catalog in the dashboard.",
        },
        {
          emoji: "🔗",
          title: "Consistent with the rest of the site",
          detail:
            "The feature landing and public menu speak the same language you choose to market the product.",
        },
      ],
      [
        {
          emoji: "🥗",
          title: "Allergen and diet filters",
          detail:
            "Guests narrow the menu to what they can eat: fewer surprises and safer orders.",
        },
        {
          emoji: "⏱️",
          title: "Information before calling the team",
          detail:
            "Ingredients and warnings on screen ease pressure on staff at peak times.",
        },
        {
          emoji: "⚡",
          title: "Stays in sync with your catalog",
          detail:
            "When you change a dish or dietary info in the dashboard, the digital menu reflects it immediately.",
        },
      ],
      [
        {
          emoji: "✨",
          title: "Your look and feel",
          detail:
            "Logo, colours and corporate styling wrap the menu so it matches your site and dining room.",
        },
        {
          emoji: "🎬",
          title: "Cover image or video",
          detail:
            "Open with a photo or clip of the venue or your signature dish: a controlled first impression.",
        },
        {
          emoji: "⭐",
          title: "Fits orders and reputation",
          detail:
            "The journey ties into the Fragtium ecosystem: orders, bookings and reviews without breaking the experience.",
        },
      ],
    ],
  },
};
