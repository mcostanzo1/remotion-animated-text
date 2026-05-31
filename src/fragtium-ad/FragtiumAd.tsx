import { AbsoluteFill, Sequence } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { ParallaxBackdrop } from "./components/ParallaxBackdrop";
import { SceneShell } from "./components/SceneShell";
import { Subtitles } from "./components/Subtitles";
import { CTAScene } from "./scenes/CTAScene";
import { FeaturesScene } from "./scenes/FeaturesScene";
import { HookScene } from "./scenes/HookScene";
import { ProductScene } from "./scenes/ProductScene";
import { ProofScene } from "./scenes/ProofScene";
import { SCENE_TIMINGS, SUBTITLE_CUES } from "./narration";

const inter = loadFont("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const FragtiumAd = () => {
  const { hook, product, features, proof, cta } = SCENE_TIMINGS;

  return (
    <AbsoluteFill style={{ fontFamily: inter.fontFamily, backgroundColor: "#fafafa" }}>
      <ParallaxBackdrop />
      <Sequence from={hook.from} durationInFrames={hook.durationInFrames}>
        <SceneShell durationInFrames={hook.durationInFrames}>
          <HookScene />
        </SceneShell>
      </Sequence>
      <Sequence from={product.from} durationInFrames={product.durationInFrames}>
        <SceneShell durationInFrames={product.durationInFrames}>
          <ProductScene />
        </SceneShell>
      </Sequence>
      <Sequence from={features.from} durationInFrames={features.durationInFrames}>
        <SceneShell durationInFrames={features.durationInFrames}>
          <FeaturesScene />
        </SceneShell>
      </Sequence>
      <Sequence from={proof.from} durationInFrames={proof.durationInFrames}>
        <SceneShell durationInFrames={proof.durationInFrames}>
          <ProofScene />
        </SceneShell>
      </Sequence>
      <Sequence from={cta.from} durationInFrames={cta.durationInFrames}>
        <SceneShell durationInFrames={cta.durationInFrames}>
          <CTAScene />
        </SceneShell>
      </Sequence>
      <Subtitles cues={SUBTITLE_CUES} />
    </AbsoluteFill>
  );
};
