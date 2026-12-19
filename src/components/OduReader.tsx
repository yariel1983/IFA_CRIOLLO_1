import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Minus,
  Plus,
  SlidersVertical,
} from 'lucide-react';
import { FontScale, NotationMode, OduEntry } from '../types';
import { MEYIS } from '../data/meyis';
import { ESTERA_IMAGE } from '../data/treatiseDocs';
import { ALL_ODUS, getInverseOdu, getOduByPair, getOppositeOdu } from '../data/oduIndex';
import { OduMark } from './OduMark';
import { MiniEkuele } from './MiniEkuele';

interface OduReaderProps {
  odu: OduEntry;
  notation: NotationMode;
  showMarks: boolean;
  soundEnabled: boolean;
  fontScale: FontScale;
  isBookmarked: boolean;
  note: string;
  onBack: () => void;
  onToggleBookmark: () => void;
  onChangeFontScale: (scale: FontScale) => void;
  onSaveNote: (text: string) => void;
  onOpenOdu: (oduId: string) => void;
  onSelectFromMiniEkuele: (odu: OduEntry) => void;
  onLoadInEkuele: (odu: OduEntry) => void;
}

const FONT_CLASS: Record<FontScale, string> = {
  sm: 'text-[15px] leading-[1.72]',
  md: 'text-[17px] leading-[1.78]',
  lg: 'text-[19px] leading-[1.82]',
};

const SCALES: FontScale[] = ['sm', 'md', 'lg'];

