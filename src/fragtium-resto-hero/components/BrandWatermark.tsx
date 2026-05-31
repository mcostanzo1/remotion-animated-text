import { useCurrentFrame } from "remotion";
import { scaleDevice, useRestoHeroLayout } from "../layout-context";
import { FragtiumLogo } from "./FragtiumLogo";

/** Marca discreta en esquina — visible en todo el hero */
export const BrandWatermark = () => {
  const frame = useCurrentFrame();
  const layout = useRestoHeroLayout();
  const size = scaleDevice(layout, layout.isVertical ? 32 : 36);

  return (
    <div
      style={{
        position: "absolute",
        top: layout.isVertical ? 20 : 24,
        left: layout.isVertical ? 20 : 28,
        zIndex: 100,
        opacity: 0.2 + Math.sin(frame / 90) * 0.04,
        pointerEvents: "none",
      }}
    >
      <FragtiumLogo variant="mark" height={size} />
    </div>
  );
};
