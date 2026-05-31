import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../brand";

export type SubtitleCueLine = {
  from: number;
  durationInFrames: number;
  text: string;
};

type SubtitlesProps = {
  cues: SubtitleCueLine[];
};

export const Subtitles = ({ cues }: SubtitlesProps) => {
  const frame = useCurrentFrame();

  const active = cues.find(
    (c) => frame >= c.from && frame < c.from + c.durationInFrames,
  );

  if (!active) {
    return null;
  }

  const t = frame - active.from;
  const opacity = interpolate(t, [0, 10], [0, 1], {
    easing: Easing.bezier(0.33, 1, 0.68, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacityOut = interpolate(
    t,
    [active.durationInFrames - 12, active.durationInFrames],
    [1, 0],
    {
      easing: Easing.bezier(0.5, 0, 1, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        pointerEvents: "none",
        paddingBottom: 120,
        paddingLeft: 56,
        paddingRight: 56,
      }}
    >
      <div
        style={{
          maxWidth: 980,
          width: "100%",
          textAlign: "center",
          fontSize: 42,
          fontWeight: 600,
          lineHeight: 1.32,
          color: brand.colors.subtitleDarkGreen,
          textShadow:
            "0 0 20px rgba(250,250,250,0.92), 0 1px 2px rgba(255,255,255,0.85), 0 2px 8px rgba(19, 64, 56, 0.2)",
          opacity: opacity * opacityOut,
        }}
      >
        {active.text}
      </div>
    </AbsoluteFill>
  );
};
