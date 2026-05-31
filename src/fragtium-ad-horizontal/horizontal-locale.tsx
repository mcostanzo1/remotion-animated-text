import { createContext, useContext, type ReactNode } from "react";
import type { HorizontalCopy } from "./horizontal-i18n";

const AdCopyContext = createContext<HorizontalCopy | null>(null);

export const AdCopyProvider = ({
  copy,
  children,
}: {
  copy: HorizontalCopy;
  children: ReactNode;
}) => (
  <AdCopyContext.Provider value={copy}>{children}</AdCopyContext.Provider>
);

export const useHorizontalCopy = (): HorizontalCopy => {
  const c = useContext(AdCopyContext);
  if (!c) {
    throw new Error("AdCopyProvider is required (wrap with AdCopyProvider / FragtiumAdHorizontal).");
  }
  return c;
};
