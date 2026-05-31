import type { SubtitleCueLine } from "../fragtium-ad/components/Subtitles";

/** FPS compartido con `horizontal-timeline` (composiciones 1920×1080). */
export const MENU_QR_AD_FPS = 30;

/** 60 s: más tiempo por slide para leer cómodamente (anuncio horizontal genérico sigue en 40 s). */
export const MENU_QR_AD_DURATION_FRAMES = 60 * MENU_QR_AD_FPS;

/**
 * Línea de tiempo para `FeatureMenuQrAd` y composiciones `FeatureMenuQrEs|En|Fr|It`.
 * Producto y features: 21 s cada bloque → 7 s por slide (3 slides).
 */
export const MENU_QR_SCENE_TIMINGS = {
  hook: { from: 0, durationInFrames: 4 * MENU_QR_AD_FPS },
  product: { from: 4 * MENU_QR_AD_FPS, durationInFrames: 21 * MENU_QR_AD_FPS },
  features: { from: 25 * MENU_QR_AD_FPS, durationInFrames: 21 * MENU_QR_AD_FPS },
  proof: { from: 46 * MENU_QR_AD_FPS, durationInFrames: 7 * MENU_QR_AD_FPS },
  cta: { from: 53 * MENU_QR_AD_FPS, durationInFrames: 7 * MENU_QR_AD_FPS },
} as const;

export const MENU_QR_PRODUCT_SLIDE_FRAMES =
  MENU_QR_SCENE_TIMINGS.product.durationInFrames / 3;

export const MENU_QR_FEATURES_SLIDE_FRAMES =
  MENU_QR_SCENE_TIMINGS.features.durationInFrames / 3;

/** Reparte subtítulos a lo largo de los 60 s (misma lista de textos que el copy ES). */
export function buildMenuQrSubtitleCues(texts: readonly string[]): SubtitleCueLine[] {
  const total = MENU_QR_AD_DURATION_FRAMES;
  const n = texts.length;
  const base = Math.floor(total / n);
  const rem = total % n;
  let from = 0;
  return texts.map((text, i) => {
    const durationInFrames = base + (i < rem ? 1 : 0);
    const cue: SubtitleCueLine = { from, durationInFrames, text };
    from += durationInFrames;
    return cue;
  });
}
