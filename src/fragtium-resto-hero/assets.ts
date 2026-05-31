import { productImages } from "../fragtium-ad-horizontal/productImages";

export { FRAGTIUM_BRAND_ASSETS, FRAGTIUM_WORDMARK_ASPECT } from "./brand-assets";

/** Capturas reales — sustituir en `src/img/` sin tocar composiciones */
export const restoAssets = {
  dashboard: productImages.home,
  menu: productImages.productos,
  clients: productImages.clientes,
  payments: productImages.cobro,
  feedback: productImages.resenias,
  branding: productImages.branding,
} as const;
