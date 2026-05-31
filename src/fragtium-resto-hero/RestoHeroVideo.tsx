import { AbsoluteFill, Sequence } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { ParallaxBackdrop } from "../fragtium-ad/components/ParallaxBackdrop";
import { SceneShell } from "../fragtium-ad/components/SceneShell";
import { Subtitles } from "../fragtium-ad/components/Subtitles";
import { RESTO_HERO_SCENES } from "./timeline";
import { buildRestoHeroSubtitles } from "./subtitle-cues";
import { RestoHeroLayoutProvider, type RestoHeroOrientation } from "./layout-context";
import { RestoHeroCopyProvider } from "./resto-hero-locale";
import type { RestoHeroCopy } from "./resto-hero-copy-types";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02Problems } from "./scenes/Scene02Problems";
import { Scene03Transform } from "./scenes/Scene03Transform";
import { Scene04Customer } from "./scenes/Scene04Customer";
import { Scene05Operations } from "./scenes/Scene05Operations";
import { Scene06Data } from "./scenes/Scene06Data";
import { Scene07Close } from "./scenes/Scene07Close";
import { BrandWatermark } from "./components/BrandWatermark";
import { RESTO_HERO_LOCALE_ES } from "./locales/resto-hero-es";

const inter = loadFont("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });

type Props = {
  orientation: RestoHeroOrientation;
  copy?: RestoHeroCopy;
  showSubtitles?: boolean;
};

const Inner = ({ showSubtitles, copy }: { showSubtitles: boolean; copy: RestoHeroCopy }) => {
  const t = RESTO_HERO_SCENES;
  return (
    <AbsoluteFill style={{ fontFamily: inter.fontFamily }}>
      <ParallaxBackdrop />
      <BrandWatermark />
      <Sequence from={t.hook.from} durationInFrames={t.hook.durationInFrames}><SceneShell durationInFrames={t.hook.durationInFrames}><Scene01Hook /></SceneShell></Sequence>
      <Sequence from={t.problems.from} durationInFrames={t.problems.durationInFrames}><SceneShell durationInFrames={t.problems.durationInFrames}><Scene02Problems /></SceneShell></Sequence>
      <Sequence from={t.transform.from} durationInFrames={t.transform.durationInFrames}><SceneShell durationInFrames={t.transform.durationInFrames}><Scene03Transform /></SceneShell></Sequence>
      <Sequence from={t.customer.from} durationInFrames={t.customer.durationInFrames}><SceneShell durationInFrames={t.customer.durationInFrames}><Scene04Customer /></SceneShell></Sequence>
      <Sequence from={t.operations.from} durationInFrames={t.operations.durationInFrames}><SceneShell durationInFrames={t.operations.durationInFrames}><Scene05Operations /></SceneShell></Sequence>
      <Sequence from={t.data.from} durationInFrames={t.data.durationInFrames}><SceneShell durationInFrames={t.data.durationInFrames}><Scene06Data /></SceneShell></Sequence>
      <Sequence from={t.close.from} durationInFrames={t.close.durationInFrames}><SceneShell durationInFrames={t.close.durationInFrames}><Scene07Close /></SceneShell></Sequence>
      {showSubtitles ? <Subtitles cues={buildRestoHeroSubtitles(copy)} /> : null}
    </AbsoluteFill>
  );
};

export const RestoHeroVideo = ({
  orientation,
  copy = RESTO_HERO_LOCALE_ES.copy,
  showSubtitles = false,
}: Props) => (
  <RestoHeroCopyProvider copy={copy}>
    <RestoHeroLayoutProvider orientation={orientation}>
      <Inner showSubtitles={showSubtitles} copy={copy} />
    </RestoHeroLayoutProvider>
  </RestoHeroCopyProvider>
);
