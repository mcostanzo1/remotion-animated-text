import type { CSSProperties, ReactNode } from "react";
import { brand } from "../brand";

type Props = {
  children: ReactNode;
  variant?: "solid" | "outline";
  style?: CSSProperties;
};

/** Matches landing primary control: dark fill, high radius, confident type. */
export const PrimaryButton = ({
  children,
  variant = "solid",
  style,
}: Props) => {
  const base: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "16px 36px",
    borderRadius: brand.radii.pill,
    fontSize: 26,
    fontWeight: 600,
    letterSpacing: "-0.02em",
    boxShadow: brand.shadow.soft,
  };

  const solid: CSSProperties = {
    background: brand.colors.primaryDark,
    color: brand.colors.textInverse,
    border: `2px solid ${brand.colors.primaryDark}`,
  };

  const outline: CSSProperties = {
    background: "transparent",
    color: brand.colors.primaryDark,
    border: `2px solid ${brand.colors.border}`,
  };

  return (
    <div style={{ ...base, ...(variant === "solid" ? solid : outline), ...style }}>
      {children}
    </div>
  );
};
