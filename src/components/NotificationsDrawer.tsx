import React from 'react';
import { ArrowRight, BellRing, CheckCheck, X } from 'lucide-react';
import { PushNotification } from '../types/wholesale';

interface NotificationsDrawerProps {
  isOpen: boolean;
  notifications: PushNotification[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onSimulatePush: () => void;
  onOpenProduct: (productId: string, notifId: string) => void;
}

function formatRelativeTime(iso: string): string {
  const diffMin = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
  if (diffMin < 2) return 'Ahora';
  if (diffMin < 60) return `Hace ${diffMin} min`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `Hace ${diffHours} h`;
  const diffDays = Math.floor(diffHours / 24);
  return `Hace ${diffDays} d`;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  isOpen,
  notifications,
  onClose,
  onMarkAllRead,
  onSimulatePush,
  onOpenProduct,
}) => {
  if (!isOpen) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div
      className="absolute inset-0 z-40 flex items-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notifications-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full h-[88%] bg-white rounded-t-3xl flex flex-col shadow-2xl overflow-hidden animate-sheet-up">
        <div className="pt-2.5 pb-1 flex justify-center shrink-0">
          <div className="w-10 h-1 bg-[#DED7D0] rounded-full" />
        </div>

        <div className="px-4 pt-1 pb-3.5 border-b border-[#EAE4DE] flex items-center justify-between gap-2 shrink-0">
          <div>
            <h2
              id="notifications-title"
              className="font-display text-lg font-semibold text-[#2D2D2D]"
            >
              Notificaciones
            </h2>
            <p className="text-[11px] text-[#757575] tabular-nums">
              {unreadCount > 0 ? `${unreadCount} sin leer` : 'Al día con tus alertas'}
            </p>
          </div>
          <div className="flex items-center gap-1">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={onMarkAllRead}
                className="min-h-[38px] px-2.5 rounded-lg text-xs font-semibold text-[#B5726A] hover:bg-[#F8F6F4] inline-flex items-center gap-1 cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>Leídas</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar notificaciones"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#757575] hover:bg-[#F8F6F4] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-[#F0ECE8]">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`p-4 transition-colors ${!notif.read ? 'bg-[#F8F6F4]' : 'bg-white'}`}
            >
              <div className="flex items-center justify-between gap-2 text-[10px] text-[#757575]">
                <span className="font-semibold text-[#B5726A]">{notif.category}</span>
                <span>{formatRelativeTime(notif.createdAt)}</span>
              </div>
              <h3 className="mt-1 text-xs font-semibold text-[#2D2D2D] leading-snug">
                {notif.title}
              </h3>
              <p className="mt-0.5 text-[11px] text-[#757575] leading-relaxed">{notif.body}</p>
              {notif.productId && (
                <button
                  type="button"
                  onClick={() => onOpenProduct(notif.productId!, notif.id)}
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#B5726A] cursor-pointer"
                >
                  <span>Ver stock y colores</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="p-4 bg-white border-t border-[#EAE4DE] pb-safe shrink-0">
          <button
            type="button"
            onClick={onSimulatePush}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#B5726A] hover:bg-[#A06058] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <BellRing className="w-4 h-4" aria-hidden="true" />
            <span>Simular Notificación Push</span>
          </button>
        </div>
      </div>
    </div>
  );
};
