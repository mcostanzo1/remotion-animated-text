import { brand } from "./brand";

export const AD_FPS = 30;

/** 40s vertical ad — within 30–45s brief */
export const AD_DURATION_FRAMES = 40 * AD_FPS;

export type SubtitleCue = {
  from: number;
  durationInFrames: number;
  text: string;
};

/**
 * English voiceover + on-screen subtitles (same timing).
 * Record this script or generate TTS; place `voiceover.mp3` in `public/audio/`.
 */
export const VOICEOVER_SCRIPT = `They scan. They see. They order.

Meet Fragtium—the all-in-one platform for restaurants that want to grow.

QR menus with photos and video. Reservations, orders and payments together.

One dashboard—so you are not duct-taping five different tools.

Your menu translates automatically into four languages.

AI reads behaviour and runs campaigns that bring guests back.

Teams report up to twenty-two percent more returning guests.

Thirty-five percent less time on operational tasks—and stronger checks.

Stripe-secure payments. GDPR-conscious. Your brand on every touch.

Start free in under a minute—no lock-in. Scale when you are ready.

Fragtium. Attract. Sell. Bring them back.`;

/** Subtitle timeline sums to 40s @ 30fps — paced for VO + social read speed */
export const SUBTITLE_CUES: SubtitleCue[] = [
  { from: 0, durationInFrames: 60, text: "They scan. They see. They order." },
  {
    from: 60,
    durationInFrames: 90,
    text: "Meet Fragtium—the all-in-one platform for restaurants that want to grow.",
  },
  {
    from: 150,
    durationInFrames: 90,
    text: "QR menus with photos and video. Reservations, orders and payments together.",
  },
  {
    from: 240,
    durationInFrames: 105,
    text: "One dashboard—so you are not duct-taping five different tools.",
  },
  {
    from: 345,
    durationInFrames: 105,
    text: "Your menu translates automatically into four languages.",
  },
  {
    from: 450,
    durationInFrames: 120,
    text: "AI reads behaviour and runs campaigns that bring guests back.",
  },
  {
    from: 570,
    durationInFrames: 135,
    text: "Teams report up to twenty-two percent more returning guests.",
  },
  {
    from: 705,
    durationInFrames: 120,
    text: "Thirty-five percent less time on operational tasks—and stronger checks.",
  },
  {
    from: 825,
    durationInFrames: 120,
    text: "Stripe-secure payments. GDPR-conscious. Your brand on every touch.",
  },
  {
    from: 945,
    durationInFrames: 120,
    text: "Start free in under a minute—no lock-in. Scale when you are ready.",
  },
  {
    from: 1065,
    durationInFrames: 135,
    text: "Fragtium. Attract. Sell. Bring them back.",
  },
];

export const SCENE_TIMINGS = {
  hook: { from: 0, durationInFrames: 3 * AD_FPS },
  product: { from: 3 * AD_FPS, durationInFrames: 9 * AD_FPS },
  features: { from: 12 * AD_FPS, durationInFrames: 10 * AD_FPS },
  proof: { from: 22 * AD_FPS, durationInFrames: 10 * AD_FPS },
  cta: { from: 32 * AD_FPS, durationInFrames: 8 * AD_FPS },
} as const;

/** Optional: reference for automated audio bed (no file bundled — see public/audio/music-recommendations.txt) */
export const musicMoodNotes = {
  genre: "Modern corporate / neoclassical pulse + subtle analog warmth",
  keywords: ["Linear-style pulses", "Notion-style airy pads", "Stripe-adjacent piano stab"],
  tempoBpm: "108–118",
  avoid: ["Heavy dubstep", "Lo-fi crackle", "Cartoon sfx"],
  licenseHint: "Search Artlist/Epidemic Sound/Premium Beat: “minimal tech SaaS”, “premium startup reveal”.",
  palette: `Pair with mint–gold accents: airy highs (${brand.colors.accentMint}), warm low-mids (${brand.colors.accentGold}).`,
} as const;
