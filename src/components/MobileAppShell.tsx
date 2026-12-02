import React from 'react';

interface MobileAppShellProps {
  children: React.ReactNode;
}

/**
 * En escritorio (>= 480px) envuelve la PWA en un marco móvil centrado (412px x 844px / 92vh)
 * sobre fondo neutro #ECEAE6. En celulares reales (< 480px) desaparece para ocupar 100dvh nativo.
 */
export const MobileAppShell: React.FC<MobileAppShellProps> = ({ children }) => {
  return (
    <div className="min-h-[100dvh] w-full bg-white min-[480px]:bg-[#ECEAE6] min-[480px]:flex min-[480px]:items-center min-[480px]:justify-center min-[480px]:py-5 min-[480px]:px-4">
      <div
        className="
          relative w-full h-[100dvh] bg-white flex flex-col overflow-hidden
          min-[480px]:max-w-[412px] min-[480px]:h-[min(844px,92vh)]
          min-[480px]:rounded-[38px] min-[480px]:ring-[9px] min-[480px]:ring-[#262423]
          min-[480px]:shadow-[0_28px_70px_-15px_rgba(38,36,35,0.32),0_10px_24px_-8px_rgba(38,36,35,0.16)]
        "
      >
        {/* Sutil speaker/cámara superior solo visible en el marco desktop */}
        <div
          aria-hidden="true"
          className="hidden min-[480px]:flex items-center justify-center pt-2.5 pb-1 bg-white shrink-0 select-none"
        >
          <div className="w-20 h-1.5 rounded-full bg-[#E8E4DF]" />
        </div>

        {/* Contenido principal + overlays contenidos dentro del marco móvil */}
        <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">{children}</div>
      </div>
    </div>
  );
};
