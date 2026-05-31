/** Coordenadas normalizadas (0–1) por fase — orden narrativo, sin solapamiento */

export type JourneyPoint = { x: number; y: number };

export type JourneyLayout = {
  arrive: {
    walkers: JourneyPoint;
    walkers2: JourneyPoint;
    restaurant: JourneyPoint;
    table: JourneyPoint;
  };
  scan: { qr: JourneyPoint; phone: JourneyPoint; sparkle: JourneyPoint };
  wow: { center: JourneyPoint; ring: JourneyPoint[]; label: JourneyPoint };
  subscribe: { gift: JourneyPoint; tag: JourneyPoint; check: JourneyPoint; label: JourneyPoint };
  email: { business: JourneyPoint; customer: JourneyPoint; label: JourneyPoint };
  return: { restaurant: JourneyPoint; customerEnd: JourneyPoint; money: JourneyPoint; label: JourneyPoint };
};

const ringHorizontal = (cx: number, cy: number, rx: number, ry: number): JourneyPoint[] => {
  const angles = [-90, -45, 0, 45, 90, 135, 180];
  return angles.map((deg) => {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + rx * Math.cos(rad), y: cy + ry * Math.sin(rad) };
  });
};

export const getJourneyLayout = (vertical: boolean): JourneyLayout => {
  if (vertical) {
    return {
      arrive: {
        walkers: { x: 0.32, y: 0.22 },
        walkers2: { x: 0.52, y: 0.24 },
        restaurant: { x: 0.5, y: 0.62 },
        table: { x: 0.5, y: 0.78 },
      },
      scan: {
        qr: { x: 0.5, y: 0.28 },
        phone: { x: 0.5, y: 0.52 },
        sparkle: { x: 0.5, y: 0.38 },
      },
      wow: {
        center: { x: 0.5, y: 0.48 },
        ring: [
          { x: 0.5, y: 0.14 },
          { x: 0.76, y: 0.24 },
          { x: 0.86, y: 0.44 },
          { x: 0.8, y: 0.6 },
          { x: 0.5, y: 0.7 },
          { x: 0.2, y: 0.6 },
          { x: 0.14, y: 0.4 },
        ],
        label: { x: 0.5, y: 0.88 },
      },
      subscribe: {
        gift: { x: 0.5, y: 0.32 },
        tag: { x: 0.5, y: 0.48 },
        check: { x: 0.5, y: 0.64 },
        label: { x: 0.5, y: 0.82 },
      },
      email: {
        business: { x: 0.5, y: 0.22 },
        customer: { x: 0.5, y: 0.48 },
        label: { x: 0.5, y: 0.62 },
      },
      return: {
        restaurant: { x: 0.5, y: 0.28 },
        customerEnd: { x: 0.5, y: 0.42 },
        money: { x: 0.5, y: 0.34 },
        label: { x: 0.5, y: 0.78 },
      },
    };
  }

  return {
    arrive: {
      walkers: { x: 0.18, y: 0.52 },
      walkers2: { x: 0.28, y: 0.56 },
      restaurant: { x: 0.78, y: 0.42 },
      table: { x: 0.78, y: 0.62 },
    },
    scan: {
      qr: { x: 0.28, y: 0.48 },
      phone: { x: 0.68, y: 0.5 },
      sparkle: { x: 0.48, y: 0.38 },
    },
    wow: {
      center: { x: 0.5, y: 0.5 },
      // Anillo más compacto arriba; platos (índ. 4) no queda en el borde inferior
      ring: ringHorizontal(0.5, 0.48, 0.34, 0.32),
      label: { x: 0.5, y: 0.1 },
    },
    subscribe: {
      gift: { x: 0.26, y: 0.48 },
      tag: { x: 0.5, y: 0.42 },
      check: { x: 0.74, y: 0.48 },
      label: { x: 0.5, y: 0.72 },
    },
    email: {
      business: { x: 0.18, y: 0.46 },
      customer: { x: 0.82, y: 0.46 },
      label: { x: 0.5, y: 0.68 },
    },
    return: {
      restaurant: { x: 0.22, y: 0.44 },
      customerEnd: { x: 0.38, y: 0.52 },
      money: { x: 0.3, y: 0.36 },
      label: { x: 0.5, y: 0.76 },
    },
  };
};

/** Orden narrativo en fase wow: videos → fotos → likes → pedido → pago → datos */
export const WOW_EMOJIS = ["🎬", "📸", "👍", "❤️", "🍽️", "💳", "📊"] as const;
