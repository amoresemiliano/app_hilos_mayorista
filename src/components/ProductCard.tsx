import React from 'react';
import { Plus } from 'lucide-react';
import { Product } from '../types/wholesale';
import { formatARS } from '../services/api';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  inCartQty: number;
  onOpenVariants: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  inCartQty,
  onOpenVariants,
}) => {
  const perItemPrice =
    product.packSize > 1 ? Math.round(product.wholesalePrice / product.packSize) : null;

  return (
    <article className="bg-white border border-[#EAE4DE] rounded-2xl overflow-hidden flex flex-col">
      <button
        type="button"
        onClick={() => onOpenVariants(product)}
        className="relative aspect-[16/10] w-full bg-[#F8F6F4] overflow-hidden text-left cursor-pointer"
      >
        <ProductImage
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {product.discountPercent && (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#F7EBE8]/95 text-[#9A544C] text-[10px] font-semibold">
            -{product.discountPercent}% Pack cerrado
          </span>
        )}
        {inCartQty > 0 && (
          <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-[#2D2D2D]/90 text-white text-[11px] font-semibold tabular-nums">
            {inCartQty} en carrito
          </span>
        )}
      </button>

      <div className="p-3.5 flex flex-col">
        <p className="text-[11px] text-[#757575] flex items-center flex-wrap gap-x-1.5 tabular-nums">
          <span className="font-mono">{product.sku}</span>
          <span aria-hidden="true">·</span>
          <span>{product.subcategory}</span>
          <span aria-hidden="true">·</span>
          <span>Stock {product.totalStock}</span>
        </p>

        <h3 className="mt-1 font-display text-base font-semibold text-[#2D2D2D] leading-snug">
          {product.name}
        </h3>

        <div className="mt-2.5 pt-2.5 border-t border-[#F0ECE8] flex items-baseline justify-between gap-2">
          <div>
            <p className="text-base font-bold text-[#2D2D2D] tabular-nums">
              {formatARS(product.wholesalePrice)}
            </p>
            <p className="text-[10px] text-[#757575] tabular-nums">
              {perItemPrice
                ? `${formatARS(perItemPrice)} c/u · Ref. ${formatARS(product.retailReferencePrice)}`
                : `Ref. minorista ${formatARS(product.retailReferencePrice)}`}
            </p>
          </div>
          <p className="text-[11px] font-medium text-[#B5726A] text-right">{product.unitLabel}</p>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center -space-x-1">
            {product.variants.slice(0, 6).map((v) => (
              <span
                key={v.id}
                title={v.colorName}
                className="w-4 h-4 rounded-full border border-white ring-1 ring-black/10"
                style={{ backgroundColor: v.colorHex }}
              />
            ))}
            {product.variants.length > 6 && (
              <span className="pl-2 text-[10px] font-medium text-[#757575] tabular-nums">
                +{product.variants.length - 6}
              </span>
            )}
          </div>
          <span className="text-[11px] text-[#757575] tabular-nums">
            {product.variants.length} colores/var.
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpenVariants(product)}
          className="mt-3 w-full min-h-[42px] px-4 py-2 rounded-xl bg-[#F8F6F4] hover:bg-[#B5726A] text-[#2D2D2D] hover:text-white border border-[#E5DDD6] hover:border-[#B5726A] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Elegir colores y cantidades</span>
        </button>
      </div>
    </article>
  );
};
