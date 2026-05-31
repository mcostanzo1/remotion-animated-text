/**
 * Compatibilidad con imports antiguos (es). Contenido canónico: `horizontal-i18n.ts` y `horizontal-timeline.ts`.
 */
import { brand } from "../fragtium-ad/brand";
import type { SubtitleCueLine } from "../fragtium-ad/components/Subtitles";
import { HORIZONTAL_I18N } from "./horizontal-i18n";
import {
  AD_DURATION_FRAMES,
  AD_FPS,
  SCENE_TIMINGS,
} from "./horizontal-timeline";

export { AD_FPS, AD_DURATION_FRAMES, SCENE_TIMINGS };

export type SubtitleCueEs = SubtitleCueLine;

export const SUBTITLE_CUES_ES = HORIZONTAL_I18N.es.subtitles;
export const VOICEOVER_SCRIPT_ES = HORIZONTAL_I18N.es.voiceoverScript;
export const SCENE_TIMINGS_ES = SCENE_TIMINGS;

export const musicMoodNotesEs = {
  nota: "Misma paleta sonora que el vertical: corporate minimal + pulso ligero",
  palette: `Mint ${brand.colors.accentMint} / oro ${brand.colors.accentGold}`,
} as const;
