import type { CSSProperties, ReactNode } from "react";
import { Img } from "remotion";
import { brand } from "../../fragtium-ad/brand";

type Props = {
  src?: string;
  children?: ReactNode;
  /** Escala del contenido (1 = sin zoom) */
  screenScale?: number;
  style?: CSSProperties;
  width?: number;
};

const FRAME_PAD = 6;
const NOTCH_H = 5;
const NOTCH_GAP = 4;

/**
 * Portátil landscape: pantalla 16:9 (alineada a capturas web) + bisel fino.
 */
export const DeviceLaptop = ({
  src,
  children,
  screenScale = 1,
  style,
  width = 920,
}: Props) => {
  const innerW = width - FRAME_PAD * 2;
  const screenHeight = (innerW / 16) * 9;

  return (
    <div
      style={{
        width,
        ...style,
      }}
    >
      <div
        style={{
          background: "linear-gradient(165deg, #3d3d3d 0%, #1e1e1e 55%, #2a2a2a 100%)",
          borderRadius: 10,
          padding: FRAME_PAD,
          border: `1px solid rgba(255,255,255,0.08)`,
          boxShadow: brand.shadow.cardHover,
        }}
      >
        <div
          style={{
            height: NOTCH_H,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: NOTCH_GAP,
          }}
        >
          <div
            style={{
              width: 44,
              height: 4,
              borderRadius: 2,
              background: "rgba(0,0,0,0.45)",
            }}
          />
        </div>
        <div
          style={{
            width: "100%",
            height: screenHeight,
            borderRadius: 5,
            overflow: "hidden",
            background: "#141414",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${screenScale})`,
            }}
          >
            {children ?? (
              src ? (
                <Img
                  src={src}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    objectPosition: "center center",
                  }}
                />
              ) : null
            )}
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 42%, rgba(0,0,0,0.1) 100%)",
            }}
          />
        </div>
      </div>
      <div
        style={{
          height: 9,
          marginLeft: "14%",
          marginRight: "14%",
          marginTop: -1,
          borderRadius: "0 0 8px 8px",
          background: brand.gradients.cinematic,
          boxShadow: "0 8px 20px rgba(0,0,0,0.28)",
        }}
      />
    </div>
  );
};
