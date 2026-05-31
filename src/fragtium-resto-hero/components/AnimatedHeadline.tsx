import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { useRestoHeroLayout } from "../layout-context";

type Props = {
  text: string;
  delay?: number;
  size?: number;
  color?: string;
  align?: "left" | "center";
  weight?: number;
};

export const AnimatedHeadline = ({
  text,
  delay = 0,
  size,
  color = brand.colors.text,
  align = "left",
  weight = 700,
}: Props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const layout = useRestoHeroLayout();

  const pop = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 140, mass: 0.6 },
  });
  const y = interpolate(pop, [0, 1], [28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(frame, [delay, delay + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        fontSize: size ?? layout.headlineSize,
        fontWeight: weight,
        letterSpacing: "-0.03em",
        lineHeight: 1.12,
        color,
        textAlign: align,
        transform: `translateY(${y}px)`,
        opacity,
        maxWidth: layout.isVertical ? "100%" : 820,
      }}
    >
      {text}
    </div>
  );
};

