import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../brand";

type ParallaxBackdropProps = {
  intensity?: number;
};

/** Subtle parallax orbs — matches soft SaaS hero without fighting foreground UI. */
export const ParallaxBackdrop = ({ intensity = 1 }: ParallaxBackdropProps) => {
  const frame = useCurrentFrame();

  const drift = frame * 0.35 * intensity;
  const drift2 = frame * -0.22 * intensity;

  const x1 = interpolate(drift % 400, [0, 400], [-40, 40]);
  const y2 = interpolate(drift2 % 320, [0, 320], [30, -30]);

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -80,
          background: brand.gradients.hero,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 520,
          height: 520,
          borderRadius: "50%",
          left: "8%",
          top: "12%",
          transform: `translate(${x1}px, ${y2 * 0.6}px)`,
          background:
            "radial-gradient(circle, rgba(98,196,168,0.28) 0%, rgba(98,196,168,0) 68%)",
          filter: "blur(4px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 460,
          height: 460,
          borderRadius: "50%",
          right: "-6%",
          bottom: "18%",
          transform: `translate(${-x1 * 0.7}px, ${y2}px)`,
          background:
            "radial-gradient(circle, rgba(214,166,93,0.22) 0%, rgba(214,166,93,0) 70%)",
          filter: "blur(6px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: brand.gradients.shimmer,
          opacity: 0.85,
        }}
      />
    </AbsoluteFill>
  );
};
