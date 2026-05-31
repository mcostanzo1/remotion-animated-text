import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { useHorizontalCopy } from "../horizontal-locale";

export const ProofHorizontalScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const copy = useHorizontalCopy();

  const rise = spring({
    frame: frame - 8,
    fps,
    config: { damping: 16, mass: 0.9, stiffness: 120 },
  });

  const boardY = interpolate(rise, [0, 1], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: brand.space.page,
        paddingBottom: 120,
      }}
    >
      <div style={{ width: "100%", maxWidth: 1120, transform: `translateY(${boardY}px)` }}>
        <div
          style={{
            textAlign: "center",
            fontSize: 42,
            fontWeight: 700,
            color: brand.colors.text,
            letterSpacing: "-0.03em",
            marginBottom: 12,
            opacity: interpolate(frame, [0, 14], [0, 1], {
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.33, 1, 0.68, 1),
            }),
          }}
        >
          {copy.proof.headline}
        </div>
        <div
          style={{
            textAlign: "center",
            fontSize: 22,
            color: brand.colors.textSecondary,
            marginBottom: 36,
            opacity: interpolate(frame, [8, 22], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {copy.proof.subline}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {copy.proof.stats.map((s, i) => {
            const start = 14 + i * 18;
            const sSpring = spring({
              frame: frame - start,
              fps,
              config: { damping: 14, stiffness: 140, mass: 0.65 },
            });
            const scale = interpolate(sSpring, [0, 1], [0.94, 1], {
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
                  padding: "22px 28px",
                  borderRadius: brand.radii.card,
                  background: brand.colors.surface,
                  border: `1px solid ${brand.colors.border}`,
                  boxShadow: brand.shadow.soft,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: 28,
                }}
              >
                <div
                  style={{
                    fontSize: 24,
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
                    fontSize: 52,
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