export function OduReader({
  odu,
  notation,
  showMarks,
  soundEnabled,
  fontScale,
  isBookmarked,
  note,
  onBack,
  onToggleBookmark,
  onChangeFontScale,
  onSaveNote,
  onOpenOdu,
  onSelectFromMiniEkuele,
  onLoadInEkuele,
}: OduReaderProps) {
  const jumpLinks = useMemo(
    () =>
      odu.treatise
        ? [
            { id: 'rezo', label: 'Rezo' },
            { id: 'nace', label: 'Nace' },
            { id: 'refranes', label: 'Refranes' },
            { id: 'dice-ifa', label: 'Dice Ifá' },
            { id: 'ewes', label: 'Ewes' },
            { id: 'ebo', label: 'Ebó' },
            { id: 'pataki', label: (odu.treatise.patakies?.length ?? 0) > 0 ? 'Patakís' : 'Patakí' },
            { id: 'apuntes', label: 'Apuntes' },
          ]
        : [
            { id: 'sintesis', label: 'Síntesis' },
            { id: 'patas', label: 'Ambas patas' },
            { id: 'refranes', label: 'Refranes' },
            { id: 'ewes', label: 'Orishas y ewes' },
            { id: 'apuntes', label: 'Apuntes' },
          ],
    [odu.treatise],
  );

  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(jumpLinks[0].id);
  const [draftNote, setDraftNote] = useState(note);
  const [noteSaved, setNoteSaved] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setDraftNote(note);
    setNoteSaved(false);
    setActiveSection(jumpLinks[0].id);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [odu.id, note, jumpLinks]);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      if (total <= 0) {
        setProgress(0);
      } else {
        setProgress(Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100))));
      }

      if (total > 0 && window.scrollY + window.innerHeight >= el.scrollHeight - 24) {
        setActiveSection(jumpLinks[jumpLinks.length - 1].id);
        return;
      }

      let current = jumpLinks[0].id;
      for (const link of jumpLinks) {
        const target = document.getElementById(link.id);
        if (!target) continue;
        if (target.getBoundingClientRect().top <= 132) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [odu.id, jumpLinks]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const activeEl = nav.querySelector<HTMLAnchorElement>(`[data-section-link="${activeSection}"]`);
    if (activeEl) {
      const navRect = nav.getBoundingClientRect();
      const linkRect = activeEl.getBoundingClientRect();
      if (linkRect.left < navRect.left + 12 || linkRect.right > navRect.right - 12) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [activeSection]);

  const scaleIdx = SCALES.indexOf(fontScale);
  const rightMeyi = MEYIS[odu.rightIndex];
  const leftMeyi = MEYIS[odu.leftIndex];
  const rightMeyiOdu = getOduByPair(rightMeyi.index, rightMeyi.index);
  const leftMeyiOdu = getOduByPair(leftMeyi.index, leftMeyi.index);
  const inverseOdu = getInverseOdu(odu);
  const oppositeOdu = getOppositeOdu(odu);
  const prevOdu = ALL_ODUS[(odu.number - 2 + ALL_ODUS.length) % ALL_ODUS.length];
  const nextOdu = ALL_ODUS[odu.number % ALL_ODUS.length];

  const handleSaveNote = () => {
    onSaveNote(draftNote);
    setNoteSaved(true);
    window.setTimeout(() => setNoteSaved(false), 1800);
  };

  return (
    <div className="relative min-h-[100dvh] bg-[#0F2A1B] text-[#EFE6CF]">
      {/* Fondo fijo con los colores verde y amarillo de la estera del ékuele */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none select-none overflow-hidden z-0"
      >
        <img
          src={ESTERA_IMAGE}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-[0.15] scale-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E2B1B]/86 via-[#11311F]/90 to-[#0B2014]/94" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(229,184,75,0.12),transparent_62%)]" />
      </div>

      {/* Barra superior compacta fija (48px) con progreso dorado */}
      <header className="sticky top-0 z-40 h-12 bg-[#0C2115]/95 backdrop-blur-md border-b border-[#D4A94E]/35">
        <div className="max-w-4xl mx-auto h-full px-2 sm:px-6 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] px-2.5 rounded-lg inline-flex items-center gap-1.5 text-sm font-medium text-[#FBF5E6] hover:bg-[#19402B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#F2CE6B]" strokeWidth={1.9} aria-hidden="true" />
            <span>Ékuele</span>
          </button>

          <p className="font-serif text-sm font-medium text-[#FBF5E6] truncate">{odu.name}</p>

          <div className="flex items-center gap-0.5 shrink-0">
            <button
              type="button"
              disabled={scaleIdx === 0}
              onClick={() => onChangeFontScale(SCALES[Math.max(0, scaleIdx - 1)])}
              aria-label="Reducir tamaño de letra"
              className="min-h-[40px] min-w-[36px] rounded-lg inline-flex items-center justify-center text-[#FBF5E6] hover:bg-[#19402B] disabled:opacity-35 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={scaleIdx === SCALES.length - 1}
              onClick={() => onChangeFontScale(SCALES[Math.min(SCALES.length - 1, scaleIdx + 1)])}
              aria-label="Aumentar tamaño de letra"
              className="min-h-[40px] min-w-[36px] rounded-lg inline-flex items-center justify-center text-[#FBF5E6] hover:bg-[#19402B] disabled:opacity-35 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onToggleBookmark}
              aria-label={isBookmarked ? 'Quitar de guardados' : 'Guardar en libreta'}
              aria-pressed={isBookmarked}
              className={`min-h-[40px] min-w-[40px] rounded-lg inline-flex items-center justify-center transition-colors cursor-pointer ${
                isBookmarked
                  ? 'text-[#F2CE6B] bg-[#E5B84B]/18'
                  : 'text-[#FBF5E6] hover:bg-[#19402B]'
              }`}
            >
              <Bookmark
                className="w-4 h-4"
                strokeWidth={1.85}
                fill={isBookmarked ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
        <progress
          value={progress}
          max={100}
          aria-label="Progreso de lectura"
          className="block absolute bottom-0 left-0 right-0 w-full h-[2px] appearance-none bg-transparent [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:bg-[#E5B84B] [&::-moz-progress-bar]:bg-[#E5B84B]"
        />
      </header>

      {/* Menú fijo de secciones (Rezo, Nace, Refranes, Dice Ifá, Ewes, Ebó, Patakí, Apuntes) */}
      <nav
        ref={navRef}
        aria-label="Índice del tratado"
        className="sticky top-12 z-30 h-10 bg-[#102C1C]/95 backdrop-blur-md border-b border-[#D4A94E]/35"
      >
        <div className="max-w-2xl mx-auto h-full px-4 sm:px-6 flex items-center gap-4 overflow-x-auto no-scrollbar text-xs font-medium">
          {jumpLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                data-section-link={link.id}
                onClick={() => setActiveSection(link.id)}
                className={`h-full inline-flex items-center border-b-2 whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#F2CE6B] border-[#F2CE6B]'
                    : 'text-[#EFE6CF]/80 border-transparent hover:text-[#FBF5E6]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      </nav>

      <article className="relative z-10 max-w-2xl mx-auto px-5 sm:px-6 pt-7 pb-20">
        {/* Cabecera editorial: nombre | ékuele pequeño buscador | cómo se escribe el Odu */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 sm:gap-4 sm:-mx-4 md:-mx-8">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-[#F2CE6B]/90 tabular-nums">
              N.º {String(odu.number).padStart(3, '0')} de 256 ·{' '}
              {odu.isMeyi ? `Meyi mayor (rango ${rightMeyi.rank})` : 'Omoluo'} ·{' '}
              {odu.hasFullTreatise ? 'Tratado completo' : 'Síntesis completa de estudio'}
            </p>
            <h1 className="font-serif text-[32px] sm:text-[38px] font-medium text-[#FBF5E6] leading-[1.08] tracking-tight mt-2 text-balance">
              {odu.name}
            </h1>
            <p className="text-sm sm:text-base text-[#EFE6CF]/82 mt-2">
              {odu.standardCombo}
              {odu.aliases.length > 0 ? ` · ${odu.aliases.slice(0, 2).join(' · ')}` : ''}
            </p>
            <p className="text-xs text-[#D8CBB0] mt-1.5">
              Derecha (1.ª): {rightMeyi.shortName} · Izquierda (2.ª): {leftMeyi.shortName}
            </p>
          </div>

          <div className="flex items-center justify-center sm:justify-end gap-3.5 sm:gap-4 shrink-0">
            <MiniEkuele
              initialRightBits={odu.rightBits}
              initialLeftBits={odu.leftBits}
              currentOduId={odu.id}
              notation={notation}
              showMarks={showMarks}
              soundEnabled={soundEnabled}
              onSelectOdu={onSelectFromMiniEkuele}
            />

            <button
              type="button"
              onClick={() => onLoadInEkuele(odu)}
              title="Cargar este signo en el ékuele"
              aria-label="Cargar este signo en el ékuele interactivo"
              className="shrink-0 p-3 rounded-xl border border-[#E5B84B]/45 bg-[#163B27]/90 hover:bg-[#1D4C32] hover:border-[#F2CE6B] transition-colors flex flex-col items-center gap-1.5 cursor-pointer"
            >
              <OduMark
                rightBits={odu.rightBits}
                leftBits={odu.leftBits}
                notation={notation}
                size="lg"
                tone="estera"
              />
              <span className="text-[10px] font-semibold text-[#F2CE6B] inline-flex items-center gap-1 whitespace-nowrap">
                <SlidersVertical className="w-2.5 h-2.5" aria-hidden="true" />
                <span>Ékuele</span>
              </span>
            </button>
          </div>
        </div>

        {/* Cuerpo del documento */}
        <div className={`mt-8 space-y-10 text-[#EFE6CF]/95 ${FONT_CLASS[fontScale]}`}>
          {odu.treatise ? (
            <>
              <section id="rezo" className="scroll-mt-[104px] space-y-4">
                <h2 className="font-serif text-xl font-medium text-[#FBF5E6]">
                  Rezo y descripción
                </h2>
                <p className="font-serif italic text-[#FBF5E6] bg-[#163B27]/90 border border-[#D4A94E]/35 rounded-xl px-5 py-4 leading-relaxed">
                  {odu.treatise.rezo}
                </p>
                {odu.treatise.suyere ? (
                  <p className="text-sm text-[#D8CBB0]">
                    <span className="font-medium text-[#F2CE6B]">Súyere: </span>
                    <span className="font-serif italic text-[#FBF5E6]/92">
                      {odu.treatise.suyere}
                    </span>
                  </p>
                ) : null}
                <div className="space-y-4 pt-1">
                  {odu.treatise.descripcion.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </section>

              <section id="nace" className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28">
                <h2 className="font-serif text-xl font-medium text-[#FBF5E6] mb-4">
                  En este Odu nace
                </h2>
                <ol className="space-y-2.5">
                  {odu.treatise.nace.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="font-mono text-xs text-[#F2CE6B] pt-1.5 tabular-nums shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section id="refranes" className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28">
                <h2 className="font-serif text-xl font-medium text-[#FBF5E6] mb-4">Refranes</h2>
                <ul className="space-y-4 py-2">
                  {odu.treatise.refranes.map((ref, i) => (
                    <li
                      key={i}
                      className="font-serif italic text-[1.18em] leading-snug text-[#FBF5E6]"
                    >
                      «{ref}»
                    </li>
                  ))}
                </ul>
              </section>

              <section
                id="dice-ifa"
                className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28 space-y-5"
              >
                <h2 className="font-serif text-xl font-medium text-[#FBF5E6]">Dice Ifá</h2>
                <ul className="space-y-3.5">
                  {odu.treatise.diceIfa.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>

                {odu.treatise.orientacion ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="rounded-xl border border-[#5DA878]/45 bg-[#153D26]/90 p-4">
                      <p className="text-xs font-semibold text-[#8FD8A8] mb-1.5">En Iré</p>
                      <p className="text-[0.9em] leading-relaxed text-[#FBF5E6]/92">
                        {odu.treatise.orientacion.ire}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#D4A94E]/50 bg-[#2C2816]/85 p-4">
                      <p className="text-xs font-semibold text-[#F2CE6B] mb-1.5">En Osogbo</p>
                      <p className="text-[0.9em] leading-relaxed text-[#FBF5E6]/92">
                        {odu.treatise.orientacion.osogbo}
                      </p>
                    </div>
                  </div>
                ) : null}

                {odu.treatise.prohibiciones?.length ? (
                  <div className="pt-4 border-t border-[#D4A94E]/22">
                    <h3 className="text-sm font-medium text-[#F2CE6B] mb-2">
                      Cuidados y prohibiciones (Ewó)
                    </h3>
                    <ul className="space-y-2 text-[0.94em] text-[#EFE6CF]/88">
                      {odu.treatise.prohibiciones.map((p, i) => (
                        <li key={i}>— {p}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </section>

              <section id="ewes" className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28">
                <h2 className="font-serif text-xl font-medium text-[#FBF5E6] mb-4">
                  Orishas, ewes y referencia de mano
                </h2>
                <dl className="divide-y divide-[#D4A94E]/24 text-[0.92em]">
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#F2CE6B]/90 font-medium">Orishas que hablan</dt>
                    <dd className="sm:col-span-2 text-[#FBF5E6]">
                      {odu.treatise.orishas.join(' · ')}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#F2CE6B]/90 font-medium">Ewes principales</dt>
                    <dd className="sm:col-span-2 text-[#FBF5E6]">
                      {odu.treatise.ewes.join(' · ')}
                    </dd>
                  </div>
                  {odu.isMeyi ? (
                    <>
                      <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                        <dt className="text-[#F2CE6B]/90 font-medium">Polaridad y elemento</dt>
                        <dd className="sm:col-span-2 text-[#FBF5E6]">
                          {rightMeyi.polaridad} · {rightMeyi.elemento}
                        </dd>
                      </div>
                      <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                        <dt className="text-[#F2CE6B]/90 font-medium">Colores asociados</dt>
                        <dd className="sm:col-span-2 text-[#FBF5E6]">{rightMeyi.colores}</dd>
                      </div>
                    </>
                  ) : null}
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#F2CE6B]/90 font-medium">Referencia de igbó</dt>
                    <dd className="sm:col-span-2 text-[#FBF5E6]">{odu.handRule}</dd>
                  </div>
                </dl>

                {!odu.hasFullTreatise ? (
                  <div className="mt-6 pt-5 border-t border-[#D4A94E]/22">
                    <h3 className="text-xs font-medium text-[#F2CE6B] mb-3">
                      Consultar los tratados completos de ambas patas
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenOdu(rightMeyiOdu.id)}
                        className="text-left rounded-xl border border-[#D4A94E]/35 bg-[#163B27]/90 p-3.5 hover:bg-[#1D4C32] hover:border-[#F2CE6B]/70 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-medium text-[#F2CE6B]">
                            1.ª pata · Derecha
                          </span>
                          <OduMark
                            rightBits={rightMeyi.bits}
                            leftBits={rightMeyi.bits}
                            notation={notation}
                            size="xs"
                            tone="estera"
                          />
                        </div>
                        <p className="font-serif text-base font-medium text-[#FBF5E6] mt-1">
                          {rightMeyi.fullName}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenOdu(leftMeyiOdu.id)}
                        className="text-left rounded-xl border border-[#D4A94E]/35 bg-[#163B27]/90 p-3.5 hover:bg-[#1D4C32] hover:border-[#F2CE6B]/70 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-medium text-[#EFE6CF]/85">
                            2.ª pata · Izquierda
                          </span>
                          <OduMark
                            rightBits={leftMeyi.bits}
                            leftBits={leftMeyi.bits}
                            notation={notation}
                            size="xs"
                            tone="estera"
                          />
                        </div>
                        <p className="font-serif text-base font-medium text-[#FBF5E6] mt-1">
                          {leftMeyi.fullName}
                        </p>
                      </button>
                    </div>
                  </div>
                ) : null}
              </section>

              <section id="ebo" className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28">
                <h2 className="font-serif text-xl font-medium text-[#FBF5E6] mb-4">
                  Ebó y atenciones de estudio
                </h2>
                <ul className="space-y-2.5 text-[0.95em]">
                  {odu.treatise.ebo.map((item, i) => (
                    <li key={i}>— {item}</li>
                  ))}
                </ul>
                {odu.treatise.obras?.length ? (
                  <div className="mt-5 pt-4 border-t border-[#D4A94E]/22">
                    <h3 className="text-sm font-medium text-[#F2CE6B] mb-2">
                      Obras y atenciones de estudio
                    </h3>
                    <ul className="space-y-2 text-[0.93em] text-[#EFE6CF]/90">
                      {odu.treatise.obras.map((obra, i) => (
                        <li key={i}>— {obra}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <p className="text-xs text-[#D8CBB0] mt-4 leading-relaxed">
                  Nota: las indicaciones de ebó se muestran con fines de lectura y estudio. Toda
                  ceremonia o consagración debe determinarse y realizarse con un babalawo consagrado.
                </p>
              </section>

              <section id="pataki" className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28">
                {(() => {
                  const allPatakies = [
                    odu.treatise.pataki,
                    ...(odu.treatise.patakies ?? []),
                  ];
                  return (
                    <div className="space-y-9">
                      {allPatakies.map((pk, idx) => (
                        <div
                          key={idx}
                          className={idx > 0 ? 'pt-7 border-t border-[#D4A94E]/24' : ''}
                        >
                          <p className="text-xs font-medium text-[#F2CE6B]">
                            {allPatakies.length > 1
                              ? `Patakí ${String(idx + 1).padStart(2, '0')} de ${String(allPatakies.length).padStart(2, '0')}`
                              : 'Patakí'}
                            {pk.nota ? ` · ${pk.nota}` : ''}
                          </p>
                          <h2 className="font-serif text-2xl font-medium text-[#FBF5E6] mt-1 mb-4 text-balance">
                            {pk.titulo}
                          </h2>
                          <div className="space-y-4">
                            {pk.texto.map((para, pIdx) => (
                              <p key={pIdx} className={pIdx === 0 ? 'pataki-dropcap-orula' : ''}>
                                {para}
                              </p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })()}
                <p className="text-xs text-[#D8CBB0] mt-6 italic">{odu.treatise.fuente}</p>
              </section>
            </>
          ) : (
            <>
              <section id="sintesis" className="scroll-mt-[104px] space-y-4">
                <h2 className="font-serif text-xl font-medium text-[#FBF5E6]">
                  Ficha de referencia criolla
                </h2>
                <p>{odu.summary}</p>
                <p className="text-sm text-[#D8CBB0] leading-relaxed">
                  Este Omoluo aún no tiene monografía extensa cargada en la colección base. Para
                  estudiarlo con fidelidad, revise abajo los tratados completos de sus dos patas
                  constituyentes y guarde sus propios apuntes o el texto de su libreta al final de
                  esta página.
                </p>
              </section>

              <section
                id="patas"
                className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28 space-y-5"
              >
                <h2 className="font-serif text-xl font-medium text-[#FBF5E6]">
                  Composición de ambas patas
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenOdu(rightMeyiOdu.id)}
                    className="text-left rounded-xl border border-[#D4A94E]/35 bg-[#163B27]/90 p-4 hover:bg-[#1D4C32] hover:border-[#F2CE6B]/70 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#F2CE6B]">1.ª pata · Derecha</span>
                      <OduMark
                        rightBits={rightMeyi.bits}
                        leftBits={rightMeyi.bits}
                        notation={notation}
                        size="xs"
                        tone="estera"
                      />
                    </div>
                    <p className="font-serif text-lg font-medium text-[#FBF5E6] mt-1.5">
                      {rightMeyi.fullName}
                    </p>
                    <p className="text-xs text-[#D8CBB0] leading-relaxed mt-1">
                      {rightMeyi.sintesis}
                    </p>
                    <p className="text-xs font-medium text-[#F2CE6B] mt-3">Leer tratado →</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenOdu(leftMeyiOdu.id)}
                    className="text-left rounded-xl border border-[#D4A94E]/35 bg-[#163B27]/90 p-4 hover:bg-[#1D4C32] hover:border-[#F2CE6B]/70 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#EFE6CF]/85">
                        2.ª pata · Izquierda
                      </span>
                      <OduMark
                        rightBits={leftMeyi.bits}
                        leftBits={leftMeyi.bits}
                        notation={notation}
                        size="xs"
                        tone="estera"
                      />
                    </div>
                    <p className="font-serif text-lg font-medium text-[#FBF5E6] mt-1.5">
                      {leftMeyi.fullName}
                    </p>
                    <p className="text-xs text-[#D8CBB0] leading-relaxed mt-1">
                      {leftMeyi.sintesis}
                    </p>
                    <p className="text-xs font-medium text-[#F2CE6B] mt-3">Leer tratado →</p>
                  </button>
                </div>
              </section>

              <section id="refranes" className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28">
                <h2 className="font-serif text-xl font-medium text-[#FBF5E6] mb-4">
                  Refranes de referencia de sus patas
                </h2>
                <ul className="space-y-3">
                  {odu.refranes.map((ref, i) => (
                    <li
                      key={i}
                      className="font-serif italic text-[1.15em] text-[#FBF5E6] leading-snug"
                    >
                      «{ref}»
                    </li>
                  ))}
                </ul>
              </section>

              <section id="ewes" className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28">
                <h2 className="font-serif text-xl font-medium text-[#FBF5E6] mb-4">
                  Orishas, ewes y antigüedad
                </h2>
                <dl className="divide-y divide-[#D4A94E]/24 text-[0.92em]">
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#F2CE6B]/90 font-medium">Orishas asociados</dt>
                    <dd className="sm:col-span-2 text-[#FBF5E6]">{odu.orishas.join(' · ')}</dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#F2CE6B]/90 font-medium">Ewes de referencia</dt>
                    <dd className="sm:col-span-2 text-[#FBF5E6]">{odu.ewes.join(' · ')}</dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="text-[#F2CE6B]/90 font-medium">Referencia de igbó</dt>
                    <dd className="sm:col-span-2 text-[#FBF5E6]">{odu.handRule}</dd>
                  </div>
                </dl>
              </section>
            </>
          )}

          {/* Apuntes personales del usuario */}
          <section id="apuntes" className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28">
            <h2 className="font-serif text-xl font-medium text-[#FBF5E6]">Apuntes de libreta</h2>
            <p className="text-xs text-[#D8CBB0] mt-1">
              Se guardan localmente en este dispositivo para sus estudios, rezos o notas de rama.
            </p>
            <textarea
              value={draftNote}
              onChange={(e) => setDraftNote(e.target.value)}
              rows={5}
              placeholder={`Escriba aquí sus notas sobre ${odu.name}...`}
              aria-label={`Apuntes personales sobre ${odu.name}`}
              className="mt-3 w-full rounded-xl border border-[#D4A94E]/40 bg-[#0C2115]/85 p-3.5 text-sm text-[#FBF5E6] placeholder:text-[#D8CBB0]/65 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#E5B84B]/50 resize-y"
            />
            <div className="mt-2.5 flex items-center justify-end gap-3">
              {noteSaved ? (
                <span className="text-xs font-medium text-[#F2CE6B] inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Guardado
                </span>
              ) : null}
              <button
                type="button"
                onClick={handleSaveNote}
                className="min-h-[40px] px-4 rounded-xl bg-[#E5B84B] hover:bg-[#F2CE6B] text-[#0C2115] text-xs font-semibold transition-colors cursor-pointer"
              >
                Guardar apunte
              </button>
            </div>
          </section>
        </div>

        {/* Signos relacionados */}
        <section className="mt-12 pt-6 border-t border-[#D4A94E]/28">
          <h2 className="text-xs font-medium text-[#F2CE6B]/90 mb-4">Signos relacionados</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {!odu.isMeyi ? (
              <button
                type="button"
                onClick={() => onOpenOdu(inverseOdu.id)}
                className="flex items-center gap-3 p-3.5 rounded-xl border border-[#D4A94E]/35 bg-[#163B27]/90 hover:bg-[#1D4C32] hover:border-[#F2CE6B]/65 transition-colors text-left cursor-pointer"
              >
                <OduMark
                  rightBits={inverseOdu.rightBits}
                  leftBits={inverseOdu.leftBits}
                  notation={notation}
                  size="sm"
                  tone="estera"
                />
                <div>
                  <span className="block text-[11px] text-[#D8CBB0]">Inverso (patas)</span>
                  <span className="font-serif text-base font-medium text-[#FBF5E6]">
                    {inverseOdu.name}
                  </span>
                </div>
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => onOpenOdu(oppositeOdu.id)}
              className="flex items-center gap-3 p-3.5 rounded-xl border border-[#D4A94E]/35 bg-[#163B27]/90 hover:bg-[#1D4C32] hover:border-[#F2CE6B]/65 transition-colors text-left cursor-pointer"
            >
              <OduMark
                rightBits={oppositeOdu.rightBits}
                leftBits={oppositeOdu.leftBits}
                notation={notation}
                size="sm"
                tone="estera"
              />
              <div>
                <span className="block text-[11px] text-[#D8CBB0]">Opuesto (8 conchas)</span>
                <span className="font-serif text-base font-medium text-[#FBF5E6]">
                  {oppositeOdu.name}
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* Navegación anterior / siguiente */}
        <nav
          aria-label="Odu anterior y siguiente"
          className="mt-10 pt-6 border-t border-[#D4A94E]/28 flex items-center justify-between gap-4"
        >
          <button
            type="button"
            onClick={() => onOpenOdu(prevOdu.id)}
            className="text-left group min-w-0 cursor-pointer"
          >
            <span className="text-xs text-[#D8CBB0] inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5 text-[#F2CE6B]" aria-hidden="true" />
              Anterior
            </span>
            <span className="block font-serif text-sm sm:text-base font-medium text-[#FBF5E6] group-hover:text-[#F2CE6B] truncate">
              {prevOdu.name}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenOdu(nextOdu.id)}
            className="text-right group min-w-0 cursor-pointer"
          >
            <span className="text-xs text-[#D8CBB0] inline-flex items-center justify-end gap-1">
              Siguiente
              <ArrowRight className="w-3.5 h-3.5 text-[#F2CE6B]" aria-hidden="true" />
            </span>
            <span className="block font-serif text-sm sm:text-base font-medium text-[#FBF5E6] group-hover:text-[#F2CE6B] truncate">
              {nextOdu.name}
            </span>
          </button>
        </nav>
      </article>
    </div>
  );
}
