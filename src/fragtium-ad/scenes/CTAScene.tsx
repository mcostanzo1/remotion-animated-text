import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { brand } from "../brand";
import { PrimaryButton } from "../components/PrimaryButton";

export const CTAScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: frame - 6,
    fps,
    config: { damping: 13, stiffness: 128, mass: 0.72 },
  });

  const panelScale = interpolate(pop, [0, 1], [0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const glowPulse = interpolate(
    frame % fps,
    [0, fps / 2],
    [0.65, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.sin),
    },
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: brand.space.page,
        paddingBottom: 240,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 880,
          transform: `scale(${panelScale})`,
          borderRadius: brand.radii.cardLg,
          padding: 48,
          background: brand.gradients.cinematic,
          boxShadow: brand.shadow.cardHover,
          border: `1px solid rgba(255,255,255,0.08)`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: -40,
            background: brand.gradients.mintGold,
            opacity: 0.12 * glowPulse,
            filter: "blur(48px)",
          }}
        />
        <div style={{ position: "relative" }}>
          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: brand.colors.accentMint,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginBottom: 16,
              opacity: interpolate(frame, [0, 14], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            Get started
          </div>
          <div
            style={{
              fontSize: 52,
              fontWeight: 700,
              color: brand.colors.textInverse,
              letterSpacing: "-0.035em",
              lineHeight: 1.05,
              marginBottom: 20,
              opacity: interpolate(frame, [6, 22], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.33, 1, 0.68, 1),
              }),
            }}
          >
            Start growing with Fragtium today
          </div>
          <div
            style={{
              fontSize: 26,
              fontWeight: 500,
              color: "rgba(242,242,242,0.78)",
              lineHeight: 1.45,
              marginBottom: 36,
              opacity: interpolate(frame, [14, 30], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            Create a free account in under a minute—no hardware, no app store rabbit holes.
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 16,
              opacity: interpolate(frame, [22, 40], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <PrimaryButton>Get started free</PrimaryButton>
            <div
              style={{
                fontSize: 21,
                fontWeight: 500,
                color: brand.colors.accentGold,
                letterSpacing: "-0.01em",
              }}
            >
              testing.fragtium.com
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
