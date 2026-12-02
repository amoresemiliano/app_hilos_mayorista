import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="absolute bottom-16 left-3 right-3 z-40 flex items-center gap-2 rounded-xl bg-[#2D2D2D] text-white px-3.5 py-2 text-[11px] font-medium shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#C98A82] shrink-0" aria-hidden="true" />
      <span>Sin conexión — Catálogo mayorista disponible desde caché.</span>
    </div>
  );
};
