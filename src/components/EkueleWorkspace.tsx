import { useState } from 'react';
import {
  ArrowLeftRight,
  Bookmark,
  BookOpen,
  Check,
  Contrast,
  Eye,
  EyeOff,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  AppPreferences,
  LegBits,
  OduEntry,
  ReadingOrientation,
} from '../types';
import { MEYIS } from '../data/meyis';
import { getInverseOdu, getOppositeOdu } from '../data/oduIndex';
import { InteractiveEkuele } from './InteractiveEkuele';
import { OduMark } from './OduMark';

interface EkueleWorkspaceProps {
  rightBits: LegBits;
  leftBits: LegBits;
  currentOdu: OduEntry;
  prefs: AppPreferences;
  castKey: number;
  isCasting: boolean;
  isBookmarked: boolean;
  personalNote: string;
  onToggleShell: (leg: 'right' | 'left', row: number) => void;
  onSetLegMeyi: (leg: 'right' | 'left', meyiIndex: number) => void;
  onCast: () => void;
  onCastRandom: () => void;
  onSwapLegs: () => void;
  onFlipAll: () => void;
  onResetEyiogbe: () => void;
  onUpdatePrefs: (patch: Partial<AppPreferences>) => void;
  onToggleBookmark: (oduId: string) => void;
  onOpenOduReader: (oduId: string) => void;
  onLoadOdu: (odu: OduEntry) => void;
  onSaveReading: (oduId: string, orientation: ReadingOrientation, note: string) => void;
}

type PreviewSection = 'resumen' | 'refranes' | 'dice' | 'ebo';

