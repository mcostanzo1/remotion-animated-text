import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../brand";

const ROWS: { icon: string; title: string; body: string }[] = [
  {
    icon: "🌍",
    title: "Auto-translated menus",
    body: "Spanish, English, Italian & French—guests order without friction.",
  },
  {
    icon: "✨",
    title: "AI automation",
    body: "Campaigns, recommendations & upsells driven by real behaviour.",
  },
  {
    icon: "⚡",
    title: "Ops in real time",
    body: "Floor, kitchen & admin stay synced—fewer errors, faster turns.",
  },
];

export const FeaturesScene = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: brand.space.page,
        paddingBottom: 200,
      }}
    >
      <div style={{ maxWidth: 920, width: "100%" }}>
        <div
          style={{
            fontSize: 20,
            fontWeight: 600,
            color: brand.colors.accentMint,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: 12,
            opacity: interpolate(frame, [0, 14], [0, 1], {
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.33, 1, 0.68, 1),
            }),
          }}
        >
          Feature focus
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 700,
            color: brand.colors.text,
            letterSpacing: "-0.035em",
            lineHeight: 1.08,
            marginBottom: 36,
            opacity: interpolate(frame, [6, 22], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Attract. Convert. Bring them back.
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {ROWS.map((row, i) => {
            const start = 18 + i * 22;
            const y = interpolate(frame, [start, start + 26], [36, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.22, 1, 0.36, 1),
            });
            const op = interpolate(frame, [start, start + 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={row.title}
                style={{
                  transform: `translateY(${y}px)`,
                  opacity: op,
                  display: "flex",
                  gap: 20,
                  padding: 24,
                  borderRadius: brand.radii.card,
                  background: brand.colors.surface,
                  border: `1px solid ${brand.colors.border}`,
                  boxShadow: brand.shadow.soft,
                }}
              >
                <div style={{ fontSize: 44, lineHeight: 1 }}>{row.icon}</div>
                <div>
                  <div
                    style={{
                      fontSize: 28,
                      fontWeight: 700,
                      color: brand.colors.text,
                      marginBottom: 6,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {row.title}
                  </div>
                  <div
                    style={{
                      fontSize: 22,
                      color: brand.colors.textSecondary,
                      lineHeight: 1.4,
                    }}
                  >
                    {row.body}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
