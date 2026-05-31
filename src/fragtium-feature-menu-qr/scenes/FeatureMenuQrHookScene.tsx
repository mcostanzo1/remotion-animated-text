import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { useHorizontalCopy } from "../../fragtium-ad-horizontal/horizontal-locale";
import { useMenuQrNarratives } from "../menu-qr-narratives-context";
import { PracticeHighlightsCard } from "../components/PracticeHighlightsCard";

export const FeatureMenuQrHookScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const copy = useHorizontalCopy();
  const { hookHighlights, practiceCardTitle } = useMenuQrNarratives();
  const words = copy.hook.words;

  const cardOpacity = interpolate(frame, [18, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
        paddingLeft: 56,
        paddingRight: 56,
      }}
    >
      <div style={{ flex: 1, minWidth: 0, maxWidth: 640 }}>
        <div
          style={{
            fontSize: 16,
            fontWeight: 600,
            color: brand.colors.accentMint,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            marginBottom: 10,
          }}
        >
          {copy.hook.ai}
        </div>
        {words.map((word, i) => {
          const start = 2 + i * 7;
          const pop = spring({
            frame: frame - start,
            fps,
            config: { damping: 12, stiffness: 160, mass: 0.55 },
          });
          const y = interpolate(pop, [0, 1], [26, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const op = interpolate(frame, [start, start + 7], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={`${word}-${i}`}
              style={{
                fontSize: 64,
                fontWeight: 800,
                letterSpacing: "-0.04em",
                lineHeight: 0.98,
                color: brand.colors.primaryDark,
                transform: `translateY(${y}px)`,
                opacity: op,
              }}
            >
              {word}
            </div>
          );
        })}
        <p
          style={{
            marginTop: 22,
            fontSize: 25,
            fontWeight: 500,
            color: brand.colors.textSecondary,
            lineHeight: 1.38,
            maxWidth: 520,
            opacity: interpolate(frame, [32, 48], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {copy.hook.tagline}
        </p>
      </div>
      <div style={{ flex: 1.05, minWidth: 0, opacity: cardOpacity }}>
        <PracticeHighlightsCard
          sectionTitle={practiceCardTitle}
          highlights={[...hookHighlights]}
          staggerLines
          density="comfortable"
        />
      </div>
    </AbsoluteFill>
  );
};
