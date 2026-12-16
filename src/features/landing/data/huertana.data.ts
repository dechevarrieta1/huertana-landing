import { env } from "@/lib/env";
import type {
  BrandConfig,
  BrandPrinciple,
  CategoryItem,
  EssenceConfig,
  GoogleReviewItem,
  MomentOption,
  NavItem,
  TourismConfig,
} from "../types/huertana.types";

export const HUERTANA_MOMENTS: MomentOption[] = [
  {
    slug: "picada-entre-amigos",
    phrase: "picada entre amigos",
    fullTrigger: "Si hay picada entre amigos...",
    solution: "hay Delicatessen Huertana",
    productLine: "Delicatessen",
    storeUrl: `${env.NEXT_PUBLIC_STORE_URL.replace(/\/+$/, "")}/salados/`,
    badge: "100% Vegetal · Con AOVE",
    hint: "Pasta de tomates secos, aceitunas verdes y alcauciles al centro de la mesa.",
    placeholderLabel: "FOTO: Picada entre Amigos & Delicatessen Huertana",
  },
  {
    slug: "domingo-en-familia",
    phrase: "domingo en familia",
    fullTrigger: "Si hay domingo en familia...",
    solution: "hay Tuco Casero Huertana",
    productLine: "Selección Tomate",
    storeUrl: `${env.NEXT_PUBLIC_STORE_URL.replace(/\/+$/, "")}/seleccion-tomate/`,
    badge: "Tomate Mendocino · Receta Casera",
    hint: "Salsa Tuco casera lista para la pasta compartida.",
    placeholderLabel: "FOTO: Domingo en Familia & Tuco Huertana",
  },
  {
    slug: "sobremesa-que-se-alarga",
    phrase: "sobremesa que se alarga",
    fullTrigger: "Si hay sobremesa que se alarga...",
    solution: "hay Mermelada Gourmet Huertana",
    productLine: "Mermeladas gourmet",
    storeUrl: `${env.NEXT_PUBLIC_STORE_URL.replace(/\/+$/, "")}/dulces/`,
    badge: "Fruta de Estación · Sin Químicos",
    hint: "Damasco, Pera, Frutilla o Membrillo con quesos de campo y pan.",
    placeholderLabel: "FOTO: Sobremesa Familiar & Mermeladas Huertana",
  },
  {
    slug: "charla-y-copa-de-vino",
    phrase: "charla y copa de vino",
    fullTrigger: "Si hay charla y copa de vino...",
    solution: "hay Maridajes y Salsas Huertana",
    productLine: "Especialidades de Autor",
    storeUrl: `${env.NEXT_PUBLIC_STORE_URL.replace(/\/+$/, "")}/salados/`,
    badge: "Maridaje Tradicional",
    hint: "Salsa Malbec, aceitunas condimentadas y dips artesanales.",
    placeholderLabel: "FOTO: Brindis & Maridajes Huertana",
  },
  {
    slug: "visita-que-se-queda-a-cenar",
    phrase: "visita que se queda a cenar",
    fullTrigger: "Si hay visita que se queda a cenar...",
    solution: "hay delicias simples en la mesa",
    productLine: "Delicatessen & Salsas",
    storeUrl: `${env.NEXT_PUBLIC_STORE_URL.replace(/\/+$/, "")}/productos/`,
    badge: "Cocina Rápida & Noble",
    hint: "Sabores mendocinos para recibir a quienes más querés.",
    placeholderLabel: "FOTO: Mesa Compartida con Amigos & Huertana",
  },
  {
    slug: "reencuentro-para-festejar",
    phrase: "reencuentro para festejar",
    fullTrigger: "Si hay reencuentro para festejar...",
    solution: "hay Packs y Regalos Huertana",
    productLine: "Packs y regalos",
    storeUrl: `${env.NEXT_PUBLIC_STORE_URL.replace(/\/+$/, "")}/gif-card/`,
    badge: "Regalos & Experiencias",
    hint: "Cajas degustación y regalos de autor para celebrar juntos.",
    placeholderLabel: "FOTO: Regalo Gourmet & Celebración Huertana",
  },
];

