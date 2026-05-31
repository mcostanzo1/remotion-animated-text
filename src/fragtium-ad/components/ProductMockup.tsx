import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { brand } from "../brand";

type Props = {
  scaleBoost?: number;
};

/**
 * Abstract product chrome (no scraped screenshots — matches landing card language).
 * Reads as “QR menu / dashboard” with mint + gold accents from Fragtium UI.
 */
export const ProductMockup = ({ scaleBoost = 1 }: Props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const breathe = spring({
    frame,
    fps,
    config: { damping: 18, mass: 0.7, stiffness: 86 },
  });

  const zoom = interpolate(breathe, [0, 1], [0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const parallax = interpolate(frame, [0, 120], [0, 18], {
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    extrapolateRight: "clamp",
  });

  const scale = zoom * scaleBoost;

  return (
    <div
      style={{
        transform: `scale(${scale}) translateY(${parallax * 0.15}px)`,
        width: 520,
        maxWidth: "88%",
      }}
    >
      <div
        style={{
          background: brand.colors.surface,
          borderRadius: brand.radii.cardLg,
          boxShadow: brand.shadow.cardHover,
          border: `1px solid ${brand.colors.border}`,
          padding: brand.space.cardPad,
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: brand.colors.text,
              letterSpacing: "-0.03em",
            }}
          >
            Fragtium
          </div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: brand.colors.accentMint,
              letterSpacing: "-0.02em",
            }}
          >
            Live menu
          </div>
        </div>
        <div
          style={{
            borderRadius: brand.radii.inner,
            background: brand.colors.bg,
            padding: 20,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              height: 200,
              borderRadius: 12,
              background: `linear-gradient(135deg, ${brand.colors.primaryLight} 0%, #dbece6 100%)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 64,
            }}
          >
            📱
          </div>
          <div
            style={{
              marginTop: 14,
              fontSize: 20,
              fontWeight: 600,
              color: brand.colors.text,
            }}
          >
            Seasonal tasting · Photo + video
          </div>
          <div style={{ marginTop: 6, fontSize: 17, color: brand.colors.textSecondary }}>
            Guest scans QR — orders in four languages.
          </div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <div
            style={{
              flex: 1,
              padding: "14px 16px",
              borderRadius: brand.radii.inner,
              background: brand.colors.primaryDark,
              color: brand.colors.textInverse,
              fontWeight: 600,
              fontSize: 17,
              textAlign: "center",
            }}
          >
            Order
          </div>
          <div
            style={{
              flex: 1,
              padding: "14px 16px",
              borderRadius: brand.radii.inner,
              border: `2px solid ${brand.colors.accentMint}`,
              color: brand.colors.accentMint,
              fontWeight: 600,
              fontSize: 17,
              textAlign: "center",
            }}
          >
            Book table
          </div>
        </div>
      </div>
    </div>
  );
};
