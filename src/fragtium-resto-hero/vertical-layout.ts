import type { CSSProperties } from "react";
import type { RestoHeroLayout } from "./layout-context";

/** Padding superior (centro óptico ligeramente bajo el geométrico) */
export const verticalContentPadTop = (layout: RestoHeroLayout): number =>
  layout.padY + layout.verticalSafeInset + layout.verticalCenterBias;

/** Padding inferior (simétrico al superior para centrar el bloque) */
export const verticalContentPadBottom = (layout: RestoHeroLayout): number =>
  Math.max(layout.padY, layout.padY + layout.verticalSafeInset - layout.verticalCenterBias);

/** Contenedor columna 9:16 — bloque centrado en pantalla */
export const verticalColumnFill = (layout: RestoHeroLayout, gap = 28): CSSProperties => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap,
  width: "100%",
  height: "100%",
  minHeight: "100%",
  paddingLeft: layout.padX,
  paddingRight: layout.padX,
  paddingTop: verticalContentPadTop(layout),
  paddingBottom: verticalContentPadBottom(layout),
  boxSizing: "border-box",
});

/** Shell absoluto inset 0 para escenas con fondo propio */
export const verticalSceneShell = (layout: RestoHeroLayout, gap = 28): CSSProperties => ({
  position: "absolute",
  inset: 0,
  ...verticalColumnFill(layout, gap),
});

/** Bloque visual (mockup / animación) dentro del stack centrado */
export const verticalVisualSection = (): CSSProperties => ({
  width: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  boxSizing: "border-box",
});

/** Contenedor centrado para escenas 9:16 */
export const verticalStage = (layout: RestoHeroLayout): CSSProperties => ({
  width: "100%",
  maxWidth: layout.contentMaxWidth,
  marginLeft: "auto",
  marginRight: "auto",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
});

export const verticalTextBlock = (layout: RestoHeroLayout): CSSProperties => ({
  width: "100%",
  maxWidth: layout.contentMaxWidth,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  flexShrink: 0,
});

/** Margen inferior para decoración absoluta (dispositivos en cierre) */
export const verticalDecorBottomPad = (layout: RestoHeroLayout): number =>
  layout.padY + layout.verticalSafeInset;

/** Marco exterior 9:16 — centra un stack compacto (texto + visual) */
export const verticalCenteredScene = (layout: RestoHeroLayout): CSSProperties => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  height: "100%",
  paddingLeft: layout.padX,
  paddingRight: layout.padX,
  paddingTop: verticalContentPadTop(layout),
  paddingBottom: verticalContentPadBottom(layout),
  boxSizing: "border-box",
  overflow: "hidden",
});

/** Stack hijo que se centra como un solo bloque */
export const verticalCenteredStack = (layout: RestoHeroLayout, gap = 24): CSSProperties => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",
  maxWidth: layout.contentMaxWidth,
  gap,
  flexShrink: 0,
});
