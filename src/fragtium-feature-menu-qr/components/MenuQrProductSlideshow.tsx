import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { productImages } from "../../fragtium-ad-horizontal/productImages";

/** Todas las capturas en `src/img`, orden de recorrido del producto. */
export const MENU_QR_SLIDESHOW_IMAGES = [
  productImages.home,
  productImages.productos,
  productImages.clientes,
  productImages.reservas,
  productImages.resenias,
  productImages.cobro,
  productImages.branding,
] as const;

type Props = {
  width?: number;
};

/**
 * Carrusel: recorre todas las imágenes con la misma velocidad y cruce suave entre cada par.
 */
export const MenuQrProductSlideshow = ({ width = 520 }: Props) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const imgs = MENU_QR_SLIDESHOW_IMAGES;
  const n = imgs.length;

  const t = durationInFrames > 1 ? frame / (durationInFrames - 1) : 0;
  const span = Math.max(1, n - 1);
  const continuous = t * span;
  const i0 = Math.min(n - 1, Math.floor(continuous + 1e-9));
  const i1 = Math.min(n - 1, i0 + 1);
  const frac = Math.min(1, Math.max(0, continuous - i0));
  const mix = interpolate(frac, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const op0 = i0 === i1 ? 1 : 1 - mix;
  const op1 = i0 === i1 ? 0 : mix;
  const scale0 = interpolate(mix, [0, 1], [1, 0.985], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });
  const scale1 = interpolate(mix, [0, 1], [0.985, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  return (
    <div
      style={{
        width,
        position: "relative",
        aspectRatio: "16 / 10",
        borderRadius: 12,
        overflow: "hidden",
        background: "rgba(15, 23, 28, 0.92)",
        boxShadow: "0 24px 48px rgba(0,0,0,0.35)",
      }}
    >
      <AbsoluteFill style={{ opacity: op0, pointerEvents: "none" }}>
        <Img
          src={imgs[i0]}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            transform: `scale(${scale0})`,
          }}
        />
      </AbsoluteFill>
      {i0 !== i1 ? (
        <AbsoluteFill style={{ opacity: op1, pointerEvents: "none" }}>
          <Img
            src={imgs[i1]}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              transform: `scale(${scale1})`,
            }}
          />
        </AbsoluteFill>
      ) : null}
    </div>
  );
};
