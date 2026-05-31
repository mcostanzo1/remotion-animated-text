import { Easing, interpolate, useCurrentFrame } from "remotion";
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
  <div
    style={{
      padding: "7px 9px",
      borderRadius: 8,
      background: brand.colors.surface,
      border: `1px solid ${brand.colors.border}`,
      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      marginBottom: 6,
    }}
  >
    <div style={{ fontSize: 8.5, fontWeight: 700, color: brand.colors.accentMint }}>Mesa {table}</div>
    <div style={{ fontSize: 8, fontWeight: 600, color: brand.colors.text, marginTop: 2 }}>{line}</div>
  </div>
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
    <div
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
      <div style={{ fontSize: 11, fontWeight: 700, color: brand.colors.text, marginBottom: 8 }}>
        Bistro Nova · Cocina
      </div>
      <div style={{ position: "relative", flex: 1, display: "flex", gap: 5, minHeight: 0 }}>
        {COLUMNS.map((title, ci) => (
          <div
            key={title}
            style={{
              flex: 1,
              background: "rgba(98,196,168,0.06)",
              borderRadius: 8,
              border: `1px solid ${brand.colors.border}`,
              padding: "5px 4px",
              display: "flex",
              flexDirection: "column",
              minWidth: 0,
            }}
          >
            <div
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
            </div>
            <div>
              {STATIC.filter((card) => card.col === ci).map((card) => (
                <KanbanCard key={card.id} table={card.table} line={card.line} />
              ))}
            </div>
          </div>
        ))}

        <div
          style={{
            position: "absolute",
            left: `${leftPct}%`,
            top: 48,
            width: `${COL_W - 2}%`,
            zIndex: 8,
            transform: `scale(${pop})`,
            transformOrigin: "center top",
          }}
        >
          <div
            style={{
              border: `2px solid ${brand.colors.accentMint}`,
              borderRadius: 8,
              boxShadow: brand.shadow.glowMint,
            }}
          >
            <KanbanCard table={4} line="Pasta + Burrata" />
          </div>
        </div>
      </div>
    </div>
  );
};
