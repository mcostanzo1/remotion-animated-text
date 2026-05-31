import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { useRestoHeroCopy } from "../resto-hero-locale";
import { AnimatedHeadline } from "../components/AnimatedHeadline";
import { DarkStage } from "../components/DarkStage";
import { DevicePhone } from "../components/DevicePhone";
import { PDF_MENU_SCROLL_MAX, PdfMenuMockup } from "../components/PdfMenuMockup";
import { QRMinimal } from "../components/QRMinimal";
import { QrToPhoneArrow } from "../components/QrToPhoneArrow";
import { scaleDevice, useRestoHeroLayout } from "../layout-context";
import { verticalColumnFill, verticalTextBlock, verticalVisualSection } from "../vertical-layout";

export const Scene01Hook = () => {
  const frame = useCurrentFrame();
  const copy = useRestoHeroCopy();
  const layout = useRestoHeroLayout();
  const isVertical = layout.isVertical;
  const phoneW = scaleDevice(layout, isVertical ? 360 : 480);
  const qrSize = scaleDevice(layout, isVertical ? 112 : 118);
  const menuScale = phoneW / 300;
  const zoom = interpolate(frame, [60, 140], [1, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const scrollMax = PDF_MENU_SCROLL_MAX * menuScale;
  const scroll = interpolate(frame, [35, 140], [0, scrollMax], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  return (
    <DarkStage>
      <AbsoluteFill
        style={
          isVertical
            ? verticalColumnFill(layout, 32)
            : {
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 48,
                padding: layout.padY,
                paddingLeft: layout.padX,
                paddingRight: layout.padX,
              }
        }
      >
        <div
          style={{
            ...(isVertical ? verticalTextBlock(layout) : {}),
            flex: isVertical ? undefined : "0 0 42%",
            maxWidth: isVertical ? layout.contentMaxWidth : 560,
            zIndex: 2,
          }}
        >
          <AnimatedHeadline
            text={copy.hook.line1}
            delay={18}
            color={brand.colors.textInverse}
            align={isVertical ? "center" : "left"}
            size={isVertical ? layout.headlineSize : 52}
          />
          <div style={{ height: 16 }} />
          <AnimatedHeadline
            text={copy.hook.line2}
            delay={52}
            color={brand.colors.accentGold}
            align={isVertical ? "center" : "left"}
            size={isVertical ? layout.headlineSize - 10 : 44}
            weight={600}
          />
        </div>

        <div
          style={{
            flex: isVertical ? undefined : 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${zoom})`,
            transformOrigin: "center center",
            zIndex: 1,
            width: "100%",
            maxWidth: isVertical ? layout.contentMaxWidth : undefined,
            flexShrink: isVertical ? 0 : undefined,
            ...(isVertical ? verticalVisualSection() : {}),
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: isVertical ? "column" : "row",
              alignItems: "center",
              justifyContent: "center",
              gap: isVertical ? 14 : 12,
              width: isVertical ? "100%" : undefined,
            }}
          >
            <QRMinimal size={qrSize} delay={8} />
            <QrToPhoneArrow delay={24} vertical={isVertical} />
            <DevicePhone width={phoneW}>
              <PdfMenuMockup scrollOffset={scroll} scale={menuScale} />
            </DevicePhone>
          </div>
        </div>
      </AbsoluteFill>
    </DarkStage>
  );
};
