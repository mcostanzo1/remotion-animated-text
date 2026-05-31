import { AbsoluteFill, Easing, Img, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import favicon from "../../img/fragtium-favicon.png";
import logo from "../../img/fragtium-logo.png";
import { useMenuQrNarratives } from "../menu-qr-narratives-context";

/**
 * Marca enterprise: cinta superior a color, badge con favicon + logotipo
 * (versión compacta, esquina inferior izquierda, sin tapar el hook),
 * y desvanecimiento suave del logotipo compacto tras los primeros fotogramas.
 */
export const MenuQrEnterpriseOverlay = () => {
  const frame = useCurrentFrame();
  const { overlayFeatureTagline } = useMenuQrNarratives();

  const compactEnter = interpolate(frame, [4, 22], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const compactExit = interpolate(frame, [52, 80], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.55, 1),
  });
  const compactOp = compactEnter * compactExit;
  const compactScale = interpolate(frame, [4, 24], [0.94, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const ribbonOp = interpolate(frame, [6, 22], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 1, 0.68, 1),
  });

  const badgeOp = interpolate(frame, [18, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 1, 0.68, 1),
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          opacity: ribbonOp,
          background: brand.gradients.mintGold,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 22,
          right: 36,
          opacity: badgeOp,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
          padding: "10px 16px 10px 12px",
          borderRadius: 14,
          background: "rgba(255, 255, 255, 0.94)",
          border: `1px solid ${brand.colors.border}`,
          boxShadow: brand.shadow.soft,
        }}
      >
        <Img
          src={favicon}
          style={{
            width: 42,
            height: 42,
            borderRadius: 11,
            objectFit: "cover",
            flexShrink: 0,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
          <span
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.22em",
              color: brand.colors.text,
            }}
          >
            FRAGTIUM
          </span>
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: brand.colors.accentMint,
            }}
          >
            {overlayFeatureTagline}
          </span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 36,
          bottom: 132,
          opacity: compactOp,
          transform: `scale(${compactScale})`,
          transformOrigin: "left bottom",
        }}
      >
        <Img
          src={logo}
          style={{
            width: 148,
            height: "auto",
            objectFit: "contain",
            filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.1))",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
