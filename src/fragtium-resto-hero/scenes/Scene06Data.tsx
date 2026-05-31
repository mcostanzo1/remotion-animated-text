import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { useRestoHeroCopy } from "../resto-hero-locale";
import { AnimatedCaption } from "../components/AnimatedCaption";
import { AnimatedHeadline } from "../components/AnimatedHeadline";
import { CustomerJourneyAnimation } from "../components/CustomerJourneyAnimation";
import { useRestoHeroLayout } from "../layout-context";
import { verticalColumnFill, verticalStage, verticalTextBlock, verticalVisualSection } from "../vertical-layout";

const PHASE_STARTS = [0, 58, 108, 198, 232, 268] as const;

export const Scene06Data = () => {
  const frame = useCurrentFrame();
  const copy = useRestoHeroCopy();
  const layout = useRestoHeroLayout();
  const isVertical = layout.isVertical;

  let phaseIdx = 0;
  for (let i = PHASE_STARTS.length - 1; i >= 0; i--) {
    if (frame >= PHASE_STARTS[i]) {
      phaseIdx = i;
      break;
    }
  }
  const phaseCaption = copy.data.phases[phaseIdx];

  const captionOpacity = interpolate(frame % 50, [0, 8, 42, 50], [0.7, 1, 1, 0.7], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stageW = isVertical ? Math.min(layout.contentMaxWidth, 520) : 720;
  const stageH = isVertical ? 520 : 440;

  return (
    <AbsoluteFill
      style={{
        background: brand.gradients.hero,
        ...(isVertical
          ? verticalColumnFill(layout, 28)
          : {
              padding: layout.padX,
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 40,
            }),
      }}
    >
      <div
        style={
          isVertical
            ? { ...verticalStage(layout), gap: 28, width: "100%" }
            : { display: "flex", width: "100%", alignItems: "center", gap: 40 }
        }
      >
        <div style={{ ...(isVertical ? verticalTextBlock(layout) : {}), flex: isVertical ? undefined : "0 0 38%", minWidth: 0 }}>
          <AnimatedHeadline
            text={copy.data.headline}
            delay={4}
            size={layout.headlineSize - 4}
            align={isVertical ? "center" : "left"}
          />
          <div style={{ height: 14 }} />
          <AnimatedCaption text={copy.data.sub} delay={16} muted align={isVertical ? "center" : "left"} />
          <p
            style={{
              margin: "18px 0 0",
              fontSize: layout.captionSize,
              fontWeight: 700,
              color: brand.colors.accentMint,
              textAlign: isVertical ? "center" : "left",
              opacity: captionOpacity,
              minHeight: 28,
            }}
          >
            {phaseCaption}
          </p>
        </div>

        <div style={isVertical ? verticalVisualSection() : undefined}>
          <CustomerJourneyAnimation width={stageW} height={stageH} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
