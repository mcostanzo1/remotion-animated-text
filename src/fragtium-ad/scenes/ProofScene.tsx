import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "../brand";

const STATS: { label: string; value: string; accent: "mint" | "gold" }[] = [
  { label: "More returning guests", value: "+22%", accent: "mint" },
  { label: "Less ops busywork", value: "−35%", accent: "gold" },
  { label: "Lift in average ticket", value: "+17%", accent: "mint" },
];

export const ProofScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rise = spring({
    frame: frame - 8,
    fps,
    config: { damping: 16, mass: 0.9, stiffness: 120 },
  });

  const boardY = interpolate(rise, [0, 1], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: brand.space.page,
        paddingBottom: 200,
      }}
    >
      <div style={{ width: "100%", maxWidth: 920, transform: `translateY(${boardY}px)` }}>
        <div
          style={{
            textAlign: "center",
            fontSize: 40,
            fontWeight: 700,
            color: brand.colors.text,
            letterSpacing: "-0.03em",
            marginBottom: 14,
            opacity: interpolate(frame, [0, 16], [0, 1], {
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.33, 1, 0.68, 1),
            }),
          }}
        >
          Proof that compounds from day one
        </div>
        <div
          style={{
            textAlign: "center",
            fontSize: 24,
            color: brand.colors.textSecondary,
            marginBottom: 40,
            opacity: interpolate(frame, [8, 26], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          When guests understand better, they buy more—then automation brings them back.
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {STATS.map((s, i) => {
            const start = 14 + i * 18;
            const sSpring = spring({
              frame: frame - start,
              fps,
              config: { damping: 14, stiffness: 140, mass: 0.65 },
            });
            const scale = interpolate(sSpring, [0, 1], [0.92, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const color =
              s.accent === "mint" ? brand.colors.accentMint : brand.colors.accentGold;
            return (
              <div
                key={s.label}
                style={{
                  transform: `scale(${scale})`,
                  padding: "28px 32px",
                  borderRadius: brand.radii.card,
                  background: brand.colors.surface,
                  border: `1px solid ${brand.colors.border}`,
                  boxShadow: brand.shadow.soft,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: 24,
                }}
              >
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 600,
                    color: brand.colors.text,
                    flex: 1,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {s.label}
                </div>
                <div
                  style={{
                    fontSize: 56,
                    fontWeight: 800,
                    color,
                    letterSpacing: "-0.04em",
                  }}
                >
                  {s.value}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
