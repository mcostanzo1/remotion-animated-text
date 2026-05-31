import { Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { useRestoHeroCopy } from "../resto-hero-locale";

type Props = {
  locale?: "ES" | "FR" | "EN" | "IT";
  highlightDish?: boolean;
  /** Duración del scroll en frames (desde el frame local de la escena) */
  scrollDurationFrames?: number;
};

const CARD_HEIGHT = 98;
const CARD_GAP = 10;
const LOCALE_LABEL: Record<string, string> = {
  ES: "ES",
  FR: "FR",
  EN: "EN",
  IT: "IT",
};

export const BistroNovaMenu = ({
  locale = "ES",
  highlightDish = true,
  scrollDurationFrames = 260,
}: Props) => {
  const frame = useCurrentFrame();
  const copy = useRestoHeroCopy();

  const dishes = copy.menu.dishes;
  const scrollMax = dishes.length * (CARD_HEIGHT + CARD_GAP) - 320;

  const scroll = interpolate(frame, [28, 28 + scrollDurationFrames], [0, scrollMax], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: brand.colors.bg,
        display: "flex",
        flexDirection: "column",
        fontFamily: brand.font.fallback,
      }}
    >
      <div
        style={{
          padding: "12px 14px",
          borderBottom: `1px solid ${brand.colors.border}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexShrink: 0,
        }}
      >
        <span style={{ fontWeight: 700, fontSize: 13, color: brand.colors.text }}>
          {copy.restaurant}
        </span>
        <div style={{ display: "flex", gap: 4 }}>
          {(["ES", "FR", "EN", "IT"] as const).map((l) => (
            <span
              key={l}
              style={{
                fontSize: 9,
                fontWeight: 600,
                padding: "3px 6px",
                borderRadius: 6,
                background: l === locale ? brand.colors.accentMint : "transparent",
                color: l === locale ? "#fff" : brand.colors.textSecondary,
              }}
            >
              {LOCALE_LABEL[l]}
            </span>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, overflow: "hidden", padding: "8px 10px" }}>
        <div style={{ transform: `translateY(${-scroll}px)` }}>
          {dishes.map((d, i) => {
            const isHero = i === 0 && highlightDish;
            return (
              <div
                key={d.name}
                style={{
                  marginBottom: CARD_GAP,
                  borderRadius: brand.radii.inner,
                  border: `1px solid ${isHero ? brand.colors.accentMint : brand.colors.border}`,
                  background: brand.colors.surface,
                  overflow: "hidden",
                  boxShadow: isHero ? brand.shadow.glowMint : "none",
                  minHeight: isHero ? CARD_HEIGHT + 14 : CARD_HEIGHT,
                }}
              >
                <div
                  style={{
                    height: isHero ? 64 : 48,
                    background: "linear-gradient(135deg, #e8f2ee, #dbece6)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: isHero ? 32 : 26,
                  }}
                >
                  {d.emoji}
                </div>
                <div style={{ padding: "7px 10px 9px" }}>
                  <div style={{ fontSize: 9, color: brand.colors.accentGold, fontWeight: 600 }}>{d.tag}</div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: brand.colors.text, lineHeight: 1.25 }}>
                    {d.name}
                  </div>
                  <div style={{ marginTop: 4, fontSize: 9, color: brand.colors.accentMint, fontWeight: 600 }}>
                    {isHero ? copy.menu.orderFavorite : copy.menu.viewDish}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