export const HUERTANA_BRAND: BrandConfig = {
  name: "HUERTANA",
  originSubtitle: "MENDOZA · ARGENTINA",
  claim: "De la huerta a la mesa",
  familyTagline: "Sabores genuinos de la familia.",
  closingPhrase: "Llevá lo mejor de nuestra huerta a tu cocina.",
  moments: HUERTANA_MOMENTS,
  location: "Pedro Vargas 1765, Russell, Maipú, Mendoza, Argentina",
  addressShort: "Russell, Maipú · Mendoza",
  streetAddress: "Pedro Vargas 1765, Russell, Maipú",
  gps: "S 33° 1' 15,83'' · W 68° 44' 19,56''",
  schedule: "Lunes a viernes de 9:00 a 17:00 hs",
  storeUrl: env.NEXT_PUBLIC_STORE_URL,
  allProductsUrl: `${env.NEXT_PUBLIC_STORE_URL.replace(/\/+$/, "")}/productos/`,
  instagramUrl: env.NEXT_PUBLIC_INSTAGRAM_URL,
  instagramHandle: "@huertana.alimentos",
  whatsappUrl: env.NEXT_PUBLIC_WHATSAPP_URL,
  whatsappDisplay: "+54 9 261 343-2657",
  mapsUrl: env.NEXT_PUBLIC_MAPS_URL,
  googleRating: 4.9,
  googleReviewCount: 128,
};

export const HUERTANA_NAV_ITEMS: NavItem[] = [
  { label: "Nuestra esencia", href: "/#inicio" },
  { label: "Pilares", href: "/#pilares" },
  { label: "Productos", href: "/#productos" },
  { label: "Turismo", href: "/#turismo" },
  { label: "Reseñas", href: "/#resenas" },
  { label: "Contacto", href: "/#ubicacion" },
];

export const HUERTANA_ESSENCE: EssenceConfig = {
  eyebrow: "Nuestra Esencia",
  slogan: "Sabores genuinos de la familia.",
  originBadge: "Elaboración Artesanal · Mendoza, Argentina",
  description:
    "En Huertana creemos en lo simple. Nuestra labor diaria es expresar el máximo potencial de las frutas y verduras frescas, respetando sus ciclos naturales para transformar ingredientes nobles en sabores genuinos. Elaboramos cada producto sin conservantes ni colorantes, manteniendo lo esencial: sabor, textura y origen.",
  attributes: [
    {
      id: "ingredientes-seleccionados",
      icon: "ingredients",
      title: "Ingredientes seleccionados",
      description: "Frutas y verduras frescas de estación.",
    },
    {
      id: "libre-de-gluten",
      icon: "gluten-free",
      title: "Certificado Libre de Gluten",
      description: "Elaboración controlada y certificada Sin Gluten.",
    },
    {
      id: "cien-vegetal",
      icon: "plant-based",
      title: "100% Vegetal",
      description: "Recetas elaboradas a base de ingredientes vegetales.",
    },
  ],
  aoveHighlight: {
    badge: "Ingrediente transversal · Línea salada",
    title: "Aceite de Oliva Virgen Extra (AOVE)",
    description:
      "Utilizamos exclusivamente Aceite de Oliva Virgen Extra en todas nuestras recetas saladas, garantizando una calidad nutricional superior y un sabor auténtico.",
  },
};

export const HUERTANA_PILLARS_INTRO =
  "El compromiso detrás de cada frasco. Nuestra identidad se construye sobre tres pilares fundamentales que garantizan la excelencia de Huertana:";

export const HUERTANA_PRINCIPLES: BrandPrinciple[] = [
  {
    num: "01",
    title: "Calidad de Materia Prima",
    detail:
      "Entendemos que cuando una fruta o verdura es cosechada en su estado óptimo organoléptico y de sanidad, no hace falta nada más. Nuestra labor es custodiar esa perfección aplicando procesos cuidados y recetas tradicionales de familia que preserven su esencia.",
  },
  {
    num: "02",
    title: "Procesos Cuidados (PCC)",
    detail:
      "Diseñamos y monitoreamos cada etapa de elaboración mediante Puntos Críticos de Control. Desde el lavado hasta el tratamiento térmico, cada paso está estandarizado para preservar las propiedades organolépticas y asegurar la estabilidad de nuestras conservas sin necesidad de conservantes químicos.",
  },
  {
    num: "03",
    title: "Inocuidad, higiene y Producción Visible",
    detail:
      "“Producción Visible” es nuestro lema: elaboración artesanal a la vista, rigor higiénico en cada etapa y transparencia total en cada frasco que llega a tus manos.",
  },
];

