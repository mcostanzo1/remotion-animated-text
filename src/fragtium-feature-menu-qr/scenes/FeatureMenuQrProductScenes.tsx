import { AbsoluteFill, Sequence } from "remotion";
import type { NarrativeLayout } from "../components/NarrativeSplit";
import { NarrativeSplit } from "../components/NarrativeSplit";
import { useHorizontalCopy } from "../../fragtium-ad-horizontal/horizontal-locale";
import { useMenuQrNarratives } from "../menu-qr-narratives-context";
import { MENU_QR_PRODUCT_SLIDE_FRAMES } from "../menu-qr-timeline";

const LAYOUTS: readonly NarrativeLayout[] = ["split", "splitReversed", "stacked"];

export const FeatureMenuQrProductScenes = () => {
  const copy = useHorizontalCopy();
  const { productHighlights } = useMenuQrNarratives();
  const [a, b, c] = copy.product.shots;
  const f = MENU_QR_PRODUCT_SLIDE_FRAMES;

  return (
    <AbsoluteFill>
      <Sequence durationInFrames={f}>
        <NarrativeSplit
          layout={LAYOUTS[0]}
          eyebrow={a.eyebrow}
          title={a.title}
          body={a.body}
          highlights={[...productHighlights[0]]}
        />
      </Sequence>
      <Sequence from={f} durationInFrames={f}>
        <NarrativeSplit
          layout={LAYOUTS[1]}
          eyebrow={b.eyebrow}
          title={b.title}
          body={b.body}
          highlights={[...productHighlights[1]]}
        />
      </Sequence>
      <Sequence from={f * 2} durationInFrames={f}>
        <NarrativeSplit
          layout={LAYOUTS[2]}
          eyebrow={c.eyebrow}
          title={c.title}
          body={c.body}
          highlights={[...productHighlights[2]]}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
