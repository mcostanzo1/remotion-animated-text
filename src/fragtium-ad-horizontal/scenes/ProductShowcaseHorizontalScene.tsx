import type { ReactNode } from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { productImages } from "../productImages";
import { DeviceLaptop } from "../components/DeviceLaptop";
import { DeviceTablet } from "../components/DeviceTablet";
import { useHorizontalCopy } from "../horizontal-locale";

const ShotChrome = ({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string;
  title: string;
  body: string;
  children: ReactNode;
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, 22], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 64,
        paddingLeft: 72,
        paddingRight: 72,
      }}
    >
      <div style={{ flex: 1, maxWidth: 560, opacity: t }}>
        <div
          style={{
            fontSize: 17,
            fontWeight: 600,
            color: brand.colors.accentMint,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            fontSize: 40,
            fontWeight: 700,
            color: brand.colors.text,
            letterSpacing: "-0.035em",
            lineHeight: 1.08,
            marginBottom: 14,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 500,
            color: brand.colors.textSecondary,
            lineHeight: 1.45,
          }}
        >
          {body}
        </div>
      </div>
      <div style={{ flex: 1.05, display: "flex", justifyContent: "center" }}>{children}</div>
    </AbsoluteFill>
  );
};

export const ProductShowcaseHorizontalScene = () => {
  const copy = useHorizontalCopy();
  const [a, b, c] = copy.product.shots;

  return (
    <AbsoluteFill>
      <Sequence durationInFrames={90}>
        <ShotChrome eyebrow={a.eyebrow} title={a.title} body={a.body}>
          <DeviceLaptop src={productImages.home} width={760} />
        </ShotChrome>
      </Sequence>
      <Sequence from={90} durationInFrames={90}>
        <ShotChrome eyebrow={b.eyebrow} title={b.title} body={b.body}>
          <DeviceTablet src={productImages.productos} width={780} />
        </ShotChrome>
      </Sequence>
      <Sequence from={180} durationInFrames={90}>
        <ShotChrome eyebrow={c.eyebrow} title={c.title} body={c.body}>
          <DeviceLaptop src={productImages.clientes} width={760} />
        </ShotChrome>
      </Sequence>
    </AbsoluteFill>
  );
};
