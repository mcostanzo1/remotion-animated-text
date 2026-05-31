import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { FragtiumLogo } from "./FragtiumLogo";

type Props = { size?: number; delay?: number; showBrandMark?: boolean };

export const QRMinimal = ({ size = 120, delay = 0, showBrandMark = false }: Props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.65 },
  });
  const opacity = interpolate(frame, [delay, delay + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const cells = 7;
  const pattern = [
    [1, 1, 1, 0, 1, 1, 1],
    [1, 0, 1, 1, 1, 0, 1],
    [1, 0, 1, 0, 1, 0, 1],
    [0, 1, 0, 1, 0, 1, 0],
    [1, 1, 0, 1, 0, 1, 1],
    [0, 1, 1, 0, 1, 1, 0],
    [1, 1, 1, 0, 1, 1, 1],
  ];

  const cell = (size - 24) / cells;

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 14,
        background: brand.colors.surface,
        border: `1px solid ${brand.colors.border}`,
        boxShadow: brand.shadow.soft,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        transform: `scale(${interpolate(scale, [0, 1], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
        opacity,
      }}
    >
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cells}, ${cell}px)`, gap: 2 }}>
        {pattern.flat().map((on, i) => (
          <div
            key={i}
            style={{
              width: cell,
              height: cell,
              borderRadius: 2,
              background: on ? brand.colors.primaryDark : "transparent",
            }}
          />
        ))}
      </div>
      {showBrandMark ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: size * 0.3,
            height: size * 0.3,
            borderRadius: 10,
            background: brand.colors.surface,
            border: `2px solid ${brand.colors.accentMint}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: brand.shadow.glowMint,
          }}
        >
          <FragtiumLogo variant="mark" height={size * 0.2} delay={delay + 4} animate />
        </div>
      ) : null}
    </div>
  );
};

