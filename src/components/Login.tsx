import { useState } from 'react';
import { Eye, EyeOff, Loader2, LogIn, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface LoginProps {
  onSuccess: () => void;
  onSwitchToRegister: () => void;
  onOpenLegal: () => void;
}

export function Login({ onSuccess, onSwitchToRegister, onOpenLegal }: LoginProps) {
  const { signInWithEmail, signInWithGoogle, resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (!emailValid) {
      setError('Ingrese un correo electrónico válido.');
      return;
    }
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    setLoading(true);
    try {
      await signInWithEmail(email, password, rememberMe);
      onSuccess();
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      console.error('Login error:', code || err);
      if (
        code === 'auth/operation-not-allowed' ||
        code === 'auth/configuration-not-found'
      ) {
        setError(
          'El inicio con correo y contraseña aún no está habilitado en Firebase Console (Authentication → Sign-in method → Email/Password). Use Google mientras tanto.'
        );
      } else if (
        code === 'auth/invalid-credential' ||
        code === 'auth/user-not-found' ||
        code === 'auth/wrong-password'
      ) {
        setError('Correo o contraseña incorrectos.');
      } else if (code === 'auth/invalid-email') {
        setError('El formato del correo electrónico no es válido.');
      } else if (code === 'auth/network-request-failed') {
        setError('No se pudo conectar con Firebase Auth. Revisa tu conexión e intenta nuevamente.');
      } else if (code === 'auth/too-many-requests') {
        setError('Demasiados intentos seguidos. Espera un minuto y vuelve a intentar.');
      } else if (code === 'auth/unauthorized-domain') {
        setError('Este dominio aún no está autorizado en Firebase Authentication (Settings → Authorized domains).');
      } else if (
        code.includes('api-key-not-valid') ||
        code.includes('api-key-not-found')
      ) {
        setError(
          'La clave API de Firebase del proyecto está deshabilitada o no existe en Google Cloud Console (API Key not found).'
        );
      } else {
        setError(
          `No se pudo iniciar sesión${code ? ` (${code})` : ''}. Verifique sus datos e intente nuevamente.`
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setInfo('');
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
      onSuccess();
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      console.error('Google login error:', code || err);
      if (code === 'auth/popup-blocked') {
        setError('El navegador bloqueó la ventana de Google. Permite ventanas emergentes e intenta de nuevo.');
      } else if (code === 'auth/unauthorized-domain') {
        setError('Este dominio no está autorizado en Firebase Authentication para iniciar con Google.');
      } else if (code === 'auth/operation-not-allowed') {
        setError('El proveedor Google no está habilitado en Firebase Authentication.');
      } else if (
        code.includes('api-key-not-valid') ||
        code.includes('api-key-not-found')
      ) {
        setError(
          'La clave API de Firebase del proyecto está deshabilitada o no existe en Google Cloud Console (API Key not found).'
        );
      } else if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
        setError(`No se pudo completar el inicio con Google${code ? ` (${code})` : ''}.`);
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setError('');
    setInfo('');
    if (!emailValid) {
      setError('Escriba su correo arriba y luego pulse «¿Olvidaste tu contraseña?».');
      return;
    }
    try {
      await resetPassword(email);
      setInfo('Se envió un enlace de recuperación a su correo electrónico.');
    } catch {
      setError('No se pudo enviar el enlace de recuperación. Verifique el correo.');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-8 sm:py-12">
      <div className="glass-card overflow-hidden">
        <div className="px-6 py-5 bg-[#2E7D32]/85 text-[#FFF9E6] border-b border-white/25">
          <p className="text-xs font-semibold text-[#FFD84D] tracking-wide uppercase">
            Ifá Reo Adashe
          </p>
          <h1 className="font-serif text-2xl font-semibold mt-1">Iniciar sesión</h1>
          <p className="text-xs text-[#FFF9E6]/85 mt-1">
            Acceda a su perfil, biblioteca de libros y tratados, comunidad y membresía.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <label className="block">
            <span className="block text-xs font-semibold text-ink mb-1.5">Correo electrónico</span>
            <div className="relative">
              <Mail
                className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="correo@ejemplo.com"
                autoComplete="email"
                required
                className="w-full min-h-[44px] pl-10 pr-3 rounded-2xl border border-line bg-surface text-sm text-ink placeholder:text-muted/65 focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
              />
            </div>
          </label>

          <label className="block">
            <span className="block text-xs font-semibold text-ink mb-1.5">Contraseña</span>
            <div className="relative">
              <Lock
                className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                required
                className="w-full min-h-[44px] pl-10 pr-11 rounded-2xl border border-line bg-surface text-sm text-ink placeholder:text-muted/65 focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] rounded-xl inline-flex items-center justify-center text-muted hover:text-ink cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </label>

          <div className="flex items-center justify-between gap-2 text-xs">
            <label className="inline-flex items-center gap-2 text-ink cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-line accent-[#2E7D32]"
              />
              <span>Recordarme</span>
            </label>
            <button
              type="button"
              onClick={handleForgotPassword}
              className="text-[#1A6F5D] dark:text-[#FFD84D] font-medium hover:underline cursor-pointer"
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          {error ? (
            <p className="text-xs text-red-700 dark:text-red-300 bg-red-500/10 border border-red-500/25 rounded-xl px-3 py-2">
              {error}
            </p>
          ) : null}

          {info ? (
            <p className="text-xs text-[#2E7D32] dark:text-[#49D17A] bg-[#49D17A]/15 border border-[#2E7D32]/25 rounded-xl px-3 py-2">
              {info}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full min-h-[46px] rounded-2xl bg-[#FFD84D] hover:bg-[#FFE600] disabled:opacity-60 text-[#2B4D27] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
            <span>{loading ? 'Ingresando…' : 'Iniciar sesión'}</span>
          </button>

          <div className="relative py-1 flex items-center justify-center">
            <div className="w-full border-t border-line" />
            <span className="absolute px-3 text-[11px] text-muted bg-[#FFF9E6] dark:bg-[#122E1E] rounded-full">
              o continúa con
            </span>
          </div>

          <button
            type="button"
            disabled={loading || googleLoading}
            onClick={handleGoogle}
            className="w-full min-h-[46px] rounded-2xl border border-line bg-surface hover:bg-recessed/70 text-ink text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {googleLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            <span>Continuar con Google</span>
          </button>

          <p className="text-center text-xs text-muted pt-1">
            ¿No tienes cuenta?{' '}
            <button
              type="button"
              onClick={onSwitchToRegister}
              className="font-semibold text-[#1A6F5D] dark:text-[#FFD84D] hover:underline cursor-pointer"
            >
              Crear cuenta
            </button>
          </p>

          <p className="text-center text-[11px] text-muted/85">
            Al ingresar aceptas los{' '}
            <button
              type="button"
              onClick={onOpenLegal}
              className="underline hover:text-ink cursor-pointer"
            >
              Términos y Política de Privacidad (2026)
            </button>
            .
          </p>
        </form>
      </div>
    </div>
  );
}
