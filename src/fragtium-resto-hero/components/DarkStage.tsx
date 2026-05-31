import type { ReactNode } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";

type Props = {
  children: ReactNode;
  fadeInFrames?: number;
};

/** Fondo oscuro premium para hook / apertura */
export const DarkStage = ({ children, fadeInFrames = 20 }: Props) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, fadeInFrames], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 1, 0.68, 1),
  });

  return (
    <AbsoluteFill
      style={{
        background: brand.gradients.cinematic,
        opacity,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 55% at 50% 38%, rgba(98,196,168,0.12) 0%, transparent 65%)",
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

