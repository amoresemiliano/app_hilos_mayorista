import React from 'react';
import { ClipboardList, Grid2x2, Home, ShoppingBag, User } from 'lucide-react';
import { AppTab } from './Header';
import { formatARS } from '../services/api';

interface MobileBottomNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  cartCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
}

const TABS: { id: AppTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Inicio', icon: Home },
  { id: 'catalog', label: 'Catálogo', icon: Grid2x2 },
  { id: 'orders', label: 'Mis pedidos', icon: ClipboardList },
  { id: 'profile', label: 'Perfil', icon: User },
];

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
  cartCount,
  cartSubtotal,
  onOpenCart,
}) => {
  return (
    <div className="shrink-0 bg-white border-t border-[#EAE4DE] z-20">
      {/* Barra flotante de resumen mayorista cuando hay productos en el carrito */}
      {cartCount > 0 && (
        <div className="px-3.5 pt-2 pb-1 bg-white">
          <button
            type="button"
            onClick={onOpenCart}
            className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-[#B5726A] hover:bg-[#A06058] text-white flex items-center justify-between gap-2 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2 text-xs font-semibold">
              <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">
                Ver pedido ({cartCount} {cartCount === 1 ? 'pack' : 'packs'})
              </span>
            </span>
            <span className="text-xs font-bold tabular-nums">{formatARS(cartSubtotal)}</span>
          </button>
        </div>
      )}

      {/* Barra inferior fija: Inicio, Catálogo, Mis pedidos, Perfil */}
      <nav aria-label="Navegación principal" className="grid grid-cols-4 items-center h-14 pb-safe">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[46px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                isActive ? 'text-[#B5726A]' : 'text-[#757575] hover:text-[#2D2D2D]'
              }`}
            >
              <Icon className="w-[20px] h-[20px]" />
              <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
