import { Crown, Megaphone, X } from 'lucide-react';
import { useState } from 'react';
import appConfig from '../config/appConfig.json';
import { useAuth } from '../context/AuthContext';
import { isOwnerDevPreview } from '../lib/preview';

export type AdBannerPlacement = 'bottom-reader' | 'directory' | 'catalog' | 'patakis';

interface AdBannerProps {
  placement?: AdBannerPlacement;
  variant?: 'light' | 'estera';
  onUpgrade: () => void;
}

const PLACEMENT_COPY: Record<AdBannerPlacement, string> = {
  'bottom-reader': 'Banner adaptativo · Lector de Odu (Nivel Estándar)',
  directory: 'Banner adaptativo · Directorio y Comunidad (Nivel Estándar)',
  catalog: 'Banner adaptativo · Catálogo de 256 Odus (Nivel Estándar)',
  patakis: 'Banner adaptativo · Buscador de Patakís (Nivel Estándar)',
};

export function AdBanner({
  placement = 'catalog',
  variant = 'light',
  onUpgrade,
}: AdBannerProps) {
  const { hasProAccess, isAdmin } = useAuth();
  const [dismissed, setDismissed] = useState(false);

  // Nunca mostrar publicidad a usuarios Pro, Vitalicia, Administradores,
  // en la vista previa privada del propietario (`ais-dev-*`), ni si la bandera está desactivada.
  if (
    !appConfig.admobBannersEnabled ||
    hasProAccess ||
    isAdmin ||
    isOwnerDevPreview() ||
    dismissed
  ) {
    return null;
  }

  const isEstera = variant === 'estera';

  return (
    <aside
      role="complementary"
      aria-label="Espacio publicitario"
      data-admob-enabled={String(appConfig.admobBannersEnabled)}
      data-admob-env={appConfig.admobEnvironment}
      data-admob-unit={appConfig.admobTestBannerUnitId}
      className={
        isEstera
          ? 'mt-10 rounded-2xl border border-[#D4A94E]/40 bg-[#133522]/85 backdrop-blur-md px-4 py-3.5 text-[#EFE6CF] shadow-[0_8px_28px_rgba(0,0,0,0.22)]'
          : 'max-w-6xl mx-auto px-4 sm:px-6 pb-8 pt-2'
      }
    >
      <div
        className={
          isEstera
            ? 'flex flex-col sm:flex-row sm:items-center justify-between gap-3'
            : 'glass-card rounded-[20px] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[#2E7D32]/25'
        }
      >
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl shrink-0 inline-flex items-center justify-center ${
              isEstera
                ? 'bg-[#FFD84D]/20 text-[#FFD84D] border border-[#FFD84D]/35'
                : 'bg-[#2E7D32]/12 text-[#2E7D32] dark:bg-[#FFD84D]/20 dark:text-[#FFD84D] border border-[#2E7D32]/20'
            }`}
          >
            <Megaphone className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p
              className={`text-[11px] font-semibold uppercase tracking-wide ${
                isEstera ? 'text-[#FFD84D]' : 'text-[#1A6F5D] dark:text-[#FFD84D]'
              }`}
            >
              Publicidad · Google AdMob ({appConfig.admobEnvironment === 'test' ? 'modo prueba' : 'activo'})
            </p>
            <p
              className={`text-xs leading-snug truncate ${
                isEstera ? 'text-[#EFE6CF]/88' : 'text-muted'
              }`}
            >
              {PLACEMENT_COPY[placement]} — Disfrute Ifá Reo Adashe sin anuncios con Estudio Pro o Vitalicia.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onUpgrade}
            className="min-h-[36px] px-3.5 rounded-xl bg-[#FFD84D] hover:bg-[#FFE600] text-[#2B4D27] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
          >
            <Crown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Quitar anuncios (Pro)</span>
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Ocultar aviso publicitario temporalmente"
            className={`min-h-[36px] min-w-[36px] rounded-xl inline-flex items-center justify-center transition-colors cursor-pointer ${
              isEstera
                ? 'text-[#EFE6CF]/75 hover:bg-white/10 hover:text-white'
                : 'text-muted hover:bg-recessed hover:text-ink'
            }`}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
