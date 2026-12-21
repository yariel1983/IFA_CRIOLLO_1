import { BookOpen, Lock, LogIn, ScrollText, UserPlus, Users } from 'lucide-react';
import { LegBits, NotationMode } from '../types';
import { OduMark } from './OduMark';

interface LandingBannerProps {
  notation: NotationMode;
  onRegister: () => void;
  onLogin: () => void;
  onOpenLegal: () => void;
}

const EJIOGBE_BITS: LegBits = [1, 1, 1, 1];

export function LandingBanner({
  notation,
  onRegister,
  onLogin,
  onOpenLegal,
}: LandingBannerProps) {
  return (
    <section
      aria-label="Acceso privado y registro en Ifá Reo Adashe"
      className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16"
    >
      <div className="glass-card overflow-hidden p-6 sm:p-10 relative">
        <div
          aria-hidden="true"
          className="absolute -right-14 -top-14 w-64 h-64 rounded-full bg-[#FFD84D]/24 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -left-14 -bottom-16 w-64 h-64 rounded-full bg-[#49D17A]/18 blur-3xl pointer-events-none"
        />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#1A6F5D] dark:text-[#FFD84D]">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Acceso exclusivo para miembros registrados</span>
            </p>
            <h1 className="font-serif text-[32px] sm:text-[42px] font-semibold text-ink leading-[1.08] tracking-tight text-balance">
              Bienvenido a Ifá Reo Adashe
            </h1>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Para consultar el ékuele interactivo, los 256 Odus, patakís, biblioteca de tratados y
              la comunidad de Babalawos, regístrate gratis o inicia sesión con tu cuenta.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onRegister}
                className="min-h-[46px] px-6 rounded-2xl bg-[#FFD84D] hover:bg-[#FFE600] text-[#2B4D27] text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <UserPlus className="w-4 h-4" aria-hidden="true" />
                <span>Registrarse gratis</span>
              </button>

              <button
                type="button"
                onClick={onLogin}
                className="min-h-[46px] px-5 rounded-2xl bg-[#2E7D32] hover:bg-[#1A6F5D] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>Iniciar sesión</span>
              </button>
            </div>

            <div className="pt-3 border-t border-line/70 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink/85">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#2E7D32] dark:text-[#FFD84D]" aria-hidden="true" />
                <span>Ékuele y 256 Odus</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ScrollText className="w-3.5 h-3.5 text-[#2E7D32] dark:text-[#FFD84D]" aria-hidden="true" />
                <span>Patakís y tratados</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#2E7D32] dark:text-[#FFD84D]" aria-hidden="true" />
                <span>Comunidad y directorio</span>
              </span>
            </div>

            <p className="text-[11px] text-muted">
              Al registrarte aceptas nuestros{' '}
              <button
                type="button"
                onClick={onOpenLegal}
                className="underline font-medium hover:text-ink cursor-pointer"
              >
                Términos, Política de Privacidad y DMCA (2026)
              </button>
              .
            </p>
          </div>

          {/* Sello simbólico de Baba Ejiogbe */}
          <div className="shrink-0 self-start md:self-center rounded-[24px] border border-[#2E7D32]/25 dark:border-[#FFD84D]/35 bg-[#FFF9E6]/80 dark:bg-[#102A1B]/82 backdrop-blur-md px-7 py-6 flex md:flex-col items-center gap-5 md:gap-3 shadow-sm">
            <OduMark
              rightBits={EJIOGBE_BITS}
              leftBits={EJIOGBE_BITS}
              notation={notation}
              size="lg"
            />
            <div className="text-left md:text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#1A6F5D] dark:text-[#FFD84D]">
                Signo principal
              </p>
              <p className="font-serif text-xl font-semibold text-ink leading-tight mt-0.5">
                Baba Ejiogbe
              </p>
              <p className="font-mono text-[11px] text-muted mt-0.5">I I · 8 abiertas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
