import React, { useMemo, useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, WholesaleUser } from '../types/wholesale';
import { formatARS } from '../services/api';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  isOpen: boolean;
  user: WholesaleUser;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (variantId: string, nextQty: number) => void;
  onRemoveItem: (variantId: string) => void;
  onClearCart: () => void;
  onConfirmWhatsAppOrder: (notes: string) => void;
}

const QUICK_NOTES = [
  'Misma partida de teñido',
  'Retiro por Casuarinas 60, Tigre',
  'Despacho por expreso / Andreani',
];

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  user,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onConfirmWhatsAppOrder,
}) => {
  const [notes, setNotes] = useState('');

  const groupedProducts = useMemo(() => {
    const map = new Map<
      string,
      {
        productId: string;
        productName: string;
        productImage: string;
        unitLabel: string;
        unitPrice: number;
        variants: CartItem[];
      }
    >();

    items.forEach((item) => {
      const existing = map.get(item.productId);
      if (existing) {
        existing.variants.push(item);
      } else {
        map.set(item.productId, {
          productId: item.productId,
          productName: item.productName,
          productImage: item.productImage,
          unitLabel: item.unitLabel,
          unitPrice: item.unitPrice,
          variants: [item],
        });
      }
    });
    return Array.from(map.values());
  }, [items]);

  const totalPacks = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

  if (!isOpen) return null;

  const appendQuickNote = (snippet: string) => {
    setNotes((prev) => {
      if (prev.toLowerCase().includes(snippet.toLowerCase())) return prev;
      return prev.trim() ? `${prev.trim()}. ${snippet}.` : `${snippet}.`;
    });
  };

  const handleConfirm = () => {
    if (items.length === 0) return;
    onConfirmWhatsAppOrder(notes);
    setNotes('');
  };

  return (
    <div
      className="absolute inset-0 z-40 flex items-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full h-[94%] bg-white rounded-t-3xl flex flex-col shadow-2xl overflow-hidden animate-sheet-up">
        <div className="pt-2.5 pb-1 flex justify-center shrink-0">
          <div className="w-10 h-1 bg-[#DED7D0] rounded-full" />
        </div>

        {/* Cabecera */}
        <div className="px-4 pt-1 pb-3.5 border-b border-[#EAE4DE] flex items-center justify-between gap-2 shrink-0">
          <div className="min-w-0">
            <h2 id="cart-drawer-title" className="font-display text-lg font-semibold text-[#2D2D2D]">
              Carrito Mayorista
            </h2>
            <p className="text-[11px] text-[#757575] truncate tabular-nums">
              {totalPacks} {totalPacks === 1 ? 'pack' : 'packs'} · {user.businessName}
            </p>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="min-h-[38px] px-2.5 rounded-lg text-[11px] font-medium text-[#757575] hover:text-[#9A3A2C] hover:bg-[#F8F6F4] cursor-pointer"
              >
                Vaciar
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar carrito"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#757575] hover:bg-[#F8F6F4] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#F8F6F4] border border-[#EAE4DE] flex items-center justify-center text-[#B5726A] mb-3">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <h3 className="font-display text-base font-semibold text-[#2D2D2D]">
              Tu pedido está vacío
            </h3>
            <p className="mt-1 text-xs text-[#757575] max-w-[240px]">
              Agregá artículos desde tus habituales o elegí varios colores desde el catálogo.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 min-h-[42px] px-5 py-2 rounded-xl bg-[#B5726A] text-white text-xs font-semibold cursor-pointer"
            >
              Seguir eligiendo
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-4">
              {groupedProducts.map((group) => (
                <div
                  key={group.productId}
                  className="rounded-2xl bg-[#F8F6F4] border border-[#EAE4DE] p-3"
                >
                  <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#EAE4DE]">
                    <div className="w-12 h-10 rounded-lg overflow-hidden bg-white border border-[#EAE4DE] shrink-0">
                      <ProductImage
                        src={group.productImage}
                        alt={group.productName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#2D2D2D] truncate">
                        {group.productName}
                      </p>
                      <p className="text-[10px] text-[#757575] tabular-nums">
                        {formatARS(group.unitPrice)} · {group.unitLabel}
                      </p>
                    </div>
                  </div>

                  <div className="divide-y divide-[#EAE4DE]/70">
                    {group.variants.map((variant) => (
                      <div
                        key={variant.variantId}
                        className="py-2 flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                            style={{ backgroundColor: variant.colorHex }}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#2D2D2D] truncate">
                              {variant.colorName}
                            </p>
                            <p className="text-[10px] font-mono text-[#757575] tabular-nums">
                              {formatARS(variant.unitPrice * variant.quantity)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(variant.variantId, variant.quantity - 1)}
                            aria-label={`Restar ${variant.colorName}`}
                            className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-[#DFD8D1] text-[#2D2D2D] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold text-[#2D2D2D] tabular-nums">
                            {variant.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(
                                variant.variantId,
                                Math.min(variant.maxStock, variant.quantity + 1)
                              )
                            }
                            aria-label={`Sumar ${variant.colorName}`}
                            className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-[#DFD8D1] text-[#2D2D2D] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(variant.variantId)}
                            aria-label={`Quitar ${variant.colorName}`}
                            className="w-8 h-8 flex items-center justify-center rounded-lg text-[#757575] hover:text-[#9A3A2C] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Notas del pedido */}
              <div>
                <label
                  htmlFor="order-notes"
                  className="block text-xs font-semibold text-[#2D2D2D] mb-1.5"
                >
                  Notas del pedido
                </label>
                <textarea
                  id="order-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej: Misma partida de teñido, retiro por Casuarinas 60..."
                  className="w-full p-3 rounded-xl border border-[#DFD8D1] bg-white text-xs text-[#2D2D2D] placeholder:text-[#9A948F] focus:outline-none focus:border-[#B5726A]"
                />
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {QUICK_NOTES.map((snippet) => (
                    <button
                      key={snippet}
                      type="button"
                      onClick={() => appendQuickNote(snippet)}
                      className="px-2.5 py-1 rounded-lg bg-[#F8F6F4] hover:bg-[#E8DDD5]/60 border border-[#EAE4DE] text-[10px] font-medium text-[#757575] hover:text-[#2D2D2D] transition-colors cursor-pointer"
                    >
                      + {snippet}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer fijo con total + Botón WhatsApp (#25D366) */}
            <div className="p-4 bg-white border-t border-[#EAE4DE] pb-safe shrink-0">
              <div className="flex items-baseline justify-between mb-1 tabular-nums">
                <span className="text-xs font-medium text-[#757575]">Subtotal mayorista</span>
                <span className="text-lg font-bold text-[#2D2D2D]">{formatARS(subtotal)}</span>
              </div>
              <p className="text-[10px] text-[#757575] mb-3">
                Sin pasarela de pago online: coordinás pago y retiro/envío directo por WhatsApp.
              </p>

              <button
                type="button"
                onClick={handleConfirm}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#1FBF5B] text-[#092414] text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Confirmar y Enviar por WhatsApp</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
