import { Easing, interpolate, useCurrentFrame } from "remotion";

type Props = {
  scrollOffset?: number;
  /** Escala tipografía respecto al diseño base (300px ancho de móvil) */
  scale?: number;
};

type PdfBlock =
  | { type: "title"; text: string }
  | { type: "meta"; text: string }
  | { type: "category"; text: string }
  | { type: "item"; text: string; strike?: string }
  | { type: "note"; text: string }
  | { type: "disclaimer"; text: string };

const PDF_BLOCKS: PdfBlock[] = [
  { type: "title", text: "CARTA — BISTRO NOVA" },
  { type: "meta", text: "Temporada 2024–2025 · Consulte alergenos en sala" },
  { type: "meta", text: "Documento informativo. No sustituye recomendación del equipo." },
  { type: "category", text: "ENTRANTES Y TAPAS" },
  { type: "item", text: "Pan de masa madre con AOVE .......... 4,50" },
  { type: "item", text: "Aceitunas marinadas ................... 5,00" },
  { type: "item", text: "Jamón ibérico ......................... 14,00" },
  { type: "item", text: "Burrata mediterránea .................. 12,50", strike: "11,00" },
  { type: "item", text: "Gambas al ajillo ...................... 13,50" },
  { type: "item", text: "Croquetas de jamón (4 u.) ........... 9,00" },
  { type: "category", text: "ENSALADAS Y VERDURAS" },
  { type: "item", text: "Ensalada verde ........................ 8,50" },
  { type: "item", text: "Burrata con tomate heirloom ........... 14,00" },
  { type: "item", text: "Verduras de temporada ................. 11,00" },
  { type: "category", text: "PASTAS Y PRINCIPALES" },
  { type: "item", text: "Pasta al limone ....................... 16,00" },
  { type: "item", text: "Risotto del día ....................... 17,50" },
  { type: "item", text: "Lubina a la plancha ................... 22,00" },
  { type: "item", text: "Entrecot 250 g ........................ 26,00" },
  { type: "category", text: "BRUNCH Y DESAYUNOS" },
  { type: "item", text: "Brunch del chef ....................... 18,50" },
  { type: "item", text: "Tostada aguacate ...................... 12,00" },
  { type: "item", text: "Huevos benedictinos ................... 14,50" },
  { type: "category", text: "CAFÉ" },
  { type: "item", text: "Espresso .............................. 2,20" },
  { type: "item", text: "Cortado ............................... 2,60" },
  { type: "item", text: "Flat white ............................ 3,40" },
  { type: "category", text: "BEBIDAS Y CÓCTELES" },
  { type: "item", text: "Agua mineral .......................... 2,50" },
  { type: "item", text: "Limonada casera ....................... 4,50" },
  { type: "item", text: "Cóctel Nova ........................... 11,00" },
  { type: "item", text: "Spritz mediterráneo ................... 10,50" },
  { type: "item", text: "Copa vino tinto / blanco .............. 5,50" },
  { type: "category", text: "POSTRES" },
  { type: "item", text: "Tiramisù .............................. 7,50" },
  { type: "item", text: "Coulant de chocolate .................. 8,00" },
  { type: "item", text: "Postre del día (consultar) .......... —" },
  { type: "note", text: "IVA incluido. Suplemento terraza según temporada." },
  { type: "note", text: "Alérgenos: gluten, lácteos, frutos secos, sulfitos." },
  { type: "disclaimer", text: "Precios sujetos a cambio sin previo aviso." },
  { type: "disclaimer", text: "(Última actualización: hace 8 meses)" },
];

/** Menú PDF frío y denso — aspecto carta estática aburrida */
export const PdfMenuMockup = ({ scrollOffset = 0, scale = 1 }: Props) => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const disclaimerPulse = interpolate(
    Math.sin(frame / 14),
    [-1, 1],
    [0.92, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const renderBlock = (block: PdfBlock, i: number) => {
    const s = scale;
    switch (block.type) {
      case "title":
        return (
          <p
            key={i}
            style={{
              margin: `0 0 ${12 * s}px`,
              fontWeight: 700,
              fontSize: 12 * s,
              letterSpacing: "0.06em",
              color: "#2a2a2a",
            }}
          >
            {block.text}
          </p>
        );
      case "meta":
        return (
          <p
            key={i}
            style={{
              margin: `0 0 ${5 * s}px`,
              fontSize: 8.5 * s,
              color: "#777",
              lineHeight: 1.4,
              fontStyle: "italic",
            }}
          >
            {block.text}
          </p>
        );
      case "category":
        return (
          <p
            key={i}
            style={{
              margin: `${14 * s}px 0 ${6 * s}px`,
              fontWeight: 700,
              fontSize: 9.5 * s,
              letterSpacing: "0.12em",
              color: "#333",
              borderBottom: `1px solid #ccc`,
              paddingBottom: 3 * s,
            }}
          >
            {block.text}
          </p>
        );
      case "item":
        return (
          <p
            key={i}
            style={{
              margin: `0 0 ${4 * s}px`,
              fontSize: 9 * s,
              color: "#444",
              lineHeight: 1.45,
            }}
          >
            {block.text}
            {block.strike ? (
              <span
                style={{
                  textDecoration: "line-through",
                  color: "#aaa",
                  marginLeft: 5 * s,
                  fontSize: 8 * s,
                }}
              >
                {block.strike}
              </span>
            ) : null}
          </p>
        );
      case "note":
        return (
          <p
            key={i}
            style={{
              margin: `${8 * s}px 0 ${4 * s}px`,
              fontSize: 7.5 * s,
              color: "#888",
              lineHeight: 1.35,
            }}
          >
            {block.text}
          </p>
        );
      case "disclaimer": {
        const isMain = block.text.includes("Precios sujetos");
        return (
          <p
            key={i}
            style={{
              margin: `${isMain ? 10 * s : 4 * s}px 0 ${4 * s}px`,
              padding: isMain ? `${6 * s}px ${8 * s}px` : `${2 * s}px 0`,
              fontSize: (isMain ? 9.5 : 7.5) * s,
              fontWeight: isMain ? 700 : 400,
              color: isMain ? "#5c4a12" : "#999",
              lineHeight: 1.35,
              background: isMain ? `rgba(255, 220, 100, ${0.55 * disclaimerPulse})` : "transparent",
              border: isMain ? "1px solid #e6c86a" : "none",
              borderRadius: isMain ? 4 * s : 0,
              boxShadow: isMain ? `0 0 0 ${2 * s}px rgba(230, 200, 106, ${0.35 * disclaimerPulse})` : "none",
            }}
          >
            {isMain ? "⚠ " : ""}
            {block.text}
          </p>
        );
      }
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#f5f5f0",
        padding: `${12 * scale}px ${12 * scale}px`,
        opacity: fade,
        overflow: "hidden",
        fontFamily: "Georgia, 'Times New Roman', serif",
      }}
    >
      <div
        style={{
          transform: `translateY(${-scrollOffset}px)`,
        }}
      >
        {PDF_BLOCKS.map((block, i) => renderBlock(block, i))}
      </div>
    </div>
  );
};

/** Altura aproximada del contenido para scroll en escena hook */
export const PDF_MENU_SCROLL_MAX = 520;
