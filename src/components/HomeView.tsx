import React, { useMemo } from 'react';
import {
  ChevronRight,
  Cloud,
  Layers,
  Package,
  Plus,
  RotateCcw,
  Scissors,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  CartItem,
  Category,
  CategoryId,
  HabitualProductSummary,
  Product,
  WholesaleUser,
} from '../types/wholesale';
import { formatARS } from '../services/api';
import { ProductImage } from './ProductImage';
import { ProductCard } from './ProductCard';

interface HomeViewProps {
  user: WholesaleUser;
  categories: Category[];
  products: Product[];
  cartItems: CartItem[];
  habitualProducts: HabitualProductSummary[];
  searchQuery: string;
  onSelectCategory: (categoryId: CategoryId) => void;
  onGoToCatalog: () => void;
  onOpenVariants: (product: Product) => void;
  onQuickRebuy: (summary: HabitualProductSummary) => void;
  onClearSearch: () => void;
}

const CATEGORY_ICONS: Record<CategoryId, React.ComponentType<{ className?: string }>> = {
  hilados: Layers,
  'agujas-accesorios': Scissors,
  merceria: Sparkles,
  'vellon-rellenos': Cloud,
  'kits-combos': Package,
};

export const HomeView: React.FC<HomeViewProps> = ({
  user,
  categories,
  products,
  cartItems,
  habitualProducts,
  searchQuery,
  onSelectCategory,
  onGoToCatalog,
  onOpenVariants,
  onQuickRebuy,
  onClearSearch,
}) => {
  const cartQtyByProduct = useMemo(() => {
    const map: Record<string, number> = {};
    cartItems.forEach((item) => {
      map[item.productId] = (map[item.productId] || 0) + item.quantity;
    });
    return map;
  }, [cartItems]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products.filter((p) => {
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.variants.some(
          (v) => v.colorName.toLowerCase().includes(q) || v.sku.toLowerCase().includes(q)
        )
      );
    });
  }, [products, searchQuery]);

  const weeklyFeatured = useMemo(
    () => products.filter((p) => p.weeklyFeatured).slice(0, 5),
    [products]
  );

  const topRanked = useMemo(
    () =>
      products
        .filter((p) => typeof p.wholesaleRank === 'number')
        .sort((a, b) => (a.wholesaleRank ?? 99) - (b.wholesaleRank ?? 99))
        .slice(0, 4),
    [products]
  );

  const restocksAndArrivals = useMemo(
    () => products.filter((p) => p.isRestocked || p.isNewArrival).slice(0, 4),
    [products]
  );

  // Resultados en vivo cuando el usuario escribe en el buscador superior
  if (searchQuery.trim().length > 0) {
    return (
      <div className="px-4 py-4 space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-[#2D2D2D]">
            Resultados para "{searchQuery}"
          </h2>
          <span className="text-[11px] text-[#757575] tabular-nums">
            {searchResults.length} encontrados
          </span>
        </div>

        {searchResults.length === 0 ? (
          <div className="rounded-2xl bg-[#F8F6F4] border border-[#EAE4DE] p-6 text-center">
            <p className="text-sm font-semibold text-[#2D2D2D]">Sin coincidencias exactas</p>
            <p className="mt-1 text-xs text-[#757575]">
              Probá buscar por color (Crudo, Rosa Viejo, Visón), medida o código SKU.
            </p>
            <button
              type="button"
              onClick={onClearSearch}
              className="mt-4 min-h-[42px] px-4 py-2 rounded-xl bg-[#B5726A] text-white text-xs font-semibold cursor-pointer"
            >
              Limpiar búsqueda
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {searchResults.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                inCartQty={cartQtyByProduct[product.id] || 0}
                onOpenVariants={onOpenVariants}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="pb-6 space-y-6">
      {/* Saludo compacto + lista activa */}
      <section className="px-4 pt-4">
        <div className="rounded-2xl bg-[#F8F6F4] border border-[#EAE4DE] px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] text-[#757575] truncate">{user.businessName}</p>
            <p className="text-sm font-semibold text-[#2D2D2D] truncate">
              Hola, {user.fullName.split(' ')[0]}
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-[#E8DDD5] text-[#5F3C36] text-[10px] font-semibold whitespace-nowrap shrink-0">
            {user.priceList.replace('Lista ', '')}
          </span>
        </div>
      </section>

      {/* Accesos rápidos a Categorías de www.hilosensuenios.com */}
      <section aria-label="Categorías principales">
        <div className="px-4 flex items-center justify-between mb-2.5">
          <h2 className="font-display text-base font-semibold text-[#2D2D2D]">Categorías</h2>
          <button
            type="button"
            onClick={onGoToCatalog}
            className="text-xs font-semibold text-[#B5726A] inline-flex items-center gap-0.5 cursor-pointer"
          >
            <span>Ver todo</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex gap-2.5 overflow-x-auto no-scrollbar px-4 pb-1">
          {categories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="flex flex-col items-center gap-1.5 w-[72px] shrink-0 group cursor-pointer"
              >
                <span className="w-14 h-14 rounded-2xl bg-[#F8F6F4] group-hover:bg-[#E8DDD5]/70 border border-[#EAE4DE] flex items-center justify-center text-[#B5726A] transition-colors">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-[11px] font-medium text-[#2D2D2D] text-center leading-tight line-clamp-1">
                  {cat.shortName}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bloque 1: Tus habituales (Recompra rápida) */}
      <section className="px-4" aria-labelledby="sec-habituales">
        <div className="mb-2.5">
          <h2 id="sec-habituales" className="font-display text-base font-semibold text-[#2D2D2D]">
            Tus habituales
          </h2>
          <p className="text-[11px] text-[#757575]">
            Recompra rápida con tus últimas cantidades y colores
          </p>
        </div>

        {habitualProducts.length === 0 ? (
          <div className="rounded-2xl bg-[#F8F6F4] border border-[#EAE4DE] p-4 text-xs text-[#757575]">
            A medida que confirmes pedidos, acá van a aparecer tus hilados frecuentes para
            reponerlos en 1 toque.
          </div>
        ) : (
          <div className="space-y-2.5">
            {habitualProducts.map((summary) => {
              const colorsPreview = summary.lastOrderItems
                .slice(0, 2)
                .map((i) => `${i.quantity} ${i.colorName.split('(')[0].trim()}`)
                .join(' · ');
              const extraColors =
                summary.lastOrderItems.length > 2
                  ? ` +${summary.lastOrderItems.length - 2}`
                  : '';

              return (
                <div
                  key={summary.product.id}
                  className="bg-[#F8F6F4] border border-[#EAE4DE] rounded-2xl p-3 flex items-center gap-3"
                >
                  <button
                    type="button"
                    onClick={() => onOpenVariants(summary.product)}
                    className="w-16 h-16 rounded-xl overflow-hidden bg-white border border-[#EAE4DE] shrink-0 cursor-pointer"
                  >
                    <ProductImage
                      src={summary.product.imageUrl}
                      alt={summary.product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => onOpenVariants(summary.product)}
                      className="text-left block w-full cursor-pointer"
                    >
                      <p className="text-xs font-semibold text-[#2D2D2D] truncate">
                        {summary.product.name}
                      </p>
                      <p className="text-[11px] text-[#757575] truncate mt-0.5">
                        Último: {colorsPreview}
                        {extraColors}
                      </p>
                      <p className="text-xs font-bold text-[#B5726A] mt-0.5 tabular-nums">
                        {formatARS(summary.product.wholesalePrice)}
                        <span className="font-normal text-[10px] text-[#757575]">
                          {' '}
                          / {summary.product.unitLabel.split('(')[0].trim()}
                        </span>
                      </p>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onQuickRebuy(summary)}
                    className="min-h-[40px] px-3 py-2 rounded-xl bg-white hover:bg-[#B5726A] text-[#B5726A] hover:text-white border border-[#DFD5CE] hover:border-[#B5726A] text-[11px] font-semibold inline-flex items-center gap-1 transition-colors shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Agregar</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Bloque 2: Destacados de la semana */}
      <section aria-labelledby="sec-destacados">
        <div className="px-4 flex items-baseline justify-between mb-2.5">
          <div>
            <h2 id="sec-destacados" className="font-display text-base font-semibold text-[#2D2D2D]">
              Destacados de la semana
            </h2>
            <p className="text-[11px] text-[#757575]">Precios mayoristas por pack y bulto</p>
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1 snap-x snap-mandatory">
          {weeklyFeatured.map((product) => {
            const inCart = cartQtyByProduct[product.id] || 0;
            return (
              <article
                key={product.id}
                onClick={() => onOpenVariants(product)}
                className="w-[218px] shrink-0 snap-start bg-white border border-[#EAE4DE] rounded-2xl overflow-hidden flex flex-col cursor-pointer active:scale-[0.99] transition-transform"
              >
                <div className="relative aspect-[4/3] bg-[#F8F6F4] overflow-hidden">
                  <ProductImage
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#F7EBE8]/95 text-[#9A544C] text-[10px] font-semibold">
                    {product.discountPercent ? `-${product.discountPercent}% Pack` : 'Destacado'}
                  </span>
                  {inCart > 0 && (
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-[#2D2D2D]/90 text-white text-[10px] font-semibold tabular-nums">
                      {inCart}
                    </span>
                  )}
                </div>

                <div className="p-3 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] text-[#757575] truncate">
                      {product.subcategory} · {product.sku}
                    </p>
                    <h3 className="mt-0.5 text-xs font-semibold text-[#2D2D2D] leading-snug line-clamp-2">
                      {product.name}
                    </h3>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-[#F0ECE8] flex items-end justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-[#2D2D2D] tabular-nums">
                        {formatARS(product.wholesalePrice)}
                      </p>
                      <p className="text-[10px] text-[#757575] truncate max-w-[130px]">
                        {product.unitLabel}
                      </p>
                    </div>
                    <span className="w-8 h-8 rounded-lg bg-[#F8F6F4] text-[#B5726A] flex items-center justify-center shrink-0">
                      <Plus className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bloque 3: Los más vistos por mayoristas (Ranking social proof) */}
      <section className="px-4" aria-labelledby="sec-ranking">
        <div className="flex items-center justify-between mb-2.5">
          <div>
            <h2 id="sec-ranking" className="font-display text-base font-semibold text-[#2D2D2D]">
              Los más vistos por mayoristas
            </h2>
            <p className="text-[11px] text-[#757575]">Mayor rotación en Tigre y Tiendanube</p>
          </div>
          <TrendingUp className="w-4 h-4 text-[#B5726A] shrink-0" aria-hidden="true" />
        </div>

        <div className="bg-[#F8F6F4] border border-[#EAE4DE] rounded-2xl divide-y divide-[#EAE4DE]">
          {topRanked.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onOpenVariants(product)}
              className="w-full p-3 flex items-center gap-3 text-left hover:bg-[#F2EEEA] transition-colors first:rounded-t-2xl last:rounded-b-2xl cursor-pointer"
            >
              <span className="w-11 text-center font-mono text-xs font-bold text-[#B5726A] shrink-0 tabular-nums">
                Top #{product.wholesaleRank}
              </span>
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-white border border-[#EAE4DE] shrink-0">
                <ProductImage
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#2D2D2D] truncate">{product.name}</p>
                <p className="text-[11px] text-[#757575] truncate mt-0.5">
                  {product.weeklyDemandText}
                </p>
                <p className="text-xs font-bold text-[#2D2D2D] mt-0.5 tabular-nums">
                  {formatARS(product.wholesalePrice)}{' '}
                  <span className="font-normal text-[10px] text-[#757575]">
                    · {product.variants.length} colores
                  </span>
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#757575] shrink-0" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      {/* Bloque 4: Nuevos ingresos y reposiciones */}
      <section className="px-4" aria-labelledby="sec-reposiciones">
        <div className="flex items-baseline justify-between mb-2.5">
          <div>
            <h2
              id="sec-reposiciones"
              className="font-display text-base font-semibold text-[#2D2D2D]"
            >
              Nuevos ingresos y reposiciones
            </h2>
            <p className="text-[11px] text-[#757575]">Partidas recién llegadas al depósito</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {restocksAndArrivals.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onOpenVariants(product)}
              className="bg-white border border-[#EAE4DE] rounded-2xl overflow-hidden text-left flex flex-col hover:border-[#C98A82] transition-colors cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full bg-[#F8F6F4] overflow-hidden">
                <ProductImage
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-2.5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] font-semibold text-[#B5726A] leading-tight line-clamp-2">
                    {product.restockNote || 'Nueva partida disponible'}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#2D2D2D] leading-snug line-clamp-2">
                    {product.name}
                  </p>
                </div>
                <div className="mt-2 pt-1.5 border-t border-[#F0ECE8] flex items-center justify-between gap-1">
                  <span className="text-xs font-bold text-[#2D2D2D] tabular-nums">
                    {formatARS(product.wholesalePrice)}
                  </span>
                  <div className="flex -space-x-1">
                    {product.variants.slice(0, 3).map((v) => (
                      <span
                        key={v.id}
                        className="w-3.5 h-3.5 rounded-full border border-white ring-1 ring-black/10"
                        style={{ backgroundColor: v.colorHex }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
