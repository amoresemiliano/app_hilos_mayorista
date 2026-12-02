import { registerSW } from 'virtual:pwa-register';

export function initServiceWorker(): void {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }

  registerSW({
    immediate: true,
    onOfflineReady() {
      // Assets precacheados y listos para consulta sin conexión
    },
    onNeedRefresh() {
      // Actualización automática configurada vía registerType: 'autoUpdate'
    },
  });
}
