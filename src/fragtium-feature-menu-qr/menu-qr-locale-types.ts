import type { HorizontalCopy } from "../fragtium-ad-horizontal/horizontal-i18n";
import type { NarrativeHighlight } from "./components/PracticeHighlightsCard";

export type MenuQrNarratives = {
  /** Título de la tarjeta de viñetas (sustituye “Qué ocurre en la práctica”). */
  practiceCardTitle: string;
  /** Subtítulo bajo FRAGTIUM en el overlay de marca. */
  overlayFeatureTagline: string;
  hookHighlights: readonly NarrativeHighlight[];
  productHighlights: readonly NarrativeHighlight[][];
  featuresHighlights: readonly NarrativeHighlight[][];
};

export type MenuQrLocaleBundle = {
  copy: HorizontalCopy;
  narratives: MenuQrNarratives;
};
