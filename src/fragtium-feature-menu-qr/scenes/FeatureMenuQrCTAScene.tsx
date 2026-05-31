import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { brand } from "../../fragtium-ad/brand";
import favicon from "../../img/fragtium-favicon.png";
import { useHorizontalCopy } from "../../fragtium-ad-horizontal/horizontal-locale";
import { MenuQrProductSlideshow } from "../components/MenuQrProductSlideshow";

/** CTA del anuncio menú QR: mismo copy que el horizontal, con carrusel de todas las capturas `src/img`. */
export const FeatureMenuQrCTAScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const copy = useHorizontalCopy();

  const pop = spring({
    frame: frame - 6,
    fps,
    config: { damping: 13, stiffness: 128, mass: 0.72 },
  });

  const panelScale = interpolate(pop, [0, 1], [0.96, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const glowPulse = interpolate(frame % fps, [0, fps / 2], [0.55, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const floatY = interpolate(frame, [0, 210], [0, 8], {
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingLeft: 72,
        paddingRight: 72,
        gap: 48,
      }}
    >
      <div
        style={{
          flex: 1.25,
          transform: `scale(${panelScale})`,
          borderRadius: brand.radii.cardLg,
          padding: "44px 48px",
          background: brand.gradients.cinematic,
          boxShadow: brand.shadow.cardHover,
          border: `1px solid rgba(255,255,255,0.08)`,
          position: "relative",
          overflow: "hidden",
          maxWidth: 920,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: -48,
            background: brand.gradients.mintGold,
            opacity: 0.1 * glowPulse,
            filter: "blur(52px)",
          }}
        />
        <div style={{ position: "relative" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 14,
              marginBottom: 14,
              opacity: interpolate(frame, [0, 12], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            <Img
              src={favicon}
              style={{
                width: 36,
                height: 36,
                borderRadius: 9,
                objectFit: "cover",
                flexShrink: 0,
                boxShadow: "0 4px 14px rgba(0,0,0,0.35)",
              }}
            />
            <div
              style={{
                fontSize: 19,
                fontWeight: 600,
                color: brand.colors.accentMint,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
              }}
            >
              {copy.cta.kicker}
            </div>
          </div>
          <div
            style={{
              fontSize: 48,
              fontWeight: 700,
              color: brand.colors.textInverse,
              letterSpacing: "-0.035em",
              lineHeight: 1.05,
              marginBottom: 18,
              opacity: interpolate(frame, [6, 22], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.33, 1, 0.68, 1),
              }),
            }}
          >
            {copy.cta.headline}
          </div>
          <div
            style={{
              fontSize: 23,
              fontWeight: 500,
              color: "rgba(242,242,242,0.78)",
              lineHeight: 1.45,
              marginBottom: 32,
              opacity: interpolate(frame, [12, 28], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            {copy.cta.body}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 14,
              opacity: interpolate(frame, [20, 38], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "16px 40px",
                borderRadius: brand.radii.pill,
                background: brand.colors.accentMint,
                color: brand.colors.primaryDark,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                boxShadow: brand.shadow.soft,
              }}
            >
              {copy.cta.button}
            </div>
            {copy.cta.url ? (
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 500,
                  color: brand.colors.accentGold,
                  letterSpacing: "-0.01em",
                }}
              >
                {copy.cta.url}
              </div>
            ) : null}
          </div>
        </div>
      </div>
      <div
        style={{
          flex: 0.95,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          opacity: interpolate(frame, [10, 34], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transform: `translateY(${-floatY}px)`,
        }}
      >
        <MenuQrProductSlideshow width={520} />
      </div>
    </AbsoluteFill>
  );
};
