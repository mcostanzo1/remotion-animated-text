import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "fragtium-resto-hero", "components", "operations");
fs.mkdirSync(dir, { recursive: true });

const D = "div";
const o = "<" + D;
const c = "</" + D + ">";

const kanban = `import { Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../../fragtium-ad/brand";

const COLUMNS = ["En cocina", "Listo", "Entregado"] as const;
const COL_W = 32;

type StaticCard = { id: string; table: number; line: string; col: 0 | 1 | 2 };

const STATIC: StaticCard[] = [
  { id: "s1", table: 7, line: "Brunch Nova", col: 0 },
  { id: "s2", table: 2, line: "2× Café cortado", col: 1 },
  { id: "s3", table: 9, line: "Cóctel Nova", col: 2 },
  { id: "s4", table: 11, line: "Ensalada verde", col: 0 },
];

const KanbanCard = ({ table, line }: { table: number; line: string }) => (
  ${o}
    style={{
      padding: "7px 9px",
      borderRadius: 8,
      background: brand.colors.surface,
      border: \`1px solid \${brand.colors.border}\`,
      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      marginBottom: 6,
    }}
  >
    ${o} style={{ fontSize: 8.5, fontWeight: 700, color: brand.colors.accentMint }}>Mesa {table}${c}
    ${o} style={{ fontSize: 8, fontWeight: 600, color: brand.colors.text, marginTop: 2 }}>{line}${c}
  ${c}
);

function movingColumnIndex(frame: number): number {
  if (frame < 80) return 0;
  if (frame < 100) {
    return interpolate(frame, [80, 100], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.33, 1, 0.68, 1),
    });
  }
  if (frame < 190) return 1;
  if (frame < 210) {
    return interpolate(frame, [190, 210], [1, 2], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.33, 1, 0.68, 1),
    });
  }
  return 2;
}

export const KitchenKanbanBoard = () => {
  const frame = useCurrentFrame();
  const col = movingColumnIndex(frame);
  const leftPct = 2 + col * COL_W;
  const pop = interpolate(
    frame,
    [78, 82, 98, 102, 188, 192, 208, 212],
    [1, 1.05, 1.05, 1, 1, 1.05, 1.05, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    ${o}
      style={{
        width: "100%",
        height: "100%",
        background: brand.colors.bg,
        display: "flex",
        flexDirection: "column",
        fontFamily: brand.font.fallback,
        padding: 10,
        boxSizing: "border-box",
      }}
    >
      ${o} style={{ fontSize: 11, fontWeight: 700, color: brand.colors.text, marginBottom: 8 }}>
        Bistro Nova · Cocina
      ${c}
      ${o} style={{ position: "relative", flex: 1, display: "flex", gap: 5, minHeight: 0 }}>
        {COLUMNS.map((title, ci) => (
          ${o}
            key={title}
            style={{
              flex: 1,
              background: "rgba(98,196,168,0.06)",
              borderRadius: 8,
              border: \`1px solid \${brand.colors.border}\`,
              padding: "5px 4px",
              display: "flex",
              flexDirection: "column",
              minWidth: 0,
            }}
          >
            ${o}
              style={{
                fontSize: 7,
                fontWeight: 700,
                color: brand.colors.textSecondary,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: 5,
                textAlign: "center",
              }}
            >
              {title}
            ${c}
            ${o}>
              {STATIC.filter((card) => card.col === ci).map((card) => (
                <KanbanCard key={card.id} table={card.table} line={card.line} />
              ))}
            ${c}
          ${c}
        ))}

        ${o}
          style={{
            position: "absolute",
            left: \`\${leftPct}%\`,
            top: 48,
            width: \`\${COL_W - 2}%\`,
            zIndex: 8,
            transform: \`scale(\${pop})\`,
            transformOrigin: "center top",
          }}
        >
          ${o}
            style={{
              border: \`2px solid \${brand.colors.accentMint}\`,
              borderRadius: 8,
              boxShadow: brand.shadow.glowMint,
            }}
          >
            <KanbanCard table={4} line="Pasta + Burrata" />
          ${c}
        ${c}
      ${c}
    ${c}
  );
};
`;

const floor = `import { Easing, interpolate, useCurrentFrame } from "remotion";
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
    ${o}
      style={{
        width: "100%",
        height: "100%",
        background: brand.colors.bg,
        display: "flex",
        fontFamily: brand.font.fallback,
        overflow: "hidden",
      }}
    >
      ${o} style={{ flex: "0 0 58%", padding: 12, borderRight: \`1px solid \${brand.colors.border}\` }}>
        ${o} style={{ fontSize: 10, fontWeight: 700, color: brand.colors.text, marginBottom: 8 }}>
          Mapa de salón
        ${c}
        ${o}
          style={{
            position: "relative",
            width: "100%",
            height: "calc(100% - 24px)",
            background: brand.colors.surface,
            borderRadius: 10,
            border: \`1px solid \${brand.colors.border}\`,
          }}
        >
          {TABLES.map((t) => {
            const isAlert = "alert" in t && t.alert;
            return (
              ${o}
                key={t.n}
                style={{
                  position: "absolute",
                  left: \`\${t.x}%\`,
                  top: \`\${t.y}%\`,
                  width: \`\${t.w}%\`,
                  height: \`\${t.h}%\`,
                  borderRadius: 8,
                  background: isAlert ? "rgba(214,166,93,0.25)" : brand.colors.primaryLight,
                  border: isAlert
                    ? \`2px solid \${brand.colors.accentGold}\`
                    : \`1px solid \${brand.colors.border}\`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  fontWeight: 700,
                  color: brand.colors.text,
                  transform: isAlert ? \`scale(\${pulse})\` : "none",
                  boxShadow: isAlert ? \`0 0 0 \${4 * pulse}px rgba(214,166,93,0.4)\` : "none",
                }}
              >
                {t.n}
                {isAlert ? (
                  ${o}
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
                  ${c}
                ) : null}
              ${c}
            );
          })}
        ${c}
      ${c}

      ${o} style={{ flex: 1, padding: 12, display: "flex", flexDirection: "column", minWidth: 0 }}>
        ${o} style={{ fontSize: 10, fontWeight: 700, color: brand.colors.text, marginBottom: 8 }}>
          Órdenes activas
        ${c}
        ${o} style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column", gap: 6 }}>
          {ORDERS.map((order, i) => {
            const op = interpolate(frame, [10 + i * 8, 22 + i * 8], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.22, 1, 0.36, 1),
            });
            return (
              ${o}
                key={order.table}
                style={{
                  padding: "8px 10px",
                  borderRadius: 8,
                  background: brand.colors.surface,
                  border: order.urgent
                    ? \`2px solid \${brand.colors.accentGold}\`
                    : \`1px solid \${brand.colors.border}\`,
                  opacity: op,
                  flexShrink: 0,
                }}
              >
                ${o} style={{ fontSize: 9, fontWeight: 700, color: brand.colors.accentMint }}>
                  Mesa {order.table}
                ${c}
                ${o} style={{ fontSize: 8.5, fontWeight: 600, color: brand.colors.text, marginTop: 2 }}>
                  {order.items}
                ${c}
                ${o} style={{ fontSize: 7.5, color: brand.colors.textSecondary, marginTop: 3 }}>
                  {order.status}
                ${c}
              ${c}
            );
          })}
        ${c}
      ${c}
    ${c}
  );
};
`;

fs.writeFileSync(path.join(dir, "KitchenKanbanBoard.tsx"), kanban);
fs.writeFileSync(path.join(dir, "FloorPlanDashboard.tsx"), floor);
console.log("OK");
