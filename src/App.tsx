import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Camera,
  Crown,
  FolderOpen,
  LayoutGrid,
  LogIn,
  LogOut,
  Moon,
  ScrollText,
  ShieldCheck,
  Sun,
  Upload,
  User,
  Users,
} from 'lucide-react';
import {
  ActiveTab,
  AppPreferences,
  LegBits,
  OduEntry,
  ReadingOrientation,
  ReadingRecord,
  ShellState,
  TreatiseDoc,
} from './types';
import { MEYIS } from './data/meyis';
import { getOduByBits, getOduById, randomLegBits } from './data/oduIndex';
import { TREATISE_DOCS } from './data/treatiseDocs';
import { playCastCascade, playShellClack, triggerHaptic } from './utils/sound';
import {
  loadCustomDocs,
  loadDocBookmarks,
  loadHistory,
  loadNotes,
  loadOduBookmarks,
  loadPreferences,
  saveCustomDocs,
  saveDocBookmarks,
  saveHistory,
  saveNotes,
  saveOduBookmarks,
  savePreferences,
} from './utils/storage';
import { useAuth } from './context/AuthContext';
import { EkueleWorkspace } from './components/EkueleWorkspace';
import { OduCatalog } from './components/OduCatalog';
import { PatakisSearchAndFilter } from './components/PatakisSearchAndFilter';
import { MaterialUploader } from './components/MaterialUploader';
import { CommunityHub } from './components/CommunityHub';
import { MembershipPlans } from './components/MembershipPlans';
import { TreatiseLibrary } from './components/TreatiseLibrary';
import { LibretaView } from './components/LibretaView';
import { OduReader } from './components/OduReader';
import { DocReader } from './components/DocReader';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { ProfileView } from './components/ProfileView';
import { AdminPanel } from './components/AdminPanel';
import { LegalTermsView } from './components/LegalTermsView';
import { BotanicalLensModal } from './components/BotanicalLensModal';
import { AdBanner } from './components/AdBanner';
import { GoogleDriveSync } from './components/GoogleDriveSync';

