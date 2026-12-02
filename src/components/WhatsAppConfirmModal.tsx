import React, { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, X } from 'lucide-react';
import { Order } from '../types/wholesale';
import { getWhatsAppUrl } from '../services/api';

interface WhatsAppConfirmModalProps {
  order: Order | null;
  onClose: () => void;
  onViewOrders: () => void;
}

export const WhatsAppConfirmModal: React.FC<WhatsAppConfirmModalProps> = ({
  order,
  onClose,
  onViewOrders,
}) => {
  const [copied, setCopied] = useState(false);

  if (!order) return null;

  const whatsappHref = getWhatsAppUrl(order.whatsappMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(order.whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      className="absolute inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-confirm-title"
    >
      <div className="w-full max-h-[90%] bg-white rounded-t-3xl border-t border-[#EAE4DE] flex flex-col shadow-2xl overflow-hidden animate-sheet-up">
        <div className="pt-2.5 pb-1 flex justify-center shrink-0">
          <div className="w-10 h-1 bg-[#DED7D0] rounded-full" />
        </div>

        <div className="px-4 pt-1 pb-3.5 border-b border-[#EAE4DE] flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-mono font-semibold text-[#B5726A]">
              Orden #{order.orderNumber} guardada
            </p>
            <h3
              id="wa-confirm-title"
              className="mt-0.5 font-display text-lg font-semibold text-[#2D2D2D]"
            >
              Listo para enviar a WhatsApp
            </h3>
            <p className="mt-0.5 text-[11px] text-[#757575]">
              Estado: <strong className="text-[#2D2D2D]">{order.status}</strong> · Intereses
              actualizados.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar confirmación"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#757575] hover:bg-[#F8F6F4] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto flex-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#2D2D2D]">
              Vista previa del mensaje
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#B5726A] cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copiado' : 'Copiar'}</span>
            </button>
          </div>

          <pre className="whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed bg-[#F8F6F4] border border-[#EAE4DE] rounded-2xl p-3.5 text-[#2D2D2D] max-h-64 overflow-y-auto">
            {order.whatsappMessage}
          </pre>
        </div>

        <div className="p-4 bg-white border-t border-[#EAE4DE] space-y-2 pb-safe">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#1FBF5B] text-[#092414] text-sm font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>Abrir WhatsApp y Enviar</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
          </a>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onViewOrders();
              }}
              className="min-h-[42px] px-3 py-2 rounded-xl bg-[#F8F6F4] hover:bg-[#EFECE8] text-[#2D2D2D] text-xs font-semibold cursor-pointer"
            >
              Ver Mis Pedidos
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] px-3 py-2 rounded-xl border border-[#EAE4DE] hover:bg-[#F8F6F4] text-[#757575] text-xs font-semibold cursor-pointer"
            >
              Seguir comprando
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
