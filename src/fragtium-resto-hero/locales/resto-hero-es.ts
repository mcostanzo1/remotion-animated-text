import type { RestoHeroLocaleBundle } from "../resto-hero-copy-types";
import { MENU_DISHES_ES } from "./menu-dishes";

export const RESTO_HERO_LOCALE_ES: RestoHeroLocaleBundle = {
  copy: {
    hook: {
      line1: "Ya tienes un QR.",
      line2: "Pero… ¿está vendiendo por tu restaurante?",
    },
    problemsTitle: "¿Esto te suena familiar?",
    problems: [
      "Otra vez hay que cambiar precios.",
      "¿Qué pidió la mesa 4?",
      "Hace 20 minutos pedí la cuenta.",
      "¿Cuál es nuestro ticket promedio?",
      "Demasiadas herramientas. Poca claridad.",
      "Sala, cocina y cliente desconectados.",
    ],
    transform: {
      line1: "Un PDF informa.",
      line2: "Fragtium conecta.",
      features: ["Videos", "Traducciones", "Pedidos", "Pagos", "Fidelización", "Datos"],
    },
    customer: {
      headline: "Haz que tus platos se vean tan bien como saben.",
      sub: "Menú visual. En su idioma. Listo para pedir.",
      chips: ["Menú visual", "Pedidos desde la mesa", "Pagos trazables"],
    },
    operations: {
      headline: "Cliente, sala, cocina y dueño.",
      sub: "Todos en la misma plataforma.",
      steps: ["Mesa 4", "Pedido recibido", "En cocina", "Listo", "Pagado"],
    },
    data: {
      headline: "Conoce mejor a tus clientes.",
      sub: "Cada experiencia genera datos y fidelidad.",
      phases: [
        "Llegan al restaurante",
        "Escanean el QR",
        "Videos, likes, fotos, pedidos y pagos",
        "Se suscriben al descuento",
        "Email de agradecimiento automático",
        "Vuelve al restaurante y gasta",
      ],
    },
    journey: {
      allGeneratesData: "¡Todo genera datos!",
      subscribeDiscount: "−10% al suscribirse",
      thankYouEmail: "Email de agradecimiento automático",
      returnsAndSpends: "Vuelve al restaurante y gasta",
    },
    close: {
      brand: "Fragtium Resto",
      tagline: "Convierte cada mesa en ventas, datos y clientes que vuelven.",
      opportunity: "Convierte cada mesa en una oportunidad.",
      cta: "Probar gratis",
      url: "fragtium.com",
    },
    restaurant: "Bistro Nova",
    menuLocale: "ES",
    menu: {
      orderFavorite: "Pedir · ♥ Favorito",
      viewDish: "Ver plato",
      dishes: MENU_DISHES_ES,
    },
  },
  voiceoverScript: `Ya tienes un QR. Pero, ¿está vendiendo por tu restaurante?
Un PDF puede mostrar tu carta, pero no puede ayudarte a entender a tus clientes, reducir errores o hacer que vuelvan.
Fragtium convierte cada mesa en una experiencia conectada:
menú visual, traducciones, pedidos, pagos, feedback, fidelización y datos.
Cliente, sala, cocina y dueño. Todos en la misma plataforma.
Fragtium Resto.
Convierte cada mesa en ventas, datos y clientes que vuelven.
Empieza gratis.`,
};