/** Icono compacto del ékuele: 2 columnas paralelas de 4 círculos unidas por un arco. */
function EkueleTabIcon({ active }: { active: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8 5.5 C8 2.8, 16 2.8, 16 5.5"
        stroke="currentColor"
        strokeWidth={active ? '1.8' : '1.5'}
        strokeLinecap="round"
      />
      {[7, 11.2, 15.4, 19.6].map((cy, idx) => (
        <g key={cy}>
          <circle
            cx="8"
            cy={cy}
            r="1.75"
            fill={active && idx % 2 === 0 ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={active ? '1.7' : '1.45'}
          />
          <circle
            cx="16"
            cy={cy}
            r="1.75"
            fill={active && idx % 2 === 1 ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={active ? '1.7' : '1.45'}
          />
        </g>
      ))}
    </svg>
  );
}

export default function App() {
  const { user, profile, isAdmin, logout } = useAuth();
  const [prefs, setPrefs] = useState<AppPreferences>(() => loadPreferences());
  const [activeTab, setActiveTab] = useState<ActiveTab>('ekuele');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [showLensModal, setShowLensModal] = useState(false);

  // Inicia en Ogbe Roso (0-4) o signo seleccionado
  const [rightBits, setRightBits] = useState<LegBits>([1, 1, 1, 1]);
  const [leftBits, setLeftBits] = useState<LegBits>([1, 1, 0, 0]);
  const [castKey, setCastKey] = useState(0);
  const [isCasting, setIsCasting] = useState(false);

  const [activeOduId, setActiveOduId] = useState<string | null>(null);
  const [activeDocId, setActiveDocId] = useState<string | null>(null);

  const [oduBookmarks, setOduBookmarks] = useState<string[]>(() => loadOduBookmarks());
  const [docBookmarks, setDocBookmarks] = useState<string[]>(() => loadDocBookmarks());
  const [history, setHistory] = useState<ReadingRecord[]>(() => loadHistory());
  const [notes, setNotes] = useState<Record<string, string>>(() => loadNotes());
  const [customDocs, setCustomDocs] = useState<TreatiseDoc[]>(() => loadCustomDocs());

  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const castTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', prefs.theme === 'dark');
    savePreferences(prefs);
  }, [prefs]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (castTimerRef.current) window.clearTimeout(castTimerRef.current);
    };
  }, []);

  const updatePrefs = useCallback((patch: Partial<AppPreferences>) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  }, []);

  const toggleTheme = useCallback(() => {
    setPrefs((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const currentOdu = useMemo(
    () => getOduByBits(rightBits, leftBits),
    [rightBits, leftBits]
  );

  const allDocs = useMemo(() => [...customDocs, ...TREATISE_DOCS], [customDocs]);

  const activeOdu = useMemo(
    () => (activeOduId ? getOduById(activeOduId) ?? null : null),
    [activeOduId]
  );

  const activeDoc = useMemo(
    () => (activeDocId ? allDocs.find((d) => d.id === activeDocId) ?? null : null),
    [activeDocId, allDocs]
  );

  const handleToggleShell = useCallback(
    (leg: 'right' | 'left', row: number) => {
      if (leg === 'right') {
        setRightBits((prev) => {
          const next = [...prev] as LegBits;
          next[row] = prev[row] === 1 ? 0 : 1;
          if (prefs.soundEnabled) playShellClack(next[row] === 1);
          return next;
        });
      } else {
        setLeftBits((prev) => {
          const next = [...prev] as LegBits;
          next[row] = prev[row] === 1 ? 0 : 1;
          if (prefs.soundEnabled) playShellClack(next[row] === 1);
          return next;
        });
      }
      triggerHaptic(10);
      if (castTimerRef.current) window.clearTimeout(castTimerRef.current);
      setIsCasting(false);
    },
    [prefs.soundEnabled]
  );

  const handleSetLegMeyi = useCallback(
    (leg: 'right' | 'left', meyiIndex: number) => {
      const meyi = MEYIS[meyiIndex];
      if (!meyi) return;
      if (castTimerRef.current) window.clearTimeout(castTimerRef.current);
      setIsCasting(false);
      if (leg === 'right') setRightBits([...meyi.bits] as LegBits);
      else setLeftBits([...meyi.bits] as LegBits);
      if (prefs.soundEnabled) playShellClack(true, 0, 0.7);
      triggerHaptic(10);
    },
    [prefs.soundEnabled]
  );

  const handleCastRandom = useCallback(() => {
    const nextRight = randomLegBits();
    const nextLeft = randomLegBits();
    setActiveOduId(null);
    setActiveDocId(null);
    setActiveTab('ekuele');
    setRightBits(nextRight);
    setLeftBits(nextLeft);
    setCastKey((k) => k + 1);
    setIsCasting(true);
    if (prefs.soundEnabled) {
      playCastCascade([...nextRight, ...nextLeft].map((b) => b === 1));
    }
    triggerHaptic([12, 24, 14]);
    if (castTimerRef.current) window.clearTimeout(castTimerRef.current);
    castTimerRef.current = window.setTimeout(() => setIsCasting(false), 620);
  }, [prefs.soundEnabled]);

  const handleCastSelected = useCallback(() => {
    const targetOduId = currentOdu.id;
    setActiveDocId(null);
    setActiveTab('ekuele');
    setCastKey((k) => k + 1);
    setIsCasting(true);
    if (prefs.soundEnabled) {
      playCastCascade([...rightBits, ...leftBits].map((b) => b === 1));
    }
    triggerHaptic([12, 24, 14]);
    if (castTimerRef.current) window.clearTimeout(castTimerRef.current);
    castTimerRef.current = window.setTimeout(() => {
      setIsCasting(false);
      setActiveOduId(targetOduId);
    }, 520);
  }, [currentOdu.id, rightBits, leftBits, prefs.soundEnabled]);

  const handleSwapLegs = useCallback(() => {
    if (castTimerRef.current) window.clearTimeout(castTimerRef.current);
    setIsCasting(false);
    setRightBits(leftBits);
    setLeftBits(rightBits);
    if (prefs.soundEnabled) playShellClack(true, 0, 0.75);
    triggerHaptic(10);
  }, [leftBits, rightBits, prefs.soundEnabled]);

  const handleFlipAll = useCallback(() => {
    if (castTimerRef.current) window.clearTimeout(castTimerRef.current);
    setIsCasting(false);
    const flip = (b: LegBits): LegBits => b.map((s) => (s === 1 ? 0 : 1) as ShellState) as LegBits;
    setRightBits((prev) => flip(prev));
    setLeftBits((prev) => flip(prev));
    if (prefs.soundEnabled) playShellClack(false, 0, 0.8);
    triggerHaptic(12);
  }, [prefs.soundEnabled]);

  const handleResetEyiogbe = useCallback(() => {
    if (castTimerRef.current) window.clearTimeout(castTimerRef.current);
    setIsCasting(false);
    setRightBits([1, 1, 1, 1]);
    setLeftBits([1, 1, 1, 1]);
    if (prefs.soundEnabled) playShellClack(true, 0, 0.7);
    triggerHaptic(10);
  }, [prefs.soundEnabled]);

  const handleLoadOduInEkuele = useCallback(
    (odu: OduEntry) => {
      setRightBits([...odu.rightBits] as LegBits);
      setLeftBits([...odu.leftBits] as LegBits);
      setActiveOduId(null);
      setActiveDocId(null);
      setActiveTab('ekuele');
      if (prefs.soundEnabled) playShellClack(true, 0, 0.7);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(`${odu.name} cargado en el ékuele`);
    },
    [prefs.soundEnabled, showToast]
  );

  const handleToggleOduBookmark = useCallback(
    (oduId: string) => {
      setOduBookmarks((prev) => {
        const exists = prev.includes(oduId);
        const next = exists ? prev.filter((id) => id !== oduId) : [oduId, ...prev];
        saveOduBookmarks(next);
        showToast(exists ? 'Quitado de guardados' : 'Guardado en Mi Libreta');
        return next;
      });
    },
    [showToast]
  );

  const handleToggleDocBookmark = useCallback(
    (docId: string) => {
      setDocBookmarks((prev) => {
        const exists = prev.includes(docId);
        const next = exists ? prev.filter((id) => id !== docId) : [docId, ...prev];
        saveDocBookmarks(next);
        showToast(exists ? 'Quitado de guardados' : 'Tratado guardado');
        return next;
      });
    },
    [showToast]
  );

  const handleSaveReading = useCallback(
    (oduId: string, orientation: ReadingOrientation, note: string) => {
      const record: ReadingRecord = {
        id: `tirada-${Date.now()}`,
        oduId,
        timestamp: new Date().toISOString(),
        orientation,
        note,
      };
      setHistory((prev) => {
        const next = [record, ...prev].slice(0, 120);
        saveHistory(next);
        return next;
      });
      showToast('Tirada registrada en Mi Libreta');
    },
    [showToast]
  );

  const handleDeleteHistory = useCallback(
    (recordId: string) => {
      setHistory((prev) => {
        const next = prev.filter((r) => r.id !== recordId);
        saveHistory(next);
        return next;
      });
      showToast('Registro eliminado');
    },
    [showToast]
  );

  const handleSaveNote = useCallback((oduId: string, text: string) => {
    setNotes((prev) => {
      const next = { ...prev };
      if (text.trim().length === 0) delete next[oduId];
      else next[oduId] = text;
      saveNotes(next);
      return next;
    });
  }, []);

  const handleAddCustomDoc = useCallback(
    (doc: TreatiseDoc) => {
      setCustomDocs((prev) => {
        const next = [doc, ...prev];
        saveCustomDocs(next);
        return next;
      });
      showToast('Documento guardado en este dispositivo');
    },
    [showToast]
  );

  const handleDeleteCustomDoc = useCallback(
    (docId: string) => {
      setCustomDocs((prev) => {
        const next = prev.filter((d) => d.id !== docId);
        saveCustomDocs(next);
        return next;
      });
      setDocBookmarks((prev) => {
        const next = prev.filter((id) => id !== docId);
        saveDocBookmarks(next);
        return next;
      });
      setActiveDocId(null);
      showToast('Documento eliminado');
    },
    [showToast]
  );

  const switchTab = (tab: ActiveTab) => {
    setActiveOduId(null);
    setActiveDocId(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const openLogin = () => {
    setAuthMode('login');
    switchTab('perfil');
  };

  // Vista de lector completo de Odu
  if (activeOdu) {
    return (
      <>
        <OduReader
          odu={activeOdu}
          notation={prefs.notation}
          showMarks={prefs.showShellMarks}
          soundEnabled={prefs.soundEnabled}
          fontScale={prefs.fontScale}
          isBookmarked={oduBookmarks.includes(activeOdu.id)}
          note={notes[activeOdu.id] ?? ''}
          onBack={() => {
            setActiveOduId(null);
            setActiveTab('ekuele');
          }}
          onToggleBookmark={() => handleToggleOduBookmark(activeOdu.id)}
          onChangeFontScale={(fontScale) => updatePrefs({ fontScale })}
          onSaveNote={(text) => handleSaveNote(activeOdu.id, text)}
          onOpenOdu={(id) => setActiveOduId(id)}
          onSelectFromMiniEkuele={(odu) => {
            setRightBits([...odu.rightBits] as LegBits);
            setLeftBits([...odu.leftBits] as LegBits);
            setActiveOduId(odu.id);
          }}
          onLoadInEkuele={handleLoadOduInEkuele}
          onOpenMemberships={() => switchTab('membresias')}
          onRequireLogin={openLogin}
        />
        {toast ? (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-[#2E7D32] text-[#FFD84D] text-xs font-semibold shadow-lg whitespace-nowrap"
          >
            {toast}
          </div>
        ) : null}
      </>
    );
  }

  // Vista de lector completo de Tratado / documento
  if (activeDoc) {
    return (
      <>
        <DocReader
          doc={activeDoc}
          notation={prefs.notation}
          fontScale={prefs.fontScale}
          isBookmarked={docBookmarks.includes(activeDoc.id)}
          onBack={() => {
            setActiveDocId(null);
            setActiveTab('ekuele');
          }}
          onToggleBookmark={() => handleToggleDocBookmark(activeDoc.id)}
          onChangeFontScale={(fontScale) => updatePrefs({ fontScale })}
          onDeleteCustomDoc={activeDoc.isCustom ? handleDeleteCustomDoc : undefined}
          onOpenOdu={(id) => {
            setActiveDocId(null);
            setActiveOduId(id);
          }}
        />
        {toast ? (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-[#2E7D32] text-[#FFD84D] text-xs font-semibold shadow-lg whitespace-nowrap"
          >
            {toast}
          </div>
        ) : null}
      </>
    );
  }

  const desktopNav: { id: ActiveTab; label: string }[] = [
    { id: 'ekuele', label: 'Ékuele' },
    { id: 'odus', label: '256 Odus' },
    { id: 'patakis', label: 'Patakís' },
    { id: 'materiales', label: 'Biblioteca' },
    { id: 'drive', label: 'Drive' },
    { id: 'comunidad', label: 'Comunidad' },
    { id: 'membresias', label: 'Membresías' },
  ];

  const mobileNav: { id: ActiveTab; label: string }[] = [
    { id: 'ekuele', label: 'Ékuele' },
    { id: 'odus', label: 'Odus' },
    { id: 'patakis', label: 'Patakís' },
    { id: 'materiales', label: 'Libros' },
    { id: 'perfil', label: user ? 'Perfil' : 'Entrar' },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-canvas ifa-app-bg text-ink">
      {/* Menú superior fijo verde translúcido glassmorphism (sticky top-0 z-50) */}
      <header className="sticky top-0 z-50 glass-nav text-[#FFF9E6]">
        <div className="max-w-6xl mx-auto h-14 px-3 sm:px-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => switchTab('ekuele')}
            className="font-serif text-[18px] sm:text-[21px] font-semibold tracking-tight text-[#FFD84D] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ifá Reo Adashe
          </button>

          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-5 text-[13px]"
          >
            {desktopNav.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`py-1 font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                    active
                      ? 'text-[#FFD84D] border-[#FFD84D]'
                      : 'text-[#FFF9E6]/90 border-transparent hover:text-[#FFD84D]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowLensModal(true)}
              title="Cámara botánica y Google Lens"
              aria-label="Cámara botánica y Google Lens"
              className="min-h-[36px] min-w-[36px] rounded-xl bg-white/12 hover:bg-white/22 text-[#FFD84D] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={prefs.theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              className="min-h-[36px] min-w-[36px] rounded-xl bg-white/12 hover:bg-white/22 text-[#FFF9E6] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              {prefs.theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            {user ? (
              <>
                <button
                  type="button"
                  onClick={() => switchTab('perfil')}
                  className="hidden sm:inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold text-[#FFF9E6] cursor-pointer"
                >
                  <User className="w-3.5 h-3.5 text-[#FFD84D]" />
                  <span className="max-w-[110px] truncate">
                    {profile?.displayName || 'Perfil'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await logout();
                    showToast('Sesión cerrada');
                    if (activeTab === 'admin') switchTab('ekuele');
                  }}
                  title="Cerrar sesión"
                  aria-label="Cerrar sesión"
                  className="min-h-[36px] px-2.5 sm:px-3 rounded-xl bg-[#FFD84D] hover:bg-[#FFE600] text-[#2B4D27] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden md:inline">Cerrar Sesión</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={openLogin}
                className="min-h-[36px] px-3 rounded-xl bg-[#FFD84D] hover:bg-[#FFE600] text-[#2B4D27] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Entrar</span>
              </button>
            )}
          </div>
        </div>

        {/* Accesos rápidos compactos en móvil */}
        <div className="lg:hidden px-3 pb-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-[11px]">
          {(
            [
              { id: 'drive', label: 'Drive' },
              { id: 'comunidad', label: 'Comunidad' },
              { id: 'membresias', label: 'Membresías' },
              { id: 'tratados', label: 'Tratados' },
              { id: 'libreta', label: 'Mi Libreta' },
              ...(isAdmin ? [{ id: 'admin' as ActiveTab, label: 'Admin' }] : []),
              { id: 'legal', label: 'Legal' },
            ] as { id: ActiveTab; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => switchTab(item.id)}
              className={`px-2.5 py-1 rounded-full whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === item.id
                  ? 'bg-[#FFD84D] text-[#2B4D27] font-semibold'
                  : 'bg-white/14 text-[#FFF9E6]/90'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Saludo personalizado compacto (sin empujar el ékuele fuera del viewport) */}
      {user && profile && activeTab === 'ekuele' ? (
        <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 pt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <p className="text-ink font-medium">
            Bienvenido, <strong>{profile.displayName}</strong>
            {profile.ifaName ? ` (${profile.ifaName})` : ''}
            {profile.ifaSign ? ` · Signo: ${profile.ifaSign}` : ''}
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => switchTab('materiales')}
              className="text-[#1A6F5D] dark:text-[#FFD84D] font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" /> Subir libros / mates
            </button>
            <button
              type="button"
              onClick={() => switchTab('membresias')}
              className="text-[#1A6F5D] dark:text-[#FFD84D] font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <Crown className="w-3.5 h-3.5" /> Membresía
            </button>
          </div>
        </div>
      ) : null}

      {/* Contenido principal */}
      <main className="flex-1 pb-[74px] lg:pb-0">
        {activeTab === 'ekuele' ? (
          <EkueleWorkspace
            rightBits={rightBits}
            leftBits={leftBits}
            currentOdu={currentOdu}
            prefs={prefs}
            castKey={castKey}
            isCasting={isCasting}
            isBookmarked={oduBookmarks.includes(currentOdu.id)}
            personalNote={notes[currentOdu.id] ?? ''}
            onToggleShell={handleToggleShell}
            onSetLegMeyi={handleSetLegMeyi}
            onCast={handleCastSelected}
            onCastRandom={handleCastRandom}
            onSwapLegs={handleSwapLegs}
            onFlipAll={handleFlipAll}
            onResetEyiogbe={handleResetEyiogbe}
            onUpdatePrefs={updatePrefs}
            onToggleBookmark={handleToggleOduBookmark}
            onOpenOduReader={(id) => setActiveOduId(id)}
            onLoadOdu={handleLoadOduInEkuele}
            onSaveReading={handleSaveReading}
          />
        ) : null}

        {activeTab === 'odus' ? (
          <>
            <OduCatalog
              notation={prefs.notation}
              notes={notes}
              onOpenOdu={(id) => setActiveOduId(id)}
              onLoadInEkuele={handleLoadOduInEkuele}
            />
            <AdBanner placement="catalog" onUpgrade={() => switchTab('membresias')} />
          </>
        ) : null}

        {activeTab === 'patakis' ? (
          <>
            <PatakisSearchAndFilter onOpenOdu={(id) => setActiveOduId(id)} />
            <AdBanner placement="patakis" onUpgrade={() => switchTab('membresias')} />
          </>
        ) : null}

        {activeTab === 'materiales' ? (
          <MaterialUploader
            onRequireLogin={openLogin}
            onOpenMemberships={() => switchTab('membresias')}
            onUploadComplete={() => showToast('Material publicado en Biblioteca')}
          />
        ) : null}

        {activeTab === 'comunidad' ? (
          <>
            <CommunityHub onRequireLogin={openLogin} />
            <AdBanner placement="directory" onUpgrade={() => switchTab('membresias')} />
          </>
        ) : null}

        {activeTab === 'membresias' ? (
          <MembershipPlans
            onRequireLogin={openLogin}
            onOpenLegal={() => switchTab('legal')}
          />
        ) : null}

        {activeTab === 'tratados' ? (
          <TreatiseLibrary
            docs={TREATISE_DOCS}
            customDocs={customDocs}
            onOpenDoc={(id) => setActiveDocId(id)}
            onAddCustomDoc={handleAddCustomDoc}
          />
        ) : null}

        {activeTab === 'drive' ? (
          <GoogleDriveSync
            onImportDoc={(doc) => {
              handleAddCustomDoc(doc);
              showToast('Documento importado desde Google Drive');
            }}
            onOpenDoc={(id) => setActiveDocId(id)}
          />
        ) : null}

        {activeTab === 'libreta' ? (
          <LibretaView
            notation={prefs.notation}
            bookmarkedOduIds={oduBookmarks}
            bookmarkedDocIds={docBookmarks}
            allDocs={allDocs}
            history={history}
            notes={notes}
            onOpenOdu={(id) => setActiveOduId(id)}
            onOpenDoc={(id) => setActiveDocId(id)}
            onToggleOduBookmark={handleToggleOduBookmark}
            onToggleDocBookmark={handleToggleDocBookmark}
            onDeleteHistory={handleDeleteHistory}
            onGoToEkuele={() => switchTab('ekuele')}
          />
        ) : null}

        {activeTab === 'perfil' ? (
          user ? (
            <ProfileView
              onOpenMemberships={() => switchTab('membresias')}
              onOpenAdmin={() => switchTab('admin')}
              onOpenLegal={() => switchTab('legal')}
              onLogoutDone={() => {
                showToast('Sesión cerrada');
                switchTab('ekuele');
              }}
            />
          ) : authMode === 'login' ? (
            <Login
              onSuccess={() => {
                showToast('Bienvenido a Ifá Reo Adashe');
                switchTab('ekuele');
              }}
              onSwitchToRegister={() => setAuthMode('register')}
              onOpenLegal={() => switchTab('legal')}
            />
          ) : (
            <Register
              onSuccess={() => {
                showToast('Cuenta creada en Ifá Reo Adashe');
                switchTab('perfil');
              }}
              onSwitchToLogin={() => setAuthMode('login')}
              onOpenLegal={() => switchTab('legal')}
            />
          )
        ) : null}

        {activeTab === 'admin' ? <AdminPanel /> : null}

        {activeTab === 'legal' ? <LegalTermsView /> : null}
      </main>

      {/* Pie discreto con enlaces secundarios y derechos 2026 */}
      <footer className="hidden lg:block border-t border-line bg-surface/65 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
          <p>
            © 2026 <strong>Ifá Reo Adashe</strong> (antes Ifá Criollo). Todos los derechos
            reservados / All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => switchTab('tratados')}
              className="hover:text-ink inline-flex items-center gap-1 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" /> Tratados
            </button>
            <button
              type="button"
              onClick={() => switchTab('drive')}
              className="hover:text-ink inline-flex items-center gap-1 cursor-pointer"
            >
              <FolderOpen className="w-3.5 h-3.5" /> Drive
            </button>
            <button
              type="button"
              onClick={() => switchTab('libreta')}
              className="hover:text-ink inline-flex items-center gap-1 cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5" /> Mi Libreta
            </button>
            <button
              type="button"
              onClick={() => switchTab('comunidad')}
              className="hover:text-ink inline-flex items-center gap-1 cursor-pointer"
            >
              <Users className="w-3.5 h-3.5" /> Directorio
            </button>
            {isAdmin ? (
              <button
                type="button"
                onClick={() => switchTab('admin')}
                className="text-[#1A6F5D] dark:text-[#FFD84D] font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" /> Admin
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => switchTab('legal')}
              className="hover:text-ink underline cursor-pointer"
            >
              Términos / DMCA (2026)
            </button>
          </div>
        </div>
      </footer>

      {/* Barra inferior móvil fija */}
      <nav
        aria-label="Navegación móvil"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 glass-nav text-[#FFF9E6] pb-safe"
      >
        <div className="grid grid-cols-5 h-[60px] items-center">
          {mobileNav.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`min-h-[48px] h-full flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                  active ? 'text-[#FFD84D]' : 'text-[#FFF9E6]/82'
                }`}
              >
                {item.id === 'ekuele' ? <EkueleTabIcon active={active} /> : null}
                {item.id === 'odus' ? (
                  <LayoutGrid className="w-[19px] h-[19px]" strokeWidth={active ? 2.1 : 1.6} />
                ) : null}
                {item.id === 'patakis' ? (
                  <ScrollText className="w-[19px] h-[19px]" strokeWidth={active ? 2.1 : 1.6} />
                ) : null}
                {item.id === 'materiales' ? (
                  <Upload className="w-[19px] h-[19px]" strokeWidth={active ? 2.1 : 1.6} />
                ) : null}
                {item.id === 'perfil' ? (
                  <User className="w-[19px] h-[19px]" strokeWidth={active ? 2.1 : 1.6} />
                ) : null}
                <span
                  className={`text-[10.5px] leading-none whitespace-nowrap ${
                    active ? 'font-semibold' : 'font-medium'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Modal de cámara botánica y Google Lens */}
      {showLensModal ? <BotanicalLensModal onClose={() => setShowLensModal(false)} /> : null}

      {/* Aviso breve */}
      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[74px] lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-[#2E7D32] text-[#FFD84D] text-xs font-semibold shadow-lg whitespace-nowrap border border-white/25"
        >
          {toast}
        </div>
      ) : null}
    </div>
  );
}
