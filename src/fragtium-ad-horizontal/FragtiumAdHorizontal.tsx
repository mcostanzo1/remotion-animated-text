import { AbsoluteFill, Sequence } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { brand } from "../fragtium-ad/brand";
import { ParallaxBackdrop } from "../fragtium-ad/components/ParallaxBackdrop";
import { SceneShell } from "../fragtium-ad/components/SceneShell";
import { Subtitles } from "../fragtium-ad/components/Subtitles";
import type { HorizontalCopy, HorizontalLocale } from "./horizontal-i18n";
import { HORIZONTAL_I18N } from "./horizontal-i18n";
import { SCENE_TIMINGS } from "./horizontal-timeline";
import { AdCopyProvider, useHorizontalCopy } from "./horizontal-locale";
import { CTAHorizontalScene } from "./scenes/CTAHorizontalScene";
import { FeaturesDevicesHorizontalScene } from "./scenes/FeaturesDevicesHorizontalScene";
import { HookHorizontalScene } from "./scenes/HookHorizontalScene";
import { ProductShowcaseHorizontalScene } from "./scenes/ProductShowcaseHorizontalScene";
import { ProofHorizontalScene } from "./scenes/ProofHorizontalScene";

const inter = loadFont("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export type FragtiumHorizontalProps = {
  /** Idioma del anuncio genérico (si no pasas `copy`). */
  locale?: HorizontalLocale;
  /** Copy fijo para vídeos por feature (sustituye al bundle por locale). */
  copy?: HorizontalCopy;
};

const HorizontalAdInner = () => {
  const copy = useHorizontalCopy();
  const t = SCENE_TIMINGS;

  return (
    <AbsoluteFill style={{ fontFamily: inter.fontFamily, backgroundColor: brand.colors.bg }}>
      <ParallaxBackdrop />
      <Sequence from={t.hook.from} durationInFrames={t.hook.durationInFrames}>
        <SceneShell durationInFrames={t.hook.durationInFrames}>
          <HookHorizontalScene />
        </SceneShell>
      </Sequence>
      <Sequence from={t.product.from} durationInFrames={t.product.durationInFrames}>
        <SceneShell durationInFrames={t.product.durationInFrames}>
          <ProductShowcaseHorizontalScene />
        </SceneShell>
      </Sequence>
      <Sequence from={t.features.from} durationInFrames={t.features.durationInFrames}>
        <SceneShell durationInFrames={t.features.durationInFrames}>
          <FeaturesDevicesHorizontalScene />
        </SceneShell>
      </Sequence>
      <Sequence from={t.proof.from} durationInFrames={t.proof.durationInFrames}>
        <SceneShell durationInFrames={t.proof.durationInFrames}>
          <ProofHorizontalScene />
        </SceneShell>
      </Sequence>
      <Sequence from={t.cta.from} durationInFrames={t.cta.durationInFrames}>
        <SceneShell durationInFrames={t.cta.durationInFrames}>
          <CTAHorizontalScene />
        </SceneShell>
      </Sequence>
      <Subtitles cues={copy.subtitles} />
    </AbsoluteFill>
  );
};

export const FragtiumAdHorizontal = ({
  locale = "es",
  copy: copyProp,
}: FragtiumHorizontalProps) => {
  const copy = copyProp ?? HORIZONTAL_I18N[locale];
  return (
    <AdCopyProvider copy={copy}>
      <HorizontalAdInner />
    </AdCopyProvider>
  );
};
