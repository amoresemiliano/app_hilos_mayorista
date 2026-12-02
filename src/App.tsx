import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertPreferences,
  CartItem,
  Category,
  CategoryId,
  HabitualProductSummary,
  Order,
  Product,
  PushNotification,
  SubcategoryId,
  WholesaleUser,
} from './types/wholesale';
import {
  DEFAULT_CATEGORIES,
  computeHabitualProducts,
  computeInterestProfile,
  wholesaleApi,
} from './services/api';
import { MobileAppShell } from './components/MobileAppShell';
import { LoginView } from './components/LoginView';
import { PWAInstallBanner } from './components/PWAInstallBanner';
import { AppTab, Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { HomeView } from './components/HomeView';
import { CatalogView } from './components/CatalogView';
import { VariantMatrixSheet } from './components/VariantMatrixSheet';
import { CartDrawer } from './components/CartDrawer';
import { WhatsAppConfirmModal } from './components/WhatsAppConfirmModal';
import { OrdersView } from './components/OrdersView';
import { ProfileView } from './components/ProfileView';
import { NotificationsDrawer } from './components/NotificationsDrawer';
import { PushToastBanner } from './components/PushToastBanner';
import { OfflineIndicator } from './components/OfflineIndicator';

export default function App() {
  const [user, setUser] = useState<WholesaleUser | null>(() => wholesaleApi.getStoredSession());
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => wholesaleApi.getCart());
  const [viewedCounts, setViewedCounts] = useState<Record<string, number>>(() =>
    wholesaleApi.getViewedCounts()
  );
  const [notifications, setNotifications] = useState<PushNotification[]>(() =>
    wholesaleApi.getNotifications()
  );

  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<'all' | CategoryId>('all');
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<'all' | SubcategoryId>('all');

  const [activeVariantProduct, setActiveVariantProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [activePushBanner, setActivePushBanner] = useState<PushNotification | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const scrollContainerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    wholesaleApi.getCategories().then(setCategories);
    wholesaleApi.getProducts().then(setProducts);
  }, []);

  useEffect(() => {
    if (user) {
      setOrders(wholesaleApi.getOrders(user));
      setNotifications(wholesaleApi.getNotifications());
    }
  }, [user]);

  useEffect(() => {
    wholesaleApi.saveCart(cartItems);
  }, [cartItems]);

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0 });
  }, [activeTab]);

  const interestProfile = useMemo(
    () => computeInterestProfile(orders, products, categories, viewedCounts),
    [orders, products, categories, viewedCounts]
  );

  const habitualProducts = useMemo(
    () => computeHabitualProducts(orders, products),
    [orders, products]
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems]
  );

  const unreadNotifications = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const showToast = (msg: string) => {
    setFeedbackMessage(msg);
    window.setTimeout(() => {
      setFeedbackMessage((current) => (current === msg ? null : current));
    }, 2800);
  };

  const handleAuthenticated = (authenticatedUser: WholesaleUser) => {
    setUser(authenticatedUser);
    setOrders(wholesaleApi.getOrders(authenticatedUser));
    setNotifications(wholesaleApi.getNotifications());
    setActiveTab('home');
  };

  const handleLogout = () => {
    wholesaleApi.logout();
    setUser(null);
    setIsCartOpen(false);
    setIsNotificationsOpen(false);
  };

  const handleOpenVariants = (product: Product) => {
    const updatedViews = wholesaleApi.recordProductView(product.id);
    setViewedCounts(updatedViews);
    setActiveVariantProduct(product);
  };

  const handleSelectCategoryFromHome = (categoryId: CategoryId) => {
    setSelectedCategoryId(categoryId);
    setSelectedSubcategoryId('all');
    setSearchQuery('');
    setActiveTab('catalog');
  };

  const handleSelectCategoryInCatalog = (categoryId: 'all' | CategoryId) => {
    setSelectedCategoryId(categoryId);
    setSelectedSubcategoryId('all');
  };

  const handleAddBatchToCart = (product: Product, quantities: Record<string, number>) => {
    let addedTotal = 0;

    setCartItems((prev) => {
      const next = [...prev];
      Object.entries(quantities).forEach(([variantId, qty]) => {
        if (qty <= 0) return;
        const variant = product.variants.find((v) => v.id === variantId);
        if (!variant) return;
        addedTotal += qty;

        const existingIndex = next.findIndex((item) => item.variantId === variantId);
        if (existingIndex >= 0) {
          const existing = next[existingIndex];
          next[existingIndex] = {
            ...existing,
            quantity: Math.min(variant.stock, existing.quantity + qty),
          };
        } else {
          next.push({
            productId: product.id,
            productName: product.name,
            productImage: product.imageUrl,
            categoryId: product.categoryId,
            category: product.category,
            unitLabel: product.unitLabel,
            unitPrice: product.wholesalePrice,
            variantId: variant.id,
            variantSku: variant.sku,
            colorName: variant.colorName,
            colorHex: variant.colorHex,
            quantity: Math.min(variant.stock, qty),
            maxStock: variant.stock,
          });
        }
      });
      return next;
    });

    if (addedTotal > 0) {
      showToast(`Sumaste ${addedTotal} ${addedTotal === 1 ? 'pack' : 'packs'} de ${product.name}`);
    }
  };

  const handleQuickRebuy = (summary: HabitualProductSummary) => {
    const quantities: Record<string, number> = {};
    summary.lastOrderItems.forEach((item) => {
      quantities[item.variantId] = item.quantity;
    });
    handleAddBatchToCart(summary.product, quantities);
  };

  const handleUpdateCartQty = (variantId: string, nextQty: number) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.variantId !== variantId));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.variantId === variantId ? { ...item, quantity: nextQty } : item))
    );
  };

  const handleRemoveCartItem = (variantId: string) => {
    setCartItems((prev) => prev.filter((item) => item.variantId !== variantId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleConfirmWhatsAppOrder = async (notes: string) => {
    if (!user || cartItems.length === 0) return;
    const { order, updatedOrders } = await wholesaleApi.createWhatsAppOrder(
      user,
      cartItems,
      notes
    );
    setOrders(updatedOrders);
    setCartItems([]);
    setIsCartOpen(false);
    setConfirmedOrder(order);
  };

  const handleRepeatOrder = (order: Order) => {
    setCartItems((prev) => {
      const next = [...prev];
      order.items.forEach((orderItem) => {
        const prod = products.find((p) => p.id === orderItem.productId);
        const variant = prod?.variants.find((v) => v.id === orderItem.variantId);
        const maxStock = variant?.stock ?? 50;
        const image = prod?.imageUrl ?? '/src/assets/images/yarn_algodon_peinado_1796148344826.jpg';

        const existingIndex = next.findIndex((i) => i.variantId === orderItem.variantId);
        if (existingIndex >= 0) {
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: Math.min(maxStock, next[existingIndex].quantity + orderItem.quantity),
          };
        } else {
          next.push({
            productId: orderItem.productId,
            productName: orderItem.productName,
            productImage: image,
            categoryId: orderItem.categoryId,
            category: orderItem.category,
            unitLabel: orderItem.unitLabel,
            unitPrice: prod?.wholesalePrice ?? orderItem.unitPrice,
            variantId: orderItem.variantId,
            variantSku: orderItem.variantSku,
            colorName: orderItem.colorName,
            colorHex: orderItem.colorHex,
            quantity: Math.min(maxStock, orderItem.quantity),
            maxStock,
          });
        }
      });
      return next;
    });

    setIsCartOpen(true);
    showToast(`Cargamos el pedido #${order.orderNumber} al carrito`);
  };

  const handleSyncTiendanube = async () => {
    if (!user) return;
    const synced = await wholesaleApi.syncUserWithTiendanube(user);
    setUser(synced);
    showToast('Cuenta sincronizada con Tiendanube');
  };

  const handleUpdateAlertPreferences = (prefs: AlertPreferences) => {
    if (!user) return;
    const updated = wholesaleApi.updateAlertPreferences(user, prefs);
    setUser(updated);
  };

  const handleMarkAllNotificationsRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    setNotifications(updated);
    wholesaleApi.saveNotifications(updated);
  };

  const handleSimulatePush = () => {
    if (!user) return;
    const simulated = wholesaleApi.generateProfiledPush(
      interestProfile,
      categories,
      products,
      user.alertPreferences
    );
    const updated = [simulated, ...notifications];
    setNotifications(updated);
    wholesaleApi.saveNotifications(updated);
    setIsNotificationsOpen(false);
    setActivePushBanner(simulated);

    window.setTimeout(() => {
      setActivePushBanner((curr) => (curr?.id === simulated.id ? null : curr));
    }, 6000);
  };

  const handleOpenProductFromNotification = (productId: string, notifId: string) => {
    const updated = notifications.map((n) => (n.id === notifId ? { ...n, read: true } : n));
    setNotifications(updated);
    wholesaleApi.saveNotifications(updated);

    const target = products.find((p) => p.id === productId);
    setIsNotificationsOpen(false);
    setActivePushBanner(null);
    setActiveTab('home');
    if (target) {
      handleOpenVariants(target);
    }
  };

  if (!user) {
    return (
      <MobileAppShell>
        <LoginView onAuthenticated={handleAuthenticated} />
        <OfflineIndicator />
      </MobileAppShell>
    );
  }

  return (
    <MobileAppShell>
      <PWAInstallBanner />

      <Header
        activeTab={activeTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onGoHome={() => {
          setActiveTab('home');
          setSearchQuery('');
        }}
        cartCount={cartCount}
        unreadNotifications={unreadNotifications}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
      />

      {/* Área de scroll interno fluido */}
      <main
        ref={scrollContainerRef}
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain bg-white"
      >
        {activeTab === 'home' && (
          <HomeView
            user={user}
            categories={categories}
            products={products}
            cartItems={cartItems}
            habitualProducts={habitualProducts}
            searchQuery={searchQuery}
            onSelectCategory={handleSelectCategoryFromHome}
            onGoToCatalog={() => setActiveTab('catalog')}
            onOpenVariants={handleOpenVariants}
            onQuickRebuy={handleQuickRebuy}
            onClearSearch={() => setSearchQuery('')}
          />
        )}

        {activeTab === 'catalog' && (
          <CatalogView
            categories={categories}
            products={products}
            cartItems={cartItems}
            searchQuery={searchQuery}
            selectedCategoryId={selectedCategoryId}
            selectedSubcategoryId={selectedSubcategoryId}
            onSelectCategory={handleSelectCategoryInCatalog}
            onSelectSubcategory={setSelectedSubcategoryId}
            onClearSearch={() => setSearchQuery('')}
            onOpenVariants={handleOpenVariants}
          />
        )}

        {activeTab === 'orders' && (
          <OrdersView
            orders={orders}
            onRepeatOrder={handleRepeatOrder}
            onGoToCatalog={() => setActiveTab('catalog')}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            user={user}
            categories={categories}
            interestProfile={interestProfile}
            onSyncTiendanube={handleSyncTiendanube}
            onUpdateAlertPreferences={handleUpdateAlertPreferences}
            onSimulatePush={handleSimulatePush}
            onLogout={handleLogout}
          />
        )}
      </main>

      <MobileBottomNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Overlays y Bottom Sheets contenidos en el marco móvil */}
      <VariantMatrixSheet
        product={activeVariantProduct}
        cartItems={cartItems}
        onClose={() => setActiveVariantProduct(null)}
        onAddBatch={handleAddBatchToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        user={user}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onConfirmWhatsAppOrder={handleConfirmWhatsAppOrder}
      />

      <WhatsAppConfirmModal
        order={confirmedOrder}
        onClose={() => setConfirmedOrder(null)}
        onViewOrders={() => setActiveTab('orders')}
      />

      <NotificationsDrawer
        isOpen={isNotificationsOpen}
        notifications={notifications}
        onClose={() => setIsNotificationsOpen(false)}
        onMarkAllRead={handleMarkAllNotificationsRead}
        onSimulatePush={handleSimulatePush}
        onOpenProduct={handleOpenProductFromNotification}
      />

      <PushToastBanner
        notification={activePushBanner}
        onDismiss={() => setActivePushBanner(null)}
        onOpen={(notif) => {
          if (notif.productId) {
            handleOpenProductFromNotification(notif.productId, notif.id);
          } else {
            setActivePushBanner(null);
            setIsNotificationsOpen(true);
          }
        }}
      />

      {feedbackMessage && (
        <div
          role="status"
          className="absolute bottom-20 left-4 right-4 z-30 px-3.5 py-2.5 rounded-xl bg-[#2D2D2D] text-white text-xs font-medium text-center shadow-lg truncate"
        >
          {feedbackMessage}
        </div>
      )}

      <OfflineIndicator />
    </MobileAppShell>
  );
}
