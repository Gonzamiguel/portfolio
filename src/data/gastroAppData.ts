export interface GastroItem {
  id: string;
  name: string;
  detail: string;
  price: number;
  stock: number;
  image: string;
  tags?: string[];
}

export type TableStatus = "libre" | "ocupada" | "cuenta";

export interface SalonTable {
  id: number;
  seats: number;
  status: TableStatus;
}

export interface GastroSection {
  id: string;
  title: string;
  blurb: string;
  items: GastroItem[];
}

export const gastroApp = {
  name: "GastroApp",
  tagline: "Bistró · café · barra",
  place: "Capital, San Juan",
  hours: "Lun a sáb · 8 a 00 h",
  table: 7,
  hero: "/negocios/gastroapp/hero.jpg",
  sections: [
    {
      id: "cafeteria",
      title: "Cafetería",
      blurb: "Grano de la casa, molido al momento.",
      items: [
        {
          id: "flat",
          name: "Flat white",
          detail: "Doble espresso y leche texturizada, microfoam corto.",
          price: 4200,
          stock: 28,
          image: "/negocios/gastroapp/flat-white.jpg",
        },
        {
          id: "latte",
          name: "Latte",
          detail: "Espresso, leche vaporizada. Entera o avena.",
          price: 4000,
          stock: 24,
          image: "/negocios/gastroapp/latte.jpg",
        },
        {
          id: "filtro",
          name: "Café de origen",
          detail: "Filtro V60. Notas a cacao, cítricos y panela.",
          price: 3800,
          stock: 16,
          image: "/negocios/gastroapp/filtro.jpg",
        },
        {
          id: "espresso",
          name: "Espresso",
          detail: "Blend de la casa, corto e intenso, con crema.",
          price: 2800,
          stock: 40,
          image: "/negocios/gastroapp/espresso.jpg",
        },
      ],
    },
    {
      id: "desayunos",
      title: "Desayunos",
      blurb: "Horno de la mañana y pan de masa madre.",
      items: [
        {
          id: "medialuna",
          name: "Medialuna de manteca",
          detail: "Hojaldre del día, manteca y un toque de miel.",
          price: 2200,
          stock: 4,
          image: "/negocios/gastroapp/medialuna.jpg",
        },
        {
          id: "tostado",
          name: "Sándwich de roast beef",
          detail: "Pan de campo, roast beef, queso, rúcula y chutney.",
          price: 7800,
          stock: 11,
          image: "/negocios/gastroapp/tostado.jpg",
        },
        {
          id: "avocado",
          name: "Tostada de palta",
          detail: "Masa madre, palta, hojas verdes y pimienta.",
          price: 6200,
          stock: 2,
          image: "/negocios/gastroapp/avocado.jpg",
          tags: ["Vegetariano"],
        },
        {
          id: "yogurt",
          name: "Yogurt con frutos rojos",
          detail: "Yogurt natural, frutillas, miel y un toque de romero.",
          price: 5500,
          stock: 0,
          image: "/negocios/gastroapp/yogurt.jpg",
          tags: ["Vegetariano"],
        },
      ],
    },
    {
      id: "cocina",
      title: "Cocina",
      blurb: "Platos para almuerzo o noche, para comer en la mesa.",
      items: [
        {
          id: "pasta",
          name: "Penne al ragú",
          detail: "Salsa de tomate, carne braseada, pimienta y parmesano.",
          price: 9800,
          stock: 14,
          image: "/negocios/gastroapp/pasta.jpg",
        },
        {
          id: "milanesa",
          name: "Milanesa napolitana",
          detail: "Nalga, salsa, mozzarella y brócoli a la plancha.",
          price: 12500,
          stock: 9,
          image: "/negocios/gastroapp/milanesa.jpg",
        },
        {
          id: "ensalada",
          name: "Bowl de estación",
          detail: "Palta, garbanzos, batata, tomate, rábano y yogurt.",
          price: 8900,
          stock: 7,
          image: "/negocios/gastroapp/ensalada.jpg",
          tags: ["Vegetariano"],
        },
      ],
    },
    {
      id: "postres",
      title: "Postres",
      blurb: "Para cerrar. Porción para uno, o para compartir.",
      items: [
        {
          id: "brownie",
          name: "Brownie de chocolate",
          detail: "Cacao amargo, nuez y salsa de chocolate caliente.",
          price: 4800,
          stock: 8,
          image: "/negocios/gastroapp/brownie.jpg",
        },
        {
          id: "tiramisu",
          name: "Tiramisú",
          detail: "Mascarpone, café, cacao y vainillas embebidas.",
          price: 5200,
          stock: 5,
          image: "/negocios/gastroapp/tiramisu.jpg",
        },
      ],
    },
    {
      id: "copas",
      title: "Copas",
      blurb: "Barra de día y de noche.",
      items: [
        {
          id: "jugo",
          name: "Jugo de naranja",
          detail: "Exprimido a la hora. Sin azúcar agregada.",
          price: 3500,
          stock: 18,
          image: "/negocios/gastroapp/jugo.jpg",
        },
        {
          id: "spritz",
          name: "Spritz",
          detail: "Aperitivo, prosecco, soda y naranja.",
          price: 6800,
          stock: 6,
          image: "/negocios/gastroapp/spritz.jpg",
        },
      ],
    },
  ] satisfies GastroSection[],
};

export const salonTables: SalonTable[] = [
  { id: 1, seats: 2, status: "ocupada" },
  { id: 2, seats: 2, status: "libre" },
  { id: 3, seats: 2, status: "cuenta" },
  { id: 4, seats: 2, status: "libre" },
  { id: 5, seats: 4, status: "ocupada" },
  { id: 6, seats: 4, status: "ocupada" },
  { id: 7, seats: 4, status: "libre" },
  { id: 8, seats: 4, status: "cuenta" },
  { id: 9, seats: 6, status: "ocupada" },
  { id: 10, seats: 6, status: "libre" },
  { id: 11, seats: 1, status: "ocupada" },
  { id: 12, seats: 1, status: "libre" },
];

export type GastroApp = typeof gastroApp;
