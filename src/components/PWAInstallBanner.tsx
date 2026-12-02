import React, { useState } from 'react';
import { Check, Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallBanner: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [dismissed, setDismissed] = useState(false);
  const [simulatedInstalled, setSimulatedInstalled] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);

  if (isInstalled || dismissed || simulatedInstalled) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      const outcome = await install();
      if (outcome === 'accepted') {
        setSimulatedInstalled(true);
      }
      return;
    }
    setShowGuideModal(true);
  };

  return (
    <>
      <div className="bg-[#F8F6F4] border-b border-[#EAE4DE] px-3.5 py-2 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Smartphone className="w-3.5 h-3.5 text-[#B5726A] shrink-0" aria-hidden="true" />
          <p className="text-[11px] font-medium text-[#2D2D2D] truncate">
            Instalar App Hilos Ensueños
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleInstallClick}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#B5726A] hover:bg-[#A06058] text-white text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3 h-3" aria-hidden="true" />
            <span>Instalar</span>
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Cerrar aviso de instalación"
            className="p-1 rounded-md text-[#757575] hover:text-[#2D2D2D] hover:bg-[#E8DDD5]/60 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {showGuideModal && (
        <div
          className="absolute inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowGuideModal(false);
          }}
        >
          <div className="w-full bg-white rounded-t-3xl border-t border-[#EAE4DE] p-5 pb-safe shadow-2xl animate-sheet-up">
            <div className="w-10 h-1 bg-[#DED7D0] rounded-full mx-auto mb-4" />

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/icon.svg"
                  alt="Ícono Hilos Ensueños"
                  className="w-11 h-11 rounded-xl border border-[#EAE4DE] shrink-0"
                />
                <div>
                  <h3 id="pwa-modal-title" className="font-display text-base font-semibold text-[#2D2D2D]">
                    Instalar Hilos Ensueños
                  </h3>
                  <p className="text-[11px] text-[#757575]">App Mayorista · Tigre, Buenos Aires</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="Cerrar ventana"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#757575] hover:bg-[#F8F6F4] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2 bg-[#F8F6F4] rounded-2xl p-3.5 text-xs text-[#2D2D2D]">
                <li className="flex items-start gap-2">
                  <span className="font-mono font-semibold text-[#B5726A]">1.</span>
                  <span>
                    Tocá <Share className="inline w-3.5 h-3.5 mx-0.5 text-[#B5726A]" />{' '}
                    <strong>Compartir</strong> en la barra inferior de Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono font-semibold text-[#B5726A]">2.</span>
                  <span>
                    Elegí <strong>Agregar a inicio</strong> y tocá <strong>Agregar</strong>.
                  </span>
                </li>
              </ol>
            ) : (
              <div className="mt-4 bg-[#F8F6F4] rounded-2xl p-3.5 space-y-2 text-xs text-[#2D2D2D]">
                <p className="flex items-center gap-2 font-medium">
                  <Check className="w-4 h-4 text-[#B5726A] shrink-0" />
                  <span>Catálogo mayorista cacheado para consultar offline</span>
                </p>
                <p className="flex items-center gap-2 font-medium">
                  <Check className="w-4 h-4 text-[#B5726A] shrink-0" />
                  <span>Acceso en 1 toque desde tu pantalla de inicio</span>
                </p>
                <p className="flex items-center gap-2 font-medium">
                  <Check className="w-4 h-4 text-[#B5726A] shrink-0" />
                  <span>Sincronizada con www.hilosensuenios.com</span>
                </p>
              </div>
            )}

            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setSimulatedInstalled(true);
                  setShowGuideModal(false);
                }}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#B5726A] hover:bg-[#A06058] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {isIOS ? 'Entendido' : 'Agregar a mi pantalla de inicio'}
              </button>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="w-full min-h-[40px] px-4 py-2 rounded-xl text-[#757575] text-xs font-medium hover:bg-[#F8F6F4] cursor-pointer"
              >
                Ahora no
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
