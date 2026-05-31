import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  emoji: string;
  x: number;
  y: number;
  delay?: number;
  size?: number;
  visible?: boolean;
  pulse?: boolean;
  fly?: boolean;
  flySeed?: number;
  /** 0–1 — menor amplitud para evitar solapamientos */
  flyIntensity?: number;
};

/** Emoji con pop spring y movimiento flotante suave */
export const JourneyEmoji = ({
  emoji,
  x,
  y,
  delay = 0,
  size = 48,
  visible = true,
  pulse = false,
  fly = true,
  flySeed = 0,
  flyIntensity = 0.45,
}: Props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const blop = spring({
    frame: frame - delay,
    fps,
    config: { damping: 11, stiffness: 200, mass: 0.42 },
  });

  const scale = interpolate(blop, [0, 1], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = interpolate(frame, [delay, delay + 8], [0, visible ? 1 : 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const t = frame - delay + flySeed * 37;
  const amp = fly ? flyIntensity : 0;
  const pulseScale = pulse ? 1 + Math.sin(t / 10) * 0.05 * amp : 1;
  const floatY = Math.sin(t / 22) * 8 * amp;
  const floatX = Math.cos(t / 26) * 6 * amp;
  const rotate = Math.sin(t / 30) * 6 * amp;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) translate(${floatX}px, ${floatY}px) rotate(${rotate}deg) scale(${scale * pulseScale})`,
        transformOrigin: "center center",
        opacity: visible ? opacity : 0,
        fontSize: size,
        lineHeight: 1,
        zIndex: 8,
        filter: "drop-shadow(0 6px 14px rgba(98,196,168,0.18))",
        pointerEvents: "none",
      }}
    >
      {emoji}
    </div>
  );
};
