import { RESTO_HERO_LOCALE_EN } from "./locales/resto-hero-en";
import { RESTO_HERO_LOCALE_ES } from "./locales/resto-hero-es";
import { RESTO_HERO_LOCALE_FR } from "./locales/resto-hero-fr";
import { RESTO_HERO_LOCALE_IT } from "./locales/resto-hero-it";
import { RestoHeroVideo } from "./RestoHeroVideo";

export const RestoHeroHorizontalEs = () => (
  <RestoHeroVideo orientation="horizontal" copy={RESTO_HERO_LOCALE_ES.copy} />
);
export const RestoHeroVerticalEs = () => (
  <RestoHeroVideo orientation="vertical" copy={RESTO_HERO_LOCALE_ES.copy} />
);

export const RestoHeroHorizontalEn = () => (
  <RestoHeroVideo orientation="horizontal" copy={RESTO_HERO_LOCALE_EN.copy} />
);
export const RestoHeroVerticalEn = () => (
  <RestoHeroVideo orientation="vertical" copy={RESTO_HERO_LOCALE_EN.copy} />
);

export const RestoHeroHorizontalFr = () => (
  <RestoHeroVideo orientation="horizontal" copy={RESTO_HERO_LOCALE_FR.copy} />
);
export const RestoHeroVerticalFr = () => (
  <RestoHeroVideo orientation="vertical" copy={RESTO_HERO_LOCALE_FR.copy} />
);

export const RestoHeroHorizontalIt = () => (
  <RestoHeroVideo orientation="horizontal" copy={RESTO_HERO_LOCALE_IT.copy} />
);
export const RestoHeroVerticalIt = () => (
  <RestoHeroVideo orientation="vertical" copy={RESTO_HERO_LOCALE_IT.copy} />
);

/** Alias legacy */
export const HorizontalVideo = RestoHeroHorizontalEs;
export const VerticalVideo = RestoHeroVerticalEs;
