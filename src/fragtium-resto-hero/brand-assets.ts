import { staticFile } from "remotion";

/** Logos Fragtium — `public/brand/` */
export const FRAGTIUM_BRAND_ASSETS = {
  /** Isotipo espiral (favicon) */
  mark: staticFile("brand/fragtium-logo-mark.png"),
  /** Logo horizontal con wordmark */
  wordmark: staticFile("brand/fragtium-logo-wordmark.png"),
} as const;

/** Relación ancho/alto del logo horizontal */
export const FRAGTIUM_WORDMARK_ASPECT = 4.15;
