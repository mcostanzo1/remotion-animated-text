import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../brand";
import { ProductMockup } from "../components/ProductMockup";

export const ProductScene = () => {
  const frame = useCurrentFrame();

  const titleY = interpolate(frame, [0, 36], [28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const subtitleOp = interpolate(frame, [22, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        paddingTop: 100,
        paddingBottom: 160,
        paddingLeft: brand.space.page,
        paddingRight: brand.space.page,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div
          style={{
            fontSize: 44,
            fontWeight: 700,
            color: brand.colors.text,
            textAlign: "center",
            letterSpacing: "-0.035em",
            lineHeight: 1.05,
            maxWidth: 880,
          }}
        >
          One dashboard for QR menus, reservations & payments
        </div>
        <div
          style={{
            fontSize: 26,
            fontWeight: 500,
            color: brand.colors.textSecondary,
            textAlign: "center",
            maxWidth: 820,
            lineHeight: 1.4,
            opacity: subtitleOp,
          }}
        >
          Everything your guests touch—photos, video, translations, orders—without
          duct-taping tools together.
        </div>
        <div style={{ marginTop: 20 }}>
          <ProductMockup />
        </div>
      </div>
    </AbsoluteFill>
  );
};
