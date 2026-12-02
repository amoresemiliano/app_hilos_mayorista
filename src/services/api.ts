import {
  AlertPreferences,
  CartItem,
  Category,
  CategoryId,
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
  USER: 'he_mayorista_user_v3',
  ORDERS: 'he_mayorista_orders_v3',
  NOTIFICATIONS: 'he_mayorista_notifications_v3',
  CART: 'he_mayorista_cart_v3',
  VIEWS: 'he_mayorista_views_v3',
};

/**
 * Categorías y subcategorías desacopladas por ID estable y ordenadas para recibir
 * datos reales directamente desde el backend cuando se conecte la API REST.
 */
export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'cat-aromatizacion',
    slug: 'aromatizacion',
    name: 'Aromatización',
    sortOrder: 1,
    subcategories: [
      { id: 'sub-aro-difusores', categoryId: 'cat-aromatizacion', slug: 'difusores-refills', name: 'Difusores y Refills', sortOrder: 1 },
      { id: 'sub-aro-sprays', categoryId: 'cat-aromatizacion', slug: 'home-sprays', name: 'Home Sprays', sortOrder: 2 },
      { id: 'sub-aro-velas', categoryId: 'cat-aromatizacion', slug: 'velas', name: 'Velas Aromáticas', sortOrder: 3 },
    ],
  },
  {
    id: 'cat-cuadros',
    slug: 'cuadros',
    name: 'Cuadros',
    sortOrder: 2,
    subcategories: [
      { id: 'sub-cua-madera', categoryId: 'cat-cuadros', slug: 'enmarcados', name: 'Cuadros Enmarcados', sortOrder: 1 },
      { id: 'sub-cua-sets', categoryId: 'cat-cuadros', slug: 'sets-pared', name: 'Sets de Pared', sortOrder: 2 },
    ],
  },
  {
    id: 'cat-decoracion',
    slug: 'decoracion',
    name: 'Decoración',
    sortOrder: 3,
    subcategories: [
      { id: 'sub-dec-hierro', categoryId: 'cat-decoracion', slug: 'accesorios-hierro', name: 'Accesorios Hierro', sortOrder: 1 },
      { id: 'sub-dec-kraft', categoryId: 'cat-decoracion', slug: 'adornos-kraft', name: 'Adornos y Kraft', sortOrder: 2 },
      { id: 'sub-dec-ceramica', categoryId: 'cat-decoracion', slug: 'ceramica-flores', name: 'Cerámica y Flores', sortOrder: 3 },
    ],
  },
  {
    id: 'cat-espejos',
    slug: 'espejos',
    name: 'Espejos',
    sortOrder: 4,
    subcategories: [
      { id: 'sub-esp-pared', categoryId: 'cat-espejos', slug: 'espejos-pared', name: 'Espejos de Pared', sortOrder: 1 },
      { id: 'sub-esp-pie', categoryId: 'cat-espejos', slug: 'espejos-pie', name: 'Espejos de Pie', sortOrder: 2 },
    ],
  },
  {
    id: 'cat-iluminacion',
    slug: 'iluminacion',
    name: 'Iluminación',
    sortOrder: 5,
    subcategories: [
      { id: 'sub-ilu-colgantes', categoryId: 'cat-iluminacion', slug: 'lamparas-colgantes', name: 'Lámparas Colgantes', sortOrder: 1 },
      { id: 'sub-ilu-mesa', categoryId: 'cat-iluminacion', slug: 'lamparas-mesa-pie', name: 'Lámparas de Mesa y Pie', sortOrder: 2 },
    ],
  },
  {
    id: 'cat-muebles',
    slug: 'muebles',
    name: 'Muebles',
    sortOrder: 6,
    subcategories: [
      { id: 'sub-mue-auxiliares', categoryId: 'cat-muebles', slug: 'mesas-auxiliares', name: 'Mesas Auxiliares y Nido', sortOrder: 1 },
      { id: 'sub-mue-arrime', categoryId: 'cat-muebles', slug: 'mesas-arrime', name: 'Mesas de Arrime y Estantes', sortOrder: 2 },
    ],
  },
  {
    id: 'cat-textil',
    slug: 'textil',
    name: 'Textil',
    sortOrder: 7,
    subcategories: [
      { id: 'sub-tex-mantas', categoryId: 'cat-textil', slug: 'mantas-telar', name: 'Mantas y Caminos', sortOrder: 1 },
      { id: 'sub-tex-almohadones', categoryId: 'cat-textil', slug: 'almohadones', name: 'Almohadones', sortOrder: 2 },
    ],
  },
  {
    id: 'cat-gift-cards',
    slug: 'gift-cards',
    name: 'Gift Cards',
    sortOrder: 8,
    subcategories: [
      { id: 'sub-gif-digital', categoryId: 'cat-gift-cards', slug: 'digitales', name: 'Gift Cards Digitales', sortOrder: 1 },
      { id: 'sub-gif-impresa', categoryId: 'cat-gift-cards', slug: 'impresas', name: 'Gift Cards Impresas', sortOrder: 2 },
    ],
  },
];

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-manta-telar',
    sku: 'HS-TEX-150',
    name: 'Manta Telar Surtida 150x200cm',
    categoryId: 'cat-textil',
    category: 'Textil',
    subcategoryId: 'sub-tex-mantas',
    subcategory: 'Mantas y Caminos',
    description:
      'Manta tejida en telar artesanal de algodón con flecos naturales. Alta rotación para living y pie de cama.',
    unitLabel: 'Pack x 4 unidades',
    packDetail: '4 mantas 150x200 cm',
    packSize: 4,
    wholesalePrice: 91000,
    retailReferencePrice: 140000,
    imageUrl: '/src/assets/images/yarn_algodon_peinado_1796148344826.jpg',
    totalStock: 86,
    composition: '100% Algodón de Telar',
    weeklyFeatured: true,
    wholesaleRank: 1,
    weeklyDemandText: '48 mayoristas pidieron esta semana',
    isRestocked: true,
    restockNote: 'Entró partida nueva de Mantas Telar',
    variants: [
      { id: 'v-man-crudo', sku: 'HS-TEX-150-CRU', colorName: 'Crudo Natural', colorHex: '#F0EAE0', dyeLot: 'T-204', stock: 34, minOrderQty: 1 },
      { id: 'v-man-vison', sku: 'HS-TEX-150-VIS', colorName: 'Visón Rayas', colorHex: '#B9A392', dyeLot: 'T-209', stock: 26, minOrderQty: 1 },
      { id: 'v-man-arena', sku: 'HS-TEX-150-ARE', colorName: 'Arena', colorHex: '#D8C4AD', dyeLot: 'T-208', stock: 16, minOrderQty: 1 },
      { id: 'v-man-grafito', sku: 'HS-TEX-150-GRA', colorName: 'Grafito', colorHex: '#4E4C4A', dyeLot: 'T-212', stock: 10, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-lampara-yute-tiki',
    sku: 'HS-ILU-TIKI',
    name: 'Lámpara Yute Mini Tiki',
    categoryId: 'cat-iluminacion',
    category: 'Iluminación',
    subcategoryId: 'sub-ilu-colgantes',
    subcategory: 'Lámparas Colgantes',
    description:
      'Pantalla colgante tejida a mano en fibra natural de yute con florón y cable listo para instalar.',
    unitLabel: 'Pack x 2 lámparas',
    packDetail: '2 unidades con kit eléctrico',
    packSize: 2,
    wholesalePrice: 142600,
    retailReferencePrice: 219400,
    imageUrl: '/src/assets/images/yarn_totora_premium_1796148344830.jpg',
    totalStock: 44,
    composition: 'Yute Natural · Estructura Hierro',
    weeklyFeatured: true,
    wholesaleRank: 2,
    weeklyDemandText: '36 pedidos en Tigre y Tiendanube',
    isNewArrival: true,
    restockNote: 'Nueva partida Yute y Kraft',
    variants: [
      { id: 'v-tiki-natural', sku: 'HS-ILU-TIKI-NAT', colorName: 'Yute Natural (30 cm)', colorHex: '#C7AE8E', stock: 18, minOrderQty: 1 },
      { id: 'v-tiki-negro', sku: 'HS-ILU-TIKI-NEG', colorName: 'Yute + Detalle Negro', colorHex: '#3B3937', stock: 14, minOrderQty: 1 },
      { id: 'v-tiki-cobre', sku: 'HS-ILU-TIKI-COB', colorName: 'Yute + Florón Cobre', colorHex: '#B5726A', stock: 12, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-almohadon-rombo',
    sku: 'HS-TEX-ROM',
    name: 'Almohadón Lienzo Rombo Grande',
    categoryId: 'cat-textil',
    category: 'Textil',
    subcategoryId: 'sub-tex-almohadones',
    subcategory: 'Almohadones',
    description:
      'Funda en lienzo de algodón con bordado rombo artesanal y relleno siliconado incluido.',
    unitLabel: 'Pack x 4 unidades',
    packDetail: '4 almohadones 50x50 cm completos',
    packSize: 4,
    wholesalePrice: 64700,
    retailReferencePrice: 99600,
    imageUrl: '/src/assets/images/vellon_siliconado_1796148346600.jpg',
    totalStock: 72,
    composition: 'Lienzo 100% Algodón · Vellón Siliconado',
    weeklyFeatured: true,
    wholesaleRank: 3,
    weeklyDemandText: '31 locales repusieron esta semana',
    isRestocked: true,
    restockNote: 'Reingresó en Crudo y Rosa Viejo',
    variants: [
      { id: 'v-rom-crudo', sku: 'HS-TEX-ROM-CRU', colorName: 'Crudo', colorHex: '#F3EFE8', stock: 30, minOrderQty: 1 },
      { id: 'v-rom-rosa', sku: 'HS-TEX-ROM-ROS', colorName: 'Rosa Viejo', colorHex: '#CFA09B', stock: 22, minOrderQty: 1 },
      { id: 'v-rom-vison', sku: 'HS-TEX-ROM-VIS', colorName: 'Visón', colorHex: '#B6A08E', stock: 20, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-difusor-refill',
    sku: 'HS-ARO-DIF',
    name: 'Difusor y Refill Vainilla & Coco',
    categoryId: 'cat-aromatizacion',
    category: 'Aromatización',
    subcategoryId: 'sub-aro-difusores',
    subcategory: 'Difusores y Refills',
    description:
      'Esencia concentrada de Hilos en Sueños con varillas de rattan natural. Aroma cálido de alta persistencia.',
    unitLabel: 'Caja x 6 unidades',
    packDetail: '6 frascos de 250 ml + varillas',
    packSize: 6,
    wholesalePrice: 46800,
    retailReferencePrice: 72000,
    imageUrl: '/src/assets/images/merceria_artesanal_1796148346886.jpg',
    totalStock: 118,
    composition: 'Esencia Aromática Premium · Vidrio',
    weeklyFeatured: true,
    wholesaleRank: 4,
    weeklyDemandText: '27 cajas despachadas en 7 días',
    isRestocked: true,
    restockNote: 'Stock fresco Vainilla & Coco',
    variants: [
      { id: 'v-aro-vainilla', sku: 'HS-ARO-DIF-VAI', colorName: 'Vainilla & Coco', colorHex: '#E8DDD5', stock: 45, minOrderQty: 1 },
      { id: 'v-aro-teverde', sku: 'HS-ARO-DIF-TEV', colorName: 'Té Verde & Lima', colorHex: '#8E9E8B', stock: 38, minOrderQty: 1 },
      { id: 'v-aro-peonia', sku: 'HS-ARO-DIF-PEO', colorName: 'Peonía & Rosas', colorHex: '#C98A82', stock: 35, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-adorno-kraft-flecos',
    sku: 'HS-DEC-KRF',
    name: 'Adorno Kraft con Flecos',
    categoryId: 'cat-decoracion',
    category: 'Decoración',
    subcategoryId: 'sub-dec-kraft',
    subcategory: 'Adornos y Kraft',
    description:
      'Tapiz decorativo de pared tejido en papel kraft trenzado con flecos naturales. Pieza distintiva de Hilos en Sueños.',
    unitLabel: 'Pack x 4 unidades',
    packDetail: '4 adornos listos para colgar',
    packSize: 4,
    wholesalePrice: 68400,
    retailReferencePrice: 105200,
    imageUrl: '/src/assets/images/yarn_merino_sedificada_1796148343457.jpg',
    totalStock: 64,
    composition: 'Fibra Kraft Natural · Hilo Algodón',
    isNewArrival: true,
    restockNote: 'Nuevos tamaños Chico y Mediano',
    variants: [
      { id: 'v-krf-ch-nat', sku: 'HS-DEC-KRF-CHN', colorName: 'Chico · Natural', colorHex: '#D5BFA6', stock: 24, minOrderQty: 1 },
      { id: 'v-krf-ch-neg', sku: 'HS-DEC-KRF-CHB', colorName: 'Chico · Natural con Negro', colorHex: '#4E4C4A', stock: 20, minOrderQty: 1 },
      { id: 'v-krf-md-nat', sku: 'HS-DEC-KRF-MDN', colorName: 'Mediano · Natural', colorHex: '#C2A684', stock: 20, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-accesorio-hierro',
    sku: 'HS-DEC-HIE',
    name: 'Accesorio Hierro Portarrollo',
    categoryId: 'cat-decoracion',
    category: 'Decoración',
    subcategoryId: 'sub-dec-hierro',
    subcategory: 'Accesorios Hierro',
    description:
      'Portarrollo de hierro artesanal cortado a láser con terminación negro mate u óxido natural.',
    unitLabel: 'Pack x 6 unidades',
    packDetail: '6 unidades por modelo',
    packSize: 6,
    wholesalePrice: 68600,
    retailReferencePrice: 105600,
    imageUrl: '/src/assets/images/crochet_ergonomicas_1796148346202.jpg',
    totalStock: 92,
    composition: 'Hierro Pintado / Óxido Protegido',
    variants: [
      { id: 'v-hie-mar-neg', sku: 'HS-DEC-HIE-MNE', colorName: 'Negro · Mariposa', colorHex: '#2D2D2D', stock: 24, minOrderQty: 1 },
      { id: 'v-hie-hoj-oxi', sku: 'HS-DEC-HIE-HOX', colorName: 'Óxido · Hoja', colorHex: '#8C5A4F', stock: 26, minOrderQty: 1 },
      { id: 'v-hie-paj-oxi', sku: 'HS-DEC-HIE-POX', colorName: 'Óxido · Pajarito', colorHex: '#A0624C', stock: 22, minOrderQty: 1 },
      { id: 'v-hie-paj-neg', sku: 'HS-DEC-HIE-PNE', colorName: 'Negro · Pajarito', colorHex: '#3A3A3A', stock: 20, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-mesa-arrime-eco',
    sku: 'HS-MUE-ARR',
    name: 'Mesa Arrime Estante 100cm',
    categoryId: 'cat-muebles',
    category: 'Muebles',
    subcategoryId: 'sub-mue-arrime',
    subcategory: 'Mesas de Arrime y Estantes',
    description:
      'Estructura minimalista de hierro con doble plano de apoyo. Ideal para recibidores y exhibidores.',
    unitLabel: 'Unidad mayorista',
    packDetail: '1 mesa lista para entrega',
    packSize: 1,
    wholesalePrice: 141000,
    retailReferencePrice: 217000,
    imageUrl: '/src/assets/images/yarn_totora_premium_1796148344830.jpg',
    totalStock: 18,
    composition: 'Hierro Estructural · Chapa Plegada',
    weeklyFeatured: true,
    variants: [
      { id: 'v-arr-negro', sku: 'HS-MUE-ARR-NEG', colorName: 'Negro Mate', colorHex: '#252423', stock: 10, minOrderQty: 1 },
      { id: 'v-arr-oxido', sku: 'HS-MUE-ARR-OXI', colorName: 'Óxido Natural', colorHex: '#8E5742', stock: 8, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-mesa-auxiliar-70',
    sku: 'HS-MUE-AUX',
    name: 'Mesa Auxiliar Redonda 70cm',
    categoryId: 'cat-muebles',
    category: 'Muebles',
    subcategoryId: 'sub-mue-auxiliares',
    subcategory: 'Mesas Auxiliares y Nido',
    description:
      'Mesa auxiliar liviana de tapa redonda en chapa pintada al horno para living o dormitorio.',
    unitLabel: 'Pack x 2 mesas',
    packDetail: '2 unidades surtidas o mismo color',
    packSize: 2,
    wholesalePrice: 110500,
    retailReferencePrice: 170000,
    imageUrl: '/src/assets/images/merceria_artesanal_1796148346886.jpg',
    totalStock: 26,
    composition: 'Chapa Pintada Epoxi',
    variants: [
      { id: 'v-aux-negro', sku: 'HS-MUE-AUX-NEG', colorName: 'Negro Mate', colorHex: '#2B2A29', stock: 14, minOrderQty: 1 },
      { id: 'v-aux-arena', sku: 'HS-MUE-AUX-ARE', colorName: 'Arena Suave', colorHex: '#DED2C5', stock: 12, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-espejo-hierro-80',
    sku: 'HS-ESP-80R',
    name: 'Espejo Redondo Marco Hierro 80cm',
    categoryId: 'cat-espejos',
    category: 'Espejos',
    subcategoryId: 'sub-esp-pared',
    subcategory: 'Espejos de Pared',
    description:
      'Espejo circular con marco delgado en hierro soldado y espejo cristal 4 mm sin distorsión.',
    unitLabel: 'Unidad mayorista',
    packDetail: 'Embalaje reforzado para despacho',
    packSize: 1,
    wholesalePrice: 89500,
    retailReferencePrice: 138000,
    imageUrl: '/src/assets/images/merceria_artesanal_1796148346886.jpg',
    totalStock: 22,
    composition: 'Cristal 4 mm · Marco Hierro',
    isNewArrival: true,
    restockNote: 'Reingresó en 60 cm y 80 cm',
    variants: [
      { id: 'v-esp-neg', sku: 'HS-ESP-80R-NEG', colorName: 'Marco Negro Mate', colorHex: '#262524', stock: 12, minOrderQty: 1 },
      { id: 'v-esp-bro', sku: 'HS-ESP-80R-BRO', colorName: 'Marco Bronce Suave', colorHex: '#B69963', stock: 10, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-cuadro-botanico-set',
    sku: 'HS-CUA-BOT',
    name: 'Set Cuadros Botánicos Madera Kiri',
    categoryId: 'cat-cuadros',
    category: 'Cuadros',
    subcategoryId: 'sub-cua-sets',
    subcategory: 'Sets de Pared',
    description:
      'Díptico enmarcado en madera kiri natural con lámina botánica en tonos neutros y vidrio protector.',
    unitLabel: 'Pack x 2 sets (4 cuadros)',
    packDetail: 'Marcos 30x40 cm con vidrio',
    packSize: 2,
    wholesalePrice: 54600,
    retailReferencePrice: 84000,
    imageUrl: '/src/assets/images/yarn_merino_sedificada_1796148343457.jpg',
    totalStock: 34,
    composition: 'Madera Kiri · Papel Algodón 250 g',
    variants: [
      { id: 'v-cua-kiri', sku: 'HS-CUA-BOT-KIR', colorName: 'Marco Madera Natural', colorHex: '#C7AE8E', stock: 20, minOrderQty: 1 },
      { id: 'v-cua-blanco', sku: 'HS-CUA-BOT-BLA', colorName: 'Marco Blanco Lavado', colorHex: '#F4F1EC', stock: 14, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-camino-tejido',
    sku: 'HS-TEX-240',
    name: 'Camino Tejido Artesanal 240cm',
    categoryId: 'cat-textil',
    category: 'Textil',
    subcategoryId: 'sub-tex-mantas',
    subcategory: 'Mantas y Caminos',
    description:
      'Camino de mesa en algodón rústico tejido con terminación desflecada. Complemento ideal para comedores.',
    unitLabel: 'Pack x 5 unidades',
    packDetail: '5 caminos de 40x240 cm',
    packSize: 5,
    wholesalePrice: 65000,
    retailReferencePrice: 100000,
    imageUrl: '/src/assets/images/yarn_algodon_peinado_1796148344826.jpg',
    totalStock: 58,
    composition: '100% Algodón Rústico',
    variants: [
      { id: 'v-cam-crudo', sku: 'HS-TEX-240-CRU', colorName: 'Crudo', colorHex: '#EFE9DD', stock: 30, minOrderQty: 1 },
      { id: 'v-cam-arena', sku: 'HS-TEX-240-ARE', colorName: 'Arena', colorHex: '#D8C4AD', stock: 28, minOrderQty: 1 },
    ],
  },
  {
    id: 'prod-gift-card-mayorista',
    sku: 'HS-GIF-CARD',
    name: 'Gift Card Hilos en Sueños',
    categoryId: 'cat-gift-cards',
    category: 'Gift Cards',
    subcategoryId: 'sub-gif-digital',
    subcategory: 'Gift Cards Digitales',
    description:
      'Orden de regalo canjeable en local de Tigre o tienda online www.hilosensuenios.com. Ideal para regalos empresariales.',
    unitLabel: 'Pack x 5 tarjetas',
    packDetail: 'Vouchers con código único',
    packSize: 5,
    wholesalePrice: 125000,
    retailReferencePrice: 125000,
    imageUrl: '/src/assets/images/merceria_artesanal_1796148346886.jpg',
    totalStock: 50,
    composition: 'Tarjeta Impresa / Código Digital',
    variants: [
      { id: 'v-gif-25k', sku: 'HS-GIF-25K', colorName: 'Digital · $25.000 c/u', colorHex: '#C98A82', stock: 30, minOrderQty: 1 },
      { id: 'v-gif-imp', sku: 'HS-GIF-IMP', colorName: 'Sobre Impreso · $25.000 c/u', colorHex: '#E8DDD5', stock: 20, minOrderQty: 1 },
    ],
  },
];

export const DEMO_WHOLESALE_USER: WholesaleUser = {
  id: 'usr-tn-88412',
  fullName: 'Valeria Méndez',
  businessName: 'Tejidos del Delta',
  email: 'valeria@tejidosdeldelta.com.ar',
  dniOrCuit: '27-34892104-6',
  phone: '+54 9 11 4920-8312',
  taxCondition: 'Monotributista',
  shippingAddress: 'Av. Cazón 1420, Local 4',
  city: 'Tigre',
  province: 'Buenos Aires',
  priceList: 'Lista Mayorista',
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
      productId: 'prod-manta-telar',
      productName: 'Manta Telar Surtida 150x200cm',
      categoryId: 'cat-textil',
      category: 'Textil',
      unitLabel: 'Pack x 4 unidades',
      unitPrice: 91000,
      variantId: 'v-man-crudo',
      variantSku: 'HS-TEX-150-CRU',
      colorName: 'Crudo Natural',
      colorHex: '#F0EAE0',
      quantity: 2,
    },
    {
      productId: 'prod-manta-telar',
      productName: 'Manta Telar Surtida 150x200cm',
      categoryId: 'cat-textil',
      category: 'Textil',
      unitLabel: 'Pack x 4 unidades',
      unitPrice: 91000,
      variantId: 'v-man-vison',
      variantSku: 'HS-TEX-150-VIS',
      colorName: 'Visón Rayas',
      colorHex: '#B9A392',
      quantity: 1,
    },
    {
      productId: 'prod-difusor-refill',
      productName: 'Difusor y Refill Vainilla & Coco',
      categoryId: 'cat-aromatizacion',
      category: 'Aromatización',
      unitLabel: 'Caja x 6 unidades',
      unitPrice: 46800,
      variantId: 'v-aro-vainilla',
      variantSku: 'HS-ARO-DIF-VAI',
      colorName: 'Vainilla & Coco',
      colorHex: '#E8DDD5',
      quantity: 2,
    },
  ];

  const order2Items: OrderItem[] = [
    {
      productId: 'prod-lampara-yute-tiki',
      productName: 'Lámpara Yute Mini Tiki',
      categoryId: 'cat-iluminacion',
      category: 'Iluminación',
      unitLabel: 'Pack x 2 lámparas',
      unitPrice: 142600,
      variantId: 'v-tiki-natural',
      variantSku: 'HS-ILU-TIKI-NAT',
      colorName: 'Yute Natural (30 cm)',
      colorHex: '#C7AE8E',
      quantity: 1,
    },
    {
      productId: 'prod-almohadon-rombo',
      productName: 'Almohadón Lienzo Rombo Grande',
      categoryId: 'cat-textil',
      category: 'Textil',
      unitLabel: 'Pack x 4 unidades',
      unitPrice: 64700,
      variantId: 'v-rom-crudo',
      variantSku: 'HS-TEX-ROM-CRU',
      colorName: 'Crudo',
      colorHex: '#F3EFE8',
      quantity: 2,
    },
  ];

  const order3Items: OrderItem[] = [
    {
      productId: 'prod-adorno-kraft-flecos',
      productName: 'Adorno Kraft con Flecos',
      categoryId: 'cat-decoracion',
      category: 'Decoración',
      unitLabel: 'Pack x 4 unidades',
      unitPrice: 68400,
      variantId: 'v-krf-ch-nat',
      variantSku: 'HS-DEC-KRF-CHN',
      colorName: 'Chico · Natural',
      colorHex: '#D5BFA6',
      quantity: 2,
    },
  ];

  return [
    {
      id: 'ord-1042',
      orderNumber: 'HS-2026-1042',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
      status: 'Confirmado',
      items: order1Items,
      subtotal: 366600,
      totalUnits: 5,
      notes: 'Retiro por Casuarinas 60, Tigre.',
      whatsappMessage: buildWhatsAppMessage(
        'HS-2026-1042',
        user,
        order1Items,
        366600,
        'Retiro por Casuarinas 60, Tigre.'
      ),
      syncedWithSystem: true,
    },
    {
      id: 'ord-1029',
      orderNumber: 'HS-2026-1029',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 19).toISOString(),
      status: 'Entregado',
      items: order2Items,
      subtotal: 272000,
      totalUnits: 3,
      notes: 'Envío por moto a Av. Cazón 1420 de 10 a 16 hs.',
      whatsappMessage: buildWhatsAppMessage(
        'HS-2026-1029',
        user,
        order2Items,
        272000,
        'Envío por moto a Av. Cazón 1420 de 10 a 16 hs.'
      ),
      syncedWithSystem: true,
    },
    {
      id: 'ord-1011',
      orderNumber: 'HS-2026-1011',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 36).toISOString(),
      status: 'Entregado',
      items: order3Items,
      subtotal: 136800,
      totalUnits: 2,
      notes: 'Retiro por el local de Tigre.',
      whatsappMessage: buildWhatsAppMessage(
        'HS-2026-1011',
        user,
        order3Items,
        136800,
        'Retiro por el local de Tigre.'
      ),
      syncedWithSystem: true,
    },
  ];
}

const INITIAL_NOTIFICATIONS: PushNotification[] = [
  {
    id: 'notif-1',
    title: 'Entró reposición de Mantas Telar',
    body: 'Repusimos Crudo Natural y Visón Rayas — los tonos de tu último pedido.',
    categoryId: 'cat-textil',
    category: 'Textil',
    alertType: 'colorRestocks',
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    read: false,
    productId: 'prod-manta-telar',
  },
  {
    id: 'notif-2',
    title: 'Nueva partida en Lámparas de Yute',
    body: 'Ya disponibles Mini Tiki y Bombay con stock para retiro inmediato en Tigre.',
    categoryId: 'cat-iluminacion',
    category: 'Iluminación',
    alertType: 'seasonalArrivals',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    read: false,
    productId: 'prod-lampara-yute-tiki',
  },
  {
    id: 'notif-3',
    title: 'Stock renovado en Aromatización',
    body: 'Cajas x 6 de Difusores y Refills Vainilla & Coco listas para despacho.',
    categoryId: 'cat-aromatizacion',
    category: 'Aromatización',
    alertType: 'bulkDeals',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(),
    read: true,
    productId: 'prod-difusor-refill',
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
    `*PEDIDO MAYORISTA — HILOS EN SUEÑOS*`,
    `N° de Orden: *#${orderNumber}*`,
    `--------------------------------`,
    `*Cliente:* ${user.businessName} (${user.fullName})`,
    `*CUIT/DNI:* ${user.dniOrCuit} · ${user.taxCondition}`,
    `*Entrega:* ${user.shippingAddress}, ${user.city}`,
    `--------------------------------`,
    `*DETALLE (${totalPacks} packs/unidades):*`,
  ];

  items.forEach((item, index) => {
    const lineTotal = item.unitPrice * item.quantity;
    lines.push(
      `${index + 1}. *${item.productName}*`,
      `   SKU: ${item.variantSku} | Variante: ${item.colorName}`,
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
    `_Enviado desde App Mayorista Hilos en Sueños (Casuarinas 60, Tigre · ${API_CONFIG.storeWebsite})_`
  );

  return lines.join('\n');
}

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${API_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function computeInterestProfile(
  orders: Order[],
  products: Product[],
  categories: Category[],
  viewedProductCounts: Record<string, number>
): UserInterestProfile {
  const scores: Record<CategoryId, number> = {};
  categories.forEach((cat) => {
    scores[cat.id] = 0;
  });

  const colorFreq: Record<string, number> = {};

  orders.forEach((order, orderIndex) => {
    const recencyMultiplier = orderIndex === 0 ? 1.5 : orderIndex === 1 ? 1.2 : 1;
    order.items.forEach((item) => {
      scores[item.categoryId] = Math.round(
        (scores[item.categoryId] || 0) + item.quantity * 12 * recencyMultiplier
      );
      const baseColor = item.colorName.split('(')[0].trim();
      colorFreq[baseColor] = (colorFreq[baseColor] || 0) + item.quantity;
    });
  });

  let totalViews = 0;
  Object.entries(viewedProductCounts).forEach(([productId, count]) => {
    totalViews += count;
    const prod = products.find((p) => p.id === productId);
    if (prod) {
      scores[prod.categoryId] = Math.round((scores[prod.categoryId] || 0) + count * 8);
    }
  });

  const maxScore = Math.max(...Object.values(scores), 1);
  const normalizedScores: Record<CategoryId, number> = {};

  categories.forEach((cat) => {
    const raw = scores[cat.id] || 0;
    normalizedScores[cat.id] =
      orders.length === 0 && totalViews === 0
        ? 15
        : Math.min(100, Math.round((raw / maxScore) * 100));
  });

  const topCategoryIds = [...categories]
    .sort((a, b) => (normalizedScores[b.id] || 0) - (normalizedScores[a.id] || 0))
    .map((c) => c.id);

  const favoriteColors = Object.entries(colorFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([name]) => name);

  return {
    categoryScores: normalizedScores,
    topCategoryIds,
    favoriteColors: favoriteColors.length > 0 ? favoriteColors : ['Crudo Natural', 'Visón', 'Arena'],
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
  async getCategories(): Promise<Category[]> {
    if (API_CONFIG.baseUrl) {
      try {
        const res = await fetch(`${API_CONFIG.baseUrl}/api/wholesale/categories`);
        if (res.ok) {
          const data = (await res.json()) as Category[];
          return [...data].sort((a, b) => a.sortOrder - b.sortOrder);
        }
      } catch {
        // Fallback offline/cache
      }
    }
    return [...DEFAULT_CATEGORIES].sort((a, b) => a.sortOrder - b.sortOrder);
  },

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
          businessName: 'Deco & Textil Asociados',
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
      priceList: 'Lista Mayorista',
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
    const orderNumber = `HS-2026-${nextSeq}`;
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
    categories: Category[],
    products: Product[],
    prefs: AlertPreferences
  ): PushNotification {
    const topCategoryId = profile.topCategoryIds[0] || categories[0]?.id || 'cat-textil';
    const topCategory = categories.find((c) => c.id === topCategoryId);
    const matchingProduct =
      products.find((p) => p.categoryId === topCategoryId) || products[0];
    const favColor = profile.favoriteColors[0] || 'Crudo Natural';

    const alertType: keyof AlertPreferences = prefs.colorRestocks
      ? 'colorRestocks'
      : prefs.seasonalArrivals
      ? 'seasonalArrivals'
      : prefs.bulkDeals
      ? 'bulkDeals'
      : 'lotClearance';

    return {
      id: `push-${Date.now()}`,
      title: matchingProduct
        ? `Reposición en ${topCategory?.name || matchingProduct.category}: ${matchingProduct.name}`
        : `Novedades en ${topCategory?.name || 'Hilos en Sueños'}`,
      body: `Ya ingresó stock renovado en ${favColor} y tonos neutros en Casuarinas 60, Tigre.`,
      categoryId: topCategoryId,
      category: topCategory?.name || matchingProduct?.category || 'Decoración',
      alertType,
      createdAt: new Date().toISOString(),
      read: false,
      productId: matchingProduct?.id,
    };
  },
};
