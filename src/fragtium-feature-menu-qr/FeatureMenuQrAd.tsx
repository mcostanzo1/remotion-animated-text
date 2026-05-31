import { AbsoluteFill, Sequence } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { brand } from "../fragtium-ad/brand";
import { ParallaxBackdrop } from "../fragtium-ad/components/ParallaxBackdrop";
import { SceneShell } from "../fragtium-ad/components/SceneShell";
import { Subtitles } from "../fragtium-ad/components/Subtitles";
import { MENU_QR_SCENE_TIMINGS } from "./menu-qr-timeline";
import { AdCopyProvider, useHorizontalCopy } from "../fragtium-ad-horizontal/horizontal-locale";
import { FeatureMenuQrCTAScene } from "./scenes/FeatureMenuQrCTAScene";
import { ProofHorizontalScene } from "../fragtium-ad-horizontal/scenes/ProofHorizontalScene";
import { FeatureMenuQrFeaturesScenes } from "./scenes/FeatureMenuQrFeaturesScenes";
import { FeatureMenuQrHookScene } from "./scenes/FeatureMenuQrHookScene";
import { FeatureMenuQrProductScenes } from "./scenes/FeatureMenuQrProductScenes";
import { MenuQrEnterpriseOverlay } from "./components/MenuQrEnterpriseOverlay";
import type { MenuQrLocaleBundle } from "./menu-qr-locale-types";
import { MenuQrNarrativesProvider } from "./menu-qr-narratives-context";

const inter = loadFont("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const SubtitlesFromContext = () => {
  const copy = useHorizontalCopy();
  return <Subtitles cues={copy.subtitles} />;
};

const Inner = () => {
  const t = MENU_QR_SCENE_TIMINGS;

  return (
    <AbsoluteFill style={{ fontFamily: inter.fontFamily, backgroundColor: brand.colors.bg }}>
      <ParallaxBackdrop />
      <Sequence from={t.hook.from} durationInFrames={t.hook.durationInFrames}>
        <SceneShell durationInFrames={t.hook.durationInFrames}>
          <FeatureMenuQrHookScene />
        </SceneShell>
      </Sequence>
      <Sequence from={t.product.from} durationInFrames={t.product.durationInFrames}>
        <SceneShell durationInFrames={t.product.durationInFrames}>
          <FeatureMenuQrProductScenes />
        </SceneShell>
      </Sequence>
      <Sequence from={t.features.from} durationInFrames={t.features.durationInFrames}>
        <SceneShell durationInFrames={t.features.durationInFrames}>
          <FeatureMenuQrFeaturesScenes />
        </SceneShell>
      </Sequence>
      <Sequence from={t.proof.from} durationInFrames={t.proof.durationInFrames}>
        <SceneShell durationInFrames={t.proof.durationInFrames}>
          <ProofHorizontalScene />
        </SceneShell>
      </Sequence>
      <Sequence from={t.cta.from} durationInFrames={t.cta.durationInFrames}>
        <SceneShell durationInFrames={t.cta.durationInFrames}>
          <FeatureMenuQrCTAScene />
        </SceneShell>
      </Sequence>
      <MenuQrEnterpriseOverlay />
      <SubtitlesFromContext />
    </AbsoluteFill>
  );
};

type Props = {
  locale: MenuQrLocaleBundle;
};

/** Vídeo menú QR (~60 s): `locale` define copy + narrativas por idioma. */
export const FeatureMenuQrAd = ({ locale }: Props) => (
  <MenuQrNarrativesProvider narratives={locale.narratives}>
    <AdCopyProvider copy={locale.copy}>
      <Inner />
    </AdCopyProvider>
  </MenuQrNarrativesProvider>
);
