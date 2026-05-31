import type { CSSProperties } from "react";
import { Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FRAGTIUM_BRAND_ASSETS, FRAGTIUM_WORDMARK_ASPECT } from "../brand-assets";

export type FragtiumLogoVariant = "mark" | "wordmark";

type Props = {
  variant?: FragtiumLogoVariant;
  /** Altura en px; el ancho se calcula según variante */
  height?: number;
  opacity?: number;
  delay?: number;
  animate?: boolean;
  style?: CSSProperties;
};

/** Logo Fragtium — isotipo o wordmark horizontal */
export const FragtiumLogo = ({
  variant = "mark",
  height = 48,
  opacity = 1,
  delay = 0,
  animate = false,
  style,
}: Props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const src = variant === "mark" ? FRAGTIUM_BRAND_ASSETS.mark : FRAGTIUM_BRAND_ASSETS.wordmark;
  const width = variant === "mark" ? height : height * FRAGTIUM_WORDMARK_ASPECT;

  const pop = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 180, mass: 0.45 },
  });

  const scale = animate
    ? interpolate(pop, [0, 1], [0.7, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 1;

  const op =
    opacity *
    (animate
      ? interpolate(frame, [delay, delay + 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        })
      : 1);

  return (
    <Img
      src={src}
      style={{
        width,
        height,
        objectFit: "contain",
        opacity: op,
        transform: `scale(${scale})`,
        transformOrigin: "center center",
        display: "block",
        flexShrink: 0,
        ...style,
      }}
    />
  );
};
