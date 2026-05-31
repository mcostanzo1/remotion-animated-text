import type { CSSProperties, ReactNode } from "react";
import { Img } from "remotion";
import { brand } from "../../fragtium-ad/brand";

type Props = {
  children?: ReactNode;
  screenshotSrc?: string;
  width?: number;
  style?: CSSProperties;
};

const FRAME = 10;

export const DevicePhone = ({ children, screenshotSrc, width = 300, style }: Props) => {
  const innerW = width - FRAME * 2;
  const innerH = innerW * (19.5 / 9);

  return (
    <div style={{ width, ...style }}>
      <div
        style={{
          background: "linear-gradient(160deg, #3a3a3a 0%, #1a1a1a 100%)",
          borderRadius: 28,
          padding: FRAME,
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: brand.shadow.cardHover,
        }}
      >
        <div
          style={{
            width: innerW,
            height: innerH,
            borderRadius: 18,
            overflow: "hidden",
            background: "#0f0f0f",
            position: "relative",
          }}
        >
          {screenshotSrc ? (
            <Img
              src={screenshotSrc}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            children
          )}
        </div>
      </div>
    </div>
  );
};
