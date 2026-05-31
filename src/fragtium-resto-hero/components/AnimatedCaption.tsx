import { Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { useRestoHeroLayout } from "../layout-context";

type Props = {
  text: string;
  delay?: number;
  align?: "left" | "center";
  muted?: boolean;
};

export const AnimatedCaption = ({
  text,
  delay = 0,
  align,
  muted = false,
}: Props) => {
  const frame = useCurrentFrame();
  const layout = useRestoHeroLayout();
  const textAlign = align ?? (layout.isVertical ? "center" : "left");
  const opacity = interpolate(frame, [delay, delay + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <p
      style={{
        margin: 0,
        fontSize: layout.subSize,
        fontWeight: 500,
        lineHeight: 1.38,
        color: muted ? brand.colors.textSecondary : brand.colors.text,
        textAlign,
        opacity,
        maxWidth: layout.isVertical ? "100%" : 720,
      }}
    >
      {text}
    </p>
  );
};

