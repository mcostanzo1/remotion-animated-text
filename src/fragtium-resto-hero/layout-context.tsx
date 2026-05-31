import { createContext, useContext, type ReactNode } from "react";

export type RestoHeroOrientation = "horizontal" | "vertical";

export type RestoHeroLayout = {
  orientation: RestoHeroOrientation;
  isVertical: boolean;
  padX: number;
  padY: number;
  headlineSize: number;
  subSize: number;
  captionSize: number;
  /** Escala mockups / dispositivos en 9:16 */
  deviceScale: number;
  /** Ancho máximo del bloque centrado en vertical */
  contentMaxWidth: number;
  /** Margen mínimo al centrar contenido en 9:16 */
  verticalSafeInset: number;
  /** Empuje sutil hacia abajo del bloque centrado (marca de agua / safe area) */
  verticalCenterBias: number;
};

const defaults: Record<RestoHeroOrientation, Omit<RestoHeroLayout, "orientation" | "isVertical">> = {
  horizontal: {
    padX: 72,
    padY: 56,
    headlineSize: 56,
    subSize: 28,
    captionSize: 22,
    deviceScale: 1,
    contentMaxWidth: 1680,
    verticalSafeInset: 0,
    verticalCenterBias: 0,
  },
  vertical: {
    padX: 40,
    padY: 48,
    headlineSize: 52,
    subSize: 28,
    captionSize: 24,
    deviceScale: 1.2,
    contentMaxWidth: 980,
    verticalSafeInset: 32,
    verticalCenterBias: 24,
  },
};

const LayoutContext = createContext<RestoHeroLayout | null>(null);

export const RestoHeroLayoutProvider = ({
  orientation,
  children,
}: {
  orientation: RestoHeroOrientation;
  children: ReactNode;
}) => {
  const base = defaults[orientation];
  const value: RestoHeroLayout = {
    orientation,
    isVertical: orientation === "vertical",
    ...base,
  };
  return <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>;
};

export const useRestoHeroLayout = (): RestoHeroLayout => {
  const ctx = useContext(LayoutContext);
  if (!ctx) {
    throw new Error("useRestoHeroLayout must be used within RestoHeroLayoutProvider");
  }
  return ctx;
};

/** Escala un valor de tamaño en composición vertical */
export const scaleDevice = (layout: RestoHeroLayout, size: number): number =>
  Math.round(size * layout.deviceScale);
