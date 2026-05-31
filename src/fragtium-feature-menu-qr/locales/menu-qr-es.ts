import type { HorizontalCopy } from "../../fragtium-ad-horizontal/horizontal-i18n";
import { buildMenuQrSubtitleCues } from "../menu-qr-timeline";
import type { MenuQrLocaleBundle } from "../menu-qr-locale-types";

const subtitlesEs = [
  "Escanea el código: carta interactiva al instante.",
  "Menú QR inteligente: fotos, vídeos y traducción automática.",
  "Sin app: acceso directo y carta siempre al día.",
  "Un QR por restaurante, listo para imprimir y usar en mesa.",
  "Categorías y productos ilimitados en la carta digital.",
  "Traducción automática en cuatro idiomas: ES, EN, FR e IT.",
  "Fotos, vídeos, precios y descripciones por plato.",
  "Filtros por alérgenos y preferencias alimentarias.",
  "Actualización en tiempo real de productos, precios y promociones.",
  "Personalización con tu marca: logo, colores y estilo.",
  "Comienza ahora: crea tu cuenta gratis en menos de un minuto.",
] as const;

const copy: HorizontalCopy = {
  subtitles: buildMenuQrSubtitleCues(subtitlesEs),
  voiceoverScript: `Escanea el código. Tu carta se abre al instante.

El menú QR digital es el núcleo de la experiencia en mesa: una carta interactiva tipo feed con fotos y vídeos, donde el cliente explora platos y avanza con el pedido en el mismo flujo.

No hace falta descargar ninguna aplicación. Hay un código QR único por restaurante, listo para imprimir y usar en mesa.

Puedes ofrecer categorías y productos ilimitados, con fotos, vídeos, precios y descripciones por plato.

El contenido se adapta automáticamente al idioma del cliente: español, inglés, francés o italiano.

Incluye filtros por alérgenos y preferencias alimentarias, y puedes actualizar productos, precios y disponibilidad en tiempo real, sin reimprimir menús.

Personaliza con tu marca: logo, colores y estilo. El sistema integra además un flujo de reseñas para gestionar el feedback.

Fotos, vídeos, pedidos sin fricción, reseñas y fidelización trabajan juntos para mejorar la experiencia y hacer crecer tus ingresos de forma constante.

Un QR sustituye cientos de menús impresos al año: menos papel, actualizaciones al instante.

Empieza gratis en menos de un minuto. Comienza ahora.`,
  hook: {
    ai: "SIN APP",
    words: ["ESCANEA", "EXPLORA", "PIDE"],
    tagline:
      "Menú QR interactivo con fotos, vídeos y traducción automática. Acceso sin app y carta siempre actualizada.",
  },
  product: {
    shots: [
      {
        eyebrow: "Panel",
        title: "Menú QR inteligente",
        body: "Menú QR interactivo con fotos, vídeos y traducción automática para mejorar la experiencia y facilitar la compra.",
      },
      {
        eyebrow: "Carta",
        title: "Platos con imagen y vídeo",
        body: "Fotos, vídeos, precios y descripciones por plato. Categorías y productos ilimitados.",
      },
      {
        eyebrow: "Cliente",
        title: "Decisiones más rápidas y claras",
        body: "Carta interactiva tipo feed: el cliente explora y avanza con el pedido desde el mismo flujo.",
      },
    ],
  },
  features: {
    shots: [
      {
        kicker: "Idiomas",
        title: "Cuatro idiomas automáticos",
        body: "Traducción automática en español, inglés, francés e italiano, sin descargar aplicaciones.",
      },
      {
        kicker: "Seguridad alimentaria",
        title: "Filtros por alérgenos y dieta",
        body: "Filtros por alérgenos y preferencias alimentarias para que cada comensal elija con confianza.",
      },
      {
        kicker: "Tu marca",
        title: "Personalización completa",
        body: "Personalización con tu marca: logo, colores y estilo. Portada con imagen o vídeo del local.",
      },
    ],
  },
  proof: {
    headline: "El menú QR, núcleo de la experiencia en mesa",
    subline:
      "Fotos, vídeos, pedidos sin fricción, reseñas y fidelización trabajan juntos para mejorar la experiencia y hacer crecer tus ingresos de forma constante.",
    stats: [
      {
        label: "Traducción automática en cuatro idiomas (ES, EN, FR, IT)",
        value: "4",
        accent: "mint",
      },
      {
        label: "Actualización en tiempo real de productos, precios y promociones",
        value: "⟲",
        accent: "gold",
      },
      {
        label: "Menú accesible sin descargar aplicaciones",
        value: "✓",
        accent: "mint",
      },
    ],
  },
  cta: {
    kicker: "Siguiente paso",
    headline: "Menú QR inteligente",
    body: "¿Nuevo en Fragtium? Empieza gratis en menos de 1 minuto.",
    button: "Comenzar ahora",
    url: "",
  },
};

