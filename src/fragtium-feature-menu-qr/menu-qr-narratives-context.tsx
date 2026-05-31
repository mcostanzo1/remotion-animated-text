import { createContext, useContext, type ReactNode } from "react";
import type { MenuQrNarratives } from "./menu-qr-locale-types";

const MenuQrNarrativesContext = createContext<MenuQrNarratives | null>(null);

export const MenuQrNarrativesProvider = ({
  narratives,
  children,
}: {
  narratives: MenuQrNarratives;
  children: ReactNode;
}) => (
  <MenuQrNarrativesContext.Provider value={narratives}>{children}</MenuQrNarrativesContext.Provider>
);

export const useMenuQrNarratives = (): MenuQrNarratives => {
  const v = useContext(MenuQrNarrativesContext);
  if (!v) {
    throw new Error("useMenuQrNarratives debe usarse dentro de MenuQrNarrativesProvider");
  }
  return v;
};
