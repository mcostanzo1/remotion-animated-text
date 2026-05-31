import type { CSSProperties, ReactNode } from "react";
import { Img } from "remotion";
import { brand } from "../../fragtium-ad/brand";

type Props = {
  src?: string;
  children?: ReactNode;
  screenScale?: number;
  style?: CSSProperties;
  width?: number;
};

const FRAME_PAD = 9;

/**
 * Tableta landscape: pantalla 16:9 (misma proporción que capturas web) y marco delgado.
 */
export const DeviceTablet = ({
  src,
  children,
  screenScale = 1,
  style,
  width = 840,
}: Props) => {
  const innerW = width - FRAME_PAD * 2;
  const screenH = (innerW / 16) * 9;

  return (
    <div style={{ width, ...style }}>
      <div
        style={{
          background: "linear-gradient(145deg, #eaeaea 0%, #d8d8d8 45%, #cecece 100%)",
          borderRadius: 16,
          padding: FRAME_PAD,
          border: `1px solid ${brand.colors.border}`,
          boxShadow: brand.shadow.cardHover,
        }}
      >
        <div
          style={{
            borderRadius: 6,
            overflow: "hidden",
            width: "100%",
            height: screenH,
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
                "linear-gradient(180deg, rgba(255,255,255,0.05) 0%, transparent 32%, rgba(0,0,0,0.08) 100%)",
            }}
          />
        </div>
      </div>
    </div>
  );
};