export const HUERTANA_PRODUCT_LINES: CategoryItem[] = [
  {
    id: "salados",
    title: "Delicatessen Saladas",
    momentTrigger: "Aceitunas Arauco y legumbres seleccionadas",
    momentSolution: "Delicatessen Saladas Huertana",
    subtitle: "Emulsionadas exclusivamente con Aceite de Oliva Virgen Extra",
    description:
      "Buscamos expresar el máximo potencial de cada oliva mendocina y legumbre seleccionada. Usamos ingredientes nobles, emulsionados con la nobleza del Aceite de Oliva Virgen Extra.",
    badge: "100% Vegetal · Con AOVE · Sin Gluten",
    highlights: [
      "Pasta de Aceituna Verde y Negra (var. Arauco)",
      "Hummus de Garbanzo",
      "Pasta de Poroto Negro y Colorado",
    ],
    placeholderLabel: "FOTO: Delicatessen & Pastas Vegetales",
    imageSrc: "/images/category-delicatessen.webp",
    imageAlt:
      "Frascos abiertos de delicatessen Huertana en mesa al sol, con Pasta de Tomate Seco 100% vegetal en primer plano",
    imagePosition: "object-[50%_44%]",
    storeUrl: `${env.NEXT_PUBLIC_STORE_URL.replace(/\/+$/, "")}/salados/`,
  },
  {
    id: "creaciones-especiales",
    title: "Creaciones Especiales",
    momentTrigger: "Creaciones de autor y vegetales de estación",
    momentSolution: "Creaciones Especiales Huertana",
    subtitle: "Creaciones de autor y vegetales de estación con AOVE",
    description:
      "Nuestros tesoros gastronómicos de autor junto a nuestra línea de vegetales frescos de estación emulsionados con la nobleza del Aceite de Oliva Virgen Extra.",
    badge: "Creaciones de Autor · Vegetales con AOVE · Sin Gluten",
    highlights: [
      "Pesto de Albahaca y Salsa Huertana",
      "Salsa Agridulce de Ciruela y Salsa Malbec",
      "Alcaucila, Esparraguera, Zanajioli, Cremolacha y más",
    ],
    placeholderLabel: "FOTO: Creaciones Especiales & Vegetales",
    imageSrc: "/images/category-creaciones-especiales.webp",
    imageAlt:
      "Frasco de Pesto de Albahaca Huertana 100% vegetal abierto con cuchara, hojas de albahaca fresca, ajo y pimienta negra en grano",
    imagePosition: "object-[50%_69%]",
    storeUrl: `${env.NEXT_PUBLIC_STORE_URL.replace(/\/+$/, "")}/productos/`,
  },
  {
    id: "seleccion-tomate",
    title: "Selección Tomate",
    momentTrigger: "El corazón de nuestra cocina",
    momentSolution: "Selección Tomate Huertana",
    subtitle: "Esenciales de tomate mendocino",
    description:
      "Redescubrí los clásicos de todos los días: solo tomate de estación seleccionado, especias naturales y procesos cuidados en salsas listas para tu mesa.",
    badge: "Tomate de Estación · Esenciales · Sin Gluten",
    highlights: [
      "Pasta de Tomate y Tomates Secos",
      "Kétchup Huertana, Barbacoa y Picante de Tomate",
      "Passata y Salsa Tuco artesanal",
    ],
    placeholderLabel: "FOTO: Selección Tomate",
    imageSrc: "/images/category-tomate.webp",
    imageAlt:
      "Botellas de la línea Selección Tomate Huertana sobre tronco de madera: Barbacoa, Passata, Ketchup, Salsa Tuco y Salsa de Tomate Picante",
    imagePosition: "object-[50%_66%]",
    storeUrl: `${env.NEXT_PUBLIC_STORE_URL.replace(/\/+$/, "")}/seleccion-tomate/`,
  },
  {
    id: "dulces",
    title: "Mermeladas de Autor",
    momentTrigger: "El legado de la fruta",
    momentSolution: "Mermeladas de Autor Huertana",
    subtitle: "Fruta de estación · Cocción lenta y paciente",
    description:
      "Buscamos que cada fruta se exprese mediante procesos tradicionales con 65% de fruta y 35% de azúcar. Sin espesantes, gelificantes, colorantes ni conservantes químicos: pura evaporación paciente y trozos de fruta.",
    badge: "Fruta de Estación · Sin Espesantes · Sin Gluten",
    highlights: [
      "Carozo: Damasco, Durazno, Ciruela, Cereza",
      "Pepita: Manzana, Pera, Membrillo, Jalea de Membrillo",
      "Frutos Rojos y Regionales: Frutilla, Frambuesa, Zarzamora, Uva, Higo y Alcayota",
    ],
    placeholderLabel: "FOTO: Frascos Mermeladas de Autor",
    imageSrc: "/images/category-mermeladas.webp",
    imageAlt:
      "Cuchara con mermelada artesanal Huertana sobre pocillo blanco, frutillas frescas y frasco de mermelada",
    imagePosition: "object-[50%_48%]",
    storeUrl: `${env.NEXT_PUBLIC_STORE_URL.replace(/\/+$/, "")}/dulces/`,
  },
  {
    id: "gif-card",
    title: "Packs y Regalos",
    momentTrigger: "Presentes artesanales",
    momentSolution: "Packs y Regalos Huertana",
    subtitle: "Cajas de madera degustación y Gift Cards",
    description:
      "Cajas degustación con interior desmontable y tarjetas de regalo para compartir los sabores genuinos de Mendoza en ocasiones especiales y regalos empresariales.",
    badge: "Regalos de Autor · Sin Gluten",
    highlights: ["Box Huertana de Madera", "Gift Card Digital", "Regalos Corporativos"],
    placeholderLabel: "FOTO: Cajas de Regalo & Gift Cards",
    imageSrc: "/images/category-packs-box.webp",
    imageAlt:
      "Caja de madera abierta de Packs y Regalos Huertana con frascos de Mermelada de Alcayota, Calabazeta y Cremolacha",
    imagePosition: "object-[50%_62%]",
    storeUrl: `${env.NEXT_PUBLIC_STORE_URL.replace(/\/+$/, "")}/gif-card/`,
  },
];

