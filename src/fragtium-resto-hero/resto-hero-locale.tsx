import { createContext, useContext, type ReactNode } from "react";
import type { RestoHeroCopy } from "./resto-hero-copy-types";

const RestoHeroCopyContext = createContext<RestoHeroCopy | null>(null);

export const RestoHeroCopyProvider = ({
  copy,
  children,
}: {
  copy: RestoHeroCopy;
  children: ReactNode;
}) => <RestoHeroCopyContext.Provider value={copy}>{children}</RestoHeroCopyContext.Provider>;

export const useRestoHeroCopy = (): RestoHeroCopy => {
  const copy = useContext(RestoHeroCopyContext);
  if (!copy) {
    throw new Error("RestoHeroCopyProvider is required.");
  }
  return copy;
};
