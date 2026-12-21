import { useMemo, useState } from 'react';
import { Eye, EyeOff, Loader2, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

interface RegisterProps {
  onSuccess: () => void;
  onSwitchToLogin: () => void;
  onOpenLegal: () => void;
}

function getPasswordStrength(pw: string): { label: string; score: number; color: string } {
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/\d/.test(pw)) score += 1;
  if (/[^a-zA-Z0-9]/.test(pw)) score += 1;
  if (score <= 1) return { label: 'Débil', score: 1, color: 'bg-red-500' };
  if (score === 2) return { label: 'Media', score: 2, color: 'bg-amber-500' };
  return { label: 'Fuerte', score: 3, color: 'bg-[#2E7D32]' };
}

export function Register({ onSuccess, onSwitchToLogin, onOpenLegal }: RegisterProps) {
  const { registerWithEmail, signInWithGoogle } = useAuth();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<Exclude<UserRole, 'admin'>>('estudiante');
  const [ifaName, setIfaName] = useState('');
  const [ifaSign, setIfaSign] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');

  const strength = useMemo(() => getPasswordStrength(password), [password]);
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (displayName.trim().length < 2) {
      setError('Ingrese su nombre completo o alias (mínimo 2 caracteres).');
      return;
    }
    if (!emailValid) {
      setError('Ingrese un correo electrónico válido.');
      return;
    }
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    if (!termsAccepted) {
      setError('Debe aceptar los Términos y la Política de Privacidad para registrarse.');
      return;
    }

    setLoading(true);
    try {
      await registerWithEmail({
        displayName,
        email,
        password,
        role,
        ifaName,
        ifaSign,
        termsAccepted,
      });
      onSuccess();
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      console.error('Register error:', code || err);
      if (
        code === 'auth/operation-not-allowed' ||
        code === 'auth/configuration-not-found'
      ) {
        setError(
          'El registro con correo y contraseña aún no está activado en Firebase Console (Authentication → Sign-in method → Email/Password). Mientras tanto, usa «Registrarse con Google» abajo.'
        );
      } else if (code === 'auth/email-already-in-use') {
        setError('Este correo ya tiene una cuenta registrada. Intenta iniciar sesión.');
      } else if (code === 'auth/invalid-email') {
        setError('El formato del correo electrónico no es válido.');
      } else if (code === 'auth/weak-password') {
        setError('La contraseña es muy débil. Usa al menos 8 caracteres con letras y números.');
      } else if (code === 'auth/network-request-failed') {
        setError('No se pudo conectar con Firebase Auth. Revisa tu conexión e intenta nuevamente.');
      } else if (code === 'auth/too-many-requests') {
        setError('Demasiados intentos seguidos. Espera un minuto y vuelve a intentar.');
      } else if (code === 'auth/unauthorized-domain') {
        setError(
          'Este dominio aún no está autorizado en Firebase Authentication (Settings → Authorized domains).'
        );
      } else if (
        code.includes('api-key-not-valid') ||
        code.includes('api-key-not-found')
      ) {
        setError(
          'La clave API de Firebase del proyecto está deshabilitada o no existe en Google Cloud Console (API Key not found). Revisa Credentials / Project Settings en Firebase.'
        );
      } else {
        setError(
          `No se pudo crear la cuenta${code ? ` (${code})` : ''}. Intenta usar «Registrarse con Google».`
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
      onSuccess();
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      console.error('Google register error:', code || err);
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
        setError(`No se pudo completar el registro con Google${code ? ` (${code})` : ''}.`);
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-8 sm:py-10">
      <div className="glass-card overflow-hidden">
        <div className="px-6 py-5 bg-[#2E7D32]/85 text-[#FFF9E6] border-b border-white/25">
          <p className="text-xs font-semibold text-[#FFD84D] tracking-wide uppercase">
            Ifá Reo Adashe
          </p>
          <h1 className="font-serif text-2xl font-semibold mt-1">
            Crear cuenta en Ifá Reo Adashe
          </h1>
          <p className="text-xs text-[#FFF9E6]/85 mt-1">
            Regístrese para guardar su signo de Ifá, subir materiales y participar en la comunidad.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <label className="block">
            <span className="block text-xs font-semibold text-ink mb-1">Nombre completo o alias</span>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Ej. Roberto Morales"
              maxLength={100}
              required
              className="w-full min-h-[44px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
            />
          </label>

          <label className="block">
            <span className="block text-xs font-semibold text-ink mb-1">Correo electrónico</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="correo@ejemplo.com"
              autoComplete="email"
              maxLength={160}
              required
              className="w-full min-h-[44px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="block text-xs font-semibold text-ink mb-1">Contraseña</span>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mín. 6 caracteres"
                  autoComplete="new-password"
                  required
                  className="w-full min-h-[44px] pl-3.5 pr-10 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  className="absolute right-1 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] inline-flex items-center justify-center text-muted hover:text-ink cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {password ? (
                <div className="mt-1.5 space-y-1">
                  <div className="grid grid-cols-3 gap-1">
                    {[1, 2, 3].map((lvl) => (
                      <span
                        key={lvl}
                        className={`h-1.5 rounded-full ${
                          strength.score >= lvl ? strength.color : 'bg-line'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-muted">Fortaleza: {strength.label}</p>
                </div>
              ) : null}
            </label>

            <label className="block">
              <span className="block text-xs font-semibold text-ink mb-1">Confirmar contraseña</span>
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repita la contraseña"
                autoComplete="new-password"
                required
                className="w-full min-h-[44px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="block">
              <span className="block text-xs font-semibold text-ink mb-1">Nivel / Rol</span>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as Exclude<UserRole, 'admin'>)}
                className="w-full min-h-[42px] px-3 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
              >
                <option value="estudiante">Estudiante</option>
                <option value="awo">Awo / Babalawo</option>
                <option value="consultor">Consultor</option>
                <option value="general">General</option>
              </select>
            </label>

            <label className="block">
              <span className="block text-xs font-semibold text-ink mb-1">Nombre de Ifá</span>
              <input
                type="text"
                value={ifaName}
                onChange={(e) => setIfaName(e.target.value)}
                placeholder="Opcional"
                maxLength={100}
                className="w-full min-h-[42px] px-3 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
              />
            </label>

            <label className="block">
              <span className="block text-xs font-semibold text-ink mb-1">Signo de Ifá</span>
              <input
                type="text"
                value={ifaSign}
                onChange={(e) => setIfaSign(e.target.value)}
                placeholder="Ej. Baba Ejiogbe"
                maxLength={80}
                className="w-full min-h-[42px] px-3 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
              />
            </label>
          </div>

          <label className="flex items-start gap-2.5 text-xs text-ink cursor-pointer">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="mt-0.5 rounded border-line accent-[#2E7D32]"
            />
            <span>
              Acepto los{' '}
              <button
                type="button"
                onClick={onOpenLegal}
                className="font-semibold underline text-[#1A6F5D] dark:text-[#FFD84D] cursor-pointer"
              >
                Términos y Condiciones, Política de Privacidad y Ventas Finales (2026)
              </button>{' '}
              de Ifá Reo Adashe.
            </span>
          </label>

          {error ? (
            <p className="text-xs text-red-700 dark:text-red-300 bg-red-500/10 border border-red-500/25 rounded-xl px-3 py-2">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full min-h-[46px] rounded-2xl bg-[#FFD84D] hover:bg-[#FFE600] disabled:opacity-60 text-[#2B4D27] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
            <span>{loading ? 'Creando cuenta…' : 'Crear cuenta'}</span>
          </button>

          <button
            type="button"
            disabled={loading || googleLoading}
            onClick={handleGoogle}
            className="w-full min-h-[44px] rounded-2xl border border-line bg-surface hover:bg-recessed/70 text-ink text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {googleLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            <span>Registrarse con Google</span>
          </button>

          <p className="text-center text-xs text-muted">
            ¿Ya tienes cuenta?{' '}
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="font-semibold text-[#1A6F5D] dark:text-[#FFD84D] hover:underline cursor-pointer"
            >
              Iniciar sesión
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
