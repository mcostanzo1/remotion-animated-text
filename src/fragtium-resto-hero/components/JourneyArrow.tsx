import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import type { JourneyPoint } from "../journey-layout";

type Props = {
  width: number;
  height: number;
  from: JourneyPoint;
  to: JourneyPoint;
  delay?: number;
  opacity?: number;
  /** Curvatura perpendicular (px) — evita cruzar emojis */
  bend?: number;
  arrowId?: string;
};

const toPx = (width: number, height: number, p: JourneyPoint) => ({
  x: width * p.x,
  y: height * p.y,
});

/** Flecha animada entre dos puntos normalizados */
export const JourneyArrow = ({
  width,
  height,
  from,
  to,
  delay = 0,
  opacity = 1,
  bend = 0,
  arrowId = "a",
}: Props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const a = toPx(width, height, from);
  const b = toPx(width, height, to);

  const draw = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16, stiffness: 130, mass: 0.5 },
  });

  const lineOp =
    opacity *
    interpolate(frame, [delay, delay + 6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });

  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = (a.x + b.x) / 2 + nx * bend;
  const cy = (a.y + b.y) / 2 + ny * bend;

  const pathD = bend !== 0 ? `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}` : `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
  const pathLen = len * 1.15;
  const dashOffset = pathLen * (1 - draw);

  const trim = 0.92;
  const ex = a.x + dx * trim;
  const ey = a.y + dy * trim;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        opacity: lineOp,
        pointerEvents: "none",
        zIndex: 3,
        overflow: "visible",
      }}
      aria-hidden
    >
      <defs>
        <marker
          id={`jah-${arrowId}`}
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="4"
          orient="auto"
        >
          <path d="M0,0 L8,4 L0,8 Z" fill={brand.colors.accentMint} />
        </marker>
      </defs>
      <path
        d={pathD}
        fill="none"
        stroke={brand.colors.accentMint}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={pathLen}
        strokeDashoffset={dashOffset}
        markerEnd={`url(#jah-${arrowId})`}
        style={{ filter: `drop-shadow(0 0 6px ${brand.colors.accentMint}55)` }}
      />
      {/* Punta ajustada al final de la curva */}
      {draw > 0.85 ? (
        <circle cx={ex} cy={ey} r={2} fill={brand.colors.accentGold} opacity={0.9} />
      ) : null}
    </svg>
  );
};

type LayerProps = {
  width: number;
  height: number;
  connections: Array<{
    from: JourneyPoint;
    to: JourneyPoint;
    delay: number;
    bend?: number;
  }>;
  groupOpacity?: number;
};

/** Varias flechas en la misma fase */
export const JourneyArrowLayer = ({ width, height, connections, groupOpacity = 1 }: LayerProps) => (
  <div style={{ position: "absolute", inset: 0, opacity: groupOpacity, pointerEvents: "none" }}>
    {connections.map((c, i) => (
      <JourneyArrow
        key={`${c.from.x}-${c.to.x}-${i}`}
        arrowId={`${i}-${c.delay}`}
        width={width}
        height={height}
        from={c.from}
        to={c.to}
        delay={c.delay}
        bend={c.bend}
      />
    ))}
  </div>
);
