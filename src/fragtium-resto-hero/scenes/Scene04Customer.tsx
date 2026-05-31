import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { useRestoHeroCopy } from "../resto-hero-locale";
import { AnimatedCaption } from "../components/AnimatedCaption";
import { AnimatedHeadline } from "../components/AnimatedHeadline";
import { BistroNovaMenu } from "../components/BistroNovaMenu";
import { DevicePhone } from "../components/DevicePhone";
import { HeartEyesEmoji } from "../components/HeartEyesEmoji";
import { scaleDevice, useRestoHeroLayout } from "../layout-context";
import {
  verticalCenteredScene,
  verticalCenteredStack,
  verticalTextBlock,
} from "../vertical-layout";

const LOCALES = ["ES", "FR", "EN", "IT"] as const;
const PHONE_BEZEL = 10;

type MenuReaction = {
  emoji: "😍" | "🤤";
  offsetX: number;
  offsetY: number;
  delay: number;
  size: number;
};

const phoneMetrics = (layout: ReturnType<typeof useRestoHeroLayout>, baseWidth: number) => {
  const phoneW = scaleDevice(layout, baseWidth);
  const innerW = phoneW - PHONE_BEZEL * 2;
  const innerH = innerW * (19.5 / 9);
  const phoneH = innerH + PHONE_BEZEL * 2;
  return { phoneW, phoneH };
};

/** Anillo alrededor del móvil (50 % 😍 · 50 % 🤤) */
const buildReactions = (
  stageW: number,
  stageH: number,
  phoneH: number,
  vertical: boolean,
): MenuReaction[] => {
  const count = vertical ? 6 : 8;
  const rx = stageW * (vertical ? 0.38 : 0.48);
  const ry = vertical ? phoneH * 0.42 : stageH * 0.44;
  const ringShiftY = vertical ? Math.round(phoneH * 0.06) : 0;
  const startAngle = vertical ? 15 : -90;

  return Array.from({ length: count }, (_, i) => {
    const deg = startAngle + (360 / count) * i;
    const rad = (deg * Math.PI) / 180;
    return {
      emoji: i % 2 === 0 ? "😍" : "🤤",
      offsetX: Math.cos(rad) * rx,
      offsetY: Math.sin(rad) * ry + ringShiftY,
      delay: 16 + i * 8,
      size: (vertical ? 30 : 36) + (i % 3) * 2,
    };
  });
};

export const Scene04Customer = () => {
  const frame = useCurrentFrame();
  const copy = useRestoHeroCopy();
  const layout = useRestoHeroLayout();
  const isVertical = layout.isVertical;
  const localeIdx = Math.min(LOCALES.length - 1, Math.floor(frame / 55));
  const locale = LOCALES[localeIdx];

  const { phoneW, phoneH } = phoneMetrics(layout, isVertical ? 248 : 360);
  const emojiPad = scaleDevice(layout, isVertical ? 44 : 72);
  const stageW = isVertical ? phoneW + emojiPad * 2 : scaleDevice(layout, 720);
  const stageH = isVertical ? phoneH + emojiPad * 2 : scaleDevice(layout, 760);
  const reactions = buildReactions(stageW, stageH, phoneH, isVertical);

  const textBlock = (
    <div
      style={{
        ...(isVertical ? verticalTextBlock(layout) : {}),
        flex: isVertical ? undefined : "0 0 40%",
        maxWidth: isVertical ? layout.contentMaxWidth : 540,
        flexShrink: 0,
        width: "100%",
      }}
    >
      <AnimatedHeadline
        text={copy.customer.headline}
        delay={6}
        size={isVertical ? layout.headlineSize - 10 : layout.headlineSize - 8}
        align={isVertical ? "center" : "left"}
      />
      <div style={{ height: isVertical ? 10 : 14 }} />
      <AnimatedCaption text={copy.customer.sub} delay={24} align={isVertical ? "center" : "left"} />
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginTop: isVertical ? 16 : 20,
          justifyContent: isVertical ? "center" : "flex-start",
        }}
      >
        {copy.customer.chips.map((chip, i) => (
          <span
            key={chip}
            style={{
              padding: "8px 14px",
              borderRadius: brand.radii.pill,
              background: brand.colors.surface,
              border: `1px solid ${brand.colors.border}`,
              fontSize: 14,
              fontWeight: 600,
              color: brand.colors.accentMint,
              opacity: interpolate(frame, [30 + i * 8, 42 + i * 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  );

  const visualBlock = (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        flexShrink: 0,
        ...(isVertical ? {} : { flex: 1, minHeight: stageH }),
      }}
    >
      <div
        style={{
          position: "relative",
          width: stageW,
          height: stageH,
          margin: "0 auto",
          maxWidth: "100%",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 5,
          }}
        >
          <DevicePhone width={phoneW}>
            <BistroNovaMenu locale={locale} highlightDish scrollDurationFrames={270} />
          </DevicePhone>
        </div>

        {reactions.map((r, i) => (
          <HeartEyesEmoji
            key={`${r.emoji}-${i}`}
            emoji={r.emoji}
            offsetX={Math.round(r.offsetX)}
            offsetY={Math.round(r.offsetY)}
            delay={r.delay}
            size={Math.round(r.size * layout.deviceScale)}
          />
        ))}
      </div>
    </div>
  );

  return (
    <AbsoluteFill
      style={{
        background: brand.gradients.hero,
        ...(isVertical
          ? verticalCenteredScene(layout)
          : {
              padding: layout.padX,
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 36,
            }),
      }}
    >
      {isVertical ? (
        <div style={verticalCenteredStack(layout, 28)}>
          {textBlock}
          {visualBlock}
        </div>
      ) : (
        <>
          {textBlock}
          {visualBlock}
        </>
      )}
    </AbsoluteFill>
  );
};