// Alias de compatibilidad
export const HUERTANA_CATEGORIES = HUERTANA_PRODUCT_LINES;

export const HUERTANA_TOURISM: TourismConfig = {
  eyebrow: "Turismo & Visitas Guiadas",
  title: "Una experiencia diferente en el corazón de Maipú",
  tagline: "Una parada gourmet en los caminos del vino",
  intro:
    "Sumá a tu recorrido una propuesta genuina, artesanal y multisensorial. Conocé nuestra historia, descubrí cómo elaboramos y degustá los sabores de Mendoza.",
  experienceTitle: "La experiencia: Visita guiada + degustación",
  reasons: [
    {
      id: "diferencial",
      title: "Experiencia diferencial",
      description: "Una propuesta distinta dentro de los caminos del vino.",
      icon: "leaf",
    },
    {
      id: "identidad",
      title: "Identidad Mendocina",
      description: "17 años transformando frutas y verduras en sabores genuinos.",
      icon: "award",
    },
    {
      id: "valor",
      title: "Alto valor percibido",
      description: "Recorrido, elaboración a la vista y degustación en una misma visita.",
      icon: "star",
    },
    {
      id: "complemento",
      title: "Complemento ideal",
      description: "Perfecta para completar una jornada de actividades en Maipú.",
      icon: "users",
    },
  ],
  steps: [
    {
      number: "01",
      title: "Nuestra historia",
      description:
        "Conocé cómo nació Huertana como proyecto familiar y el camino recorrido durante 17 años.",
      imageSrc: "/images/turismo-historia.webp",
      imageAlt:
        "Fachada de la planta artesanal Huertana en Russell, Maipú, con el isologo oficial en relieve",
      imagePosition: "object-[50%_42%]",
    },
    {
      number: "02",
      title: "Producción a la vista",
      description:
        "Visitá la sala de elaboración con explicación de los procesos que se estén realizando ese día.",
      imageSrc: "/images/turismo-produccion.webp",
      imageAlt:
        "Manos preparando alcauciles frescos en la sala de elaboración artesanal de Huertana",
      imagePosition: "object-[50%_40%]",
    },
    {
      number: "03",
      title: "Degustación",
      description:
        "Cierre con una degustación de entre 12 y 15 productos seleccionados, dentro de una línea que alcanza hasta 45 variedades.",
      imageSrc: "/images/turismo-degustacion-bandeja.webp",
      imageAlt:
        "Bandeja blanca de degustación Huertana con cucharitas doradas, Salsa Huertana, Pasta de Tomate Seco, Morrona y pan artesanal",
      imagePosition: "object-[50%_58%]",
    },
  ],
  essenceTitle: "Nuestra esencia",
  essenceSubtitle: "De la huerta a la mesa",
  essenceDescription:
    "Productos delicatessen y mermeladas elaboradas a partir de recetas familiares, ingredientes nobles y procesos cuidados.",
  essenceBadges: [
    "Sin conservantes · Sin colorantes",
    "Libre de gluten",
    "Elaboración a la vista",
  ],
  itinerary: [
    { label: "Duración", value: "45 minutos a 1 hora" },
    { label: "Horarios", value: "De 10 a 16 h con reserva previa" },
    { label: "Idiomas", value: "Castellano" },
    { label: "Capacidad", value: "Grupos reducidos de hasta 20 personas" },
  ],
  tariff: {
    label: "Tarifas",
    price: "Consultar costo de la visita",
    conditions: [
      "Menores de 12 años, sin costo.",
      "Tarifa sujeta a modificaciones según temporada y disponibilidad.",
    ],
  },
  contact: {
    email: "turismohuertana@gmail.com",
    phoneDisplay: "261-700-0772",
    whatsappUrl: `https://wa.me/5492617000772?text=${encodeURIComponent(
      "Hola Huertana! Quisiera consultar y reservar una visita guiada con degustación en Russell, Maipú."
    )}`,
    address: "Pedro Vargas 1765, Russell, Maipú",
    instagramHandle: "@huertana.ok",
    instagramUrl: "https://www.instagram.com/huertana.ok/",
  },
};

