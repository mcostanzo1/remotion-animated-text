import { AbsoluteFill, Sequence } from "remotion";
import type { NarrativeLayout } from "../components/NarrativeSplit";
import { NarrativeSplit } from "../components/NarrativeSplit";
import { useHorizontalCopy } from "../../fragtium-ad-horizontal/horizontal-locale";
import { useMenuQrNarratives } from "../menu-qr-narratives-context";
import { MENU_QR_FEATURES_SLIDE_FRAMES } from "../menu-qr-timeline";

const LAYOUTS: readonly NarrativeLayout[] = ["stacked", "split", "splitReversed"];

export const FeatureMenuQrFeaturesScenes = () => {
  const copy = useHorizontalCopy();
  const { featuresHighlights } = useMenuQrNarratives();
  const [a, b, c] = copy.features.shots;
  const f = MENU_QR_FEATURES_SLIDE_FRAMES;

  return (
    <AbsoluteFill>
      <Sequence durationInFrames={f}>
        <NarrativeSplit
          layout={LAYOUTS[0]}
          eyebrow={a.kicker}
          title={a.title}
          body={a.body}
          highlights={[...featuresHighlights[0]]}
        />
      </Sequence>
      <Sequence from={f} durationInFrames={f}>
        <NarrativeSplit
          layout={LAYOUTS[1]}
          eyebrow={b.kicker}
          title={b.title}
          body={b.body}
          highlights={[...featuresHighlights[1]]}
        />
      </Sequence>
      <Sequence from={f * 2} durationInFrames={f}>
        <NarrativeSplit
          layout={LAYOUTS[2]}
          eyebrow={c.kicker}
          title={c.title}
          body={c.body}
          highlights={[...featuresHighlights[2]]}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
