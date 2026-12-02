import React, { useEffect, useMemo, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { CartItem, Product } from '../types/wholesale';
import { formatARS } from '../services/api';
import { ProductImage } from './ProductImage';

interface VariantMatrixSheetProps {
  product: Product | null;
  cartItems: CartItem[];
  onClose: () => void;
  onAddBatch: (product: Product, quantities: Record<string, number>) => void;
}

export const VariantMatrixSheet: React.FC<VariantMatrixSheetProps> = ({
  product,
  cartItems,
  onClose,
  onAddBatch,
}) => {
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!product) {
      setQuantities({});
      return;
    }
    const initial: Record<string, number> = {};
    product.variants.forEach((v) => {
      initial[v.id] = 0;
    });
    setQuantities(initial);
  }, [product]);

  const inCartByVariant = useMemo(() => {
    const map: Record<string, number> = {};
    if (!product) return map;
    cartItems
      .filter((c) => c.productId === product.id)
      .forEach((c) => {
        map[c.variantId] = c.quantity;
      });
    return map;
  }, [cartItems, product]);

  if (!product) return null;

  const totalSelectedPacks = Object.values(quantities).reduce((sum, q) => sum + q, 0);
  const selectedColorsCount = Object.values(quantities).filter((q) => q > 0).length;
  const totalSelectedAmount = totalSelectedPacks * product.wholesalePrice;

  const updateQty = (variantId: string, nextValue: number, maxStock: number) => {
    const safe = Math.max(0, Math.min(maxStock, Math.floor(Number.isNaN(nextValue) ? 0 : nextValue)));
    setQuantities((prev) => ({ ...prev, [variantId]: safe }));
  };

  const handleConfirm = () => {
    if (totalSelectedPacks === 0) return;
    onAddBatch(product, quantities);
    onClose();
  };

  return (
    <div
      className="absolute inset-0 z-40 flex items-end justify-center bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="variant-sheet-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-h-[88%] bg-white rounded-t-3xl flex flex-col shadow-2xl overflow-hidden animate-sheet-up">
        {/* Handle superior táctil */}
        <div className="pt-2.5 pb-1 flex justify-center shrink-0">
          <div className="w-10 h-1 bg-[#DED7D0] rounded-full" />
        </div>

        {/* Cabecera del producto */}
        <div className="px-4 pt-2 pb-3.5 border-b border-[#EAE4DE] flex items-start gap-3 shrink-0">
          <div className="w-16 h-14 rounded-xl overflow-hidden bg-[#F8F6F4] border border-[#EAE4DE] shrink-0">
            <ProductImage
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-mono text-[#757575]">
              {product.sku} · {product.subcategory}
            </p>
            <h3
              id="variant-sheet-title"
              className="font-display text-base font-semibold text-[#2D2D2D] leading-snug"
            >
              {product.name}
            </h3>
            <p className="mt-0.5 text-sm font-bold text-[#B5726A] tabular-nums">
              {formatARS(product.wholesalePrice)}{' '}
              <span className="font-normal text-[11px] text-[#757575]">/ {product.unitLabel}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar selector"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#757575] hover:bg-[#F8F6F4] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Composición y aguja recomendada */}
        <div className="px-4 py-2 bg-[#F8F6F4] border-b border-[#EAE4DE] text-[11px] text-[#757575] flex flex-wrap items-center gap-x-1.5 gap-y-0.5 shrink-0">
          <span>{product.composition}</span>
          {product.needleRecommendation && (
            <>
              <span aria-hidden="true">·</span>
              <span>{product.needleRecommendation}</span>
            </>
          )}
        </div>

        {/* Lista completa de colores con carga simultánea */}
        <div className="flex-1 overflow-y-auto px-4 py-1 divide-y divide-[#F0ECE8]">
          {product.variants.map((variant) => {
            const qty = quantities[variant.id] || 0;
            const alreadyInCart = inCartByVariant[variant.id] || 0;
            const maxAllowed = Math.max(0, variant.stock - alreadyInCart);

            return (
              <div
                key={variant.id}
                className={`py-3 flex items-center justify-between gap-2.5 transition-colors ${
                  qty > 0 ? 'bg-[#F8F6F4] -mx-4 px-4' : ''
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <span
                    className="w-8 h-8 rounded-full border border-black/15 shrink-0"
                    style={{ backgroundColor: variant.colorHex }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#2D2D2D] truncate">
                      {variant.colorName}
                    </p>
                    <p className="text-[10px] text-[#757575] tabular-nums truncate">
                      {variant.dyeLot ? `Partida ${variant.dyeLot} · ` : ''}
                      Stock: {variant.stock}
                    </p>
                    {alreadyInCart > 0 && (
                      <p className="text-[10px] font-semibold text-[#B5726A] tabular-nums">
                        {alreadyInCart} en carrito
                      </p>
                    )}
                  </div>
                </div>

                {/* Controles táctiles rápidos */}
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => updateQty(variant.id, qty - 1, maxAllowed)}
                    disabled={qty <= 0}
                    aria-label={`Restar ${variant.colorName}`}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border border-[#DFD8D1] bg-white text-[#2D2D2D] hover:bg-[#F8F6F4] disabled:opacity-35 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>

                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={maxAllowed}
                    value={qty === 0 ? '' : qty}
                    placeholder="0"
                    onChange={(e) =>
                      updateQty(
                        variant.id,
                        e.target.value === '' ? 0 : parseInt(e.target.value, 10),
                        maxAllowed
                      )
                    }
                    aria-label={`Cantidad para ${variant.colorName}`}
                    className="w-11 min-h-[40px] text-center rounded-xl border border-[#DFD8D1] bg-white text-xs font-bold text-[#2D2D2D] tabular-nums focus:outline-none focus:border-[#B5726A]"
                  />

                  <button
                    type="button"
                    onClick={() => updateQty(variant.id, qty + 1, maxAllowed)}
                    disabled={qty >= maxAllowed}
                    aria-label={`Sumar ${variant.colorName}`}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border border-[#B5726A] bg-[#B5726A] text-white hover:bg-[#A06058] disabled:opacity-35 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Botón fijo inferior para sumar todo el surtido en 1 toque */}
        <div className="p-4 bg-white border-t border-[#EAE4DE] pb-safe shrink-0">
          <div className="flex items-center justify-between text-xs text-[#757575] mb-2.5 tabular-nums">
            <span>
              {totalSelectedPacks > 0
                ? `${totalSelectedPacks} ${totalSelectedPacks === 1 ? 'pack' : 'packs'} en ${selectedColorsCount} ${selectedColorsCount === 1 ? 'color' : 'colores'}`
                : 'Elegí cantidades por color'}
            </span>
            <span className="text-sm font-bold text-[#2D2D2D]">
              {formatARS(totalSelectedAmount)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={totalSelectedPacks === 0}
            className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#B5726A] hover:bg-[#A06058] disabled:bg-[#DDD5CE] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>
              {totalSelectedPacks > 0
                ? `Agregar surtido (${totalSelectedPacks} packs)`
                : 'Seleccioná cantidades'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
