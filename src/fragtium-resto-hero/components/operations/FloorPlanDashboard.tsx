import { Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../../fragtium-ad/brand";

const TABLES = [
  { n: 1, x: 12, y: 18, w: 22, h: 18 },
  { n: 2, x: 40, y: 18, w: 22, h: 18 },
  { n: 3, x: 68, y: 18, w: 22, h: 18 },
  { n: 4, x: 28, y: 48, w: 26, h: 22, alert: true },
  { n: 5, x: 58, y: 48, w: 22, h: 18 },
  { n: 6, x: 12, y: 72, w: 22, h: 18 },
  { n: 7, x: 40, y: 72, w: 22, h: 18 },
  { n: 8, x: 68, y: 72, w: 22, h: 18 },
] as const;

const ORDERS = [
  { table: 4, items: "Pasta + Burrata", status: "Nuevo pedido", urgent: true },
  { table: 7, items: "Brunch Nova", status: "En cocina" },
  { table: 2, items: "2× Café cortado", status: "Listo" },
  { table: 9, items: "Cóctel Nova", status: "Servido" },
];

export const FloorPlanDashboard = () => {
  const frame = useCurrentFrame();
  const pulse = interpolate(Math.sin(frame / 10), [-1, 1], [0.85, 1.15]);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: brand.colors.bg,
        display: "flex",
        fontFamily: brand.font.fallback,
        overflow: "hidden",
      }}
    >
      <div style={{ flex: "0 0 58%", padding: 12, borderRight: `1px solid ${brand.colors.border}` }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: brand.colors.text, marginBottom: 8 }}>
          Mapa de salón
        </div>
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "calc(100% - 24px)",
            background: brand.colors.surface,
            borderRadius: 10,
            border: `1px solid ${brand.colors.border}`,
          }}
        >
          {TABLES.map((t) => {
            const isAlert = "alert" in t && t.alert;
            return (
              <div
                key={t.n}
                style={{
                  position: "absolute",
                  left: `${t.x}%`,
                  top: `${t.y}%`,
                  width: `${t.w}%`,
                  height: `${t.h}%`,
                  borderRadius: 8,
                  background: isAlert ? "rgba(214,166,93,0.25)" : brand.colors.primaryLight,
                  border: isAlert
                    ? `2px solid ${brand.colors.accentGold}`
                    : `1px solid ${brand.colors.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  fontWeight: 700,
                  color: brand.colors.text,
                  transform: isAlert ? `scale(${pulse})` : "none",
                  boxShadow: isAlert ? `0 0 0 ${4 * pulse}px rgba(214,166,93,0.4)` : "none",
                }}
              >
                {t.n}
                {isAlert ? (
                  <div
                    style={{
                      position: "absolute",
                      top: -8,
                      right: -6,
                      fontSize: 8,
                      fontWeight: 700,
                      background: brand.colors.accentGold,
                      color: "#fff",
                      padding: "2px 5px",
                      borderRadius: 4,
                    }}
                  >
                    !
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ flex: 1, padding: 12, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: brand.colors.text, marginBottom: 8 }}>
          Órdenes activas
        </div>
        <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column", gap: 6 }}>
          {ORDERS.map((order, i) => {
            const op = interpolate(frame, [10 + i * 8, 22 + i * 8], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.22, 1, 0.36, 1),
            });
            return (
              <div
                key={order.table}
                style={{
                  padding: "8px 10px",
                  borderRadius: 8,
                  background: brand.colors.surface,
                  border: order.urgent
                    ? `2px solid ${brand.colors.accentGold}`
                    : `1px solid ${brand.colors.border}`,
                  opacity: op,
                  flexShrink: 0,
                }}
              >
                <div style={{ fontSize: 9, fontWeight: 700, color: brand.colors.accentMint }}>
                  Mesa {order.table}
                </div>
                <div style={{ fontSize: 8.5, fontWeight: 600, color: brand.colors.text, marginTop: 2 }}>
                  {order.items}
                </div>
                <div style={{ fontSize: 7.5, color: brand.colors.textSecondary, marginTop: 3 }}>
                  {order.status}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
