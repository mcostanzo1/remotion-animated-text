/** Re-export español (compatibilidad) */
export { RESTO_HERO_LOCALE_ES } from "./locales/resto-hero-es";
export type { RestoHeroCopy, RestoHeroLocaleBundle, RestoHeroLocale } from "./resto-hero-copy-types";

import { RESTO_HERO_LOCALE_ES } from "./locales/resto-hero-es";

/** @deprecated Usar useRestoHeroCopy() o RESTO_HERO_LOCALE_ES */
export const RESTO_HERO_COPY = RESTO_HERO_LOCALE_ES.copy;

/** @deprecated Usar RESTO_HERO_LOCALE_ES.voiceoverScript */
export const RESTO_HERO_VOICEOVER_SCRIPT = RESTO_HERO_LOCALE_ES.voiceoverScript;
