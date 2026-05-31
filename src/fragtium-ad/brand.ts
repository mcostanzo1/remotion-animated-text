/**
 * Fragtium landing branding — extracted from https://testing.fragtium.com/landing/
 * CSS variables (:root) + layout tokens from bundled styles.
 */
export const brand = {
  colors: {
    primaryDark: "#2c2c2c",
    primaryLight: "#e8e8e8",
    accentMint: "#62c4a8",
    accentGold: "#d6a65d",
    bg: "#fafafa",
    surface: "#ffffff",
    border: "#e0e0e0",
    text: "#1a1a1a",
    textSecondary: "#5c5c5c",
    textInverse: "#f2f2f2",
    /** Dark green for subtitles — mint family, high contrast on light + CTA */
    subtitleDarkGreen: "#134038",
    error: "#d9534f",
  },
  gradients: {
    /** Hero wash — soft mint lift on light gray (site bg + accent) */
    hero: "linear-gradient(165deg, #fafafa 0%, #f4f9f7 42%, #eef6f3 72%, #e8f2ee 100%)",
    /** Dark band — from gradient(90deg,#2c2c2c,#1f1f1f,#2c2c2c) found in CSS */
    cinematic: "linear-gradient(145deg, #2c2c2c 0%, #1f1f1f 45%, #252828 100%)",
    /** Premium accent ribbon */
    mintGold: "linear-gradient(105deg, #62c4a8 0%, #7ad4bd 35%, #d6a65d 100%)",
    shimmer: "linear-gradient(110deg, rgba(98,196,168,0.15) 0%, rgba(214,166,93,0.12) 50%, rgba(98,196,168,0,0) 100%)",
  },
  radii: {
    pill: 999,
    button: 10,
    card: 16,
    cardLg: 20,
    inner: 12,
  },
  shadow: {
    soft: "0 18px 40px rgba(0,0,0,0.08)",
    cardHover: "0 20px 45px rgba(0,0,0,0.15)",
    glowMint: "0 0 0 12px rgba(98, 196, 168, 0.1)",
  },
  space: {
    page: 56,
    section: 40,
    cardPad: 28,
    gap: 16,
  },
  font: {
    /** Inter loaded via @remotion/google-fonts in composition root */
    fallback:
      'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
} as const;
