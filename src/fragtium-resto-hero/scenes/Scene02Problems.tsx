import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { useRestoHeroCopy } from "../resto-hero-locale";
import { AnimatedHeadline } from "../components/AnimatedHeadline";
import { scaleDevice, useRestoHeroLayout } from "../layout-context";
import { verticalColumnFill } from "../vertical-layout";

const PROBLEM_ICONS = ["€", "?", "⏱", "📊", "⚙", "💬"] as const;

type ProblemCardProps = {
  text: string;
  icon: string;
  index: number;
  frame: number;
};

const ProblemCard = ({ text, icon, index, frame }: ProblemCardProps) => {
  const layout = useRestoHeroLayout();
  const iconBox = scaleDevice(layout, 52);
  const start = index * 14 + 12;
  const opacity = interpolate(frame, [start, start + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const y = interpolate(frame, [start, start + 14], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const scale = interpolate(frame, [start, start + 16], [0.96, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        padding: layout.isVertical ? "24px 16px" : "22px 18px",
        borderRadius: brand.radii.cardLg,
        background: brand.colors.surface,
        border: `1px solid ${brand.colors.border}`,
        boxShadow: brand.shadow.soft,
        opacity,
        transform: `translateY(${y}px) scale(${scale})`,
        height: "auto",
        minHeight: 0,
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: iconBox,
          height: iconBox,
          borderRadius: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: scaleDevice(layout, 28),
          background: `linear-gradient(145deg, rgba(98,196,168,0.18) 0%, rgba(98,196,168,0.06) 100%)`,
          border: `1px solid rgba(98, 196, 168, 0.25)`,
        }}
      >
        {icon}
      </div>
      <p
        style={{
          margin: 0,
          fontSize: layout.captionSize,
          fontWeight: 600,
          color: brand.colors.text,
          lineHeight: 1.35,
          maxWidth: 280,
        }}
      >
        {text}
      </p>
    </div>
  );
};

export const Scene02Problems = () => {
  const frame = useCurrentFrame();
  const copy = useRestoHeroCopy();
  const layout = useRestoHeroLayout();
  const lines = copy.problems;
  const isVertical = layout.isVertical;

  return (
    <AbsoluteFill
      style={{
        background: brand.gradients.hero,
        ...(isVertical
          ? verticalColumnFill(layout, 24)
          : {
              paddingTop: layout.padY,
              paddingBottom: layout.padY,
              paddingLeft: layout.padX,
              paddingRight: layout.padX,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }),
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: layout.contentMaxWidth,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: isVertical ? 24 : 32,
        }}
      >
        <AnimatedHeadline
          text={copy.problemsTitle}
          delay={4}
          align="center"
          size={layout.headlineSize}
          color={brand.colors.primaryDark}
        />

        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: isVertical ? "repeat(2, minmax(0, 1fr))" : "repeat(3, minmax(0, 1fr))",
            gridTemplateRows: isVertical ? "repeat(3, auto)" : "repeat(2, auto)",
            gap: isVertical ? 14 : 18,
            alignContent: "center",
          }}
        >
          {lines.map((text, i) => (
            <ProblemCard
              key={text}
              text={text}
              icon={PROBLEM_ICONS[i] ?? "•"}
              index={i}
              frame={frame}
            />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
