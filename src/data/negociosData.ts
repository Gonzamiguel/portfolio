/**
 * WhatsApp internacional, sin + ni espacios.
 * 54 (AR) + 9 (móvil) + 2645153542
 */
export const WHATSAPP_NUMBER = "5492645153542";

export function whatsAppHref(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type RubroId =
  | "gastro"
  | "comercio"
  | "inmobiliario"
  | "educacion"
  | "servicios";

export interface RubroDeliverable {
  title: string;
  text: string;
}

export interface RubroLiveDemo {
  label: string;
  href: string;
  external?: boolean;
  preview: {
    src: string;
    alt: string;
    caption: string;
  };
}

export interface Rubro {
  id: RubroId;
  label: string;
  selectValue: string;
  title: string;
  description: string;
  tryHint: string;
  deliverables: RubroDeliverable[];
  ctaText: string;
  waMessage: string;
  liveDemo?: RubroLiveDemo;
}

export const DEFAULT_WA_GREETING =
  "Hola Gonzalo, vi tus soluciones para negocios y me gustaría consultar por una herramienta a medida. ¿Podemos charlar?";

export const rubros: Rubro[] = [
  {
    id: "gastro",
    label: "Gastronomía y cafeterías",
    selectValue: "Gastronomía y Cafeterías",
    title: "El comensal mira la carta. Vos manejás el local.",
    description:
      "Un QR en la mesa: platos, fotos y precios. El pedido lo toma el mozo. Del otro lado, cambiás un precio, marcás un agotado y ves cómo está el salón.",
    tryHint: "Tocá la imagen: es la carta. Adentro también está el panel del local.",
    deliverables: [
      {
        title: "Carta QR para el comensal",
        text: "Ve el plato, el detalle y el precio. No pide desde el celular: se lo dice al mozo.",
      },
      {
        title: "Precios y stock",
        text: "Los ponés vos. Si se acaba, se marca agotado y deja de verse como disponible.",
      },
      {
        title: "El salón",
        text: "Mesas libres, ocupadas o pidiendo la cuenta. El piso a la vista, no de memoria.",
      },
    ],
    ctaText: "Quiero esto para mi local",
    waMessage:
      "Hola Gonzalo, tengo un local gastronómico y me interesa una carta QR con gestión de precios, stock y salón. ¿Podemos charlar?",
    liveDemo: {
      label: "Abrir carta de ejemplo",
      href: "/negocios/demos/carta",
      preview: {
        src: "/negocios/gastroapp-carta.png",
        alt: "Carta QR de GastroApp",
        caption: "Carta QR — GastroApp",
      },
    },
  },
  {
    id: "comercio",
    label: "Locales comerciales",
    selectValue: "Locales Comerciales",
    title: "El stock baja cuando vendés, no en una planilla a la noche.",
    description:
      "Catálogo en el celular y un inventario que se mueve con cada venta. Para que el equipo atienda sin preguntarte si queda talle.",
    tryHint: "Probá: descontá una venta y mirá cómo baja el stock.",
    deliverables: [
      {
        title: "Catálogo online a WhatsApp",
        text: "Productos con foto y precio. Un toque y te consultan talle o stock.",
      },
      {
        title: "Inventario del día",
        text: "Entradas, salidas y alertas cuando queda poco. Sin Excel suelto.",
      },
      {
        title: "Clientes que vuelven",
        text: "Una base simple para recordar quién compró y ofrecer el próximo descuento.",
      },
    ],
    ctaText: "Quiero esto para mi comercio",
    waMessage:
      "Hola Gonzalo, tengo un local comercial y me interesa un catálogo web o el control de stock. ¿Podemos charlar?",
  },
  {
    id: "inmobiliario",
    label: "Rubro inmobiliario",
    selectValue: "Rubro Inmobiliario",
    title: "Cada consulta llega con la propiedad ya marcada.",
    description:
      "La cartera se ve bien, se filtra rápido y el interesado no se pierde en un PDF. El aviso te llega a WhatsApp.",
    tryHint: "Probá: filtrá venta o alquiler y pedí una consulta.",
    deliverables: [
      {
        title: "Web con fichas de propiedades",
        text: "Venta, alquiler, zona y fotos claras. El que busca, encuentra.",
      },
      {
        title: "Consultas ordenadas",
        text: "Cada mensaje trae de qué inmueble se trata. No más “vi algo en Instagram”.",
      },
      {
        title: "Panel de cartera",
        text: "Disponible, reservado o vendido. Lo actualizás vos, en un clic.",
      },
    ],
    ctaText: "Quiero esto para mi inmobiliaria",
    waMessage:
      "Hola Gonzalo, trabajo en inmobiliaria y me interesa una web de propiedades o un panel de cartera. ¿Podemos charlar?",
  },
  {
    id: "educacion",
    label: "Educación e instituciones",
    selectValue: "Educación e Instituciones",
    title: "Cada rol ve lo suyo: dirección, docente y familia.",
    description:
      "Un campus para el día a día del colegio o instituto. Ya hay uno en producción: Lumino Campus.",
    tryHint: "Tocá la imagen para entrar a Lumino Campus.",
    deliverables: [
      {
        title: "Campus académico",
        text: "Novedades, materiales y seguimiento en un solo lugar.",
      },
      {
        title: "Inscripciones y comunicación",
        text: "La oferta se entiende. La familia escribe sin dar vueltas.",
      },
      {
        title: "Accesos por rol",
        text: "Dirección, docentes y alumnos ven solo lo que les corresponde.",
      },
    ],
    ctaText: "Quiero esto para mi institución",
    waMessage:
      "Hola Gonzalo, me interesa una web institucional o un campus para el colegio / instituto. ¿Podemos charlar?",
    liveDemo: {
      label: "Ver Lumino Campus",
      href: "https://www.luminocampus.com/",
      external: true,
      preview: {
        src: "/projects/lumino-campus/hero.png",
        alt: "Portada de Lumino Campus",
        caption: "Portada — Lumino Campus",
      },
    },
  },
  {
    id: "servicios",
    label: "Servicios y profesionales",
    selectValue: "Servicios y Profesionales",
    title: "El turno se confirma. Menos huecos en la agenda.",
    description:
      "Una página que explique lo que hacés y una agenda que no dependa de mensajes sueltos. Para consultorios, estudios y oficios.",
    tryHint: "Probá: reservá un horario que esté libre.",
    deliverables: [
      {
        title: "Página de servicios",
        text: "Qué ofrecés, dónde estás y cómo escribirte. Claro, en el celular.",
      },
      {
        title: "Agenda de turnos",
        text: "Horarios visibles y confirmación rápida. Menos ausencias.",
      },
      {
        title: "Historial por cliente",
        text: "Qué se hizo y qué se cobró, sin buscar en el chat.",
      },
    ],
    ctaText: "Quiero esto para mi estudio",
    waMessage:
      "Hola Gonzalo, brindo un servicio profesional y me interesa una web o un sistema de turnos. ¿Podemos charlar?",
  },
];

export const alcanceCards = [
  {
    id: "01",
    badge: "Presencia",
    title: "Web y canales de venta",
    description:
      "La cara del negocio: una web, un catálogo o un formulario. El cliente entiende y te escribe.",
    points: [
      "Se lee bien en el celular",
      "Tu marca, tus textos, tus fotos",
      "Un toque y te llegan por WhatsApp",
    ],
    cta: "Consultar por una web",
    waMessage:
      "Hola Gonzalo, me gustaría consultar por una web para mi negocio.",
  },
  {
    id: "02",
    badge: "Operación",
    title: "Sistema a medida",
    description:
      "Stock, turnos, alumnos, propiedades o clientes: un panel que sigue cómo labura tu equipo, no al revés.",
    points: [
      "Hecho a cómo trabajás hoy",
      "Cada persona ve lo suyo",
      "Sin pagar una licencia de más",
    ],
    cta: "Consultar por un sistema",
    waMessage:
      "Hola Gonzalo, me gustaría consultar por un sistema a medida para mi negocio.",
  },
  {
    id: "03",
    badge: "Encargo",
    title: "Lo que todavía no existe",
    description:
      "Si no encaja en una web ni en un panel de stock, se diseña. Carta, campus, reservas, o una herramienta que solo tiene sentido en tu negocio.",
    points: [
      "Partimos del problema, no de un paquete",
      "Ves una vista previa antes de avanzar",
      "Queda tuyo, con tu marca",
    ],
    cta: "Tengo otra idea",
    waMessage:
      "Hola Gonzalo, tengo una idea para mi negocio y quiero ver si se puede construir. ¿Podemos charlar?",
  },
] as const;

export const featuredProjects = [
  {
    id: "calingasta",
    title: "Municipalidad de Calingasta",
    badge: "Gobierno",
    description:
      "Sitio municipal en producción: trámites, noticias y turismo en un solo lugar, para el vecino y para la gestión.",
    href: "https://www.calingasta.gob.ar/",
    image: "/projects/calingasta/hero.png",
    alt: "Portada de calingasta.gob.ar",
    caption: "calingasta.gob.ar",
  },
  {
    id: "orvium",
    title: "Orvium Studio",
    badge: "Estudio",
    description:
      "Estudio de sitios que venden. Landings y webs a medida, con plazos en semanas y una propuesta concreta.",
    href: "https://www.orviumstudio.com/",
    image: "/projects/orvium-studio/hero.png",
    alt: "Portada de Orvium Studio",
    caption: "orviumstudio.com",
  },
  {
    id: "lumino",
    title: "Lumino Campus",
    badge: "Educación",
    description:
      "Campus para colegios. Dirección, docentes y familias entran por la misma puerta; cada uno ve lo suyo.",
    href: "https://www.luminocampus.com/",
    image: "/projects/lumino-campus/hero.png",
    alt: "Portada de Lumino Campus",
    caption: "luminocampus.com",
  },
] as const;

export const procesoSteps = [
  {
    id: "01",
    title: "Me contás el negocio",
    description:
      "Cómo trabajás hoy y qué te traba. De ahí sale si hace falta una web, un sistema, o algo que todavía no tiene nombre.",
  },
  {
    id: "02",
    title: "Ves cómo queda",
    description:
      "Te muestro alcance, tiempos e inversión. Ves una vista previa antes de avanzar.",
  },
  {
    id: "03",
    title: "Lo usás",
    description:
      "Queda online, configurado y con una pasada para que el equipo lo use sin fricción.",
  },
] as const;

export const consultationNeeds = [
  { id: "web", label: "Una web", topic: "una web" },
  {
    id: "sistema",
    label: "Un sistema",
    topic: "un sistema a medida",
  },
  {
    id: "idea",
    label: "Otra idea",
    topic: "una herramienta a medida, aunque todavía no tenga nombre",
  },
] as const;

export const OTHER_RUBRO = "Otro rubro / emprendimiento";
