import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Bookmark, BookOpen, LayoutGrid, Moon, ScrollText, Sun } from 'lucide-react';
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
import { EkueleWorkspace } from './components/EkueleWorkspace';
import { OduCatalog } from './components/OduCatalog';
import { PatakisSearchAndFilter } from './components/PatakisSearchAndFilter';
import { TreatiseLibrary } from './components/TreatiseLibrary';
import { LibretaView } from './components/LibretaView';
import { OduReader } from './components/OduReader';
import { DocReader } from './components/DocReader';

/** Icono compacto del ékuele: 2 columnas paralelas de 4 círculos unidas por un arco. */
function EkueleTabIcon({ active }: { active: boolean }) {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
  const [prefs, setPrefs] = useState<AppPreferences>(() => loadPreferences());
  const [activeTab, setActiveTab] = useState<ActiveTab>('ekuele');

  // Inicia en Oshe Tura (signo que abre la lectura y el ebó): derecha Oshe [1,0,1,0], izquierda Otura [1,0,1,1]
  const [rightBits, setRightBits] = useState<LegBits>([1, 0, 1, 0]);
  const [leftBits, setLeftBits] = useState<LegBits>([1, 0, 1, 1]);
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
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  // Sincroniza clase .dark en <html> y persiste preferencias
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
      if (text.trim().length === 0) {
        delete next[oduId];
      } else {
        next[oduId] = text;
      }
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
        />
        {toast ? (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-ink text-canvas text-xs font-medium shadow-lg whitespace-nowrap"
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
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-ink text-canvas text-xs font-medium shadow-lg whitespace-nowrap"
          >
            {toast}
          </div>
        ) : null}
      </>
    );
  }

  const navItems: { id: ActiveTab; label: string; mobileLabel: string }[] = [
    { id: 'ekuele', label: 'Ékuele', mobileLabel: 'Ékuele' },
    { id: 'odus', label: '256 Odus', mobileLabel: 'Odus' },
    { id: 'patakis', label: 'Patakís', mobileLabel: 'Patakís' },
    { id: 'tratados', label: 'Tratados', mobileLabel: 'Tratados' },
    { id: 'libreta', label: 'Mi Libreta', mobileLabel: 'Libreta' },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-canvas text-ink">
      {/* Cabecera móvil compacta (no fija para mantener la altura fija total <= 9% del viewport) */}
      <header className="lg:hidden h-13 px-4 flex items-center justify-between border-b border-line bg-canvas">
        <button
          type="button"
          onClick={() => switchTab('ekuele')}
          className="font-serif text-[20px] font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 cursor-pointer"
        >
          Ifá Criollo
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={prefs.theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          className="min-h-[44px] min-w-[44px] -mr-2 rounded-xl inline-flex items-center justify-center text-ink hover:bg-recessed transition-colors cursor-pointer"
        >
          {prefs.theme === 'dark' ? (
            <Sun className="w-[18px] h-[18px]" strokeWidth={1.8} aria-hidden="true" />
          ) : (
            <Moon className="w-[18px] h-[18px]" strokeWidth={1.8} aria-hidden="true" />
          )}
        </button>
      </header>

      {/* Cabecera de escritorio: contrato estricto de 3 zonas */}
      <header className="hidden lg:block sticky top-0 z-30 bg-canvas/95 backdrop-blur-md border-b border-line">
        <div className="max-w-6xl mx-auto h-16 px-6 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => switchTab('ekuele')}
            className="font-serif text-[22px] font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ifá Criollo
          </button>

          <nav aria-label="Navegación principal" className="flex items-center gap-7 text-sm">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`py-1 font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-[1.5px] ${
                    active
                      ? 'text-ink border-orula'
                      : 'text-muted border-transparent hover:text-ink hover:border-line'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleCastSelected}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-orula hover:bg-orula-hover text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tirar ékuele
          </button>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="flex-1 pb-[72px] lg:pb-0">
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
          <OduCatalog
            notation={prefs.notation}
            notes={notes}
            onOpenOdu={(id) => setActiveOduId(id)}
            onLoadInEkuele={handleLoadOduInEkuele}
          />
        ) : null}

        {activeTab === 'patakis' ? (
          <PatakisSearchAndFilter onOpenOdu={(id) => setActiveOduId(id)} />
        ) : null}

        {activeTab === 'tratados' ? (
          <TreatiseLibrary
            docs={TREATISE_DOCS}
            customDocs={customDocs}
            onOpenDoc={(id) => setActiveDocId(id)}
            onAddCustomDoc={handleAddCustomDoc}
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
      </main>

      {/* Pie discreto con cambio de tema para escritorio */}
      <footer className="hidden lg:block border-t border-line bg-canvas">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between gap-4 text-xs text-muted">
          <p>
            Ifá Criollo · Base oficial de 256 Odus (ifa_criollo_odu_256.json). Sus apuntes y
            documentos se guardan únicamente en este dispositivo.
          </p>
          <button
            type="button"
            onClick={toggleTheme}
            className="min-h-[36px] px-3 rounded-lg border border-line bg-surface hover:bg-recessed text-ink inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {prefs.theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Modo claro</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Modo oscuro</span>
              </>
            )}
          </button>
        </div>
      </footer>

      {/* Barra inferior móvil fija (60px) */}
      <nav
        aria-label="Navegación móvil"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-md border-t border-line pb-safe"
      >
        <div className="grid grid-cols-5 h-[60px] items-center">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`min-h-[48px] h-full flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                  active ? 'text-orula-ink' : 'text-muted'
                }`}
              >
                {item.id === 'ekuele' ? <EkueleTabIcon active={active} /> : null}
                {item.id === 'odus' ? (
                  <LayoutGrid className="w-[20px] h-[20px]" strokeWidth={active ? 2.1 : 1.6} aria-hidden="true" />
                ) : null}
                {item.id === 'patakis' ? (
                  <ScrollText className="w-[20px] h-[20px]" strokeWidth={active ? 2.1 : 1.6} aria-hidden="true" />
                ) : null}
                {item.id === 'tratados' ? (
                  <BookOpen className="w-[20px] h-[20px]" strokeWidth={active ? 2.1 : 1.6} aria-hidden="true" />
                ) : null}
                {item.id === 'libreta' ? (
                  <Bookmark
                    className="w-[20px] h-[20px]"
                    strokeWidth={active ? 2.1 : 1.6}
                    fill={active ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                ) : null}
                <span className={`text-[10.5px] leading-none whitespace-nowrap ${active ? 'font-semibold' : 'font-medium'}`}>
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Aviso breve de confirmación */}
      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[74px] lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-ink text-canvas text-xs font-medium shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      ) : null}
    </div>
  );
}
