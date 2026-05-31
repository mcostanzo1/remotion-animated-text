import type { ReactNode } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";

export type NarrativeHighlight = {
  emoji: string;
  title: string;
  detail?: string;
};

type CardProps = {
  highlights: NarrativeHighlight[];
  footerNote?: ReactNode;
  /** Título de la sección (traducible). */
  sectionTitle: string;
  /** Cada fila entra con un pequeño retraso para guiar la lectura. */
  staggerLines?: boolean;
  /** Más aire entre bloques en slides largos. */
  density?: "default" | "comfortable";
};

/** Lista numerada “qué ocurre en la práctica” — reutilizable en hook y escenas. */
export const PracticeHighlightsCard = ({
  highlights,
  footerNote,
  sectionTitle,
  staggerLines = false,
  density = "default",
}: CardProps) => {
  const frame = useCurrentFrame();
  const gap = density === "comfortable" ? 22 : 18;
  const titleFs = density === "comfortable" ? 21 : 20;
  const detailFs = density === "comfortable" ? 18 : 17;

  return (
    <div
      style={{
        borderRadius: 20,
        border: `1px solid ${brand.colors.border}`,
        background: brand.colors.surface,
        boxShadow: brand.shadow.soft,
        padding: density === "comfortable" ? "32px 36px" : "28px 32px",
      }}
    >
      <div
        style={{
          fontSize: 14,
          fontWeight: 600,
          color: brand.colors.accentMint,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          marginBottom: density === "comfortable" ? 22 : 18,
        }}
      >
        {sectionTitle}
      </div>
      <ul
        style={{
          margin: 0,
          paddingLeft: 0,
          listStyle: "none",
          display: "flex",
          flexDirection: "column",
          gap,
        }}
      >
        {highlights.map((h, i) => {
          const start = 8 + i * 14;
          const lineOp = staggerLines
            ? interpolate(frame, [start, start + 16], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.22, 1, 0.36, 1),
              })
            : 1;
          const lineY = staggerLines
            ? interpolate(frame, [start, start + 16], [10, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.22, 1, 0.36, 1),
              })
            : 0;

          return (
            <li
              key={`${h.title}-${i}`}
              style={{
                display: "flex",
                gap: 14,
                alignItems: "flex-start",
                opacity: lineOp,
                transform: `translateY(${lineY}px)`,
              }}
            >
              <span
                style={{
                  flexShrink: 0,
                  minWidth: 40,
                  height: 40,
                  borderRadius: 12,
                  background: "rgba(98, 196, 168, 0.12)",
                  border: `1px solid rgba(98, 196, 168, 0.35)`,
                  fontSize: 22,
                  lineHeight: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                aria-hidden
              >
                {h.emoji}
              </span>
              <div>
                <div
                  style={{
                    fontSize: titleFs,
                    fontWeight: 700,
                    color: brand.colors.text,
                    letterSpacing: "-0.02em",
                    marginBottom: h.detail ? 4 : 0,
                  }}
                >
                  {h.title}
                </div>
                {h.detail ? (
                  <div
                    style={{
                      fontSize: detailFs,
                      fontWeight: 500,
                      color: brand.colors.textSecondary,
                      lineHeight: 1.5,
                    }}
                  >
                    {h.detail}
                  </div>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
      {footerNote ? (
        <div
          style={{
            marginTop: 22,
            paddingTop: 18,
            borderTop: `1px solid ${brand.colors.border}`,
            fontSize: 16,
            color: brand.colors.textSecondary,
            lineHeight: 1.45,
          }}
        >
          {footerNote}
        </div>
      ) : null}
    </div>
  );
};
