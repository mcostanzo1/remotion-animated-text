/** 60 s hero / ads — escenas alineadas al brief creativo */
export const RESTO_HERO_FPS = 30;

export const RESTO_HERO_DURATION_FRAMES = 60 * RESTO_HERO_FPS;

export const RESTO_HERO_SCENES = {
  hook: { from: 0, durationInFrames: 5 * RESTO_HERO_FPS },
  problems: { from: 5 * RESTO_HERO_FPS, durationInFrames: 9 * RESTO_HERO_FPS },
  transform: { from: 14 * RESTO_HERO_FPS, durationInFrames: 8 * RESTO_HERO_FPS },
  customer: { from: 22 * RESTO_HERO_FPS, durationInFrames: 10 * RESTO_HERO_FPS },
  operations: { from: 32 * RESTO_HERO_FPS, durationInFrames: 10 * RESTO_HERO_FPS },
  data: { from: 42 * RESTO_HERO_FPS, durationInFrames: 10 * RESTO_HERO_FPS },
  close: { from: 52 * RESTO_HERO_FPS, durationInFrames: 8 * RESTO_HERO_FPS },
} as const;

/** Últimos 2 s del cierre — frame final estático */
export const CLOSE_HOLD_FRAMES = 2 * RESTO_HERO_FPS;
