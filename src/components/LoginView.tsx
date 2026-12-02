import React, { useState } from 'react';
import { ArrowRight, Check, RefreshCw, ShieldCheck, Store } from 'lucide-react';
import { LoginCredentials, RegisterWholesaleInput, WholesaleUser } from '../types/wholesale';
import { API_CONFIG, DEMO_WHOLESALE_USER, wholesaleApi } from '../services/api';
import { PWAInstallBanner } from './PWAInstallBanner';
import { ProductImage } from './ProductImage';

interface LoginViewProps {
  onAuthenticated: (user: WholesaleUser) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onAuthenticated }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const [regForm, setRegForm] = useState<RegisterWholesaleInput>({
    fullName: '',
    businessName: '',
    email: '',
    dniOrCuit: '',
    phone: '',
    shippingAddress: '',
    city: 'Tigre',
    taxCondition: 'Monotributista',
    password: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [syncStepText, setSyncStepText] = useState('');
  const [error, setError] = useState('');

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!identifier.trim()) {
      setError('Ingresá tu email o CUIT registrado.');
      return;
    }
    setIsLoading(true);
    setSyncStepText('Recuperando lista mayorista y datos fiscales de Tiendanube...');
    try {
      const creds: LoginCredentials = { identifier, password };
      const user = await wholesaleApi.loginWholesale(creds);
      onAuthenticated(user);
    } catch {
      setError('No pudimos conectar. Probá el ingreso como Mayorista Demo.');
    } finally {
      setIsLoading(false);
      setSyncStepText('');
    }
  };

  const handleDemoAccess = async () => {
    setError('');
    setIsLoading(true);
    setSyncStepText('Sincronizando cuenta mayorista desde www.hilosensuenios.com...');
    try {
      const user = await wholesaleApi.loginAsDemo();
      onAuthenticated(user);
    } finally {
      setIsLoading(false);
      setSyncStepText('');
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!regForm.fullName.trim() || !regForm.email.trim() || !regForm.dniOrCuit.trim()) {
      setError('Completá nombre, email y CUIT/DNI para activar tu cuenta.');
      return;
    }
    setIsLoading(true);
    setSyncStepText('Creando alta mayorista con syncToTiendanube: true...');
    try {
      const user = await wholesaleApi.registerWholesale({
        ...regForm,
        businessName: regForm.businessName.trim() || `Taller ${regForm.fullName.trim()}`,
        shippingAddress: regForm.shippingAddress.trim() || 'Retiro por Casuarinas 60, Tigre',
      });
      onAuthenticated(user);
    } catch {
      setError('Hubo un problema al crear el perfil. Intentá nuevamente.');
    } finally {
      setIsLoading(false);
      setSyncStepText('');
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-white">
      <PWAInstallBanner />

      <div className="flex-1 overflow-y-auto px-5 pt-5 pb-8">
        {/* Cabecera de marca + miniatura artesanal */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <p className="font-display text-2xl font-semibold text-[#2D2D2D] leading-none">
              Hilos en Sueños
            </p>
            <p className="text-[11px] text-[#757575] mt-1">
              Casuarinas 60, Tigre
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl overflow-hidden border border-[#EAE4DE] bg-[#F8F6F4] shrink-0">
            <ProductImage
              src="/src/assets/images/yarn_merino_sedificada_1796148343457.jpg"
              alt="Hilos en Sueños"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Botón destacado de acceso Demo instantáneo */}
        <button
          type="button"
          onClick={handleDemoAccess}
          disabled={isLoading}
          className="w-full min-h-[48px] px-4 py-3 rounded-2xl bg-[#B5726A] hover:bg-[#A06058] disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer"
        >
          <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Ingresar como Mayorista Demo</span>
        </button>
        <p className="mt-1.5 text-center text-[11px] text-[#757575]">
          Prueba instantánea con <strong>{DEMO_WHOLESALE_USER.businessName}</strong> (Tiendanube
          vinculado)
        </p>

        {/* Divisor limpio */}
        <div className="my-5 flex items-center gap-3">
          <div className="flex-1 h-px bg-[#EAE4DE]" />
          <span className="text-[11px] text-[#757575]">o con tus credenciales</span>
          <div className="flex-1 h-px bg-[#EAE4DE]" />
        </div>

        {/* Selector de flujo */}
        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F8F6F4] border border-[#EAE4DE] mb-4">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`min-h-[40px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'login'
                ? 'bg-white text-[#2D2D2D] shadow-xs'
                : 'text-[#757575] hover:text-[#2D2D2D]'
            }`}
          >
            Ya tengo cuenta
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`min-h-[40px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'register'
                ? 'bg-white text-[#2D2D2D] shadow-xs'
                : 'text-[#757575] hover:text-[#2D2D2D]'
            }`}
          >
            Alta mayorista
          </button>
        </div>

        {/* Explicación visual de vinculación bidireccional Tiendanube */}
        <div className="mb-4 rounded-2xl bg-[#F8F6F4] border border-[#EAE4DE] p-3.5">
          <div className="flex items-start gap-2.5">
            <RefreshCw className="w-4 h-4 text-[#B5726A] mt-0.5 shrink-0" aria-hidden="true" />
            <div className="text-[11px] leading-relaxed text-[#757575]">
              <p className="font-semibold text-[#2D2D2D] mb-0.5">
                Vinculación bidireccional con Tiendanube
              </p>
              {mode === 'login' ? (
                <p>
                  Recuperamos tus datos fiscales, dirección, lista mayorista e intereses desde{' '}
                  <strong className="text-[#2D2D2D]">{API_CONFIG.storeWebsite}</strong>.
                </p>
              ) : (
                <p>
                  Al crear tu cuenta aquí activamos{' '}
                  <code className="font-mono text-[10px] text-[#B5726A]">
                    syncToTiendanube: true
                  </code>{' '}
                  para unificar tu acceso con la web.
                </p>
              )}
            </div>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-3 rounded-xl bg-[#FDF2F0] border border-[#E8C5BE] px-3.5 py-2.5 text-xs font-medium text-[#8C3B31]"
          >
            {error}
          </div>
        )}

        {mode === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="space-y-3">
            <div>
              <label
                htmlFor="login-identifier"
                className="block text-xs font-semibold text-[#2D2D2D] mb-1"
              >
                Email o CUIT
              </label>
              <input
                id="login-identifier"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="valeria@tejidosdeldelta.com.ar o 27-34892104-6"
                autoComplete="username"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DFD8D1] bg-white text-sm text-[#2D2D2D] placeholder:text-[#9A948F] focus:outline-none focus:border-[#B5726A]"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-[#2D2D2D] mb-1"
              >
                Contraseña
              </label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Tu contraseña de Tiendanube"
                autoComplete="current-password"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DFD8D1] bg-white text-sm text-[#2D2D2D] placeholder:text-[#9A948F] focus:outline-none focus:border-[#B5726A]"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#2D2D2D] hover:bg-[#1F1F1F] disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>{isLoading ? 'Sincronizando...' : 'Ingresar con mi cuenta'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-3">
            <div>
              <label htmlFor="reg-fullname" className="block text-xs font-semibold text-[#2D2D2D] mb-1">
                Nombre y apellido *
              </label>
              <input
                id="reg-fullname"
                type="text"
                value={regForm.fullName}
                onChange={(e) => setRegForm({ ...regForm, fullName: e.target.value })}
                placeholder="Sofía Gómez"
                className="w-full min-h-[42px] px-3.5 rounded-xl border border-[#DFD8D1] text-sm focus:outline-none focus:border-[#B5726A]"
              />
            </div>

            <div>
              <label htmlFor="reg-business" className="block text-xs font-semibold text-[#2D2D2D] mb-1">
                Nombre del local o taller
              </label>
              <input
                id="reg-business"
                type="text"
                value={regForm.businessName}
                onChange={(e) => setRegForm({ ...regForm, businessName: e.target.value })}
                placeholder="Mercería Trama"
                className="w-full min-h-[42px] px-3.5 rounded-xl border border-[#DFD8D1] text-sm focus:outline-none focus:border-[#B5726A]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="reg-email" className="block text-xs font-semibold text-[#2D2D2D] mb-1">
                  Email *
                </label>
                <input
                  id="reg-email"
                  type="email"
                  value={regForm.email}
                  onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                  placeholder="hola@taller.com"
                  className="w-full min-h-[42px] px-3 rounded-xl border border-[#DFD8D1] text-sm focus:outline-none focus:border-[#B5726A]"
                />
              </div>
              <div>
                <label htmlFor="reg-cuit" className="block text-xs font-semibold text-[#2D2D2D] mb-1">
                  CUIT / DNI *
                </label>
                <input
                  id="reg-cuit"
                  type="text"
                  value={regForm.dniOrCuit}
                  onChange={(e) => setRegForm({ ...regForm, dniOrCuit: e.target.value })}
                  placeholder="27-38123456-4"
                  className="w-full min-h-[42px] px-3 rounded-xl border border-[#DFD8D1] text-sm focus:outline-none focus:border-[#B5726A]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-address" className="block text-xs font-semibold text-[#2D2D2D] mb-1">
                Dirección de entrega
              </label>
              <input
                id="reg-address"
                type="text"
                value={regForm.shippingAddress}
                onChange={(e) => setRegForm({ ...regForm, shippingAddress: e.target.value })}
                placeholder="Av. Cazón 1420 o Retiro por Tigre"
                className="w-full min-h-[42px] px-3.5 rounded-xl border border-[#DFD8D1] text-sm focus:outline-none focus:border-[#B5726A]"
              />
            </div>

            <div>
              <label htmlFor="reg-pass" className="block text-xs font-semibold text-[#2D2D2D] mb-1">
                Contraseña unificada
              </label>
              <input
                id="reg-pass"
                type="password"
                value={regForm.password}
                onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                placeholder="Mínimo 6 caracteres"
                className="w-full min-h-[42px] px-3.5 rounded-xl border border-[#DFD8D1] text-sm focus:outline-none focus:border-[#B5726A]"
              />
            </div>

            <div className="flex items-center gap-2 text-[11px] text-[#757575]">
              <Check className="w-3.5 h-3.5 text-[#B5726A] shrink-0" />
              <span>Quedará sincronizada con Tiendanube automáticamente.</span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#2D2D2D] hover:bg-[#1F1F1F] disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>{isLoading ? 'Creando...' : 'Crear cuenta y vincular'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        )}

        {syncStepText && (
          <p className="mt-3 text-center text-xs font-medium text-[#B5726A]">{syncStepText}</p>
        )}

        <div className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-[#757575]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#B5726A]" aria-hidden="true" />
          <span>{API_CONFIG.storeWebsite} · Tigre, Buenos Aires</span>
        </div>
      </div>
    </div>
  );
};
