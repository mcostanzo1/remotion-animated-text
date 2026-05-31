import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { useRestoHeroCopy } from "../resto-hero-locale";
import { AnimatedCaption } from "../components/AnimatedCaption";
import { AnimatedHeadline } from "../components/AnimatedHeadline";
import { BistroNovaMenu } from "../components/BistroNovaMenu";
import { DevicePhone } from "../components/DevicePhone";
import { FloorPlanDashboard } from "../components/operations/FloorPlanDashboard";
import { KitchenKanbanBoard } from "../components/operations/KitchenKanbanBoard";
import { StatusPill } from "../components/StatusPill";
import { DeviceLaptop } from "../../fragtium-ad-horizontal/components/DeviceLaptop";
import { DeviceTablet } from "../../fragtium-ad-horizontal/components/DeviceTablet";
import { scaleDevice, useRestoHeroLayout } from "../layout-context";
import { verticalColumnFill, verticalStage, verticalTextBlock } from "../vertical-layout";

export const Scene05Operations = () => {
  const frame = useCurrentFrame();
  const copy = useRestoHeroCopy();
  const layout = useRestoHeroLayout();
  const isVertical = layout.isVertical;
  const activeStep = Math.min(copy.operations.steps.length - 1, Math.floor(frame / 42));

  const devicesOpacity = interpolate(frame, [12, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill
      style={{
        background: brand.gradients.hero,
        ...(isVertical
          ? verticalColumnFill(layout, 28)
          : {
              paddingLeft: layout.padX,
              paddingRight: layout.padX,
              paddingBottom: layout.padY,
              paddingTop: layout.padY,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: 28,
              boxSizing: "border-box",
            }),
      }}
    >
      <div style={isVertical ? { ...verticalStage(layout), gap: 28 } : { width: "100%" }}>
        <div
          style={{
            display: "flex",
            flexDirection: isVertical ? "column" : "row",
            gap: 32,
            alignItems: "center",
            width: "100%",
          }}
        >
          <div style={{ ...(isVertical ? verticalTextBlock(layout) : {}), flex: isVertical ? undefined : 1 }}>
            <AnimatedHeadline
              text={copy.operations.headline}
              delay={4}
              size={layout.headlineSize - 6}
              align={isVertical ? "center" : "left"}
            />
            <AnimatedCaption text={copy.operations.sub} delay={20} align={isVertical ? "center" : "left"} />
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginTop: 18,
                justifyContent: isVertical ? "center" : "flex-start",
              }}
            >
              {copy.operations.steps.map((step, i) => (
                <StatusPill key={step} label={step} active={i === activeStep} />
              ))}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: isVertical ? "column" : "row",
              gap: 16,
              alignItems: "center",
              justifyContent: "center",
              opacity: devicesOpacity,
              flex: isVertical ? undefined : 1.2,
              width: isVertical ? "100%" : undefined,
            }}
          >
            <DevicePhone width={scaleDevice(layout, isVertical ? 228 : 200)}>
              <BistroNovaMenu locale={copy.menuLocale} highlightDish scrollDurationFrames={280} />
            </DevicePhone>
            <DeviceTablet width={scaleDevice(layout, isVertical ? 420 : 440)}>
              <KitchenKanbanBoard />
            </DeviceTablet>
            <DeviceLaptop width={scaleDevice(layout, isVertical ? 500 : 500)}>
              <FloorPlanDashboard />
            </DeviceLaptop>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
