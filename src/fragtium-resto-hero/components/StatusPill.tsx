import { brand } from "../../fragtium-ad/brand";

type Props = { label: string; active?: boolean };

export const StatusPill = ({ label, active = false }: Props) => (
  <span
    style={{
      display: "inline-block",
      padding: "6px 12px",
      borderRadius: brand.radii.pill,
      fontSize: 13,
      fontWeight: 600,
      background: active ? brand.colors.accentMint : brand.colors.surface,
      color: active ? "#fff" : brand.colors.textSecondary,
      border: `1px solid ${active ? brand.colors.accentMint : brand.colors.border}`,
    }}
  >
    {label}
  </span>
);