export const MENU_QR_LOCALE_ES: MenuQrLocaleBundle = {
  copy,
  narratives: {
    practiceCardTitle: "Qué ocurre en la práctica",
    overlayFeatureTagline: "Menú QR",
    hookHighlights: [
      {
        emoji: "📲",
        title: "Escanea el QR de la mesa",
        detail: "Un código por restaurante: lo imprimes y lo reutilizas en todas las mesas.",
      },
      {
        emoji: "🍽️",
        title: "Abre una carta tipo feed",
        detail: "Ve platos con foto y vídeo, precios y descripciones, en su idioma.",
      },
      {
        emoji: "✅",
        title: "Sigue en el mismo recorrido",
        detail: "Explora, añade al carrito y avanza con el pedido sin saltar a otra pantalla rara.",
      },
    ],
    productHighlights: [
      [
        {
          emoji: "🖥️",
          title: "Demo visible en la propia web",
          detail:
            "La página del menú QR muestra la carta dentro de un portátil: sirve de vitrina para lo que verá el comensal al escanear.",
        },
        {
          emoji: "🌍",
          title: "Vídeo que sigue el idioma del visitante",
          detail:
            "El reproductor cambia según el idioma del navegador (español, inglés, francés o italiano), igual que el texto de la landing.",
        },
        {
          emoji: "📋",
          title: "Texto y lista “qué incluye” al lado",
          detail:
            "Lead, descripción ampliada y viñetas detallan categorías ilimitadas, alérgenos, cuatro idiomas, marca y actualización en vivo.",
        },
      ],
      [
        {
          emoji: "📱",
          title: "Carta tipo feed",
          detail:
            "Platos en scroll vertical con imagen o vídeo, precio y descripción: el cliente recorre la oferta como en una red social.",
        },
        {
          emoji: "📂",
          title: "Catálogo sin tope artificial",
          detail:
            "Organizas categorías y productos sin límite para que quepa toda la carta, desde tapas hasta postres.",
        },
        {
          emoji: "🎨",
          title: "Coherente con tu marca",
          detail:
            "Logo, colores y estilo acompañan la navegación para que se sienta parte de tu local digital, no una plantilla genérica.",
        },
      ],
      [
        {
          emoji: "🛒",
          title: "Del vistazo al carrito",
          detail:
            "El comensal explora, entiende el plato con foto o vídeo y añade al pedido sin saltar a otra app ni otra web rara.",
        },
        {
          emoji: "💬",
          title: "Menos idas y venidas con sala",
          detail:
            "Precios y alérgenos visibles en pantalla reducen dudas antes de llamar al camarero.",
        },
        {
          emoji: "🔲",
          title: "Un QR para todas las mesas",
          detail:
            "Un solo código por restaurante: lo imprimes y reutilizas; los cambios de carta o precio se ven al refrescar.",
        },
      ],
    ],
    featuresHighlights: [
      [
        {
          emoji: "🗣️",
          title: "Cuatro idiomas sin app",
          detail:
            "Español, inglés, francés e italiano: el comensal lee la carta en el idioma que trae el navegador, sin instalar nada.",
        },
        {
          emoji: "🤝",
          title: "Misma base, distintas mesas",
          detail:
            "Turistas y locales comparten QR: cada uno ve textos adaptados mientras tú mantienes un único catálogo en el panel.",
        },
        {
          emoji: "🔗",
          title: "Coherente con el resto del sitio",
          detail:
            "La landing de la feature y la carta pública hablan el mismo idioma que elijas para promocionar el producto.",
        },
      ],
      [
        {
          emoji: "🥗",
          title: "Filtros por alérgenos y dieta",
          detail:
            "El cliente acota la carta a lo que puede comer: menos sorpresas y pedidos más seguros.",
        },
        {
          emoji: "⏱️",
          title: "Información antes de llamar a sala",
          detail:
            "Ingredientes y advertencias visibles en pantalla alivian la presión sobre el equipo en hora punta.",
        },
        {
          emoji: "⚡",
          title: "Se actualiza con tu catálogo",
          detail:
            "Si cambias un plato o su información dietética en el panel, el menú digital refleja el cambio al instante.",
        },
      ],
      [
        {
          emoji: "✨",
          title: "Look & feel tuyo",
          detail:
            "Logo, colores y estilo corporativo envuelven la carta para que recuerde a tu web y a tu sala.",
        },
        {
          emoji: "🎬",
          title: "Portada con imagen o vídeo",
          detail:
            "Puedes abrir con una foto o un clip del local o de tu plato estrella: primera impresión controlada.",
        },
        {
          emoji: "⭐",
          title: "Encaje con pedidos y reputación",
          detail:
            "El recorrido enlaza con el ecosistema Fragtium: pedidos, reservas y reseñas sin romper la experiencia.",
        },
      ],
    ],
  },
};
