import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  ShoppingBag,
} from 'lucide-react';
import { Order } from '../types/wholesale';
import { formatARS, getWhatsAppUrl } from '../services/api';

interface OrdersViewProps {
  orders: Order[];
  onRepeatOrder: (order: Order) => void;
  onGoToCatalog: () => void;
}

function formatDateAR(iso: string): string {
  return new Intl.DateTimeFormat('es-AR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso));
}

function getStatusAccent(status: Order['status']): string {
  if (status === 'Entregado') return 'text-[#2D6A4F]';
  if (status === 'Confirmado') return 'text-[#B5726A]';
  return 'text-[#8C5B20]';
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  orders,
  onRepeatOrder,
  onGoToCatalog,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(orders[0]?.id ?? null);

  return (
    <div className="px-4 pt-4 pb-6">
      <div className="mb-4">
        <h1 className="font-display text-xl font-semibold text-[#2D2D2D]">Mis pedidos</h1>
        <p className="mt-0.5 text-xs text-[#757575]">
          Historial cronológico y repetición completa en 1 clic.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-2xl bg-[#F8F6F4] border border-[#EAE4DE] p-7 text-center">
          <div className="w-11 h-11 rounded-2xl bg-white border border-[#EAE4DE] flex items-center justify-center text-[#B5726A] mx-auto mb-3">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <h2 className="font-display text-base font-semibold text-[#2D2D2D]">
            Sin pedidos todavía
          </h2>
          <p className="mt-1 text-xs text-[#757575]">
            Tus pedidos confirmados por WhatsApp aparecerán acá para repetirlos cuando necesites.
          </p>
          <button
            type="button"
            onClick={onGoToCatalog}
            className="mt-4 min-h-[42px] px-4 py-2 rounded-xl bg-[#B5726A] text-white text-xs font-semibold cursor-pointer"
          >
            Explorar catálogo
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {orders.map((order) => {
            const isExpanded = expandedId === order.id;
            return (
              <article
                key={order.id}
                className="bg-white border border-[#EAE4DE] rounded-2xl overflow-hidden"
              >
                <div className="p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#757575] tabular-nums">
                        <span className="font-mono font-semibold text-[#2D2D2D]">
                          #{order.orderNumber}
                        </span>{' '}
                        · {formatDateAR(order.createdAt)}
                      </p>
                      <p className={`mt-1 text-xs font-semibold ${getStatusAccent(order.status)}`}>
                        {order.status}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-[#2D2D2D] tabular-nums">
                        {formatARS(order.subtotal)}
                      </p>
                      <p className="text-[10px] text-[#757575] tabular-nums">
                        {order.totalUnits} packs
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#F0ECE8] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : order.id)}
                      className="min-h-[38px] px-2.5 py-1.5 rounded-xl text-xs font-semibold text-[#2D2D2D] hover:bg-[#F8F6F4] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>{isExpanded ? 'Ocultar' : `Detalle (${order.items.length})`}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5 text-[#757575]" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 text-[#757575]" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onRepeatOrder(order)}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#B5726A] hover:bg-[#A06058] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Repetir pedido completo</span>
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="px-3.5 pb-3.5 pt-2.5 bg-[#F8F6F4] border-t border-[#EAE4DE]">
                    <div className="divide-y divide-[#EAE4DE]">
                      {order.items.map((item) => (
                        <div
                          key={`${order.id}-${item.variantId}`}
                          className="py-2 flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                              style={{ backgroundColor: item.colorHex }}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="font-semibold text-[#2D2D2D] truncate">
                                {item.productName}
                              </p>
                              <p className="text-[10px] text-[#757575] tabular-nums truncate">
                                {item.colorName} · {item.quantity} x {formatARS(item.unitPrice)}
                              </p>
                            </div>
                          </div>
                          <span className="font-semibold text-[#2D2D2D] tabular-nums shrink-0">
                            {formatARS(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {order.notes && (
                      <p className="mt-2.5 pt-2.5 border-t border-[#EAE4DE] text-[11px] text-[#757575]">
                        <strong className="text-[#2D2D2D]">Notas:</strong> {order.notes}
                      </p>
                    )}

                    {order.status === 'Enviado a WhatsApp' && (
                      <a
                        href={getWhatsAppUrl(order.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 w-full min-h-[38px] px-3 py-2 rounded-xl bg-white border border-[#DFD8D1] text-xs font-semibold text-[#2D2D2D] inline-flex items-center justify-center gap-1.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#1DA851]" />
                        <span>Reabrir mensaje en WhatsApp</span>
                        <ExternalLink className="w-3 h-3 text-[#757575]" />
                      </a>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
