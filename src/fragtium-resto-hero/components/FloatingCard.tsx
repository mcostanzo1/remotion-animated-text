import type { ReactNode } from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "../../fragtium-ad/brand";

type Props = {
  children: ReactNode;
  x: number;
  y: number;
  delay?: number;
  width?: number;
};

export const FloatingCard = ({ children, x, y, delay = 0, width = 200 }: Props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16, stiffness: 110, mass: 0.7 },
  });
  const floatY = Math.sin((frame + delay) / 22) * 4;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + floatY,
        width,
        padding: 14,
        borderRadius: brand.radii.card,
        background: "rgba(255,255,255,0.94)",
        border: `1px solid ${brand.colors.border}`,
        boxShadow: brand.shadow.soft,
        backdropFilter: "blur(8px)",
        transform: `scale(${interpolate(pop, [0, 1], [0.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
        opacity: interpolate(frame, [delay, delay + 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      {children}
    </div>
  );
};
