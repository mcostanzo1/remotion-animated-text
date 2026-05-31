import type { ReactNode } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { useMenuQrNarratives } from "../menu-qr-narratives-context";
import { PracticeHighlightsCard } from "./PracticeHighlightsCard";
import type { NarrativeHighlight } from "./PracticeHighlightsCard";

export type NarrativeLayout = "split" | "splitReversed" | "stacked";

type Props = {
  eyebrow?: string;
  title: string;
  body: string;
  highlights: NarrativeHighlight[];
  footerNote?: ReactNode;
  /** Alterna ritmo visual entre slides (por defecto dos columnas). */
  layout?: NarrativeLayout;
  /** Aparición escalonada de cada viñeta en la tarjeta (mejor lectura en slides largos). */
  staggerHighlights?: boolean;
};

export const NarrativeSplit = ({
  eyebrow,
  title,
  body,
  highlights,
  footerNote,
  layout = "split",
  staggerHighlights = true,
}: Props) => {
  const frame = useCurrentFrame();
  const { practiceCardTitle } = useMenuQrNarratives();
  const leftOp = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const rightOp = interpolate(frame, [12, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const stackedOp = interpolate(frame, [0, 22], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const titleSize = layout === "stacked" ? 44 : 40;
  const bodySize = layout === "stacked" ? 24 : 22;

  if (layout === "stacked") {
    return (
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 36,
          paddingLeft: 72,
          paddingRight: 72,
          paddingTop: 40,
          paddingBottom: 48,
        }}
      >
        <div
          style={{
            maxWidth: 920,
            alignSelf: "center",
            width: "100%",
            opacity: stackedOp,
          }}
        >
          {eyebrow ? (
            <div
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: brand.colors.accentMint,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              {eyebrow}
            </div>
          ) : null}
          <div
            style={{
              fontSize: titleSize,
              fontWeight: 700,
              color: brand.colors.text,
              letterSpacing: "-0.035em",
              lineHeight: 1.08,
              marginBottom: 16,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: bodySize,
              fontWeight: 500,
              color: brand.colors.textSecondary,
              lineHeight: 1.45,
              maxWidth: 860,
            }}
          >
            {body}
          </div>
        </div>
        <div
          style={{
            width: "100%",
            maxWidth: 1100,
            alignSelf: "center",
            opacity: interpolate(frame, [14, 36], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.22, 1, 0.36, 1),
            }),
          }}
        >
          <PracticeHighlightsCard
            sectionTitle={practiceCardTitle}
            highlights={highlights}
            footerNote={footerNote}
            staggerLines={staggerHighlights}
            density="comfortable"
          />
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: layout === "splitReversed" ? "row-reverse" : "row",
        alignItems: "center",
        gap: 52,
        paddingLeft: 64,
        paddingRight: 64,
      }}
    >
      <div style={{ flex: 1, minWidth: 0, maxWidth: 560, opacity: leftOp }}>
        {eyebrow ? (
          <div
            style={{
              fontSize: 16,
              fontWeight: 600,
              color: brand.colors.accentMint,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            {eyebrow}
          </div>
        ) : null}
        <div
          style={{
            fontSize: titleSize,
            fontWeight: 700,
            color: brand.colors.text,
            letterSpacing: "-0.035em",
            lineHeight: 1.08,
            marginBottom: 14,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: bodySize,
            fontWeight: 500,
            color: brand.colors.textSecondary,
            lineHeight: 1.45,
          }}
        >
          {body}
        </div>
      </div>
      <div style={{ flex: 1.05, minWidth: 0, opacity: rightOp }}>
        <PracticeHighlightsCard
          sectionTitle={practiceCardTitle}
          highlights={highlights}
          footerNote={footerNote}
          staggerLines={staggerHighlights}
          density="comfortable"
        />
      </div>
    </AbsoluteFill>
  );
};
