import React from 'react';
import { Bell, Search, ShoppingBag, X } from 'lucide-react';

export type AppTab = 'home' | 'catalog' | 'orders' | 'profile';

interface HeaderProps {
  activeTab: AppTab;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onGoHome: () => void;
  cartCount: number;
  unreadNotifications: number;
  onOpenCart: () => void;
  onOpenNotifications: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  searchQuery,
  onSearchChange,
  onGoHome,
  cartCount,
  unreadNotifications,
  onOpenCart,
  onOpenNotifications,
}) => {
  const showSearchBar = activeTab === 'home' || activeTab === 'catalog';

  return (
    <header className="bg-white border-b border-[#EAE4DE] px-4 pt-2.5 pb-3 shrink-0 z-20">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onGoHome}
          aria-label="Hilos en Sueños — Ir al inicio"
          className="font-display text-[19px] font-semibold tracking-tight text-[#2D2D2D] whitespace-nowrap shrink-0 cursor-pointer text-left"
        >
          Hilos en Sueños
        </button>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={`Notificaciones (${unreadNotifications} sin leer)`}
            className="relative min-h-[42px] min-w-[42px] flex items-center justify-center rounded-xl text-[#2D2D2D] hover:bg-[#F8F6F4] transition-colors cursor-pointer"
          >
            <Bell className="w-[20px] h-[20px]" />
            {unreadNotifications > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#B5726A] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                {unreadNotifications}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir carrito mayorista (${cartCount} packs)`}
            className="relative min-h-[42px] min-w-[42px] flex items-center justify-center rounded-xl text-[#2D2D2D] hover:bg-[#F8F6F4] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-[20px] h-[20px]" />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#B5726A] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Buscador rápido en vivo en Inicio y Catálogo */}
      {showSearchBar && (
        <div className="relative mt-2.5">
          <Search
            className="w-4 h-4 text-[#757575] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar hilado, SKU o color (ej. Crudo, 8/6)..."
            aria-label="Buscar por nombre, SKU o color"
            className="w-full h-10 pl-9 pr-9 rounded-xl bg-[#F8F6F4] border border-[#EAE4DE] text-xs text-[#2D2D2D] placeholder:text-[#8E8883] focus:bg-white focus:outline-none focus:border-[#C98A82] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-lg text-[#757575] hover:text-[#2D2D2D] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </header>
  );
};
