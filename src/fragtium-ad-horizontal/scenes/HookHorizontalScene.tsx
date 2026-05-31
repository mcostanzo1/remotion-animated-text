import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Img, staticFile } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { productImages } from "../productImages";
import { DeviceLaptop } from "../components/DeviceLaptop";
import { useHorizontalCopy } from "../horizontal-locale";

export const HookHorizontalScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const copy = useHorizontalCopy();
  const words = copy.hook.words;

  const laptopReveal = spring({
    frame: frame - 18,
    fps,
    config: { damping: 15, stiffness: 100, mass: 0.75 },
  });
  const laptopX = interpolate(laptopReveal, [0, 1], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const laptopOp = interpolate(frame, [18, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cinematicOp = interpolate(frame, [0, 72], [1, 0], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  const longestWord = Math.max(...words.map((w) => w.length));
  const headlineFontSize = longestWord > 11 ? 62 : longestWord > 9 ? 68 : 76;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingLeft: 72,
        paddingRight: 56,
        paddingTop: 48,
        paddingBottom: 48,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: brand.gradients.cinematic,
          opacity: cinematicOp,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 55% 65% at 68% 45%, rgba(26,26,26,0.55) 0%, transparent 62%)",
          opacity: interpolate(frame, [36, 88], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          flex: 1.12,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 10,
          zIndex: 1,
          minWidth: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 20,
            opacity: interpolate(frame, [0, 12], [0, 1], {
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <Img
            src={staticFile("fragtium-favicon.ico")}
            style={{ width: 44, height: 44, borderRadius: 10 }}
          />
          <span
            style={{
              fontSize: 26,
              fontWeight: 600,
              color: frame > 52 ? brand.colors.text : brand.colors.textInverse,
              letterSpacing: "-0.03em",
            }}
          >
            Fragtium
          </span>
        </div>
        <div
          style={{
            fontSize: 18,
            fontWeight: 600,
            color: brand.colors.accentMint,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            opacity: interpolate(frame, [0, 16], [0, 1], {
              extrapolateRight: "clamp",
            }),
            marginBottom: 6,
          }}
        >
          {copy.hook.ai}
        </div>
        {words.map((word, i) => {
          const start = 5 + i * 9;
          const pop = spring({
            frame: frame - start,
            fps,
            config: { damping: 12, mass: 0.55, stiffness: 175 },
          });
          const y = interpolate(pop, [0, 1], [36, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const op = interpolate(frame, [start, start + 8], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          });
          const useSolid = frame > 48;
          return (
            <div
              key={`${word}-${i}`}
              style={{
                fontSize: headlineFontSize,
                fontWeight: 700,
                letterSpacing: "-0.04em",
                lineHeight: 0.98,
                transform: `translateY(${y}px)`,
                opacity: op,
                ...(useSolid
                  ? {
                      color: brand.colors.primaryDark,
                      textShadow: `0 0 36px ${brand.colors.accentMint}33`,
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
        <div
          style={{
            marginTop: 28,
            maxWidth: 620,
            fontSize: 26,
            fontWeight: 500,
            color: frame > 52 ? brand.colors.text : brand.colors.textInverse,
            lineHeight: 1.35,
            opacity: interpolate(frame, [28, 46], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            textShadow: frame > 52 ? "none" : "0 2px 28px rgba(0,0,0,0.35)",
          }}
        >
          {copy.hook.tagline}
        </div>
      </div>

      <div
        style={{
          flex: 1.08,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          transform: `translateX(${laptopX}px)`,
          opacity: laptopOp,
          zIndex: 1,
          minWidth: 0,
        }}
      >
        <DeviceLaptop src={productImages.home} width={720} />
      </div>
    </AbsoluteFill>
  );
};
