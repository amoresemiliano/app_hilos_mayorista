import {
  AlertPreferences,
  CartItem,
  Category,
  CategoryName,
  HabitualProductSummary,
  LoginCredentials,
  Order,
  OrderItem,
  Product,
  PushNotification,
  RegisterWholesaleInput,
  UserInterestProfile,
  WholesaleUser,
} from '../types/wholesale';

/**
 * Variables de entorno listas para conectar nuestra API REST en Bluehost
 * (Sistema Hilos <-> Tiendanube www.hilosensuenios.com).
 */
export const API_CONFIG = {
  baseUrl: (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim() || '',
  whatsappNumber:
    (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() || '5491158429010',
  storeAddress: 'Casuarinas 60, Tigre, Buenos Aires',
  storeWebsite: 'www.hilosensuenios.com',
};

const STORAGE_KEYS = {
  USER: 'he_mayorista_user_v2',
  ORDERS: 'he_mayorista_orders_v2',
  NOTIFICATIONS: 'he_mayorista_notifications_v2',
  CART: 'he_mayorista_cart_v2',
  VIEWS: 'he_mayorista_views_v2',
};

export const STORE_CATEGORIES: Category[] = [
  {
    id: 'hilados',
    name: 'Hilados',
    shortName: 'Hilados',
    subcategories: [
      'Algodones',
      'Lanas e Invierno',
      'Acrílicos / Cashmilon',
      'Fantasía y Texturados',
      'Macramé y Totora',
    ],
  },
  {
    id: 'agujas-accesorios',
    name: 'Agujas y Accesorios',
    shortName: 'Agujas',
    subcategories: [
      'Crochet',
      'Tricot / Dos Agujas',
      'Marcadores, Tijeras y Centímetros',
    ],
  },
  {
    id: 'merceria',
    name: 'Mercería',
    shortName: 'Mercería',
    subcategories: [
      'Cintas y Elásticos',
      'Botones y Broches',
      'Hilos de Coser y Bordar',
    ],
  },
  {
    id: 'vellon-rellenos',
    name: 'Vellón y Rellenos',
    shortName: 'Vellón',
    subcategories: ['Vellón Siliconado', 'Guata'],
  },
  {
    id: 'kits-combos',
    name: 'Kits y Combos Mayoristas',
    shortName: 'Combos',
    subcategories: ['Packs por Curva de Colores', 'Packs por Kilo'],
  },
];

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-algodon-peinado-86',
    sku: 'HE-ALG-86',
    name: 'Hilo de Algodón Peinado 8/6',
    categoryId: 'hilados',
    category: 'Hilados',
    subcategory: 'Algodones',
    description:
      'Algodón 100% peinado semigrueso de 6 hebras. Torsión pareja, sin pelusa, ideal para amigurumis, mantas y tejido crochet.',
    unitLabel: 'Pack x 6 ovillos (600 g)',
    packDetail: '6 ovillos de 100 g',
    packSize: 6,
    wholesalePrice: 14500,
    retailReferencePrice: 21800,
    imageUrl: '/src/assets/images/yarn_algodon_peinado_1796148344826.jpg',
    totalStock: 234,
    composition: '100% Algodón Peinado Premium',
    needleRecommendation: 'Crochet 3.5 a 4.5 mm',
    weeklyFeatured: true,
    wholesaleRank: 1,
    weeklyDemandText: '48 mayoristas pidieron esta semana',
    isRestocked: true,
    restockNote: 'Entró partida nueva de Algodón 8/6',
    variants: [
      { id: 'v-alg-crudo', sku: 'HE-ALG-86-CRU', colorName: 'Crudo', colorHex: '#F0EAE0', dyeLot: 'A-204', stock: 54, minOrderQty: 1 },
      { id: 'v-alg-rosa', sku: 'HE-ALG-86-ROS', colorName: 'Rosa Viejo', colorHex: '#CFA09B', dyeLot: 'A-206', stock: 38, minOrderQty: 1 },
      { id: 'v-alg-vison', sku: 'HE-ALG-86-VIS', colorName: 'Visón', colorHex: '#B9A392', dyeLot: 'A-209', stock: 32, minOrderQty: 1 },
      { id: 'v-alg-arena', sku: 'HE-ALG-86-ARE', colorName: 'Arena', colorHex: '#D8C4AD', dyeLot: 'A-208', stock: 36, minOrderQty: 1 },
      { id: 'v-alg-terra', sku: 'HE-ALG-86-TER', colorName: 'Terracota', colorHex: '#B86E5C', dyeLot: 'A-211', stock: 29, minOrderQty: 1 },
      { id: 'v-alg-verde', sku: 'HE-ALG-86-VSE', colorName: 'Verde Seco', colorHex: '#717E5D', dyeLot: 'A-215', stock: 25, minOrderQty: 1 },
      { id: 'v-alg-blanco', sku: 'HE-ALG-86-BLA', colorName: 'Blanco Óptico', colorHex: '#FAFAFA', dyeLot: 'A-201', stock: 20, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-merino-sedificada',
    sku: 'HE-MER-01',
    name: 'Lana Merino Sedificada',
    categoryId: 'hilados',
    category: 'Hilados',
    subcategory: 'Lanas e Invierno',
    description:
      'Hilado suave de fibra merino con terminación sedificada anti-pilling. Caída liviana para sweaters y tejidos de invierno.',
    unitLabel: 'Pack x 5 madejas (500 g)',
    packDetail: '5 madejas de 100 g',
    packSize: 5,
    wholesalePrice: 18900,
    retailReferencePrice: 27500,
    imageUrl: '/src/assets/images/yarn_merino_sedificada_1796148343457.jpg',
    totalStock: 148,
    composition: '70% Acrílico Sedificado · 30% Lana Merino',
    needleRecommendation: 'Agujas 4.5 a 5.5 mm',
    weeklyFeatured: true,
    wholesaleRank: 2,
    weeklyDemandText: '36 pedidos en Tigre y Tiendanube',
    isNewArrival: true,
    restockNote: 'Nueva carta de tonos tierra',
    variants: [
      { id: 'v-mer-crudo', sku: 'HE-MER-01-CRU', colorName: 'Crudo Natural', colorHex: '#EFE9DD', dyeLot: 'P-412', stock: 34, minOrderQty: 1 },
      { id: 'v-mer-rosa', sku: 'HE-MER-01-ROS', colorName: 'Rosa Viejo', colorHex: '#C98A82', dyeLot: 'P-418', stock: 28, minOrderQty: 1 },
      { id: 'v-mer-vison', sku: 'HE-MER-01-VIS', colorName: 'Visón Suave', colorHex: '#B6A08E', dyeLot: 'P-416', stock: 26, minOrderQty: 1 },
      { id: 'v-mer-camel', sku: 'HE-MER-01-CAM', colorName: 'Camel Cálido', colorHex: '#B68A57', dyeLot: 'P-415', stock: 22, minOrderQty: 1 },
      { id: 'v-mer-salvia', sku: 'HE-MER-01-SAL', colorName: 'Verde Salvia', colorHex: '#8E9E8B', dyeLot: 'P-420', stock: 25, minOrderQty: 1 },
      { id: 'v-mer-grafito', sku: 'HE-MER-01-GRA', colorName: 'Grafito', colorHex: '#4E4C4A', dyeLot: 'P-409', stock: 13, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-totora-premium',
    sku: 'HE-TOT-01',
    name: 'Totora Premium Trenzada',
    categoryId: 'hilados',
    category: 'Hilados',
    subcategory: 'Macramé y Totora',
    description:
      'Totora pareja sin nudos ni empates, elasticidad controlada para cestos, carteras, alfombras y decoración nórdica.',
    unitLabel: 'Pack x 4 bobinas (1 kg)',
    packDetail: '4 bobinas de 250 g',
    packSize: 4,
    wholesalePrice: 16200,
    retailReferencePrice: 23900,
    imageUrl: '/src/assets/images/yarn_totora_premium_1796148344830.jpg',
    totalStock: 96,
    composition: '90% Algodón Reciclado · 10% Elastano',
    needleRecommendation: 'Crochet 8.0 a 10.0 mm',
    weeklyFeatured: true,
    wholesaleRank: 3,
    weeklyDemandText: '31 locales repusieron esta semana',
    isRestocked: true,
    restockNote: 'Reingresó Avena y Terracota',
    variants: [
      { id: 'v-tot-terra', sku: 'HE-TOT-01-TER', colorName: 'Terracota', colorHex: '#B5726A', dyeLot: 'T-091', stock: 24, minOrderQty: 1 },
      { id: 'v-tot-avena', sku: 'HE-TOT-01-AVE', colorName: 'Avena Crudo', colorHex: '#E8DFD1', dyeLot: 'T-088', stock: 30, minOrderQty: 1 },
      { id: 'v-tot-topo', sku: 'HE-TOT-01-TOP', colorName: 'Visón / Topo', colorHex: '#9A8B7E', dyeLot: 'T-094', stock: 18, minOrderQty: 1 },
      { id: 'v-tot-carbon', sku: 'HE-TOT-01-CAR', colorName: 'Carbón Suave', colorHex: '#434548', dyeLot: 'T-092', stock: 14, minOrderQty: 1 },
      { id: 'v-tot-salvia', sku: 'HE-TOT-01-SAL', colorName: 'Salvia', colorHex: '#8C9B8A', dyeLot: 'T-097', stock: 10, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-vellon-siliconado',
    sku: 'HE-VEL-1KG',
    name: 'Vellón Siliconado Premium',
    categoryId: 'vellon-rellenos',
    category: 'Vellón y Rellenos',
    subcategory: 'Vellón Siliconado',
    description:
      'Fibra poliéster hueca siliconada hipoalergénica de máxima recuperación elástica. Lavable y sin grumos.',
    unitLabel: 'Bolsa x 1 kg',
    packDetail: 'Bolsa compactada de 1 kg',
    packSize: 1,
    wholesalePrice: 8400,
    retailReferencePrice: 12900,
    imageUrl: '/src/assets/images/vellon_siliconado_1796148346600.jpg',
    totalStock: 85,
    composition: '100% Fibra Poliéster Siliconada Virgen',
    wholesaleRank: 4,
    weeklyDemandText: '27 bultos despachados en 7 días',
    variants: [
      { id: 'v-vel-1kg', sku: 'HE-VEL-1KG-STD', colorName: 'Blanco Puro (Bolsa 1 kg)', colorHex: '#F8F9FA', stock: 45, minOrderQty: 1 },
      { id: 'v-vel-500x2', sku: 'HE-VEL-500X2', colorName: 'Fraccionado (2 x 500 g)', colorHex: '#F1F2F4', stock: 28, minOrderQty: 1 },
      { id: 'v-vel-5kg', sku: 'HE-VEL-5KG-ECO', colorName: 'Fardo Taller (5 kg)', colorHex: '#E9EBEE', stock: 12, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-agujas-crochet-ergo',
    sku: 'HE-AGU-ERGO',
    name: 'Agujas de Crochet Ergonométricas',
    categoryId: 'agujas-accesorios',
    category: 'Agujas y Accesorios',
    subcategory: 'Crochet',
    description:
      'Punta de aluminio anodizado de deslizamiento suave con mango siliconado ergonómico que reduce la fatiga.',
    unitLabel: 'Caja x 6 unidades por medida',
    packDetail: '6 agujas del mismo número',
    packSize: 6,
    wholesalePrice: 12800,
    retailReferencePrice: 19200,
    imageUrl: '/src/assets/images/crochet_ergonomicas_1796148346202.jpg',
    totalStock: 112,
    composition: 'Aluminio Pulido + Mango Soft-Touch',
    weeklyFeatured: true,
    variants: [
      { id: 'v-agu-35', sku: 'HE-AGU-35MM', colorName: 'N° 3.5 mm (Salvia)', colorHex: '#84977B', stock: 22, minOrderQty: 1 },
      { id: 'v-agu-40', sku: 'HE-AGU-40MM', colorName: 'N° 4.0 mm (Rosa Viejo)', colorHex: '#C98A82', stock: 26, minOrderQty: 1 },
      { id: 'v-agu-45', sku: 'HE-AGU-45MM', colorName: 'N° 4.5 mm (Crema)', colorHex: '#EAE3D5', stock: 20, minOrderQty: 1 },
      { id: 'v-agu-50', sku: 'HE-AGU-50MM', colorName: 'N° 5.0 mm (Arena)', colorHex: '#C7AE8E', stock: 19, minOrderQty: 1 },
      { id: 'v-agu-55', sku: 'HE-AGU-55MM', colorName: 'N° 5.5 mm (Oliva)', colorHex: '#7B8C6E', stock: 14, minOrderQty: 1 },
      { id: 'v-agu-60', sku: 'HE-AGU-60MM', colorName: 'N° 6.0 mm (Terracota)', colorHex: '#B5726A', stock: 11, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-combo-curva-algodon',
    sku: 'HE-CMB-ALG10',
    name: 'Combo Curva Colores Algodón 8/6 (x 3 kg)',
    categoryId: 'kits-combos',
    category: 'Kits y Combos Mayoristas',
    subcategory: 'Packs por Curva de Colores',
    description:
      'Caja cerrada lista para vidriera: 30 ovillos de 100 g en los 6 tonos de mayor rotación de Hilos Ensueños.',
    unitLabel: 'Caja cerrada x 3 kg (30 ovillos)',
    packDetail: '6 tonos x 5 ovillos c/u',
    packSize: 30,
    wholesalePrice: 64900,
    retailReferencePrice: 99000,
    discountPercent: 12,
    imageUrl: '/src/assets/images/yarn_algodon_peinado_1796148344826.jpg',
    totalStock: 26,
    composition: '100% Algodón Peinado · Curva Bestseller',
    weeklyFeatured: true,
    isNewArrival: true,
    restockNote: 'Pack cerrado -12% extra',
    variants: [
      { id: 'v-cmb-tierra', sku: 'HE-CMB-ALG-TIE', colorName: 'Curva Tonos Tierra y Crudo', colorHex: '#C98A82', stock: 12, minOrderQty: 1 },
      { id: 'v-cmb-pastel', sku: 'HE-CMB-ALG-PAS', colorName: 'Curva Pasteles Bebé', colorHex: '#E8DDD5', stock: 9, minOrderQty: 1 },
      { id: 'v-cmb-basicos', sku: 'HE-CMB-ALG-BAS', colorName: 'Curva Básicos (Crudo/Negro/Arena)', colorHex: '#B9A392', stock: 5, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-kit-merceria',
    sku: 'HE-MER-KIT',
    name: 'Kit Mercería Artesanal (Tijera + Botones)',
    categoryId: 'merceria',
    category: 'Mercería',
    subcategory: 'Botones y Broches',
    description:
      'Surtido exhibidor con tijeras cigüeña bronce mate, botones de madera natural torneada e hilo de lino.',
    unitLabel: 'Pack x 10 sets surtidos',
    packDetail: '10 sets individuales',
    packSize: 10,
    wholesalePrice: 21400,
    retailReferencePrice: 32500,
    imageUrl: '/src/assets/images/merceria_artesanal_1796148346886.jpg',
    totalStock: 64,
    composition: 'Latón Mate · Madera Haya · Lino Natural',
    isNewArrival: true,
    restockNote: 'Nuevo exhibidor madera',
    variants: [
      { id: 'v-kit-bronce', sku: 'HE-MER-KIT-BRO', colorName: 'Tijera Bronce Mate', colorHex: '#B69963', stock: 22, minOrderQty: 1 },
      { id: 'v-kit-madera', sku: 'HE-MER-KIT-MAD', colorName: 'Botones Madera Natural', colorHex: '#B8936C', stock: 20, minOrderQty: 1 },
      { id: 'v-kit-lino', sku: 'HE-MER-KIT-LIN', colorName: 'Hilos Lino Crudo', colorHex: '#D8CEBC', stock: 14, minOrderQty: 1 },
      { id: 'v-kit-mix', sku: 'HE-MER-KIT-MIX', colorName: 'Mix Exhibidor Completo', colorHex: '#C98A82', stock: 8, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-cashmilon-47',
    sku: 'HE-CAS-47',
    name: 'Cashmilon Semigrueso 4/7',
    categoryId: 'hilados',
    category: 'Hilados',
    subcategory: 'Acrílicos / Cashmilon',
    description:
      'Clásico hilado acrílico de alta rotación para temporada otoño-invierno. Excelente rendimiento y firmeza de color.',
    unitLabel: 'Pack x 5 madejas (500 g)',
    packDetail: '5 madejas de 100 g',
    packSize: 5,
    wholesalePrice: 13900,
    retailReferencePrice: 20500,
    imageUrl: '/src/assets/images/yarn_merino_sedificada_1796148343457.jpg',
    totalStock: 165,
    composition: '100% Fibra Acrílica Cashmilon',
    needleRecommendation: 'Agujas 4.0 a 5.0 mm',
    variants: [
      { id: 'v-cas-crudo', sku: 'HE-CAS-47-CRU', colorName: 'Crudo', colorHex: '#F2ECE1', dyeLot: 'C-118', stock: 40, minOrderQty: 1 },
      { id: 'v-cas-vison', sku: 'HE-CAS-47-VIS', colorName: 'Visón', colorHex: '#A6907E', dyeLot: 'C-120', stock: 34, minOrderQty: 1 },
      { id: 'v-cas-rosa', sku: 'HE-CAS-47-ROS', colorName: 'Rosa Viejo', colorHex: '#D1A09A', dyeLot: 'C-125', stock: 30, minOrderQty: 1 },
      { id: 'v-cas-melange', sku: 'HE-CAS-47-MEL', colorName: 'Gris Melange', colorHex: '#A7A6A4', dyeLot: 'C-115', stock: 26, minOrderQty: 1 },
      { id: 'v-cas-terra', sku: 'HE-CAS-47-TER', colorName: 'Terracota', colorHex: '#B96F5D', dyeLot: 'C-122', stock: 20, minOrderQty: 1 },
      { id: 'v-cas-petroleo', sku: 'HE-CAS-47-PET', colorName: 'Petróleo', colorHex: '#3A5863', dyeLot: 'C-126', stock: 15, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-fantasia-boucle',
    sku: 'HE-FAN-BOU',
    name: 'Hilado Fantasía Bouclé Nube',
    categoryId: 'hilados',
    category: 'Hilados',
    subcategory: 'Fantasía y Texturados',
    description:
      'Textura rizada súper mullida para sacos, chalecos y almohadones decorativos de tendencia.',
    unitLabel: 'Pack x 5 ovillos (500 g)',
    packDetail: '5 ovillos de 100 g',
    packSize: 5,
    wholesalePrice: 19600,
    retailReferencePrice: 28900,
    imageUrl: '/src/assets/images/yarn_merino_sedificada_1796148343457.jpg',
    totalStock: 74,
    composition: '80% Poliéster Soft · 20% Lana',
    needleRecommendation: 'Agujas 6.0 a 7.0 mm',
    isNewArrival: true,
    restockNote: 'Ingresó Bouclé en Crudo y Arena',
    variants: [
      { id: 'v-bou-crudo', sku: 'HE-FAN-BOU-CRU', colorName: 'Crudo Nube', colorHex: '#F3EFE8', dyeLot: 'B-044', stock: 30, minOrderQty: 1 },
      { id: 'v-bou-arena', sku: 'HE-FAN-BOU-ARE', colorName: 'Arena Tostada', colorHex: '#D3BEA6', dyeLot: 'B-045', stock: 24, minOrderQty: 1 },
      { id: 'v-bou-rosa', sku: 'HE-FAN-BOU-ROS', colorName: 'Rosa Empolvado', colorHex: '#D5A7A2', dyeLot: 'B-048', stock: 20, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-marcadores-tijeras',
    sku: 'HE-ACC-MAR',
    name: 'Set Marcadores, Tijera y Centímetro',
    categoryId: 'agujas-accesorios',
    category: 'Agujas y Accesorios',
    subcategory: 'Marcadores, Tijeras y Centímetros',
    description:
      'Accesorios de venta impulsiva en mostrador: candados marcadores pastel, tijera cortahilacha y centímetro retráctil.',
    unitLabel: 'Pack x 12 blísters',
    packDetail: '12 blísters listos para colgar',
    packSize: 12,
    wholesalePrice: 9200,
    retailReferencePrice: 14500,
    imageUrl: '/src/assets/images/merceria_artesanal_1796148346886.jpg',
    totalStock: 88,
    composition: 'Acero + Estuche Compacto',
    variants: [
      { id: 'v-acc-mar', sku: 'HE-ACC-MAR-PAS', colorName: 'Marcadores Pastel x 20 u.', colorHex: '#D8B3AE', stock: 38, minOrderQty: 1 },
      { id: 'v-acc-tij', sku: 'HE-ACC-TIJ-BRO', colorName: 'Tijera Cigüeña Mini', colorHex: '#B69963', stock: 28, minOrderQty: 1 },
      { id: 'v-acc-cen', sku: 'HE-ACC-CEN-ARE', colorName: 'Centímetro 150 cm Arena', colorHex: '#E0D4C8', stock: 22, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-cintas-elasticos',
    sku: 'HE-MER-CIN',
    name: 'Cinta Hilera de Algodón y Elásticos',
    categoryId: 'merceria',
    category: 'Mercería',
    subcategory: 'Cintas y Elásticos',
    description:
      'Rollos mayoristas de cinta espiga 100% algodón y elástico partido suave para terminaciones textiles.',
    unitLabel: 'Pack x 3 rollos (30 mts)',
    packDetail: '3 rollos de 10 metros',
    packSize: 3,
    wholesalePrice: 7800,
    retailReferencePrice: 12200,
    imageUrl: '/src/assets/images/merceria_artesanal_1796148346886.jpg',
    totalStock: 70,
    composition: '100% Algodón Natural',
    variants: [
      { id: 'v-cin-crudo', sku: 'HE-MER-CIN-CRU', colorName: 'Espiga 20 mm Crudo', colorHex: '#EFE8DC', stock: 34, minOrderQty: 1 },
      { id: 'v-cin-rosa', sku: 'HE-MER-CIN-ROS', colorName: 'Espiga 20 mm Rosa Viejo', colorHex: '#C98A82', stock: 20, minOrderQty: 1 },
      { id: 'v-cin-ela', sku: 'HE-MER-ELA-BLA', colorName: 'Elástico Suave 15 mm', colorHex: '#F7F7F7', stock: 16, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-guata-plancha',
    sku: 'HE-VEL-GUA',
    name: 'Guata Siliconada en Rollo (150 g/m²)',
    categoryId: 'vellon-rellenos',
    category: 'Vellón y Rellenos',
    subcategory: 'Guata',
    description:
      'Guata mullida pareja de 1.50 m de ancho para acolchados, cambiadores de bebé, patchwork y manualidades.',
    unitLabel: 'Corte x 5 metros',
    packDetail: 'Rollo fraccionado 5 m x 1.50 m',
    packSize: 5,
    wholesalePrice: 15400,
    retailReferencePrice: 22900,
    imageUrl: '/src/assets/images/vellon_siliconado_1796148346600.jpg',
    totalStock: 42,
    composition: '100% Poliéster Termofusionado',
    variants: [
      { id: 'v-gua-150', sku: 'HE-VEL-GUA-150', colorName: 'Guata 150 g (Estándar)', colorHex: '#F9F9FB', stock: 26, minOrderQty: 1 },
      { id: 'v-gua-200', sku: 'HE-VEL-GUA-200', colorName: 'Guata 200 g (Extra Mullida)', colorHex: '#F0F1F4', stock: 16, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-combo-taller-kilo',
    sku: 'HE-CMB-KILO',
    name: 'Pack Surtido Invierno por Kilo (x 5 kg)',
    categoryId: 'kits-combos',
    category: 'Kits y Combos Mayoristas',
    subcategory: 'Packs por Kilo',
    description:
      'Surtido mayorista de 5 kg combinando Cashmilon 4/7 y Merino Sedificada con 15% de ahorro directo.',
    unitLabel: 'Bulto cerrado x 5 kg',
    packDetail: '50 madejas de 100 g',
    packSize: 50,
    wholesalePrice: 129500,
    retailReferencePrice: 185000,
    discountPercent: 15,
    imageUrl: '/src/assets/images/yarn_totora_premium_1796148344830.jpg',
    totalStock: 18,
    composition: 'Mix Cashmilon + Merino Sedificada',
    variants: [
      { id: 'v-kilo-neutro', sku: 'HE-CMB-KIL-NEU', colorName: 'Paleta Neutros & Visón', colorHex: '#D8C9BA', stock: 10, minOrderQty: 1 },
      { id: 'v-kilo-tierra', sku: 'HE-CMB-KIL-TIE', colorName: 'Paleta Terracota & Rosa Viejo', colorHex: '#C98A82', stock: 8, minOrderQty: 1 },
    ],
  },
];

export const DEMO_WHOLESALE_USER: WholesaleUser = {
  id: 'usr-tn-88412',
  fullName: 'Valeria Méndez',
  businessName: 'Tejidos del Delta · Mercería',
  email: 'valeria@tejidosdeldelta.com.ar',
  dniOrCuit: '27-34892104-6',
  phone: '+54 9 11 4920-8312',
  taxCondition: 'Monotributista',
  shippingAddress: 'Av. Cazón 1420, Local 4',
  city: 'Tigre',
  province: 'Buenos Aires',
  priceList: 'Lista Mayorista B2B (-35%)',
  customerTier: 'Cliente Frecuente · Tiendanube',
  tiendanubeCustomerId: 'TN-88412',
  syncToTiendanube: true,
  syncStatus: 'linked_existing',
  lastSyncedAt: new Date(Date.now() - 1000 * 60 * 14).toISOString(),
  alertPreferences: {
    colorRestocks: true,
    seasonalArrivals: true,
    bulkDeals: true,
    lotClearance: false,
  },
};

function createInitialOrders(user: WholesaleUser): Order[] {
  const order1Items: OrderItem[] = [
    {
      productId: 'prod-algodon-peinado-86',
      productName: 'Hilo de Algodón Peinado 8/6',
      categoryId: 'hilados',
      category: 'Hilados',
      unitLabel: 'Pack x 6 ovillos (600 g)',
      unitPrice: 14500,
      variantId: 'v-alg-crudo',
      variantSku: 'HE-ALG-86-CRU',
      colorName: 'Crudo',
      colorHex: '#F0EAE0',
      quantity: 5,
    },
    {
      productId: 'prod-algodon-peinado-86',
      productName: 'Hilo de Algodón Peinado 8/6',
      categoryId: 'hilados',
      category: 'Hilados',
      unitLabel: 'Pack x 6 ovillos (600 g)',
      unitPrice: 14500,
      variantId: 'v-alg-rosa',
      variantSku: 'HE-ALG-86-ROS',
      colorName: 'Rosa Viejo',
      colorHex: '#CFA09B',
      quantity: 4,
    },
    {
      productId: 'prod-algodon-peinado-86',
      productName: 'Hilo de Algodón Peinado 8/6',
      categoryId: 'hilados',
      category: 'Hilados',
      unitLabel: 'Pack x 6 ovillos (600 g)',
      unitPrice: 14500,
      variantId: 'v-alg-vison',
      variantSku: 'HE-ALG-86-VIS',
      colorName: 'Visón',
      colorHex: '#B9A392',
      quantity: 3,
    },
    {
      productId: 'prod-vellon-siliconado',
      productName: 'Vellón Siliconado Premium',
      categoryId: 'vellon-rellenos',
      category: 'Vellón y Rellenos',
      unitLabel: 'Bolsa x 1 kg',
      unitPrice: 8400,
      variantId: 'v-vel-1kg',
      variantSku: 'HE-VEL-1KG-STD',
      colorName: 'Blanco Puro (Bolsa 1 kg)',
      colorHex: '#F8F9FA',
      quantity: 4,
    },
  ];

  const order2Items: OrderItem[] = [
    {
      productId: 'prod-merino-sedificada',
      productName: 'Lana Merino Sedificada',
      categoryId: 'hilados',
      category: 'Hilados',
      unitLabel: 'Pack x 5 madejas (500 g)',
      unitPrice: 18900,
      variantId: 'v-mer-crudo',
      variantSku: 'HE-MER-01-CRU',
      colorName: 'Crudo Natural',
      colorHex: '#EFE9DD',
      quantity: 3,
    },
    {
      productId: 'prod-merino-sedificada',
      productName: 'Lana Merino Sedificada',
      categoryId: 'hilados',
      category: 'Hilados',
      unitLabel: 'Pack x 5 madejas (500 g)',
      unitPrice: 18900,
      variantId: 'v-mer-rosa',
      variantSku: 'HE-MER-01-ROS',
      colorName: 'Rosa Viejo',
      colorHex: '#C98A82',
      quantity: 2,
    },
    {
      productId: 'prod-agujas-crochet-ergo',
      productName: 'Agujas de Crochet Ergonométricas',
      categoryId: 'agujas-accesorios',
      category: 'Agujas y Accesorios',
      unitLabel: 'Caja x 6 unidades por medida',
      unitPrice: 12800,
      variantId: 'v-agu-40',
      variantSku: 'HE-AGU-40MM',
      colorName: 'N° 4.0 mm (Rosa Viejo)',
      colorHex: '#C98A82',
      quantity: 2,
    },
  ];

  const order3Items: OrderItem[] = [
    {
      productId: 'prod-totora-premium',
      productName: 'Totora Premium Trenzada',
      categoryId: 'hilados',
      category: 'Hilados',
      unitLabel: 'Pack x 4 bobinas (1 kg)',
      unitPrice: 16200,
      variantId: 'v-tot-avena',
      variantSku: 'HE-TOT-01-AVE',
      colorName: 'Avena Crudo',
      colorHex: '#E8DFD1',
      quantity: 3,
    },
    {
      productId: 'prod-totora-premium',
      productName: 'Totora Premium Trenzada',
      categoryId: 'hilados',
      category: 'Hilados',
      unitLabel: 'Pack x 4 bobinas (1 kg)',
      unitPrice: 16200,
      variantId: 'v-tot-terra',
      variantSku: 'HE-TOT-01-TER',
      colorName: 'Terracota',
      colorHex: '#B5726A',
      quantity: 2,
    },
  ];

  return [
    {
      id: 'ord-1042',
      orderNumber: 'HE-2026-1042',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
      status: 'Confirmado',
      items: order1Items,
      subtotal: 207600,
      totalUnits: 16,
      notes: 'Misma partida de teñido en Crudo y Rosa Viejo. Retiro por Casuarinas 60, Tigre.',
      whatsappMessage: buildWhatsAppMessage(
        'HE-2026-1042',
        user,
        order1Items,
        207600,
        'Misma partida de teñido en Crudo y Rosa Viejo. Retiro por Casuarinas 60, Tigre.'
      ),
      syncedWithSystem: true,
    },
    {
      id: 'ord-1029',
      orderNumber: 'HE-2026-1029',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 19).toISOString(),
      status: 'Entregado',
      items: order2Items,
      subtotal: 120100,
      totalUnits: 7,
      notes: 'Envío por moto a Av. Cazón 1420 de 10 a 16 hs.',
      whatsappMessage: buildWhatsAppMessage(
        'HE-2026-1029',
        user,
        order2Items,
        120100,
        'Envío por moto a Av. Cazón 1420 de 10 a 16 hs.'
      ),
      syncedWithSystem: true,
    },
    {
      id: 'ord-1011',
      orderNumber: 'HE-2026-1011',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 36).toISOString(),
      status: 'Entregado',
      items: order3Items,
      subtotal: 81000,
      totalUnits: 5,
      notes: 'Retiro por el local de Tigre.',
      whatsappMessage: buildWhatsAppMessage(
        'HE-2026-1011',
        user,
        order3Items,
        81000,
        'Retiro por el local de Tigre.'
      ),
      syncedWithSystem: true,
    },
  ];
}

const INITIAL_NOTIFICATIONS: PushNotification[] = [
  {
    id: 'notif-1',
    title: 'Entró partida nueva de Algodón 8/6',
    body: 'Repusimos Crudo, Rosa Viejo y Visón — los tonos de tu último pedido mayorista.',
    category: 'Hilados',
    alertType: 'colorRestocks',
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    read: false,
    productId: 'prod-algodon-peinado-86',
  },
  {
    id: 'notif-2',
    title: 'Combo Curva de Colores -12% extra',
    body: 'Caja cerrada de 3 kg de Algodón Peinado lista para despacho en Casuarinas 60.',
    category: 'Kits y Combos Mayoristas',
    alertType: 'bulkDeals',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    read: false,
    productId: 'prod-combo-curva-algodon',
  },
  {
    id: 'notif-3',
    title: 'Stock fresco de Vellón Siliconado',
    body: 'Disponibles bolsas de 1 kg y fardos taller de 5 kg con entrega inmediata.',
    category: 'Vellón y Rellenos',
    alertType: 'colorRestocks',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(),
    read: true,
    productId: 'prod-vellon-siliconado',
  },
];

export function formatARS(amount: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppMessage(
  orderNumber: string,
  user: WholesaleUser,
  items: OrderItem[],
  subtotal: number,
  notes: string
): string {
  const totalPacks = items.reduce((sum, item) => sum + item.quantity, 0);
  const lines = [
    `*PEDIDO MAYORISTA — HILOS ENSUEÑOS*`,
    `N° de Orden: *#${orderNumber}*`,
    `--------------------------------`,
    `*Mayorista:* ${user.businessName} (${user.fullName})`,
    `*CUIT/DNI:* ${user.dniOrCuit} · ${user.taxCondition}`,
    `*Lista:* ${user.priceList}`,
    `*Entrega:* ${user.shippingAddress}, ${user.city}`,
    `--------------------------------`,
    `*DETALLE (${totalPacks} packs/bultos):*`,
  ];

  items.forEach((item, index) => {
    const lineTotal = item.unitPrice * item.quantity;
    lines.push(
      `${index + 1}. *${item.productName}*`,
      `   SKU: ${item.variantSku} | Color: ${item.colorName}`,
      `   Cant: ${item.quantity} x ${formatARS(item.unitPrice)} = *${formatARS(lineTotal)}*`
    );
  });

  lines.push(`--------------------------------`);
  lines.push(`*TOTAL ESTIMADO: ${formatARS(subtotal)}*`);

  if (notes.trim()) {
    lines.push(``, `*Notas:* ${notes.trim()}`);
  }

  lines.push(
    ``,
    `_Enviado desde App Mayorista Hilos Ensueños (Casuarinas 60, Tigre · ${API_CONFIG.storeWebsite})_`
  );

  return lines.join('\n');
}

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${API_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function computeInterestProfile(
  orders: Order[],
  products: Product[],
  viewedProductCounts: Record<string, number>
): UserInterestProfile {
  const scores: Record<CategoryName, number> = {
    Hilados: 0,
    'Agujas y Accesorios': 0,
    Mercería: 0,
    'Vellón y Rellenos': 0,
    'Kits y Combos Mayoristas': 0,
  };

  const colorFreq: Record<string, number> = {};

  orders.forEach((order, orderIndex) => {
    const recencyMultiplier = orderIndex === 0 ? 1.5 : orderIndex === 1 ? 1.2 : 1;
    order.items.forEach((item) => {
      scores[item.category] = Math.round(
        (scores[item.category] || 0) + item.quantity * 12 * recencyMultiplier
      );
      const baseColor = item.colorName.split('(')[0].trim();
      colorFreq[baseColor] = (colorFreq[baseColor] || 0) + item.quantity;
    });
  });

  // Incorporar productos vistos recientemente en el motor de afinidad
  let totalViews = 0;
  Object.entries(viewedProductCounts).forEach(([productId, count]) => {
    totalViews += count;
    const prod = products.find((p) => p.id === productId);
    if (prod) {
      scores[prod.category] = Math.round((scores[prod.category] || 0) + count * 8);
    }
  });

  const maxScore = Math.max(...Object.values(scores), 1);
  const categoryNames = STORE_CATEGORIES.map((c) => c.name);
  const normalizedScores = {} as Record<CategoryName, number>;

  categoryNames.forEach((cat) => {
    const raw = scores[cat] || 0;
    normalizedScores[cat] =
      orders.length === 0 && totalViews === 0
        ? 20
        : Math.min(100, Math.round((raw / maxScore) * 100));
  });

  const topCategories = [...categoryNames].sort(
    (a, b) => normalizedScores[b] - normalizedScores[a]
  );

  const favoriteColors = Object.entries(colorFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([name]) => name);

  return {
    categoryScores: normalizedScores,
    topCategories,
    favoriteColors: favoriteColors.length > 0 ? favoriteColors : ['Crudo', 'Rosa Viejo', 'Visón'],
    viewedProductCounts,
    totalOrders: orders.length,
    totalViews,
    updatedAt: new Date().toISOString(),
  };
}

export function computeHabitualProducts(
  orders: Order[],
  products: Product[]
): HabitualProductSummary[] {
  const byProduct = new Map<
    string,
    { lastOrderItems: OrderItem[]; timesOrdered: number; lastOrderIdx: number }
  >();

  orders.forEach((order, idx) => {
    const seenInOrder = new Set<string>();
    const itemsInThisOrderByProd = new Map<string, OrderItem[]>();

    order.items.forEach((item) => {
      const arr = itemsInThisOrderByProd.get(item.productId) || [];
      arr.push(item);
      itemsInThisOrderByProd.set(item.productId, arr);
      seenInOrder.add(item.productId);
    });

    seenInOrder.forEach((prodId) => {
      const existing = byProduct.get(prodId);
      const orderItemsForProd = itemsInThisOrderByProd.get(prodId) || [];
      if (!existing) {
        byProduct.set(prodId, {
          lastOrderItems: orderItemsForProd,
          timesOrdered: 1,
          lastOrderIdx: idx,
        });
      } else {
        existing.timesOrdered += 1;
      }
    });
  });

  const summaries: HabitualProductSummary[] = [];
  byProduct.forEach((entry, productId) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    summaries.push({
      product,
      lastOrderItems: entry.lastOrderItems,
      totalLastPacks: entry.lastOrderItems.reduce((s, i) => s + i.quantity, 0),
      timesOrdered: entry.timesOrdered,
    });
  });

  return summaries.slice(0, 4);
}

function readStorage<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export const wholesaleApi = {
  async getProducts(): Promise<Product[]> {
    if (API_CONFIG.baseUrl) {
      try {
        const res = await fetch(`${API_CONFIG.baseUrl}/api/wholesale/products`);
        if (res.ok) return (await res.json()) as Product[];
      } catch {
        // Fallback offline/cache
      }
    }
    return MOCK_PRODUCTS;
  },

  getCategories(): Category[] {
    return STORE_CATEGORIES;
  },

  getStoredSession(): WholesaleUser | null {
    return readStorage<WholesaleUser>(STORAGE_KEYS.USER);
  },

  logout(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.USER);
    } catch {
      // ignore
    }
  },

  async loginWholesale(credentials: LoginCredentials): Promise<WholesaleUser> {
    await new Promise((r) => setTimeout(r, 380));

    if (API_CONFIG.baseUrl) {
      const res = await fetch(`${API_CONFIG.baseUrl}/api/wholesale/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });
      if (res.ok) {
        const user = (await res.json()) as WholesaleUser;
        writeStorage(STORAGE_KEYS.USER, user);
        return user;
      }
    }

    const idNorm = credentials.identifier.trim().toLowerCase();
    const isDemoMatch =
      !idNorm ||
      idNorm.includes('valeria') ||
      idNorm.includes('demo') ||
      idNorm.includes('34892104');

    const user: WholesaleUser = isDemoMatch
      ? {
          ...DEMO_WHOLESALE_USER,
          lastSyncedAt: new Date().toISOString(),
        }
      : {
          ...DEMO_WHOLESALE_USER,
          id: `usr-tn-${Math.floor(10000 + Math.random() * 89999)}`,
          email: idNorm.includes('@') ? idNorm : `${idNorm}@mayorista.com.ar`,
          dniOrCuit: idNorm.includes('@') ? '20-32456781-9' : credentials.identifier.trim(),
          fullName: idNorm.includes('@')
            ? idNorm.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())
            : 'Cliente Mayorista Tiendanube',
          businessName: 'Mercería & Tejidos Asociados',
          syncStatus: 'linked_existing',
          lastSyncedAt: new Date().toISOString(),
        };

    writeStorage(STORAGE_KEYS.USER, user);
    if (!readStorage<Order[]>(STORAGE_KEYS.ORDERS)) {
      writeStorage(STORAGE_KEYS.ORDERS, createInitialOrders(user));
    }
    if (!readStorage<PushNotification[]>(STORAGE_KEYS.NOTIFICATIONS)) {
      writeStorage(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
    }
    return user;
  },

  async loginAsDemo(): Promise<WholesaleUser> {
    await new Promise((r) => setTimeout(r, 280));
    const user: WholesaleUser = {
      ...DEMO_WHOLESALE_USER,
      lastSyncedAt: new Date().toISOString(),
    };
    writeStorage(STORAGE_KEYS.USER, user);
    if (!readStorage<Order[]>(STORAGE_KEYS.ORDERS)) {
      writeStorage(STORAGE_KEYS.ORDERS, createInitialOrders(user));
    }
    if (!readStorage<PushNotification[]>(STORAGE_KEYS.NOTIFICATIONS)) {
      writeStorage(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
    }
    return user;
  },

  async registerWholesale(input: RegisterWholesaleInput): Promise<WholesaleUser> {
    await new Promise((r) => setTimeout(r, 420));

    const newUser: WholesaleUser = {
      id: `usr-pwa-${Date.now()}`,
      fullName: input.fullName.trim(),
      businessName: input.businessName.trim(),
      email: input.email.trim().toLowerCase(),
      dniOrCuit: input.dniOrCuit.trim(),
      phone: input.phone.trim() || '+54 9 11 0000-0000',
      taxCondition: input.taxCondition,
      shippingAddress: input.shippingAddress.trim(),
      city: input.city.trim() || 'Tigre',
      province: 'Buenos Aires',
      priceList: 'Lista Mayorista Inicial (-30%)',
      customerTier: 'Nuevo Mayorista PWA',
      tiendanubeCustomerId: `TN-NEW-${String(Date.now()).slice(-5)}`,
      syncToTiendanube: true,
      syncStatus: 'pending_push_to_tiendanube',
      lastSyncedAt: new Date().toISOString(),
      alertPreferences: {
        colorRestocks: true,
        seasonalArrivals: true,
        bulkDeals: true,
        lotClearance: false,
      },
    };

    writeStorage(STORAGE_KEYS.USER, newUser);
    if (!readStorage<Order[]>(STORAGE_KEYS.ORDERS)) {
      writeStorage(STORAGE_KEYS.ORDERS, []);
    }
    if (!readStorage<PushNotification[]>(STORAGE_KEYS.NOTIFICATIONS)) {
      writeStorage(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
    }
    return newUser;
  },

  async syncUserWithTiendanube(user: WholesaleUser): Promise<WholesaleUser> {
    await new Promise((r) => setTimeout(r, 480));
    const updated: WholesaleUser = {
      ...user,
      syncToTiendanube: true,
      syncStatus: 'synced',
      lastSyncedAt: new Date().toISOString(),
    };
    writeStorage(STORAGE_KEYS.USER, updated);
    return updated;
  },

  updateAlertPreferences(user: WholesaleUser, prefs: AlertPreferences): WholesaleUser {
    const updated: WholesaleUser = { ...user, alertPreferences: prefs };
    writeStorage(STORAGE_KEYS.USER, updated);
    return updated;
  },

  getOrders(user: WholesaleUser): Order[] {
    const stored = readStorage<Order[]>(STORAGE_KEYS.ORDERS);
    if (stored) return stored;
    const seeded = user.syncStatus === 'linked_existing' ? createInitialOrders(user) : [];
    writeStorage(STORAGE_KEYS.ORDERS, seeded);
    return seeded;
  },

  async createWhatsAppOrder(
    user: WholesaleUser,
    cartItems: CartItem[],
    notes: string
  ): Promise<{ order: Order; updatedOrders: Order[] }> {
    const existingOrders = this.getOrders(user);
    const nextSeq = 1043 + existingOrders.length;
    const orderNumber = `HE-2026-${nextSeq}`;
    const orderItems: OrderItem[] = cartItems.map((c) => ({
      productId: c.productId,
      productName: c.productName,
      categoryId: c.categoryId,
      category: c.category,
      unitLabel: c.unitLabel,
      unitPrice: c.unitPrice,
      variantId: c.variantId,
      variantSku: c.variantSku,
      colorName: c.colorName,
      colorHex: c.colorHex,
      quantity: c.quantity,
    }));

    const subtotal = orderItems.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
    const totalUnits = orderItems.reduce((sum, i) => sum + i.quantity, 0);
    const whatsappMessage = buildWhatsAppMessage(orderNumber, user, orderItems, subtotal, notes);

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      status: 'Enviado a WhatsApp',
      items: orderItems,
      subtotal,
      totalUnits,
      notes: notes.trim(),
      whatsappMessage,
      syncedWithSystem: true,
    };

    if (API_CONFIG.baseUrl) {
      try {
        await fetch(`${API_CONFIG.baseUrl}/api/wholesale/orders`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newOrder),
        });
      } catch {
        // Persist locally when offline
      }
    }

    const updatedOrders = [newOrder, ...existingOrders];
    writeStorage(STORAGE_KEYS.ORDERS, updatedOrders);

    return { order: newOrder, updatedOrders };
  },

  getCart(): CartItem[] {
    return readStorage<CartItem[]>(STORAGE_KEYS.CART) || [];
  },

  saveCart(items: CartItem[]): void {
    writeStorage(STORAGE_KEYS.CART, items);
  },

  getViewedCounts(): Record<string, number> {
    return readStorage<Record<string, number>>(STORAGE_KEYS.VIEWS) || {};
  },

  recordProductView(productId: string): Record<string, number> {
    const current = this.getViewedCounts();
    const updated = { ...current, [productId]: (current[productId] || 0) + 1 };
    writeStorage(STORAGE_KEYS.VIEWS, updated);
    return updated;
  },

  getNotifications(): PushNotification[] {
    const stored = readStorage<PushNotification[]>(STORAGE_KEYS.NOTIFICATIONS);
    if (stored) return stored;
    writeStorage(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
    return INITIAL_NOTIFICATIONS;
  },

  saveNotifications(notifs: PushNotification[]): void {
    writeStorage(STORAGE_KEYS.NOTIFICATIONS, notifs);
  },

  generateProfiledPush(
    profile: UserInterestProfile,
    prefs: AlertPreferences
  ): PushNotification {
    const topCategory = profile.topCategories[0] || 'Hilados';
    const favColor = profile.favoriteColors[0] || 'Rosa Viejo';
    const secondColor = profile.favoriteColors[1] || 'Crudo';

    const templates: Record<CategoryName, { title: string; body: string; productId: string }> = {
      Hilados: {
        title: `¡Repusimos Algodón 8/6 en ${favColor} y ${secondColor}!`,
        body: `Nueva partida uniforme lista en Tigre. Tocá para reservar tus packs mayoristas.`,
        productId: 'prod-algodon-peinado-86',
      },
      'Agujas y Accesorios': {
        title: `Reingresaron Agujas Crochet Ergonométricas`,
        body: `Cajas x 6 unidades disponibles del N° 3.5 al 6.0 mm para tu mostrador.`,
        productId: 'prod-agujas-crochet-ergo',
      },
      Mercería: {
        title: `Nuevo Kit Mercería Artesanal en stock`,
        body: `Tijeras cigüeña bronce mate y botones de madera en pack x 10 sets.`,
        productId: 'prod-kit-merceria',
      },
      'Vellón y Rellenos': {
        title: `Stock fresco de Vellón Siliconado y Guata`,
        body: `Bolsas de 1 kg y fardos de 5 kg listos para retiro por Casuarinas 60.`,
        productId: 'prod-vellon-siliconado',
      },
      'Kits y Combos Mayoristas': {
        title: `Combo Curva de Colores con -12% extra`,
        body: `Caja cerrada de 3 kg en los tonos más pedidos de www.hilosensuenios.com.`,
        productId: 'prod-combo-curva-algodon',
      },
    };

    const chosen = templates[topCategory];
    const alertType: keyof AlertPreferences = prefs.colorRestocks
      ? 'colorRestocks'
      : prefs.seasonalArrivals
      ? 'seasonalArrivals'
      : prefs.bulkDeals
      ? 'bulkDeals'
      : 'lotClearance';

    return {
      id: `push-${Date.now()}`,
      title: chosen.title,
      body: chosen.body,
      category: topCategory,
      alertType,
      createdAt: new Date().toISOString(),
      read: false,
      productId: chosen.productId,
    };
  },
};
