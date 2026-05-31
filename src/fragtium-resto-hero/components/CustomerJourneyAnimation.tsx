import { Easing, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../fragtium-ad/brand";
import { getJourneyLayout, WOW_EMOJIS, type JourneyPoint } from "../journey-layout";
import { QRMinimal } from "./QRMinimal";
import { JourneyEmoji } from "./JourneyEmoji";
import { scaleDevice, useRestoHeroLayout } from "../layout-context";
import { useRestoHeroCopy } from "../resto-hero-locale";

const phaseOpacity = (frame: number, start: number, end: number, cross = 14): number => {
  const inOp = interpolate(frame, [start, start + cross], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const outOp = interpolate(frame, [end - cross, end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  if (frame < start) return 0;
  if (frame < start + cross) return inOp;
  if (frame < end - cross) return 1;
  if (frame < end) return outOp;
  return 0;
};

const pt = (width: number, height: number, p: JourneyPoint) => ({
  x: width * p.x,
  y: height * p.y,
});

type Props = { width: number; height: number };

/** Historia: llegan → QR → experiencia → suscripción → email → vuelve y gasta */
export const CustomerJourneyAnimation = ({ width, height }: Props) => {
  const frame = useCurrentFrame();
  const copy = useRestoHeroCopy();
  const layout = useRestoHeroLayout();
  const L = getJourneyLayout(layout.isVertical);

  const arriveOp = phaseOpacity(frame, 0, 72);
  const scanOp = phaseOpacity(frame, 58, 128);
  const wowOp = phaseOpacity(frame, 108, 218);
  const subscribeOp = phaseOpacity(frame, 198, 262);
  const emailOp = phaseOpacity(frame, 232, 272);
  const returnOp = phaseOpacity(frame, 268, 300);

  const walkProgress = interpolate(frame, [8, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const walkOffset = (layout.isVertical ? 0 : width * 0.1) * walkProgress;

  const scanBeam = interpolate(frame, [72, 108], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const businessPos = pt(width, height, L.email.business);
  const customerPos = pt(width, height, L.email.customer);
  const restaurantReturnPos = pt(width, height, L.return.restaurant);
  const customerEndPos = pt(width, height, L.return.customerEnd);
  const moneyPos = pt(width, height, L.return.money);

  const mailTravel = interpolate(frame, [240, 262], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const mailX = interpolate(mailTravel, [0, 1], [businessPos.x, customerPos.x]);
  const mailY = interpolate(mailTravel, [0, 1], [businessPos.y, customerPos.y]);

  const returnTravel = interpolate(frame, [274, 292], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const returnCustomerX = interpolate(returnTravel, [0, 1], [customerPos.x, customerEndPos.x]);
  const returnCustomerY = interpolate(returnTravel, [0, 1], [customerPos.y, customerEndPos.y]);

  const qrSize = scaleDevice(layout, layout.isVertical ? 76 : 84);
  const emojiBase = scaleDevice(layout, layout.isVertical ? 42 : 50);
  const qrPos = pt(width, height, L.scan.qr);

  return (
    <div style={{ position: "relative", width, height, overflow: "visible" }}>
      {/* 1 — Llegan al restaurante */}
      <div style={{ position: "absolute", inset: 0, opacity: arriveOp }}>
        <JourneyEmoji
          emoji="🚶‍♀️"
          x={pt(width, height, L.arrive.walkers).x + walkOffset}
          y={pt(width, height, L.arrive.walkers).y}
          delay={8}
          size={emojiBase + 8}
          visible={arriveOp > 0.1}
          flySeed={1}
        />
        <JourneyEmoji
          emoji="🚶‍♂️"
          x={pt(width, height, L.arrive.walkers2).x + walkOffset}
          y={pt(width, height, L.arrive.walkers2).y}
          delay={14}
          size={emojiBase + 8}
          visible={arriveOp > 0.15}
          flySeed={2}
        />
        <JourneyEmoji
          emoji="🏪"
          x={pt(width, height, L.arrive.restaurant).x}
          y={pt(width, height, L.arrive.restaurant).y}
          delay={22}
          size={emojiBase + 26}
          visible={arriveOp > 0.25}
          flySeed={3}
        />
        <JourneyEmoji
          emoji="🍽️"
          x={pt(width, height, L.arrive.table).x}
          y={pt(width, height, L.arrive.table).y}
          delay={32}
          size={emojiBase}
          visible={arriveOp > 0.35}
          flySeed={4}
        />
      </div>

      {/* 2 — Escanean QR */}
      <div style={{ position: "absolute", inset: 0, opacity: scanOp }}>
        <div
          style={{
            position: "absolute",
            left: qrPos.x,
            top: qrPos.y,
            transform: "translate(-50%, -50%)",
            zIndex: 6,
          }}
        >
          <QRMinimal size={qrSize} delay={62} />
          <div
            style={{
              position: "absolute",
              left: 8,
              right: 8,
              top: interpolate(scanBeam, [0, 1], [4, qrSize - 12]),
              height: 3,
              borderRadius: 2,
              background: brand.colors.accentMint,
              boxShadow: `0 0 12px ${brand.colors.accentMint}`,
              opacity: scanBeam > 0.05 && scanBeam < 0.95 ? 0.9 : 0,
            }}
          />
        </div>
        <JourneyEmoji
          emoji="📱"
          x={pt(width, height, L.scan.phone).x}
          y={pt(width, height, L.scan.phone).y}
          delay={78}
          size={emojiBase + 18}
          visible={scanOp > 0.2}
          flySeed={5}
        />
        <JourneyEmoji
          emoji="✨"
          x={pt(width, height, L.scan.sparkle).x}
          y={pt(width, height, L.scan.sparkle).y}
          delay={100}
          size={emojiBase}
          visible={frame >= 100 && scanOp > 0.3}
          flySeed={6}
          pulse
        />
      </div>

      {/* 3 — Experiencia */}
      <div style={{ position: "absolute", inset: 0, opacity: wowOp }}>
        <JourneyEmoji
          emoji="🤯"
          x={pt(width, height, L.wow.center).x}
          y={pt(width, height, L.wow.center).y}
          delay={108}
          size={emojiBase + 32}
          visible={wowOp > 0.1}
          flySeed={7}
          flyIntensity={0.35}
          pulse
        />
        {WOW_EMOJIS.map((emoji, i) => {
          const pos = L.wow.ring[i];
          const stepDelay = 118 + i * 10;
          const show = frame >= stepDelay && wowOp > 0.12;
          return (
            <JourneyEmoji
              key={emoji}
              emoji={emoji}
              x={width * pos.x}
              y={height * pos.y}
              delay={stepDelay}
              size={emojiBase}
              visible={show}
              flySeed={10 + i}
              flyIntensity={0.35}
            />
          );
        })}
        <p
          style={{
            position: "absolute",
            left: width * L.wow.label.x,
            top: height * L.wow.label.y,
            transform: "translate(-50%, -50%)",
            margin: 0,
            fontSize: 13,
            fontWeight: 700,
            color: brand.colors.accentGold,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            zIndex: 15,
            opacity: interpolate(frame, [175, 190], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          {copy.journey.allGeneratesData}
        </p>
      </div>

      {/* 4 — Suscripción */}
      <div style={{ position: "absolute", inset: 0, opacity: subscribeOp }}>
        <JourneyEmoji
          emoji="🎁"
          x={pt(width, height, L.subscribe.gift).x}
          y={pt(width, height, L.subscribe.gift).y}
          delay={202}
          size={emojiBase + 14}
          visible={subscribeOp > 0.1}
          flySeed={20}
        />
        <JourneyEmoji
          emoji="🏷️"
          x={pt(width, height, L.subscribe.tag).x}
          y={pt(width, height, L.subscribe.tag).y}
          delay={214}
          size={emojiBase + 6}
          visible={frame >= 214 && subscribeOp > 0.1}
          flySeed={21}
        />
        <JourneyEmoji
          emoji="✅"
          x={pt(width, height, L.subscribe.check).x}
          y={pt(width, height, L.subscribe.check).y}
          delay={226}
          size={emojiBase + 4}
          visible={frame >= 226 && subscribeOp > 0.15}
          flySeed={22}
        />
        <p
          style={{
            position: "absolute",
            left: width * L.subscribe.label.x,
            top: height * L.subscribe.label.y,
            transform: "translate(-50%, -50%)",
            margin: 0,
            fontSize: 16,
            fontWeight: 700,
            color: brand.colors.accentMint,
            zIndex: 15,
            opacity: interpolate(frame, [230, 245], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          {copy.journey.subscribeDiscount}
        </p>
      </div>

      {/* 5 — Email: negocio → cliente */}
      <div style={{ position: "absolute", inset: 0, opacity: emailOp }}>
        <JourneyEmoji
          emoji="🏪"
          x={businessPos.x}
          y={businessPos.y}
          delay={234}
          size={emojiBase + 20}
          visible={emailOp > 0.1}
          flySeed={30}
          flyIntensity={0.3}
        />
        <JourneyEmoji
          emoji="🧑"
          x={customerPos.x}
          y={customerPos.y}
          delay={238}
          size={emojiBase + 12}
          visible={emailOp > 0.15}
          flySeed={31}
          flyIntensity={0.3}
        />
        <JourneyEmoji
          emoji="✉️"
          x={mailX}
          y={mailY}
          delay={240}
          size={emojiBase + 10}
          visible={frame >= 240 && emailOp > 0.1}
          flySeed={32}
          flyIntensity={0.2}
        />
        <JourneyEmoji
          emoji="✨"
          x={customerPos.x + (layout.isVertical ? 24 : 28)}
          y={customerPos.y - (layout.isVertical ? 18 : 8)}
          delay={262}
          size={emojiBase - 2}
          visible={mailTravel > 0.9 && emailOp > 0.2}
          flySeed={33}
          pulse
        />
        <p
          style={{
            position: "absolute",
            left: width * L.email.label.x,
            top: height * L.email.label.y,
            transform: "translate(-50%, -50%)",
            margin: 0,
            fontSize: 13,
            fontWeight: 600,
            color: brand.colors.textSecondary,
            textAlign: "center",
            maxWidth: width * 0.9,
            zIndex: 15,
            opacity: interpolate(frame, [248, 262], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          {copy.journey.thankYouEmail}
        </p>
      </div>

      {/* 6 — Cliente vuelve y gasta */}
      <div style={{ position: "absolute", inset: 0, opacity: returnOp }}>
        <JourneyEmoji
          emoji="🏪"
          x={restaurantReturnPos.x}
          y={restaurantReturnPos.y}
          delay={270}
          size={emojiBase + 24}
          visible={returnOp > 0.1}
          flySeed={40}
          flyIntensity={0.3}
        />
        <JourneyEmoji
          emoji="🧑"
          x={returnCustomerX}
          y={returnCustomerY}
          delay={272}
          size={emojiBase + 12}
          visible={returnOp > 0.12}
          flySeed={41}
          flyIntensity={0.25}
        />
        <JourneyEmoji
          emoji="💰"
          x={moneyPos.x}
          y={moneyPos.y}
          delay={288}
          size={emojiBase + 16}
          visible={returnTravel > 0.75 && returnOp > 0.2}
          flySeed={42}
          pulse
        />
        <JourneyEmoji
          emoji="💳"
          x={moneyPos.x + (layout.isVertical ? 36 : 44)}
          y={moneyPos.y + (layout.isVertical ? 8 : 4)}
          delay={292}
          size={emojiBase + 4}
          visible={returnTravel > 0.85 && returnOp > 0.25}
          flySeed={43}
        />
        <p
          style={{
            position: "absolute",
            left: width * L.return.label.x,
            top: height * L.return.label.y,
            transform: "translate(-50%, -50%)",
            margin: 0,
            fontSize: 15,
            fontWeight: 700,
            color: brand.colors.accentGold,
            textAlign: "center",
            zIndex: 15,
            opacity: interpolate(frame, [286, 298], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          {copy.journey.returnsAndSpends}
        </p>
      </div>
    </div>
  );
};
