export type CategoryId = string;
export type SubcategoryId = string;

export interface Subcategory {
  id: SubcategoryId;
  categoryId: CategoryId;
  slug: string;
  name: string;
  sortOrder: number;
}

export interface Category {
  id: CategoryId;
  slug: string;
  name: string;
  sortOrder: number;
  subcategories: Subcategory[];
}

export interface ProductVariant {
  id: string;
  sku: string;
  colorName: string;
  colorHex: string;
  dyeLot?: string;
  stock: number;
  minOrderQty: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  categoryId: CategoryId;
  category: string;
  subcategoryId: SubcategoryId;
  subcategory: string;
  description: string;
  unitLabel: string;
  packDetail: string;
  packSize: number;
  wholesalePrice: number;
  retailReferencePrice: number;
  imageUrl: string;
  totalStock: number;
  composition: string;
  needleRecommendation?: string;
  weeklyFeatured?: boolean;
  wholesaleRank?: number;
  weeklyDemandText?: string;
  isNewArrival?: boolean;
  isRestocked?: boolean;
  restockNote?: string;
  discountPercent?: number;
  variants: ProductVariant[];
}

export interface AlertPreferences {
  colorRestocks: boolean;
  seasonalArrivals: boolean;
  bulkDeals: boolean;
  lotClearance: boolean;
}

export interface WholesaleUser {
  id: string;
  fullName: string;
  businessName: string;
  email: string;
  dniOrCuit: string;
  phone: string;
  taxCondition: 'Responsable Inscripto' | 'Monotributista' | 'Consumidor Final / Emprendedor';
  shippingAddress: string;
  city: string;
  province: string;
  priceList: string;
  customerTier: string;
  tiendanubeCustomerId?: string;
  syncToTiendanube: boolean;
  syncStatus: 'linked_existing' | 'pending_push_to_tiendanube' | 'synced';
  lastSyncedAt: string;
  alertPreferences: AlertPreferences;
}

export interface CartItem {
  productId: string;
  productName: string;
  productImage: string;
  categoryId: CategoryId;
  category: string;
  unitLabel: string;
  unitPrice: number;
  variantId: string;
  variantSku: string;
  colorName: string;
  colorHex: string;
  quantity: number;
  maxStock: number;
}

export type OrderStatus = 'Enviado a WhatsApp' | 'Confirmado' | 'Entregado';

export interface OrderItem {
  productId: string;
  productName: string;
  categoryId: CategoryId;
  category: string;
  unitLabel: string;
  unitPrice: number;
  variantId: string;
  variantSku: string;
  colorName: string;
  colorHex: string;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  totalUnits: number;
  notes: string;
  whatsappMessage: string;
  syncedWithSystem: boolean;
}

export interface HabitualProductSummary {
  product: Product;
  lastOrderItems: OrderItem[];
  totalLastPacks: number;
  timesOrdered: number;
}

export interface UserInterestProfile {
  categoryScores: Record<CategoryId, number>;
  topCategoryIds: CategoryId[];
  favoriteColors: string[];
  viewedProductCounts: Record<string, number>;
  totalOrders: number;
  totalViews: number;
  updatedAt: string;
}

export interface PushNotification {
  id: string;
  title: string;
  body: string;
  categoryId: CategoryId;
  category: string;
  alertType: keyof AlertPreferences;
  createdAt: string;
  read: boolean;
  productId?: string;
}

export interface LoginCredentials {
  identifier: string;
  password: string;
}

export interface RegisterWholesaleInput {
  fullName: string;
  businessName: string;
  email: string;
  dniOrCuit: string;
  phone: string;
  shippingAddress: string;
  city: string;
  taxCondition: WholesaleUser['taxCondition'];
  password: string;
}
