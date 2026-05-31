import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Img, staticFile } from "remotion";
import { brand } from "../brand";

const WORDS = ["SCAN", "SEE", "ORDER"] as const;

export const HookScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headlineOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const preScale = interpolate(frame, [12, 45], [1.08, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: brand.space.page,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: brand.gradients.cinematic,
          opacity: interpolate(frame, [0, 72], [1, 0], {
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.4, 0, 0.2, 1),
          }),
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 70% at 50% 42%, rgba(26,26,26,0.72) 0%, rgba(26,26,26,0.35) 45%, transparent 100%)",
          pointerEvents: "none",
          opacity: interpolate(frame, [40, 86], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: headlineOpacity,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Img
            src={staticFile("fragtium-favicon.ico")}
            style={{ width: 52, height: 52, borderRadius: 12 }}
          />
          <span
            style={{
              fontSize: 28,
              fontWeight: 600,
              color: frame > 58 ? brand.colors.text : brand.colors.textInverse,
              letterSpacing: "-0.03em",
            }}
          >
            Fragtium
          </span>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          transform: `scale(${preScale})`,
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: brand.colors.accentMint,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            opacity: interpolate(frame, [0, 18], [0, 1], {
              extrapolateRight: "clamp",
            }),
            marginBottom: 8,
          }}
        >
          AI-powered
        </div>
        <div
          style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "center" }}
        >
          {WORDS.map((word, i) => {
            const start = 6 + i * 10;
            const pop = spring({
              frame: frame - start,
              fps,
              config: { damping: 12, mass: 0.55, stiffness: 175 },
            });
            const y = interpolate(pop, [0, 1], [40, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const op = interpolate(frame, [start, start + 8], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            });

            const useSolid = frame > 52;
            return (
              <div
                key={word}
                style={{
                  fontSize: 92,
                  fontWeight: 700,
                  letterSpacing: "-0.04em",
                  lineHeight: 0.95,
                  transform: `translateY(${y}px)`,
                  opacity: op,
                  ...(useSolid
                    ? {
                        color: brand.colors.primaryDark,
                        textShadow: `0 0 42px ${brand.colors.accentMint}44`,
                      }
                    : {
                        background: brand.gradients.mintGold,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }),
                }}
              >
                {word}
              </div>
            );
          })}
        </div>
        <div
          style={{
            marginTop: 28,
            maxWidth: 760,
            textAlign: "center",
            fontSize: 30,
            fontWeight: 500,
            color: frame > 58 ? brand.colors.text : brand.colors.textInverse,
            lineHeight: 1.35,
            opacity: interpolate(frame, [34, 52], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            textShadow:
              frame > 58 ? "none" : "0 2px 32px rgba(0,0,0,0.35)",
          }}
        >
          The all-in-one platform for restaurants & food service.
        </div>
      </div>
    </AbsoluteFill>
  );
};
