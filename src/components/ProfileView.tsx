import { useEffect, useState } from 'react';
import { Award, Check, Crown, LogOut, ShieldCheck, Star, User } from 'lucide-react';
import { getIfaRank, useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

interface ProfileViewProps {
  onOpenMemberships: () => void;
  onOpenAdmin: () => void;
  onOpenLegal: () => void;
  onLogoutDone: () => void;
}

export function ProfileView({
  onOpenMemberships,
  onOpenAdmin,
  onOpenLegal,
  onLogoutDone,
}: ProfileViewProps) {
  const { user, profile, isAdmin, logout, saveProfileChanges } = useAuth();
  const [displayName, setDisplayName] = useState(profile?.displayName ?? '');
  const [role, setRole] = useState<Exclude<UserRole, 'admin'>>(
    profile?.role && profile.role !== 'admin' ? profile.role : 'general'
  );
  const [ifaName, setIfaName] = useState(profile?.ifaName ?? '');
  const [ifaSign, setIfaSign] = useState(profile?.ifaSign ?? '');
  const [yearsInIfa, setYearsInIfa] = useState(profile?.yearsInIfa ?? 0);
  const [consultationPrice, setConsultationPrice] = useState(profile?.consultationPrice ?? 0);
  const [isInitiated, setIsInitiated] = useState(Boolean(profile?.isInitiated));
  const [photoUrl, setPhotoUrl] = useState(profile?.photoUrl ?? '');
  const [bio, setBio] = useState('');
  const [isPublic, setIsPublic] = useState(
    profile?.role === 'awo' || profile?.role === 'consultor'
  );
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!profile) return;
    setDisplayName(profile.displayName);
    setRole(profile.role === 'admin' ? 'awo' : profile.role);
    setIfaName(profile.ifaName);
    setIfaSign(profile.ifaSign);
    setYearsInIfa(profile.yearsInIfa);
    setConsultationPrice(profile.consultationPrice);
    setIsInitiated(profile.isInitiated);
    setPhotoUrl(profile.photoUrl);
  }, [profile]);

  if (!user || !profile) return null;

  const rank = getIfaRank(yearsInIfa);
  const tierLabel =
    profile.membershipTier === 'lifetime'
      ? 'Vitalicia · Awo Fundador'
      : profile.membershipTier === 'pro'
        ? 'Estudio Pro'
        : 'Estándar (Gratis)';

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaved(false);
    if (displayName.trim().length < 2) {
      setError('El nombre debe tener al menos 2 caracteres.');
      return;
    }
    if (photoUrl.trim() && !photoUrl.trim().startsWith('https://')) {
      setError('La URL de la foto debe comenzar con https://');
      return;
    }
    setSaving(true);
    try {
      await saveProfileChanges({
        displayName,
        role,
        ifaName,
        ifaSign,
        yearsInIfa,
        consultationPrice,
        isInitiated,
        photoUrl,
        bio,
        isPublic,
      });
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2200);
    } catch {
      setError('No se pudieron guardar los cambios en el perfil.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-16 space-y-6">
      {/* Bienvenida personalizada */}
      <div className="glass-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#FFD84D] bg-[#2E7D32] text-[#FFD84D] flex items-center justify-center shrink-0">
            {photoUrl && photoUrl.startsWith('https://') ? (
              <img
                src={photoUrl}
                alt={displayName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-8 h-8" aria-hidden="true" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#1A6F5D] dark:text-[#FFD84D]">
              Iború Iboya Ibosheshe · Bienvenido
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink truncate">
              {profile.displayName}
            </h1>
            <p className="text-xs text-muted mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{profile.ifaName || 'Sin nombre de Ifá'}</span>
              {profile.ifaSign ? <span>· Signo: {profile.ifaSign}</span> : null}
              <span className="inline-flex items-center gap-0.5 text-[#B8860B] dark:text-[#FFD84D]">
                {Array.from({ length: rank.stars }).map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-current" aria-hidden="true" />
                ))}
                <span className="ml-1 text-[11px] font-medium text-ink">{rank.label}</span>
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenMemberships}
            className="min-h-[40px] px-4 rounded-2xl bg-[#FFD84D] hover:bg-[#FFE600] text-[#2B4D27] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Crown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{tierLabel}</span>
          </button>

          {isAdmin ? (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="min-h-[40px] px-3.5 rounded-2xl bg-[#2E7D32] hover:bg-[#1A6F5D] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Moderación</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={async () => {
              await logout();
              onLogoutDone();
            }}
            className="min-h-[40px] px-3.5 rounded-2xl border border-line bg-surface hover:bg-recessed text-ink text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </div>

      {/* Formulario de perfil */}
      <form onSubmit={handleSave} className="glass-card p-6 space-y-5">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-[#2E7D32] dark:text-[#FFD84D]" aria-hidden="true" />
          <h2 className="font-serif text-xl font-medium text-ink">Datos de tu perfil de Ifá</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="block text-xs font-semibold text-ink mb-1">Nombre o alias</span>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              maxLength={100}
              required
              className="w-full min-h-[42px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
            />
          </label>

          <label className="block">
            <span className="block text-xs font-semibold text-ink mb-1">Rol en la plataforma</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as Exclude<UserRole, 'admin'>)}
              className="w-full min-h-[42px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
            >
              <option value="general">General / No Iniciado</option>
              <option value="estudiante">Estudiante</option>
              <option value="awo">Awo / Babalawo</option>
              <option value="consultor">Consultor</option>
            </select>
          </label>

          <label className="block">
            <span className="block text-xs font-semibold text-ink mb-1">Nombre de Ifá</span>
            <input
              type="text"
              value={ifaName}
              onChange={(e) => setIfaName(e.target.value)}
              placeholder="Ej. Awó Orunmila"
              maxLength={100}
              className="w-full min-h-[42px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
            />
          </label>

          <label className="block">
            <span className="block text-xs font-semibold text-ink mb-1">Signo de Ifá</span>
            <input
              type="text"
              value={ifaSign}
              onChange={(e) => setIfaSign(e.target.value)}
              placeholder="Ej. Ogbe Roso Untele"
              maxLength={80}
              className="w-full min-h-[42px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
            />
          </label>

          <label className="block">
            <span className="block text-xs font-semibold text-ink mb-1">Años de Ifá</span>
            <input
              type="number"
              min={0}
              max={100}
              value={yearsInIfa}
              onChange={(e) => setYearsInIfa(Number(e.target.value))}
              className="w-full min-h-[42px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
            />
          </label>

          <label className="block">
            <span className="block text-xs font-semibold text-ink mb-1">
              Precio de consulta USD (directorio)
            </span>
            <input
              type="number"
              min={0}
              max={5000}
              value={consultationPrice}
              onChange={(e) => setConsultationPrice(Number(e.target.value))}
              className="w-full min-h-[42px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
            />
          </label>
        </div>

        <label className="block">
          <span className="block text-xs font-semibold text-ink mb-1">
            URL de foto de perfil (opcional, debe empezar con https://)
          </span>
          <input
            type="url"
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
            placeholder="https://..."
            maxLength={500}
            className="w-full min-h-[42px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
          />
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-ink mb-1">
            Presentación para el directorio (opcional)
          </span>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={2}
            maxLength={360}
            placeholder="Especialidad, ciudad o rama tradicional..."
            className="w-full p-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
          />
        </label>

        <div className="flex flex-wrap gap-5 text-xs text-ink">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isInitiated}
              onChange={(e) => setIsInitiated(e.target.checked)}
              className="accent-[#2E7D32]"
            />
            <span>Soy iniciado / consagrado en Ifá</span>
          </label>

          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
              className="accent-[#2E7D32]"
            />
            <span>Mostrar en el directorio de Babalawos (sin correo privado)</span>
          </label>
        </div>

        {error ? <p className="text-xs text-red-700 dark:text-red-300">{error}</p> : null}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-line">
          <button
            type="button"
            onClick={onOpenLegal}
            className="text-xs text-muted hover:text-ink underline cursor-pointer"
          >
            Términos, Privacidad y DMCA (2026)
          </button>

          <div className="flex items-center gap-3">
            {saved ? (
              <span className="text-xs font-semibold text-[#2E7D32] dark:text-[#49D17A] inline-flex items-center gap-1">
                <Check className="w-4 h-4" aria-hidden="true" />
                Perfil actualizado
              </span>
            ) : null}
            <button
              type="submit"
              disabled={saving}
              className="min-h-[42px] px-5 rounded-2xl bg-[#2E7D32] hover:bg-[#1A6F5D] disabled:opacity-60 text-white text-sm font-semibold cursor-pointer"
            >
              {saving ? 'Guardando…' : 'Guardar perfil'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
