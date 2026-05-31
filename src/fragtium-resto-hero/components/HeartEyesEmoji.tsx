import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  emoji?: string;
  offsetX: number;
  offsetY: number;
  delay?: number;
  size?: number;
};

/** Emoji flotante alrededor del menú (😍, 🤤, etc.) */
export const HeartEyesEmoji = ({
  emoji = "😍",
  offsetX,
  offsetY,
  delay = 0,
  size = 36,
}: Props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const blop = spring({
    frame: frame - delay,
    fps,
    config: { damping: 10, stiffness: 200, mass: 0.4 },
  });

  const scale = interpolate(blop, [0, 1], [0.2, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = interpolate(frame, [delay, delay + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const wobble = Math.sin((frame + delay) / 18) * 6;
  const floatY = Math.sin((frame + delay) / 24) * 5;
  const isHungry = emoji === "🤤";

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        marginLeft: offsetX,
        marginTop: offsetY + floatY,
        transform: `translate(-50%, -50%) scale(${scale}) rotate(${wobble}deg)`,
        transformOrigin: "center center",
        opacity,
        fontSize: size,
        lineHeight: 1,
        zIndex: 12,
        filter: isHungry
          ? "drop-shadow(0 4px 12px rgba(214,166,93,0.4))"
          : "drop-shadow(0 4px 12px rgba(98,196,168,0.3))",
      }}
    >
      {emoji}
    </div>
  );
};
