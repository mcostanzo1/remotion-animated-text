import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const TITLE = "Hola, Remotion";
const SUBTITLE =
  "Animación con interpolate, easing Bézier y efecto typewriter.";

const SubtitleTypewriter = ({
  text,
  charsPerSecond,
}: {
  text: string;
  charsPerSecond: number;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const visibleCount = Math.min(
    text.length,
    Math.floor((frame * charsPerSecond) / fps),
  );
  const visible = text.slice(0, visibleCount);

  const cursorBlink = interpolate(frame % fps, [0, fps * 0.25], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.linear,
  });

  return (
    <p
      style={{
        marginTop: 32,
        marginBottom: 0,
        fontSize: 28,
        fontWeight: 400,
        color: "#a8a8b0",
        maxWidth: 920,
        marginLeft: "auto",
        marginRight: "auto",
        lineHeight: 1.45,
      }}
    >
      {visible}
      <span style={{ opacity: visibleCount < text.length ? cursorBlink : 0 }}>
        |
      </span>
    </p>
  );
};

export const MyComposition = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = interpolate(frame, [0, 1.2 * fps], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleOpacity = enter;
  const titleY = interpolate(enter, [0, 1], [48, 0]);
  const titleScale = interpolate(enter, [0, 1], [0.94, 1]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f0f12",
        justifyContent: "center",
        alignItems: "center",
        fontFamily:
          'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
      }}
    >
      <div style={{ textAlign: "center", padding: 56 }}>
        <h1
          style={{
            margin: 0,
            fontSize: 76,
            fontWeight: 700,
            color: "#f4f4f5",
            letterSpacing: "-0.03em",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px) scale(${titleScale})`,
          }}
        >
          {TITLE}
        </h1>
        <Sequence from={Math.round(0.7 * fps)} layout="none">
          <SubtitleTypewriter text={SUBTITLE} charsPerSecond={22} />
        </Sequence>
      </div>
    </AbsoluteFill>
  );
};
