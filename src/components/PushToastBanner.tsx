import React from 'react';
import { X } from 'lucide-react';
import { PushNotification } from '../types/wholesale';

interface PushToastBannerProps {
  notification: PushNotification | null;
  onDismiss: () => void;
  onOpen: (notification: PushNotification) => void;
}

export const PushToastBanner: React.FC<PushToastBannerProps> = ({
  notification,
  onDismiss,
  onOpen,
}) => {
  if (!notification) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="absolute top-2.5 left-3 right-3 z-50 animate-push-in"
    >
      <div className="bg-[#2D2D2D] text-white rounded-2xl shadow-2xl border border-white/10 p-3 flex items-start gap-2.5">
        <img
          src="/icon.svg"
          alt="Hilos en Sueños"
          className="w-9 h-9 rounded-xl shrink-0 border border-white/15"
        />
        <button
          type="button"
          onClick={() => onOpen(notification)}
          className="flex-1 min-w-0 text-left cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2 text-[10px] text-white/70">
            <span className="font-semibold text-[#E8C5BE]">Hilos en Sueños</span>
            <span>ahora</span>
          </div>
          <p className="mt-0.5 text-xs font-semibold leading-snug text-white">
            {notification.title}
          </p>
          <p className="mt-0.5 text-[11px] text-white/80 line-clamp-2">{notification.body}</p>
        </button>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Cerrar notificación"
          className="p-1 rounded-lg text-white/70 hover:text-white shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
