import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "../../fragtium-ad/brand";

type Props = {
  label: string;
  emoji: string;
  /** Offset desde el centro del móvil (px) */
  offsetX: number;
  offsetY: number;
  delay?: number;
};

/** Burbuja de funcionalidad — pop «blop» con emoji */
export const FeatureBubble = ({ label, emoji, offsetX, offsetY, delay = 0 }: Props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const blop = spring({
    frame: frame - delay,
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.45 },
  });

  const scale = interpolate(blop, [0, 1], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = interpolate(frame, [delay, delay + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const floatY = Math.sin((frame + delay) / 26) * 3;

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        marginLeft: offsetX,
        marginTop: offsetY + floatY,
        transform: `translate(-50%, -50%) scale(${scale})`,
        transformOrigin: "center center",
        opacity,
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 16px",
        borderRadius: brand.radii.pill,
        background: "rgba(255,255,255,0.97)",
        border: `1px solid ${brand.colors.border}`,
        boxShadow: `${brand.shadow.soft}, 0 0 0 6px rgba(98,196,168,0.08)`,
        backdropFilter: "blur(10px)",
        whiteSpace: "nowrap",
        zIndex: 10,
      }}
    >
      <span style={{ fontSize: 20, lineHeight: 1 }}>{emoji}</span>
      <span style={{ fontSize: 14, fontWeight: 600, color: brand.colors.text, letterSpacing: "-0.02em" }}>
        {label}
      </span>
    </div>
  );
};
