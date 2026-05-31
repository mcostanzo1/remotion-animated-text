import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { useRestoHeroCopy } from "../resto-hero-locale";
import { PrimaryButton } from "../../fragtium-ad/components/PrimaryButton";
import { DeviceLaptop } from "../../fragtium-ad-horizontal/components/DeviceLaptop";
import { DevicePhone } from "../components/DevicePhone";
import { BistroNovaMenu } from "../components/BistroNovaMenu";
import { scaleDevice, useRestoHeroLayout } from "../layout-context";
import { restoAssets } from "../assets";
import { verticalColumnFill, verticalDecorBottomPad, verticalStage } from "../vertical-layout";

export const Scene07Close = () => {
  const frame = useCurrentFrame();
  const copy = useRestoHeroCopy();
  const layout = useRestoHeroLayout();
  const isVertical = layout.isVertical;
  const fade = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill
      style={{
        background: brand.gradients.cinematic,
        opacity: fade,
        ...(isVertical
          ? verticalColumnFill(layout, 20)
          : {
              justifyContent: "center",
              alignItems: "center",
              paddingLeft: layout.padX,
              paddingRight: layout.padX,
              paddingBottom: layout.padY,
              paddingTop: layout.padY,
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
            }),
      }}
    >
      <div
        style={{
          ...(isVertical ? verticalStage(layout) : {}),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontSize: isVertical ? layout.headlineSize : 56,
            fontWeight: 700,
            color: brand.colors.textInverse,
            letterSpacing: "-0.03em",
            textAlign: "center",
          }}
        >
          {copy.close.brand}
        </span>
        <p
          style={{
            margin: 0,
            fontSize: layout.subSize,
            color: brand.colors.textInverse,
            opacity: 0.88,
            textAlign: "center",
            maxWidth: isVertical ? layout.contentMaxWidth : 720,
            lineHeight: 1.35,
          }}
        >
          {copy.close.tagline}
        </p>
        <PrimaryButton style={{ marginTop: 8, fontSize: isVertical ? layout.subSize - 4 : 26 }}>
          {copy.close.cta}
        </PrimaryButton>
        <span style={{ fontSize: layout.captionSize, color: brand.colors.accentMint, fontWeight: 600 }}>
          {copy.close.url}
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          gap: 24,
          paddingBottom: isVertical ? verticalDecorBottomPad(layout) : 40,
          opacity: 0.35,
          pointerEvents: "none",
        }}
      >
        <DevicePhone width={scaleDevice(layout, isVertical ? 192 : 160)}>
          <BistroNovaMenu highlightDish={false} />
        </DevicePhone>
        <DeviceLaptop src={restoAssets.dashboard} width={scaleDevice(layout, isVertical ? 384 : 320)} />
      </div>
    </AbsoluteFill>
  );
};
