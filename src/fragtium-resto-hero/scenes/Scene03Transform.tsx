import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { useRestoHeroCopy } from "../resto-hero-locale";
import { AnimatedHeadline } from "../components/AnimatedHeadline";
import { BistroNovaMenu } from "../components/BistroNovaMenu";
import { DevicePhone } from "../components/DevicePhone";
import { FeatureBubble } from "../components/FeatureBubble";
import { scaleDevice, useRestoHeroLayout } from "../layout-context";
import { verticalSceneShell, verticalTextBlock, verticalVisualSection } from "../vertical-layout";

const FEATURE_EMOJIS = ["🎬", "🌍", "🍽️", "💳", "⭐", "📈"] as const;

const FEATURE_LAYOUT = [
  { offsetX: -210, offsetY: -95 },
  { offsetX: 0, offsetY: -155 },
  { offsetX: 210, offsetY: -85 },
  { offsetX: -235, offsetY: 55 },
  { offsetX: 225, offsetY: 65 },
  { offsetX: 0, offsetY: 155 },
] as const;

const FEATURE_LAYOUT_VERTICAL = [
  { offsetX: -115, offsetY: -120 },
  { offsetX: 115, offsetY: -115 },
  { offsetX: -125, offsetY: -25 },
  { offsetX: 125, offsetY: -20 },
  { offsetX: -120, offsetY: 70 },
  { offsetX: 120, offsetY: 75 },
] as const;

const BUBBLE_STAGGER = 14;
const BUBBLE_START = 52;

export const Scene03Transform = () => {
  const frame = useCurrentFrame();
  const copy = useRestoHeroCopy();
  const { fps } = useVideoConfig();
  const layout = useRestoHeroLayout();
  const isVertical = layout.isVertical;

  const morph = spring({ frame: frame - 36, fps, config: { damping: 18, stiffness: 90, mass: 0.8 } });
  const pdfOp = interpolate(frame, [0, 45], [1, 0], { extrapolateRight: "clamp" });
  const menuOp = interpolate(morph, [0, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const phoneReveal = spring({
    frame: frame - 20,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.65 },
  });
  const phoneScale = interpolate(phoneReveal, [0, 1], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const phoneW = scaleDevice(layout, isVertical ? 320 : 340);
  const featureLayout = isVertical ? FEATURE_LAYOUT_VERTICAL : FEATURE_LAYOUT;
  const features = copy.transform.features.map((label, i) => ({
    label,
    emoji: FEATURE_EMOJIS[i],
    offsetX: featureLayout[i].offsetX,
    offsetY: featureLayout[i].offsetY,
  }));
  const stageW = scaleDevice(layout, isVertical ? 400 : 720);
  const stageH = scaleDevice(layout, isVertical ? 700 : 720);

  return (
    <AbsoluteFill style={{ background: brand.gradients.hero }}>
      <div
        style={
          isVertical
            ? verticalSceneShell(layout, 28)
            : {
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 40,
                padding: layout.padX,
              }
        }
      >
        <div
          style={{
            ...(isVertical ? verticalTextBlock(layout) : {}),
            flex: isVertical ? undefined : "0 0 38%",
            maxWidth: isVertical ? layout.contentMaxWidth : 520,
            zIndex: 2,
          }}
        >
          <AnimatedHeadline
            text={copy.transform.line1}
            delay={8}
            size={layout.headlineSize}
            align={isVertical ? "center" : "left"}
          />
          <div style={{ height: 12 }} />
          <AnimatedHeadline
            text={copy.transform.line2}
            delay={28}
            size={layout.headlineSize}
            color={brand.colors.accentMint}
            align={isVertical ? "center" : "left"}
          />
        </div>

        <div
          style={{
            flex: isVertical ? undefined : 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            maxWidth: isVertical ? layout.contentMaxWidth : undefined,
            ...(isVertical ? verticalVisualSection() : {}),
          }}
        >
          <div
            style={{
              position: "relative",
              width: stageW,
              height: stageH,
              margin: isVertical ? "0 auto" : undefined,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: `translate(-50%, -50%) scale(${phoneScale})`,
                zIndex: 5,
              }}
            >
              <div style={{ position: "relative" }}>
                <div style={{ visibility: "hidden", pointerEvents: "none" }}>
                  <DevicePhone width={phoneW}>
                    <BistroNovaMenu locale={copy.menuLocale} />
                  </DevicePhone>
                </div>
                <div style={{ position: "absolute", left: 0, top: 0, opacity: pdfOp, pointerEvents: "none" }}>
                  <DevicePhone width={phoneW}>
                    <div style={{ width: "100%", height: "100%", background: "#f0f0eb" }} />
                  </DevicePhone>
                </div>
                <div style={{ position: "absolute", left: 0, top: 0, opacity: menuOp }}>
                  <DevicePhone width={phoneW}>
                    <BistroNovaMenu locale={copy.menuLocale} />
                  </DevicePhone>
                </div>
              </div>
            </div>

            {features.map((f, i) => (
              <FeatureBubble
                key={f.label}
                label={f.label}
                emoji={f.emoji}
                offsetX={Math.round(f.offsetX * layout.deviceScale)}
                offsetY={Math.round(f.offsetY * layout.deviceScale)}
                delay={BUBBLE_START + i * BUBBLE_STAGGER}
              />
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