export const HUERTANA_GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    id: "rev-1",
    author: "Mariana Gómez",
    relativeTime: "Hace 2 semanas",
    rating: 5,
    productMentioned: "Mermelada de Damasco y Salsa Malbec",
    text: "La calidad se siente en la primera cucharada. Se nota la fruta genuina y el balance justo sin empalagar. Un producto mendocino de primer nivel.",
  },
  {
    id: "rev-2",
    author: "Lucas Benítez",
    relativeTime: "Hace 1 mes",
    rating: 5,
    productMentioned: "Pasta de Tomates Secos con AOVE",
    text: "Compramos para una picada entre amigos y nos sorprendió a todos. El aceite de oliva virgen extra le da un sabor impecable.",
  },
  {
    id: "rev-3",
    author: "Cecilia Rossi",
    relativeTime: "Hace 1 mes",
    rating: 5,
    productMentioned: "Salsa Tuco Casera",
    text: "La mejor salsa de tomate lista para los domingos en familia: sin acidez excesiva, sin conservantes y con gusto a comida de hogar.",
  },
  {
    id: "rev-4",
    author: "Esteban Morales",
    relativeTime: "Hace 2 meses",
    rating: 5,
    productMentioned: "Gift Card y Pack Degustación",
    text: "Excelente atención por WhatsApp para coordinar un regalo especial. La presentación artesanal y los sabores dejaron a todos encantados.",
  },
];