export function EkueleWorkspace({
  rightBits,
  leftBits,
  currentOdu,
  prefs,
  castKey,
  isCasting,
  isBookmarked,
  personalNote,
  onToggleShell,
  onSetLegMeyi,
  onCast,
  onCastRandom,
  onSwapLegs,
  onFlipAll,
  onResetEyiogbe,
  onUpdatePrefs,
  onToggleBookmark,
  onOpenOduReader,
  onLoadOdu,
  onSaveReading,
}: EkueleWorkspaceProps) {
  const [section, setSection] = useState<PreviewSection>('resumen');
  const [showLogForm, setShowLogForm] = useState(false);
  const [orientation, setOrientation] = useState<ReadingOrientation>('Estudio');
  const [logNote, setLogNote] = useState('');
  const [showControls, setShowControls] = useState(false);

  const rightMeyi = MEYIS[currentOdu.rightIndex];
  const leftMeyi = MEYIS[currentOdu.leftIndex];
  const inverseOdu = getInverseOdu(currentOdu);
  const oppositeOdu = getOppositeOdu(currentOdu);

  const handleConfirmLog = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveReading(currentOdu.id, orientation, logNote.trim());
    setLogNote('');
    setOrientation('Estudio');
    setShowLogForm(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-3 pb-10 lg:pt-8 lg:pb-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Columna del Ékuele interactivo */}
        <section
          aria-label="Buscador interactivo de ékuele"
          className="lg:col-span-5 lg:sticky lg:top-20"
        >
          <InteractiveEkuele
            rightBits={rightBits}
            leftBits={leftBits}
            currentOdu={currentOdu}
            notation={prefs.notation}
            showMarks={prefs.showShellMarks}
            castKey={castKey}
            isCasting={isCasting}
            onToggleShell={onToggleShell}
            onCast={onCast}
            onOpenOduReader={onOpenOduReader}
          />

          {/* Fila compacta de utilidades del ékuele */}
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenOduReader(currentOdu.id)}
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-orula hover:bg-orula-hover text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orula focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <BookOpen className="w-4 h-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
              <span>Leer {currentOdu.isMeyi ? 'Meyi' : 'signo'}</span>
            </button>

            <button
              type="button"
              onClick={onCastRandom}
              title="Sacar un signo al azar"
              aria-label="Sacar un signo al azar"
              className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-line bg-surface hover:bg-recessed text-ink inline-flex items-center justify-center gap-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shuffle className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden sm:inline lg:hidden xl:inline">Azar</span>
            </button>

            <button
              type="button"
              onClick={onSwapLegs}
              title="Invertir patas (derecha e izquierda)"
              aria-label="Invertir patas derecha e izquierda"
              className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-line bg-surface hover:bg-recessed text-ink inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <ArrowLeftRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onFlipAll}
              title="Voltear las 8 conchas (signo opuesto)"
              aria-label="Voltear las ocho conchas al signo opuesto"
              className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-line bg-surface hover:bg-recessed text-ink inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <Contrast className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onResetEyiogbe}
              title="Reiniciar a Baba Eyiogbe"
              aria-label="Reiniciar todas las conchas a Baba Eyiogbe"
              className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-line bg-surface hover:bg-recessed text-ink inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setShowControls((v) => !v)}
              aria-expanded={showControls}
              title="Opciones del ékuele y selector de patas"
              aria-label="Mostrar opciones del ékuele y selector de patas"
              className={`min-h-[44px] min-w-[44px] px-3 rounded-xl border inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer lg:hidden ${
                showControls
                  ? 'border-orula bg-orula/10 text-orula-ink'
                  : 'border-line bg-surface hover:bg-recessed text-ink'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          {/* Opciones de notación, marcas, sonido y selección rápida de patas */}
          <div
            className={`mt-3 pt-3 border-t border-line space-y-3 ${
              showControls ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="grid grid-cols-2 gap-2.5">
              <label className="block">
                <span className="block text-[11px] font-medium text-muted mb-1">
                  Izquierda (2.ª pata)
                </span>
                <select
                  value={currentOdu.leftIndex}
                  onChange={(e) => onSetLegMeyi('left', Number(e.target.value))}
                  className="w-full min-h-[40px] rounded-lg border border-line bg-surface px-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-orula/40 cursor-pointer"
                >
                  {MEYIS.map((m) => (
                    <option key={m.key} value={m.index}>
                      {m.rank}. {m.shortName}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="block text-[11px] font-medium text-orula-ink mb-1">
                  Derecha (1.ª pata)
                </span>
                <select
                  value={currentOdu.rightIndex}
                  onChange={(e) => onSetLegMeyi('right', Number(e.target.value))}
                  className="w-full min-h-[40px] rounded-lg border border-line bg-surface px-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-orula/40 cursor-pointer"
                >
                  {MEYIS.map((m) => (
                    <option key={m.key} value={m.index}>
                      {m.rank}. {m.shortName}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div
                className="inline-flex items-center p-0.5 rounded-lg bg-recessed border border-line"
                role="group"
                aria-label="Tipo de notación"
              >
                <button
                  type="button"
                  onClick={() => onUpdatePrefs({ notation: 'criollo' })}
                  className={`px-2.5 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    prefs.notation === 'criollo'
                      ? 'bg-surface text-ink shadow-xs'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  I / 0
                </button>
                <button
                  type="button"
                  onClick={() => onUpdatePrefs({ notation: 'clasico' })}
                  className={`px-2.5 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    prefs.notation === 'clasico'
                      ? 'bg-surface text-ink shadow-xs'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  I / II
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onUpdatePrefs({ showShellMarks: !prefs.showShellMarks })}
                  className="min-h-[36px] px-2.5 rounded-lg border border-line bg-surface hover:bg-recessed text-xs font-medium text-muted hover:text-ink inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {prefs.showShellMarks ? (
                    <Eye className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span>Marcas</span>
                </button>

                <button
                  type="button"
                  onClick={() => onUpdatePrefs({ soundEnabled: !prefs.soundEnabled })}
                  aria-label={prefs.soundEnabled ? 'Silenciar sonido' : 'Activar sonido'}
                  className="min-h-[36px] px-2.5 rounded-lg border border-line bg-surface hover:bg-recessed text-xs font-medium text-muted hover:text-ink inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {prefs.soundEnabled ? (
                    <Volume2 className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span>Sonido</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Columna de lectura en vivo generada por el ékuele */}
        <section
          aria-live="polite"
          aria-label="Lectura correspondiente al signo actual"
          key={currentOdu.id}
          className="lg:col-span-7 animate-reading-settle scroll-mt-4"
        >
          {/* Cabecera del Odu hallado */}
          <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 min-w-0">
                <div className="pt-0.5">
                  <OduMark
                    rightBits={currentOdu.rightBits}
                    leftBits={currentOdu.leftBits}
                    notation={prefs.notation}
                    size="md"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted tabular-nums flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                    <span>N.º {String(currentOdu.number).padStart(3, '0')} de 256</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentOdu.isMeyi ? 'Signo Meyi' : 'Omoluo'}</span>
                    <span aria-hidden="true">·</span>
                    <span className={currentOdu.hasFullTreatise ? 'text-orula-ink font-medium' : ''}>
                      {currentOdu.hasFullTreatise ? 'Tratado completo' : 'Ficha de síntesis'}
                    </span>
                  </p>
                  <h1 className="font-serif text-[26px] sm:text-[32px] font-medium text-ink leading-[1.12] tracking-tight mt-1 text-balance">
                    {currentOdu.name}
                  </h1>
                  <p className="text-sm text-muted mt-1">
                    {currentOdu.isMeyi
                      ? currentOdu.aliases[0] ?? currentOdu.standardCombo
                      : `${currentOdu.standardCombo}${
                          currentOdu.aliases[0] &&
                          currentOdu.aliases[0].toLowerCase() !== currentOdu.standardCombo.toLowerCase()
                            ? ` · ${currentOdu.aliases[0]}`
                            : ''
                        }`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleBookmark(currentOdu.id)}
                aria-label={isBookmarked ? 'Quitar de guardados' : 'Guardar Odu en libreta'}
                aria-pressed={isBookmarked}
                className={`min-h-[44px] min-w-[44px] rounded-xl border inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                  isBookmarked
                    ? 'border-orula/40 bg-orula/10 text-orula-ink'
                    : 'border-line bg-canvas hover:bg-recessed text-muted hover:text-ink'
                }`}
              >
                <Bookmark
                  className="w-[18px] h-[18px]"
                  strokeWidth={1.75}
                  fill={isBookmarked ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Refrán destacado */}
            <p className="font-serif italic text-[17px] sm:text-[18px] text-ink/90 leading-relaxed mt-4 pt-4 border-t border-line">
              «{currentOdu.refranes[0]}»
            </p>

            {/* Botones de acción de lectura */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenOduReader(currentOdu.id)}
                className="flex-1 sm:flex-initial min-h-[44px] px-4 py-2 rounded-xl bg-ink text-canvas hover:opacity-90 text-sm font-medium inline-flex items-center justify-center gap-2 transition-opacity whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="w-4 h-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <span>Leer documento</span>
              </button>

              <button
                type="button"
                onClick={() => setShowLogForm((v) => !v)}
                aria-expanded={showLogForm}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-line bg-canvas hover:bg-recessed text-ink text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Registrar tirada</span>
              </button>
            </div>

            {/* Formulario compacto para guardar consulta en Mi Libreta */}
            {showLogForm ? (
              <form
                onSubmit={handleConfirmLog}
                className="mt-4 pt-4 border-t border-line space-y-3"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-medium text-muted">Clasificación</span>
                  <div className="inline-flex p-0.5 rounded-lg bg-recessed border border-line">
                    {(['Estudio', 'Iré', 'Osogbo'] as ReadingOrientation[]).map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setOrientation(item)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          orientation === item
                            ? 'bg-surface text-ink shadow-xs'
                            : 'text-muted hover:text-ink'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="text"
                  value={logNote}
                  onChange={(e) => setLogNote(e.target.value)}
                  placeholder="Nota breve opcional (ej. consulta matutina, testigo, tema)..."
                  maxLength={180}
                  className="w-full min-h-[42px] rounded-lg border border-line bg-canvas px-3 text-sm text-ink placeholder:text-muted/75 focus:outline-none focus:ring-2 focus:ring-orula/40"
                />
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowLogForm(false)}
                    className="min-h-[38px] px-3 text-xs font-medium text-muted hover:text-ink cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="min-h-[38px] px-4 rounded-lg bg-orula hover:bg-orula-hover text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                    <span>Guardar</span>
                  </button>
                </div>
              </form>
            ) : null}
          </div>

          {/* Lectura en vivo por pestañas editoriales */}
          <div className="mt-6">
            <div
              className="flex items-center gap-5 border-b border-line overflow-x-auto no-scrollbar"
              role="tablist"
              aria-label="Secciones del documento"
            >
              {(
                [
                  { id: 'resumen', label: currentOdu.hasFullTreatise ? 'Rezo y síntesis' : 'Síntesis' },
                  { id: 'refranes', label: currentOdu.hasFullTreatise ? 'Nace y refranes' : 'Refranes' },
                  { id: 'dice', label: currentOdu.hasFullTreatise ? 'Dice Ifá' : 'Ambas patas' },
                  { id: 'ebo', label: currentOdu.hasFullTreatise ? 'Ebó y patakí' : 'Referencias' },
                ] as { id: PreviewSection; label: string }[]
              ).map((tab) => {
                const active = section === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSection(tab.id)}
                    className={`relative pb-3 pt-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                    {active ? (
                      <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-orula rounded-full" />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="pt-5 space-y-5 text-[15.5px] leading-[1.72] text-ink/90 max-w-prose">
              {section === 'resumen' ? (
                <>
                  {currentOdu.treatise ? (
                    <>
                      <div>
                        <h2 className="text-xs font-medium text-muted mb-1.5">Rezo</h2>
                        <p className="font-serif italic text-[16.5px] leading-relaxed text-ink">
                          {currentOdu.treatise.rezo}
                        </p>
                      </div>
                      {currentOdu.treatise.suyere ? (
                        <div>
                          <h2 className="text-xs font-medium text-muted mb-1">Súyere</h2>
                          <p className="font-serif italic text-[15.5px] text-ink/85">
                            {currentOdu.treatise.suyere}
                          </p>
                        </div>
                      ) : null}
                      <div className="space-y-3 pt-2 border-t border-line">
                        {currentOdu.treatise.descripcion.map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <p>{currentOdu.summary}</p>
                      <p className="text-sm text-muted">
                        Este Omoluo cuenta con su ficha estructural y nombres tradicionales de Ifá criollo. Puede abrir el tratado completo de cualquiera de sus dos patas o añadir el texto de su propia libreta en modo lectura.
                      </p>
                    </>
                  )}

                  {/* Orishas y Ewes como texto limpio sin píldoras */}
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-line text-sm">
                    <div>
                      <dt className="text-xs font-medium text-muted mb-1">Orishas que hablan</dt>
                      <dd className="text-ink">{currentOdu.orishas.join(' · ')}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-muted mb-1">Ewes principales</dt>
                      <dd className="text-ink">{currentOdu.ewes.join(' · ')}</dd>
                    </div>
                  </dl>

                  {personalNote.trim() ? (
                    <div className="pt-4 border-t border-line">
                      <h2 className="text-xs font-medium text-orula-ink mb-1">Tu apunte en libreta</h2>
                      <p className="text-sm text-ink/90 whitespace-pre-line">{personalNote}</p>
                    </div>
                  ) : null}
                </>
              ) : null}

              {section === 'refranes' ? (
                <>
                  {currentOdu.treatise?.nace.length ? (
                    <div>
                      <h2 className="text-xs font-medium text-muted mb-2.5">En este Odu nace</h2>
                      <ul className="space-y-2 text-[15px]">
                        {currentOdu.treatise.nace.map((item, i) => (
                          <li key={i} className="flex gap-2.5">
                            <span className="font-mono text-xs text-muted pt-1 tabular-nums shrink-0">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  <div className={currentOdu.treatise?.nace.length ? 'pt-4 border-t border-line' : ''}>
                    <h2 className="text-xs font-medium text-muted mb-2.5">Refranes tradicionales</h2>
                    <ul className="space-y-2.5">
                      {currentOdu.refranes.map((ref, i) => (
                        <li key={i} className="font-serif italic text-[16.5px] text-ink leading-snug">
                          «{ref}»
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : null}

              {section === 'dice' ? (
                currentOdu.treatise ? (
                  <>
                    <div>
                      <h2 className="text-xs font-medium text-muted mb-2.5">Dice Ifá</h2>
                      <ul className="space-y-3">
                        {currentOdu.treatise.diceIfa.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    </div>
                    {currentOdu.treatise.prohibiciones?.length ? (
                      <div className="pt-4 border-t border-line">
                        <h2 className="text-xs font-medium text-muted mb-2">Recomendaciones y Ewó</h2>
                        <ul className="space-y-2 text-sm text-ink/85">
                          {currentOdu.treatise.prohibiciones.map((p, i) => (
                            <li key={i}>— {p}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </>
                ) : (
                  <div className="space-y-5">
                    <div>
                      <p className="text-xs font-medium text-orula-ink mb-1">
                        1.ª pata (Derecha) · {rightMeyi.fullName}
                      </p>
                      <p className="text-sm text-ink/90">{rightMeyi.sintesis}</p>
                      <button
                        type="button"
                        onClick={() => onOpenOduReader(getInverseOdu({ ...currentOdu, leftIndex: rightMeyi.index, rightIndex: rightMeyi.index }).id)}
                        className="mt-1.5 text-xs font-medium text-orula-ink underline underline-offset-4 hover:opacity-80 cursor-pointer"
                      >
                        Leer tratado de {rightMeyi.fullName}
                      </button>
                    </div>
                    <div className="pt-4 border-t border-line">
                      <p className="text-xs font-medium text-muted mb-1">
                        2.ª pata (Izquierda) · {leftMeyi.fullName}
                      </p>
                      <p className="text-sm text-ink/90">{leftMeyi.sintesis}</p>
                      <button
                        type="button"
                        onClick={() => onOpenOduReader(getInverseOdu({ ...currentOdu, leftIndex: leftMeyi.index, rightIndex: leftMeyi.index }).id)}
                        className="mt-1.5 text-xs font-medium text-orula-ink underline underline-offset-4 hover:opacity-80 cursor-pointer"
                      >
                        Leer tratado de {leftMeyi.fullName}
                      </button>
                    </div>
                  </div>
                )
              ) : null}

              {section === 'ebo' ? (
                currentOdu.treatise ? (
                  <>
                    <div>
                      <h2 className="text-xs font-medium text-muted mb-2">Ebó y atenciones de estudio</h2>
                      <ul className="space-y-2 text-[15px]">
                        {currentOdu.treatise.ebo.map((line, i) => (
                          <li key={i}>— {line}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-4 border-t border-line">
                      <h2 className="text-xs font-medium text-muted mb-1">Patakí</h2>
                      <h3 className="font-serif text-lg font-medium text-ink mb-2">
                        {currentOdu.treatise.pataki.titulo}
                      </h3>
                      <p className="text-[15.5px] leading-[1.75]">
                        {currentOdu.treatise.pataki.texto[0]}
                      </p>
                      {currentOdu.treatise.pataki.texto.length > 1 ? (
                        <button
                          type="button"
                          onClick={() => onOpenOduReader(currentOdu.id)}
                          className="mt-3 text-sm font-medium text-orula-ink underline underline-offset-4 hover:opacity-80 cursor-pointer"
                        >
                          Continuar leyendo el patakí completo
                        </button>
                      ) : null}
                    </div>
                  </>
                ) : (
                  <div className="space-y-3 text-sm">
                    <p>{currentOdu.handRule}</p>
                    <p className="text-muted">
                      Reglas de mano: al consultar con igbó, compare siempre con la costumbre de su casa y padrino.
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenOduReader(currentOdu.id)}
                      className="text-sm font-medium text-orula-ink underline underline-offset-4 cursor-pointer"
                    >
                      Abrir ficha y añadir apuntes de tu libreta
                    </button>
                  </div>
                )
              ) : null}
            </div>

            {/* Signos relacionados (inverso y opuesto) */}
            <div className="mt-7 pt-5 border-t border-line flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              {!currentOdu.isMeyi ? (
                <button
                  type="button"
                  onClick={() => onLoadOdu(inverseOdu)}
                  className="inline-flex items-center gap-2.5 text-left group cursor-pointer"
                >
                  <OduMark
                    rightBits={inverseOdu.rightBits}
                    leftBits={inverseOdu.leftBits}
                    notation={prefs.notation}
                    size="xs"
                  />
                  <span>
                    <span className="block text-[11px] text-muted">Inverso (patas)</span>
                    <span className="font-serif font-medium text-ink group-hover:text-orula-ink transition-colors">
                      {inverseOdu.name}
                    </span>
                  </span>
                </button>
              ) : null}

              <button
                type="button"
                onClick={() => onLoadOdu(oppositeOdu)}
                className="inline-flex items-center gap-2.5 text-left group cursor-pointer"
              >
                <OduMark
                  rightBits={oppositeOdu.rightBits}
                  leftBits={oppositeOdu.leftBits}
                  notation={prefs.notation}
                  size="xs"
                />
                <span>
                  <span className="block text-[11px] text-muted">Opuesto (8 conchas)</span>
                  <span className="font-serif font-medium text-ink group-hover:text-orula-ink transition-colors">
                    {oppositeOdu.name}
                  </span>
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
