import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "../../fragtium-ad/brand";

type Props = {
  delay?: number;
  vertical?: boolean;
};

/** Flecha animada QR → móvil */
export const QrToPhoneArrow = ({ delay = 22, vertical = false }: Props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const draw = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16, stiffness: 140, mass: 0.5 },
  });

  const opacity = interpolate(frame, [delay, delay + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const pathLen = vertical ? 52 : 72;
  const dashOffset = pathLen * (1 - draw);

  const w = vertical ? 44 : 88;
  const h = vertical ? 64 : 40;

  const path = vertical
    ? "M 22 6 L 22 46 M 14 38 L 22 50 L 30 38"
    : "M 6 20 L 62 20 M 54 12 L 70 20 L 54 28";

  return (
    <svg
      width={w}
      height={h}
      viewBox={vertical ? "0 0 44 56" : "0 0 76 40"}
      style={{ opacity, flexShrink: 0, overflow: "visible" }}
      aria-hidden
    >
      <path
        d={path}
        fill="none"
        stroke={brand.colors.accentMint}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={pathLen}
        strokeDashoffset={dashOffset}
        style={{
          filter: `drop-shadow(0 0 8px ${brand.colors.accentMint}66)`,
        }}
      />
    </svg>
  );
};
