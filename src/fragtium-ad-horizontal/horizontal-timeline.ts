export const AD_FPS = 30;

export const AD_DURATION_FRAMES = 40 * AD_FPS;

/** Escenas compartidas por todos los idiomas del anuncio horizontal */
export const SCENE_TIMINGS = {
  hook: { from: 0, durationInFrames: 3 * AD_FPS },
  product: { from: 3 * AD_FPS, durationInFrames: 9 * AD_FPS },
  features: { from: 12 * AD_FPS, durationInFrames: 10 * AD_FPS },
  proof: { from: 22 * AD_FPS, durationInFrames: 10 * AD_FPS },
  cta: { from: 32 * AD_FPS, durationInFrames: 8 * AD_FPS },
} as const;
