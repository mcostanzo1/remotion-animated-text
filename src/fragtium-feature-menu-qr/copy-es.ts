/**
 * Copy vídeo feature **menú QR** (español) — re-export del paquete en `locales/menu-qr-es.ts`.
 * Fuente de contenido: `resto/front/landing/src/assets/i18n/es.json` (feature menu-qr).
 *
 * Render (~60 s): `npm run render:menu-qr:es` (o `:en`, `:fr`, `:it`). Alias: `render:menu-qr` → ES.
 */
import { MENU_QR_LOCALE_ES } from "./locales/menu-qr-es";

export type { MenuQrLocaleBundle } from "./menu-qr-locale-types";
export { MENU_QR_LOCALE_ES };
export const MENU_QR_COPY_ES = MENU_QR_LOCALE_ES.copy;
