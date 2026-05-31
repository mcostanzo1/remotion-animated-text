import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "fragtium-resto-hero");
const d = "motion.div".replace("motion.", "");

function write(rel, content) {
  const p = path.join(root, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
}

write(
  "scenes/Scene02Problems.tsx",
  `import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { RESTO_HERO_COPY } from "../copy";
import { useRestoHeroLayout } from "../layout-context";

const ICONS = ["€", "?", "⏱", "📊", "⚙"];

export const Scene02Problems = () => {
  const frame = useCurrentFrame();
  const layout = useRestoHeroLayout();
  const lines = RESTO_HERO_COPY.problems;

  return (
    <AbsoluteFill style={{ background: brand.gradients.hero, padding: layout.padY, paddingLeft: layout.padX, paddingRight: layout.padX }}>
      <${d} style={{ display: "flex", flexDirection: layout.isVertical ? "column" : "row", flexWrap: "wrap", gap: 16, justifyContent: "center", alignItems: "stretch", height: "100%" }}>
        {lines.map((text, i) => {
          const start = i * 16;
          const op = interpolate(frame, [start, start + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.22, 1, 0.36, 1) });
          const y = interpolate(frame, [start, start + 14], [24, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <${d} key={text} style={{ flex: layout.isVertical ? "0 0 auto" : "1 1 280px", maxWidth: layout.isVertical ? "100%" : 360, padding: 22, borderRadius: brand.radii.card, background: brand.colors.surface, border: \`1px solid \${brand.colors.border}\`, boxShadow: brand.shadow.soft, opacity: op, transform: \`translateY(\${y}px)\` }}>
              <span style={{ fontSize: 28, marginRight: 12 }}>{ICONS[i]}</span>
              <span style={{ fontSize: layout.captionSize + 2, fontWeight: 600, color: brand.colors.text, lineHeight: 1.35 }}>{text}</span>
            </${d}>
          );
        })}
      </${d}>
    </AbsoluteFill>
  );
};
`,
);

write(
  "scenes/Scene03Transform.tsx",
  `import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { RESTO_HERO_COPY } from "../copy";
import { AnimatedHeadline } from "../components/AnimatedHeadline";
import { BistroNovaMenu } from "../components/BistroNovaMenu";
import { DevicePhone } from "../components/DevicePhone";
import { FloatingCard } from "../components/FloatingCard";
import { useRestoHeroLayout } from "../layout-context";

const CARDS = ["Videos", "Traducciones", "Pedidos", "Pagos", "Fidelización", "Datos"];

export const Scene03Transform = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const layout = useRestoHeroLayout();
  const morph = spring({ frame: frame - 40, fps, config: { damping: 18, stiffness: 90, mass: 0.8 } });
  const pdfOp = interpolate(frame, [0, 50], [1, 0], { extrapolateRight: "clamp" });
  const menuOp = interpolate(morph, [0, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const phoneW = layout.isVertical ? 250 : 280;

  return (
    <AbsoluteFill style={{ background: brand.gradients.hero }}>
      <${d} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: layout.isVertical ? "column" : "row", alignItems: "center", justifyContent: "center", gap: 48, padding: layout.padX }}>
        <${d} style={{ flex: 1, zIndex: 2 }}>
          <AnimatedHeadline text={RESTO_HERO_COPY.transform.line1} delay={8} size={layout.headlineSize} />
          <${d} style={{ height: 12 }} />
          <AnimatedHeadline text={RESTO_HERO_COPY.transform.line2} delay={28} size={layout.headlineSize} color={brand.colors.accentMint} />
        </${d}>
        <${d} style={{ position: "relative", width: phoneW + 120, height: phoneW * 2 }}>
          <${d} style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", opacity: pdfOp }}>
            <DevicePhone width={phoneW}><${d} style={{ width: "100%", height: "100%", background: "#f0f0eb" }} /></DevicePhone>
          </${d}>
          <${d} style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", opacity: menuOp }}>
            <DevicePhone width={phoneW}><BistroNovaMenu locale="ES" /></DevicePhone>
          </${d}>
          {CARDS.map((label, i) => (
            <FloatingCard key={label} x={layout.isVertical ? 20 + (i % 2) * 130 : 40 + (i % 3) * 95} y={30 + Math.floor(i / (layout.isVertical ? 2 : 3)) * 70} delay={50 + i * 6} width={110}>
              <span style={{ fontSize: 13, fontWeight: 600, color: brand.colors.text }}>{label}</span>
            </FloatingCard>
          ))}
        </${d}>
      </${d}>
    </AbsoluteFill>
  );
};
`,
);

write(
  "scenes/Scene04Customer.tsx",
  `import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { RESTO_HERO_COPY } from "../copy";
import { AnimatedCaption } from "../components/AnimatedCaption";
import { AnimatedHeadline } from "../components/AnimatedHeadline";
import { BistroNovaMenu } from "../components/BistroNovaMenu";
import { DevicePhone } from "../components/DevicePhone";
import { useRestoHeroLayout } from "../layout-context";

const LOCALES = ["ES", "FR", "EN", "IT"] as const;

export const Scene04Customer = () => {
  const frame = useCurrentFrame();
  const layout = useRestoHeroLayout();
  const localeIdx = Math.min(LOCALES.length - 1, Math.floor(frame / 55));
  const locale = LOCALES[localeIdx];
  const phoneW = layout.isVertical ? 270 : 300;

  return (
    <AbsoluteFill style={{ background: brand.gradients.hero, padding: layout.padX, display: "flex", flexDirection: layout.isVertical ? "column" : "row", alignItems: "center", gap: 40 }}>
      <${d} style={{ flex: 1 }}>
        <AnimatedHeadline text={RESTO_HERO_COPY.customer.headline} delay={6} size={layout.isVertical ? 36 : layout.headlineSize - 8} />
        <${d} style={{ height: 14 }} />
        <AnimatedCaption text={RESTO_HERO_COPY.customer.sub} delay={24} />
        <${d} style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
          {RESTO_HERO_COPY.customer.chips.map((chip, i) => (
            <span key={chip} style={{ padding: "8px 14px", borderRadius: brand.radii.pill, background: brand.colors.surface, border: \`1px solid \${brand.colors.border}\`, fontSize: 14, fontWeight: 600, color: brand.colors.accentMint, opacity: interpolate(frame, [30 + i * 8, 42 + i * 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>{chip}</span>
          ))}
        </${d}>
      </${d}>
      <DevicePhone width={phoneW}><BistroNovaMenu locale={locale} highlightDish /></DevicePhone>
    </AbsoluteFill>
  );
};
`,
);

write(
  "scenes/Scene05Operations.tsx",
  `import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { RESTO_HERO_COPY } from "../copy";
import { AnimatedCaption } from "../components/AnimatedCaption";
import { AnimatedHeadline } from "../components/AnimatedHeadline";
import { StatusPill } from "../components/StatusPill";
import { DevicePhone } from "../components/DevicePhone";
import { DeviceLaptop } from "../../fragtium-ad-horizontal/components/DeviceLaptop";
import { DeviceTablet } from "../../fragtium-ad-horizontal/components/DeviceTablet";
import { restoAssets } from "../assets";
import { useRestoHeroLayout } from "../layout-context";

export const Scene05Operations = () => {
  const frame = useCurrentFrame();
  const layout = useRestoHeroLayout();
  const activeStep = Math.min(RESTO_HERO_COPY.operations.steps.length - 1, Math.floor(frame / 42));

  return (
    <AbsoluteFill style={{ background: brand.gradients.hero, padding: layout.padX, display: "flex", flexDirection: "column", justifyContent: "center", gap: 28 }}>
      <${d} style={{ display: "flex", flexDirection: layout.isVertical ? "column" : "row", gap: 32, alignItems: layout.isVertical ? "stretch" : "center" }}>
        <${d} style={{ flex: 1 }}>
          <AnimatedHeadline text={RESTO_HERO_COPY.operations.headline} delay={4} size={layout.isVertical ? 36 : layout.headlineSize - 6} />
          <AnimatedCaption text={RESTO_HERO_COPY.operations.sub} delay={20} />
          <${d} style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 18 }}>
            {RESTO_HERO_COPY.operations.steps.map((step, i) => (
              <StatusPill key={step} label={step} active={i === activeStep} />
            ))}
          </${d}>
        </${d}>
        <${d} style={{ display: "flex", flexDirection: layout.isVertical ? "column" : "row", gap: 16, alignItems: "center", justifyContent: "center", opacity: interpolate(frame, [12, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.22, 1, 0.36, 1) }) }}>
          <DevicePhone width={layout.isVertical ? 200 : 220} screenshotSrc={restoAssets.menu} />
          <DeviceTablet src={restoAssets.dashboard} width={layout.isVertical ? 340 : 480} />
          <DeviceLaptop src={restoAssets.dashboard} width={layout.isVertical ? 360 : 520} />
        </${d}>
      </${d}>
    </AbsoluteFill>
  );
};
`,
);

write(
  "scenes/Scene06Data.tsx",
  `import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { RESTO_HERO_COPY } from "../copy";
import { AnimatedCaption } from "../components/AnimatedCaption";
import { AnimatedHeadline } from "../components/AnimatedHeadline";
import { DeviceLaptop } from "../../fragtium-ad-horizontal/components/DeviceLaptop";
import { restoAssets } from "../assets";
import { useRestoHeroLayout } from "../layout-context";

export const Scene06Data = () => {
  const frame = useCurrentFrame();
  const layout = useRestoHeroLayout();
  const lineIdx = Math.min(RESTO_HERO_COPY.data.lines.length - 1, Math.floor(frame / 55));

  return (
    <AbsoluteFill style={{ background: brand.gradients.hero, padding: layout.padX, display: "flex", flexDirection: layout.isVertical ? "column" : "row", alignItems: "center", gap: 36 }}>
      <${d} style={{ flex: 1 }}>
        <AnimatedHeadline text={RESTO_HERO_COPY.data.lines[lineIdx]} delay={4} size={layout.isVertical ? 38 : layout.headlineSize - 4} />
        <${d} style={{ height: 16 }} />
        <AnimatedCaption text={RESTO_HERO_COPY.data.feedback} delay={18} muted />
        <AnimatedCaption text={RESTO_HERO_COPY.data.reviews} delay={36} muted />
        <${d} style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
          {RESTO_HERO_COPY.data.dashboardLabels.map((label) => (
            <span key={label} style={{ padding: "8px 12px", borderRadius: brand.radii.inner, background: brand.colors.surface, border: \`1px solid \${brand.colors.border}\`, fontSize: 13, fontWeight: 600, color: brand.colors.textSecondary }}>{label}</span>
          ))}
        </${d}>
      </${d}>
      <DeviceLaptop src={restoAssets.dashboard} width={layout.isVertical ? 380 : 640} />
    </AbsoluteFill>
  );
};
`,
);

write(
  "scenes/Scene07Close.tsx",
  `import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { useVideoConfig } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { RESTO_HERO_COPY } from "../copy";
import { PrimaryButton } from "../../fragtium-ad/components/PrimaryButton";
import { DeviceLaptop } from "../../fragtium-ad-horizontal/components/DeviceLaptop";
import { DevicePhone } from "../components/DevicePhone";
import { BistroNovaMenu } from "../components/BistroNovaMenu";
import { CLOSE_HOLD_FRAMES } from "../timeline";
import { useRestoHeroLayout } from "../layout-context";
import { restoAssets } from "../assets";

export const Scene07Close = () => {
  const frame = useCurrentFrame();
  const layout = useRestoHeroLayout();
  const { durationInFrames } = useVideoConfig();
  const hold = frame >= durationInFrames - CLOSE_HOLD_FRAMES;
  const fade = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp", easing: Easing.bezier(0.22, 1, 0.36, 1) });

  return (
    <AbsoluteFill style={{ background: brand.gradients.cinematic, opacity: fade, justifyContent: "center", alignItems: "center", padding: layout.padX }}>
      <${d} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, zIndex: 2 }}>
        <Img src={staticFile("fragtium-favicon.ico")} style={{ width: 64, height: 64, borderRadius: 14 }} />
        <span style={{ fontSize: layout.isVertical ? 42 : 56, fontWeight: 700, color: brand.colors.textInverse, letterSpacing: "-0.03em" }}>{RESTO_HERO_COPY.close.brand}</span>
        <p style={{ margin: 0, fontSize: layout.subSize, color: brand.colors.textInverse, opacity: 0.88, textAlign: "center", maxWidth: 720, lineHeight: 1.35 }}>{RESTO_HERO_COPY.close.tagline}</p>
        <PrimaryButton style={{ marginTop: 8, fontSize: layout.isVertical ? 22 : 26 }}>{RESTO_HERO_COPY.close.cta}</PrimaryButton>
        <span style={{ fontSize: 18, color: brand.colors.accentMint, fontWeight: 600 }}>{RESTO_HERO_COPY.close.url}</span>
      </${d}>
      <${d} style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 24, paddingBottom: 40, opacity: 0.35, pointerEvents: "none" }}>
        <DevicePhone width={160}><BistroNovaMenu highlightDish={false} /></DevicePhone>
        <DeviceLaptop src={restoAssets.dashboard} width={320} />
      </${d}>
    </AbsoluteFill>
  );
};
`,
);

write(
  "RestoHeroVideo.tsx",
  `import { AbsoluteFill, Sequence } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { ParallaxBackdrop } from "../fragtium-ad/components/ParallaxBackdrop";
import { SceneShell } from "../fragtium-ad/components/SceneShell";
import { Subtitles } from "../fragtium-ad/components/Subtitles";
import { RESTO_HERO_SCENES, RESTO_HERO_FPS } from "./timeline";
import { buildRestoHeroSubtitles } from "./subtitle-cues";
import { RestoHeroLayoutProvider, type RestoHeroOrientation } from "./layout-context";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02Problems } from "./scenes/Scene02Problems";
import { Scene03Transform } from "./scenes/Scene03Transform";
import { Scene04Customer } from "./scenes/Scene04Customer";
import { Scene05Operations } from "./scenes/Scene05Operations";
import { Scene06Data } from "./scenes/Scene06Data";
import { Scene07Close } from "./scenes/Scene07Close";

const inter = loadFont("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });

type Props = { orientation: RestoHeroOrientation; showSubtitles?: boolean; withVoiceover?: boolean };

const Inner = ({ showSubtitles = true, withVoiceover = false }: Omit<Props, "orientation">) => {
  const t = RESTO_HERO_SCENES;
  return (
    <AbsoluteFill style={{ fontFamily: inter.fontFamily }}>
      <ParallaxBackdrop />
      <Sequence from={t.hook.from} durationInFrames={t.hook.durationInFrames}><SceneShell durationInFrames={t.hook.durationInFrames}><Scene01Hook /></SceneShell></Sequence>
      <Sequence from={t.problems.from} durationInFrames={t.problems.durationInFrames}><SceneShell durationInFrames={t.problems.durationInFrames}><Scene02Problems /></SceneShell></Sequence>
      <Sequence from={t.transform.from} durationInFrames={t.transform.durationInFrames}><SceneShell durationInFrames={t.transform.durationInFrames}><Scene03Transform /></SceneShell></Sequence>
      <Sequence from={t.customer.from} durationInFrames={t.customer.durationInFrames}><SceneShell durationInFrames={t.customer.durationInFrames}><Scene04Customer /></SceneShell></Sequence>
      <Sequence from={t.operations.from} durationInFrames={t.operations.durationInFrames}><SceneShell durationInFrames={t.operations.durationInFrames}><Scene05Operations /></SceneShell></Sequence>
      <Sequence from={t.data.from} durationInFrames={t.data.durationInFrames}><SceneShell durationInFrames={t.data.durationInFrames}><Scene06Data /></SceneShell></Sequence>
      <Sequence from={t.close.from} durationInFrames={t.close.durationInFrames}><SceneShell durationInFrames={t.close.durationInFrames}><Scene07Close /></SceneShell></Sequence>
      {showSubtitles ? <Subtitles cues={buildRestoHeroSubtitles()} /> : null}
    </AbsoluteFill>
  );
};

export const RestoHeroVideo = ({ orientation, showSubtitles = true }: Props) => (
  <RestoHeroLayoutProvider orientation={orientation}>
    <Inner showSubtitles={showSubtitles} />
  </RestoHeroLayoutProvider>
);

export const HorizontalVideo = () => <RestoHeroVideo orientation="horizontal" />;
export const VerticalVideo = () => <RestoHeroVideo orientation="vertical" />;
`,
);

write(
  "subtitle-cues.ts",
  `import type { SubtitleCueLine } from "../fragtium-ad/components/Subtitles";
import { RESTO_HERO_COPY, RESTO_HERO_VOICEOVER_SCRIPT } from "./copy";
import { RESTO_HERO_DURATION_FRAMES } from "./timeline";

/** Subtítulos opcionales — mismo ritmo que copy en pantalla */
export function buildRestoHeroSubtitles(): SubtitleCueLine[] {
  const texts = [
    RESTO_HERO_COPY.hook.line1,
    RESTO_HERO_COPY.hook.line2,
    ...RESTO_HERO_COPY.problems,
    RESTO_HERO_COPY.transform.line1,
    RESTO_HERO_COPY.transform.line2,
    RESTO_HERO_COPY.customer.headline,
    RESTO_HERO_COPY.operations.headline,
    ...RESTO_HERO_COPY.data.lines,
    RESTO_HERO_COPY.close.tagline,
    RESTO_HERO_COPY.close.cta,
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

export { RESTO_HERO_VOICEOVER_SCRIPT };
`,
);

console.log("Generated scenes 04-07 and main video");
