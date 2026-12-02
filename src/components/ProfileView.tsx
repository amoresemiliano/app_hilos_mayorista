import React, { useState } from 'react';
import { BellRing, Check, LogOut, MapPin, RefreshCw, Store } from 'lucide-react';
import {
  AlertPreferences,
  Category,
  UserInterestProfile,
  WholesaleUser,
} from '../types/wholesale';
import { API_CONFIG } from '../services/api';

interface ProfileViewProps {
  user: WholesaleUser;
  categories: Category[];
  interestProfile: UserInterestProfile;
  onSyncTiendanube: () => Promise<void>;
  onUpdateAlertPreferences: (prefs: AlertPreferences) => void;
  onSimulatePush: () => void;
  onLogout: () => void;
}

const ALERT_SWITCHES: {
  key: keyof AlertPreferences;
  label: string;
  description: string;
}[] = [
  {
    key: 'colorRestocks',
    label: 'Reposición de colores habituales',
    description: 'Cuando reingresan partidas en los tonos que comprás siempre.',
  },
  {
    key: 'seasonalArrivals',
    label: 'Nuevos ingresos',
    description: 'Lanzamientos de temporada y nuevas cartas de colores.',
  },
  {
    key: 'bulkDeals',
    label: 'Ofertas por bulto cerrado',
    description: 'Descuentos extra en packs por curva de colores o por kilo.',
  },
  {
    key: 'lotClearance',
    label: 'Liquidación de partidas',
    description: 'Oportunidades en últimos packs de partida de teñido.',
  },
];

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  categories,
  interestProfile,
  onSyncTiendanube,
  onUpdateAlertPreferences,
  onSimulatePush,
  onLogout,
}) => {
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSyncClick = async () => {
    setIsSyncing(true);
    try {
      await onSyncTiendanube();
    } finally {
      setIsSyncing(false);
    }
  };

  const togglePref = (key: keyof AlertPreferences) => {
    onUpdateAlertPreferences({
      ...user.alertPreferences,
      [key]: !user.alertPreferences[key],
    });
  };

  const lastSyncFormatted = new Intl.DateTimeFormat('es-AR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(user.lastSyncedAt));

  return (
    <div className="px-4 pt-4 pb-6 space-y-4">
      {/* Cabecera */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] text-[#757575]">{user.customerTier}</p>
          <h1 className="font-display text-xl font-semibold text-[#2D2D2D]">Perfil y Alertas</h1>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DFD8D1] hover:bg-[#F8F6F4] text-xs font-semibold text-[#757575] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Salir</span>
        </button>
      </div>

      {/* Tarjeta de datos vinculados con Tiendanube */}
      <section className="bg-white border border-[#EAE4DE] rounded-2xl p-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F0ECE8]">
          <div>
            <h2 className="font-display text-base font-semibold text-[#2D2D2D]">
              Cuenta Tiendanube
            </h2>
            <p className="text-[10px] text-[#757575]">Sincronizado: {lastSyncFormatted}</p>
          </div>
          <button
            type="button"
            onClick={handleSyncClick}
            disabled={isSyncing}
            className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[#F8F6F4] hover:bg-[#E8DDD5]/60 border border-[#EAE4DE] text-[11px] font-semibold text-[#2D2D2D] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 text-[#B5726A] ${isSyncing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{isSyncing ? 'Sincronizando' : 'Sincronizar'}</span>
          </button>
        </div>

        <dl className="mt-3 space-y-2.5 text-xs">
          <div className="flex justify-between gap-3">
            <dt className="text-[#757575]">Local / Taller</dt>
            <dd className="font-semibold text-[#2D2D2D] text-right">{user.businessName}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-[#757575]">Responsable</dt>
            <dd className="font-medium text-[#2D2D2D] text-right">{user.fullName}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-[#757575]">CUIT / DNI</dt>
            <dd className="font-mono text-[11px] font-medium text-[#2D2D2D] text-right tabular-nums">
              {user.dniOrCuit}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-[#757575]">Lista asignada</dt>
            <dd className="font-semibold text-[#B5726A] text-right">{user.priceList}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-[#757575]">Entrega</dt>
            <dd className="font-medium text-[#2D2D2D] text-right">
              {user.shippingAddress}, {user.city}
            </dd>
          </div>
        </dl>

        <div className="mt-3.5 pt-3 border-t border-[#F0ECE8] text-[11px] text-[#757575] space-y-1">
          <p className="flex items-center gap-1.5 text-[#2D2D2D] font-medium">
            <Check className="w-3.5 h-3.5 text-[#B5726A] shrink-0" />
            <span>
              {user.syncStatus === 'pending_push_to_tiendanube'
                ? 'Alta PWA · syncToTiendanube: true'
                : `ID ${user.tiendanubeCustomerId || 'TN-SYNC'} · syncToTiendanube: true`}
            </span>
          </p>
          <p className="flex items-center gap-1.5">
            <Store className="w-3.5 h-3.5 text-[#B5726A] shrink-0" />
            <span>{API_CONFIG.storeWebsite}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#B5726A] shrink-0" />
            <span>{API_CONFIG.storeAddress}</span>
          </p>
        </div>
      </section>

      {/* Afinidad por Categoría (calculada según historial + productos vistos) */}
      <section className="bg-[#F8F6F4] border border-[#EAE4DE] rounded-2xl p-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-base font-semibold text-[#2D2D2D]">
            Afinidad por Categoría
          </h2>
          <span className="text-[10px] text-[#757575] tabular-nums">
            {interestProfile.totalOrders} pedidos · {interestProfile.totalViews} vistas
          </span>
        </div>
        <p className="mt-0.5 text-[11px] text-[#757575]">
          Perfilado dinámico según tus compras y productos consultados.
        </p>

        <div className="mt-3.5 space-y-2.5">
          {categories.map((cat) => {
            const score = interestProfile.categoryScores[cat.name] || 0;
            return (
              <div key={cat.id}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium text-[#2D2D2D]">{cat.name}</span>
                  <span className="font-mono text-[11px] text-[#757575] tabular-nums">{score}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#E8DDD5] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#B5726A] transition-all duration-300"
                    style={{ width: `${Math.max(6, score)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-3 pt-2.5 border-t border-[#EAE4DE] text-[11px] text-[#757575]">
          <strong className="text-[#2D2D2D]">Tonos frecuentes:</strong>{' '}
          {interestProfile.favoriteColors.join(' · ')}
        </p>
      </section>

      {/* Switches de Alertas Push segmentadas + Botón demo */}
      <section className="bg-white border border-[#EAE4DE] rounded-2xl p-4">
        <h2 className="font-display text-base font-semibold text-[#2D2D2D]">
          Alertas Push Segmentadas
        </h2>
        <p className="mt-0.5 text-[11px] text-[#757575]">
          Activá los avisos que querés recibir en tu teléfono.
        </p>

        <div className="mt-3 divide-y divide-[#F0ECE8]">
          {ALERT_SWITCHES.map((item) => {
            const isOn = user.alertPreferences[item.key];
            return (
              <div
                key={item.key}
                className="py-3 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#2D2D2D]">{item.label}</p>
                  <p className="text-[11px] text-[#757575] mt-0.5 leading-snug">
                    {item.description}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={isOn}
                  aria-label={item.label}
                  onClick={() => togglePref(item.key)}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                    isOn ? 'bg-[#B5726A]' : 'bg-[#DDD6CE]'
                  }`}
                >
                  <span
                    className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs transition-transform ${
                      isOn ? 'translate-x-5.5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onSimulatePush}
          className="mt-3 w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#B5726A] hover:bg-[#A06058] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <BellRing className="w-4 h-4" aria-hidden="true" />
          <span>Simular Notificación Push</span>
        </button>
      </section>
    </div>
  );
};
