import type { ReactNode } from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { productImages } from "../productImages";
import { DeviceLaptop } from "../components/DeviceLaptop";
import { DeviceTablet } from "../components/DeviceTablet";
import { useHorizontalCopy } from "../horizontal-locale";

const FeatureShot = ({
  kicker,
  title,
  body,
  children,
}: {
  kicker: string;
  title: string;
  body: string;
  children: ReactNode;
}) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 1, 0.68, 1),
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        paddingLeft: 72,
        paddingRight: 72,
        gap: 56,
      }}
    >
      <div style={{ flex: 1, maxWidth: 540, opacity: op }}>
        <div
          style={{
            fontSize: 16,
            fontWeight: 600,
            color: brand.colors.accentMint,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: 10,
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            fontSize: 38,
            fontWeight: 700,
            color: brand.colors.text,
            letterSpacing: "-0.035em",
            lineHeight: 1.08,
            marginBottom: 12,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 21,
            fontWeight: 500,
            color: brand.colors.textSecondary,
            lineHeight: 1.45,
          }}
        >
          {body}
        </div>
      </div>
      <div style={{ flex: 1.08, display: "flex", justifyContent: "center" }}>{children}</div>
    </AbsoluteFill>
  );
};

export const FeaturesDevicesHorizontalScene = () => {
  const copy = useHorizontalCopy();
  const [a, b, c] = copy.features.shots;

  return (
    <AbsoluteFill>
      <Sequence durationInFrames={100}>
        <FeatureShot kicker={a.kicker} title={a.title} body={a.body}>
          <DeviceLaptop src={productImages.reservas} width={700} />
        </FeatureShot>
      </Sequence>
      <Sequence from={100} durationInFrames={100}>
        <FeatureShot kicker={b.kicker} title={b.title} body={b.body}>
          <DeviceTablet src={productImages.resenias} width={720} />
        </FeatureShot>
      </Sequence>
      <Sequence from={200} durationInFrames={100}>
        <FeatureShot kicker={c.kicker} title={c.title} body={c.body}>
          <DeviceLaptop src={productImages.cobro} width={700} />
        </FeatureShot>
      </Sequence>
    </AbsoluteFill>
  );
};
