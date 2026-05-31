import type { SubtitleCueLine } from "../fragtium-ad/components/Subtitles";
import type { RestoHeroCopy } from "./resto-hero-copy-types";
import { RESTO_HERO_DURATION_FRAMES } from "./timeline";

/** Subtítulos opcionales — mismo ritmo que copy en pantalla */
export function buildRestoHeroSubtitles(copy: RestoHeroCopy): SubtitleCueLine[] {
  const texts = [
    copy.hook.line1,
    copy.hook.line2,
    ...copy.problems,
    copy.transform.line1,
    copy.transform.line2,
    copy.customer.headline,
    copy.operations.headline,
    copy.data.headline,
    ...copy.data.phases,
    copy.close.tagline,
    copy.close.cta,
  ];
  const n = texts.length;
  const base = Math.floor(RESTO_HERO_DURATION_FRAMES / n);
  let from = 0;
  return texts.map((text, i) => {
    const durationInFrames = base + (i < RESTO_HERO_DURATION_FRAMES % n ? 1 : 0);
    const cue = { from, durationInFrames, text };
    from += durationInFrames;
    return cue;
  });
}
