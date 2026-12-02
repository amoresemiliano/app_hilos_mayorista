import React, { useMemo } from 'react';
import { CartItem, Category, CategoryId, Product, SubcategoryId } from '../types/wholesale';
import { ProductCard } from './ProductCard';

interface CatalogViewProps {
  categories: Category[];
  products: Product[];
  cartItems: CartItem[];
  searchQuery: string;
  selectedCategoryId: 'all' | CategoryId;
  selectedSubcategoryId: 'all' | SubcategoryId;
  onSelectCategory: (categoryId: 'all' | CategoryId) => void;
  onSelectSubcategory: (subcategoryId: 'all' | SubcategoryId) => void;
  onClearSearch: () => void;
  onOpenVariants: (product: Product) => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  categories,
  products,
  cartItems,
  searchQuery,
  selectedCategoryId,
  selectedSubcategoryId,
  onSelectCategory,
  onSelectSubcategory,
  onClearSearch,
  onOpenVariants,
}) => {
  const activeCategory = useMemo(
    () => categories.find((c) => c.id === selectedCategoryId) || null,
    [categories, selectedCategoryId]
  );

  const cartQtyByProduct = useMemo(() => {
    const map: Record<string, number> = {};
    cartItems.forEach((item) => {
      map[item.productId] = (map[item.productId] || 0) + item.quantity;
    });
    return map;
  }, [cartItems]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      if (selectedCategoryId !== 'all' && product.categoryId !== selectedCategoryId) {
        return false;
      }
      if (selectedSubcategoryId !== 'all' && product.subcategoryId !== selectedSubcategoryId) {
        return false;
      }
      if (!q) return true;

      return (
        product.name.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.subcategory.toLowerCase().includes(q) ||
        product.variants.some(
          (v) =>
            v.colorName.toLowerCase().includes(q) ||
            v.sku.toLowerCase().includes(q) ||
            (v.dyeLot && v.dyeLot.toLowerCase().includes(q))
        )
      );
    });
  }, [products, searchQuery, selectedCategoryId, selectedSubcategoryId]);

  return (
    <div className="pb-6">
      {/* Filtro horizontal por categorías */}
      <div className="bg-white border-b border-[#EAE4DE] pt-3 pb-2.5">
        <div
          role="tablist"
          aria-label="Categorías de Hilos en Sueños"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar px-4"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategoryId === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedCategoryId === 'all'
                ? 'bg-[#B5726A] text-white'
                : 'bg-[#F8F6F4] text-[#757575] hover:text-[#2D2D2D]'
            }`}
          >
            Todas
          </button>

          {categories.map((cat) => {
            const isActive = selectedCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(cat.id)}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#B5726A] text-white'
                    : 'bg-[#F8F6F4] text-[#757575] hover:text-[#2D2D2D]'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Subcategorías dinámicas desacopladas por ID */}
        {activeCategory && activeCategory.subcategories.length > 0 && (
          <div
            aria-label={`Subcategorías de ${activeCategory.name}`}
            className="mt-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar px-4"
          >
            <button
              type="button"
              onClick={() => onSelectSubcategory('all')}
              className={`min-h-[32px] px-3 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedSubcategoryId === 'all'
                  ? 'bg-[#E8DDD5] text-[#2D2D2D] font-semibold'
                  : 'text-[#757575] hover:bg-[#F8F6F4]'
              }`}
            >
              Todas
            </button>
            {activeCategory.subcategories.map((sub) => {
              const isSubActive = selectedSubcategoryId === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => onSelectSubcategory(sub.id)}
                  className={`min-h-[32px] px-3 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSubActive
                      ? 'bg-[#E8DDD5] text-[#2D2D2D] font-semibold'
                      : 'text-[#757575] hover:bg-[#F8F6F4]'
                  }`}
                >
                  {sub.name}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Listado de productos */}
      <div className="px-4 pt-4">
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <h1 className="font-display text-lg font-semibold text-[#2D2D2D] truncate">
            {activeCategory ? activeCategory.name : 'Catálogo Completo'}
          </h1>
          <span className="text-[11px] text-[#757575] tabular-nums shrink-0">
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'artículo' : 'artículos'}
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl bg-[#F8F6F4] border border-[#EAE4DE] p-8 text-center">
            <p className="font-display text-base font-semibold text-[#2D2D2D]">
              No encontramos artículos
            </p>
            <p className="mt-1 text-xs text-[#757575]">
              Probá cambiando de subcategoría o limpiando el texto de búsqueda.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onClearSearch();
              }}
              className="mt-4 min-h-[42px] px-4 py-2 rounded-xl bg-[#B5726A] text-white text-xs font-semibold cursor-pointer"
            >
              Ver todo el catálogo
            </button>
          </div>
        ) : (
          <div className="space-y-3.5">
            {filteredProducts.map((product) => (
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
    </div>
  );
};
