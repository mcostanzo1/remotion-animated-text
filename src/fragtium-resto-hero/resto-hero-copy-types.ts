export type MenuLocaleCode = "ES" | "FR" | "EN" | "IT";

export type MenuDish = {
  name: string;
  tag: string;
  emoji: string;
};

export type RestoHeroCopy = {
  hook: { line1: string; line2: string };
  problemsTitle: string;
  problems: string[];
  transform: { line1: string; line2: string; features: string[] };
  customer: {
    headline: string;
    sub: string;
    chips: string[];
  };
  operations: {
    headline: string;
    sub: string;
    steps: string[];
  };
  data: {
    headline: string;
    sub: string;
    phases: string[];
  };
  journey: {
    allGeneratesData: string;
    subscribeDiscount: string;
    thankYouEmail: string;
    returnsAndSpends: string;
  };
  close: {
    brand: string;
    tagline: string;
    opportunity: string;
    cta: string;
    url: string;
  };
  restaurant: string;
  menuLocale: MenuLocaleCode;
  menu: {
    orderFavorite: string;
    viewDish: string;
    dishes: MenuDish[];
  };
};

export type RestoHeroLocaleBundle = {
  copy: RestoHeroCopy;
  voiceoverScript: string;
};

export type RestoHeroLocale = "es" | "en" | "fr" | "it";
