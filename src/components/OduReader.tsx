import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Crown,
  Lock,
  LogIn,
  Minus,
  Plus,
  Search,
  SlidersVertical,
  X,
} from 'lucide-react';
import { FontScale, NotationMode, OduEntry } from '../types';
import { MEYIS } from '../data/meyis';
import { ESTERA_IMAGE } from '../data/treatiseDocs';
import { getInverseOdu, getOduByPair, getOppositeOdu } from '../data/oduIndex';
import {
  fetchOfficialOdu,
  getOfficialMetaByPair,
  OFFICIAL_DB_INFO,
  OFFICIAL_ODU_MANIFEST,
  OfficialOduDetail,
} from '../utils/officialDb';
import { OduMark } from './OduMark';
import { MiniEkuele } from './MiniEkuele';
import { AudioReadButton } from './AudioReadButton';
import { AdBanner } from './AdBanner';
import { useAuth } from '../context/AuthContext';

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
  onOpenMemberships?: () => void;
  onRequireLogin?: () => void;
}

const FONT_CLASS: Record<FontScale, string> = {
  sm: 'text-[15px] leading-[1.72]',
  md: 'text-[17px] leading-[1.78]',
  lg: 'text-[19px] leading-[1.82]',
};

const SCALES: FontScale[] = ['sm', 'md', 'lg'];

function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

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
  onOpenMemberships,
  onRequireLogin,
}: OduReaderProps) {
  const { user, hasProAccess, isAdmin } = useAuth();
  const canViewEbo = hasProAccess || isAdmin;
  const officialMeta = useMemo(
    () => getOfficialMetaByPair(odu.rightIndex, odu.leftIndex),
    [odu.rightIndex, odu.leftIndex]
  );

  const [officialDetail, setOfficialDetail] = useState<OfficialOduDetail | null>(null);
  const [loadingOfficial, setLoadingOfficial] = useState<boolean>(Boolean(officialMeta));
  const [officialError, setOfficialError] = useState<string | null>(null);

  const [expandedPatakis, setExpandedPatakis] = useState<Set<string>>(() => new Set());
  const [patakiFilter, setPatakiFilter] = useState('');
  const [textQuery, setTextQuery] = useState('');
  const [onlyMatches, setOnlyMatches] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  const [progress, setProgress] = useState(0);
  const [draftNote, setDraftNote] = useState(note);
  const [noteSaved, setNoteSaved] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  const officialPatakiCount = officialDetail?.patakies.length ?? officialMeta?.patakiCount ?? 0;

  const jumpLinks = useMemo(() => {
    const links: { id: string; label: string }[] = [
      { id: 'rezo', label: 'Rezo' },
      { id: 'nace', label: 'Nace' },
      { id: 'refranes', label: 'Refranes' },
      {
        id: 'pataki',
        label: officialPatakiCount > 0 ? `Patakís (${officialPatakiCount})` : 'Patakís',
      },
      { id: 'texto-completo', label: 'Texto completo' },
    ];
    if (odu.treatise) {
      links.push({ id: 'dice-ifa', label: 'Dice Ifá' });
      links.push({ id: 'ewes', label: 'Ewes' });
      links.push({ id: 'ebo', label: 'Ebó' });
    } else {
      links.push({ id: 'ewes', label: 'Ewes' });
    }
    links.push({ id: 'apuntes', label: 'Apuntes' });
    return links;
  }, [odu.treatise, officialPatakiCount]);

  const [activeSection, setActiveSection] = useState(jumpLinks[0].id);

  // Carga bajo demanda del registro oficial íntegro del Odu
  useEffect(() => {
    let cancelled = false;
    setPatakiFilter('');
    setTextQuery('');
    setOnlyMatches(false);
    setCopiedText(false);
    setOfficialError(null);

    if (!officialMeta) {
      setOfficialDetail(null);
      setLoadingOfficial(false);
      return;
    }

    setLoadingOfficial(true);
    fetchOfficialOdu(officialMeta.id)
      .then((detail) => {
        if (cancelled) return;
        setOfficialDetail(detail);
        // Expandir los 2 primeros patakís por defecto para lectura inmediata
        const initialOpen = new Set<string>();
        detail.patakies.slice(0, 2).forEach((p) => initialOpen.add(p.id));
        setExpandedPatakis(initialOpen);
        setLoadingOfficial(false);
      })
      .catch(() => {
        if (cancelled) return;
        setOfficialDetail(null);
        setOfficialError('No se pudo cargar el texto completo oficial de este signo.');
        setLoadingOfficial(false);
      });

    return () => {
      cancelled = true;
    };
  }, [officialMeta]);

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

  // Anterior / siguiente siguiendo la numeración oficial (1–256)
  const officialIdx = officialMeta
    ? OFFICIAL_ODU_MANIFEST.findIndex((m) => m.id === officialMeta.id)
    : -1;
  const prevMeta =
    officialIdx >= 0
      ? OFFICIAL_ODU_MANIFEST[
          (officialIdx - 1 + OFFICIAL_ODU_MANIFEST.length) % OFFICIAL_ODU_MANIFEST.length
        ]
      : null;
  const nextMeta =
    officialIdx >= 0
      ? OFFICIAL_ODU_MANIFEST[(officialIdx + 1) % OFFICIAL_ODU_MANIFEST.length]
      : null;
  const prevOdu = prevMeta ? getOduByPair(prevMeta.rightIndex, prevMeta.leftIndex) : odu;
  const nextOdu = nextMeta ? getOduByPair(nextMeta.rightIndex, nextMeta.leftIndex) : odu;

  // Datos priorizados desde la base oficial
  const displayTitle = officialMeta?.nombre ?? odu.name;
  const displayNumber = officialMeta?.numero ?? odu.number;
  const displayCasa = officialMeta?.casa ?? rightMeyi.shortName;
  const displayRezo = officialDetail?.rezo?.trim() || odu.treatise?.rezo || '';
  const displaySuyere = officialDetail?.suyere?.trim() || odu.treatise?.suyere || '';
  const displayNace =
    officialDetail && officialDetail.nace.length > 0
      ? officialDetail.nace
      : odu.treatise?.nace ?? [];
  const displayRefranes =
    officialDetail && officialDetail.refranes.length > 0
      ? officialDetail.refranes
      : odu.treatise?.refranes ?? odu.refranes;

  const filteredOfficialPatakis = useMemo(() => {
    const list = officialDetail?.patakies ?? [];
    const q = normalizeSearch(patakiFilter);
    if (!q) return list;
    return list.filter((p) => normalizeSearch(`${p.title} ${p.content}`).includes(q));
  }, [officialDetail, patakiFilter]);

  // Divide el texto completo oficial en bloques legibles para lectura y búsqueda
  const fullTextBlocks = useMemo(() => {
    const raw = officialDetail?.texto ?? '';
    if (!raw) return [];
    return raw
      .split(/\n{2,}/)
      .map((b) => b.trim())
      .filter(Boolean);
  }, [officialDetail]);

  const normalizedTextQuery = normalizeSearch(textQuery);

  const matchingBlockCount = useMemo(() => {
    if (!normalizedTextQuery) return 0;
    return fullTextBlocks.filter((b) => normalizeSearch(b).includes(normalizedTextQuery)).length;
  }, [fullTextBlocks, normalizedTextQuery]);

  const renderedBlocks = useMemo(() => {
    if (!normalizedTextQuery || !onlyMatches) return fullTextBlocks;
    return fullTextBlocks.filter((b) => normalizeSearch(b).includes(normalizedTextQuery));
  }, [fullTextBlocks, normalizedTextQuery, onlyMatches]);

  const togglePataki = (id: string) => {
    setExpandedPatakis((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAllPatakis = () => {
    setExpandedPatakis(new Set((officialDetail?.patakies ?? []).map((p) => p.id)));
  };

  const collapseAllPatakis = () => {
    setExpandedPatakis(new Set());
  };

  const handleCopyFullText = async () => {
    if (!officialDetail?.texto) return;
    try {
      await navigator.clipboard.writeText(officialDetail.texto);
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 1800);
    } catch {
      // Sin acceso al portapapeles
    }
  };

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

          <p className="font-serif text-sm font-medium text-[#FBF5E6] truncate">
            #{String(displayNumber).padStart(3, '0')} · {displayTitle}
          </p>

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

      {/* Menú fijo de secciones */}
      <nav
        ref={navRef}
        aria-label="Índice del tratado"
        className="sticky top-12 z-30 h-10 bg-[#102C1C]/95 backdrop-blur-md border-b border-[#D4A94E]/35"
      >
        <div className="max-w-3xl mx-auto h-full px-4 sm:px-6 flex items-center gap-4 overflow-x-auto no-scrollbar text-xs font-medium">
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

      <article className="relative z-10 max-w-3xl mx-auto px-5 sm:px-6 pt-7 pb-20">
        {/* Cabecera editorial: nombre | ékuele pequeño buscador | patrón binario y marca del Odu */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 sm:gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-[#F2CE6B]/95 tabular-nums">
              Casa: {displayCasa} · N.º {String(displayNumber).padStart(3, '0')} de 256 ·{' '}
              {odu.isMeyi ? 'Meyi mayor' : 'Omoluo'}
            </p>
            <h1 className="font-serif text-[32px] sm:text-[38px] font-medium text-[#FBF5E6] leading-[1.08] tracking-tight mt-2 text-balance">
              {displayTitle}
            </h1>
            <p className="text-sm sm:text-base text-[#EFE6CF]/85 mt-1.5">
              {odu.name !== displayTitle ? `${odu.name} · ` : ''}
              {odu.standardCombo}
              {officialMeta?.subtitulo ? ` · ${officialMeta.subtitulo}` : ''}
            </p>
            <p className="text-xs text-[#D8CBB0] mt-1.5 tabular-nums">
              Derecha (1.ª): {rightMeyi.shortName} · Izquierda (2.ª): {leftMeyi.shortName}
              {officialMeta
                ? ` · págs. ${officialMeta.paginas} · ${officialMeta.palabras.toLocaleString('es-ES')} palabras`
                : ''}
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
              {officialMeta ? (
                <pre
                  aria-label={`Patrón binario ${officialMeta.patronBinario.replace(/\n/g, ' / ')}`}
                  className="font-mono text-[10.5px] leading-[1.18] text-[#F2CE6B] bg-[#0C2115]/80 border border-[#D4A94E]/35 rounded px-2 py-0.5 tabular-nums"
                >
                  {officialMeta.patronBinario}
                </pre>
              ) : null}
              <span className="text-[10px] font-semibold text-[#F2CE6B] inline-flex items-center gap-1 whitespace-nowrap">
                <SlidersVertical className="w-2.5 h-2.5" aria-hidden="true" />
                <span>Ékuele</span>
              </span>
            </button>
          </div>
        </div>

        {/* Cuerpo del documento */}
        <div className={`mt-8 space-y-10 text-[#EFE6CF]/95 ${FONT_CLASS[fontScale]}`}>
          {/* REZO Y DESCRIPCIÓN */}
          <section id="rezo" className="scroll-mt-[104px] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif text-xl font-medium text-[#FBF5E6]">Rezo y descripción</h2>
              {displayRezo ? (
                <AudioReadButton
                  text={`${displayTitle}. ${displayRezo}. ${displaySuyere}`}
                  label="Escuchar rezo"
                  compact
                />
              ) : null}
            </div>
            {loadingOfficial && !displayRezo ? (
              <p className="text-sm text-[#D8CBB0]">Cargando rezo oficial…</p>
            ) : displayRezo ? (
              <p className="font-serif italic text-[#FBF5E6] bg-[#163B27]/90 border border-[#D4A94E]/35 rounded-xl px-5 py-4 leading-relaxed">
                {displayRezo}
              </p>
            ) : null}
            {displaySuyere ? (
              <p className="text-sm text-[#D8CBB0]">
                <span className="font-medium text-[#F2CE6B]">Súyere: </span>
                <span className="font-serif italic text-[#FBF5E6]/92">{displaySuyere}</span>
              </p>
            ) : null}
            {odu.treatise?.descripcion?.length ? (
              <div className="space-y-4 pt-1">
                {odu.treatise.descripcion.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            ) : (
              <p>{odu.summary}</p>
            )}
          </section>

          {/* NACE */}
          <section id="nace" className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28">
            <h2 className="font-serif text-xl font-medium text-[#FBF5E6] mb-4">
              En este Odu nace
            </h2>
            {displayNace.length > 0 ? (
              <ol className="space-y-2.5">
                {displayNace.map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="font-mono text-xs text-[#F2CE6B] pt-1.5 tabular-nums shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-[#D8CBB0]">
                Consulte la sección <a href="#texto-completo" className="text-[#F2CE6B] underline">Texto completo</a> abajo para ver todos los detalles de nacimiento de este signo en el documento original.
              </p>
            )}
          </section>

          {/* REFRANES */}
          <section id="refranes" className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28">
            <h2 className="font-serif text-xl font-medium text-[#FBF5E6] mb-4">Refranes</h2>
            <ul className="space-y-4 py-1">
              {displayRefranes.map((ref, i) => (
                <li
                  key={i}
                  className="font-serif italic text-[1.15em] leading-snug text-[#FBF5E6]"
                >
                  «{ref}»
                </li>
              ))}
            </ul>
          </section>

          {/* PATAKÍS OFICIALES (EXCLUSIVAMENTE DE ESTE ODU, SIN MEZCLA) */}
          <section id="pataki" className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-[#F2CE6B]">
                  Base oficial · Sin mezclar con otros signos
                </p>
                <h2 className="font-serif text-2xl font-medium text-[#FBF5E6] mt-0.5">
                  Patakís de {displayTitle}{' '}
                  {officialDetail ? (
                    <span className="text-base font-normal text-[#F2CE6B] tabular-nums">
                      ({officialDetail.patakies.length})
                    </span>
                  ) : null}
                </h2>
              </div>

              {officialDetail && officialDetail.patakies.length > 1 ? (
                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={expandAllPatakis}
                    className="px-2.5 py-1.5 rounded-lg border border-[#D4A94E]/35 bg-[#163B27]/80 hover:bg-[#1D4C32] text-[#F2CE6B] cursor-pointer"
                  >
                    Expandir todos
                  </button>
                  <button
                    type="button"
                    onClick={collapseAllPatakis}
                    className="px-2.5 py-1.5 rounded-lg border border-[#D4A94E]/35 bg-[#163B27]/80 hover:bg-[#1D4C32] text-[#EFE6CF] cursor-pointer"
                  >
                    Contraer
                  </button>
                </div>
              ) : null}
            </div>

            {officialDetail && officialDetail.patakies.length > 5 ? (
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#D8CBB0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={patakiFilter}
                  onChange={(e) => setPatakiFilter(e.target.value)}
                  placeholder={`Filtrar entre los ${officialDetail.patakies.length} patakís de ${displayTitle}...`}
                  className="w-full min-h-[40px] pl-9 pr-9 rounded-xl border border-[#D4A94E]/35 bg-[#0C2115]/85 text-sm text-[#FBF5E6] placeholder:text-[#D8CBB0]/65 focus:outline-none focus:ring-2 focus:ring-[#E5B84B]/50"
                />
                {patakiFilter ? (
                  <button
                    type="button"
                    onClick={() => setPatakiFilter('')}
                    aria-label="Limpiar filtro de patakís"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 text-[#D8CBB0] hover:text-[#FBF5E6] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            ) : null}

            {loadingOfficial ? (
              <p className="text-sm text-[#D8CBB0] py-4">Cargando patakís oficiales…</p>
            ) : officialError ? (
              <p className="text-sm text-amber-200 py-4">{officialError}</p>
            ) : filteredOfficialPatakis.length > 0 ? (
              <div className="space-y-3">
                {filteredOfficialPatakis.map((pk) => {
                  const isOpen = expandedPatakis.has(pk.id) || Boolean(patakiFilter.trim());
                  return (
                    <div
                      key={pk.id}
                      className="rounded-xl border border-[#D4A94E]/35 bg-[#133522]/92 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => togglePataki(pk.id)}
                        aria-expanded={isOpen}
                        className="w-full px-4 py-3.5 text-left flex items-start justify-between gap-3 hover:bg-[#19462D] transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <span className="text-[11px] font-medium text-[#F2CE6B] tabular-nums">
                            Patakí {String(pk.numero).padStart(2, '0')}
                          </span>
                          <h3 className="font-serif text-[18px] font-medium text-[#FBF5E6] leading-snug mt-0.5">
                            {pk.title}
                          </h3>
                          {!isOpen && pk.preview ? (
                            <p className="text-xs text-[#D8CBB0] line-clamp-2 mt-1">
                              {pk.preview}
                            </p>
                          ) : null}
                        </div>
                        <span className="shrink-0 text-[#F2CE6B] pt-1">
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          )}
                        </span>
                      </button>

                      {isOpen ? (
                        <div className="px-4 pb-4 pt-1 border-t border-[#D4A94E]/22 text-[0.94em] leading-[1.76] whitespace-pre-line break-words text-[#EFE6CF]/95">
                          {pk.content}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-[#D8CBB0]">
                {patakiFilter
                  ? 'Ningún patakí coincide con ese filtro.'
                  : 'No se detectaron encabezados numerados de patakí para este signo; el texto completo está disponible en la siguiente sección.'}
              </p>
            )}
          </section>

          {/* TEXTO COMPLETO OFICIAL ÍNTEGRO */}
          <section
            id="texto-completo"
            className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28 space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#F2CE6B]">
                  Documento oficial · {OFFICIAL_DB_INFO.documentoOrigen}
                </p>
                <h2 className="font-serif text-2xl font-medium text-[#FBF5E6] mt-0.5">
                  Texto completo de {displayTitle}
                </h2>
                {officialMeta ? (
                  <p className="text-xs text-[#D8CBB0] mt-1 tabular-nums">
                    Casa: {officialMeta.casa} · N.º {officialMeta.numero} de 256 · págs.{' '}
                    {officialMeta.paginas} · {officialMeta.palabras.toLocaleString('es-ES')} palabras
                  </p>
                ) : null}
              </div>

              {officialDetail?.texto ? (
                <button
                  type="button"
                  onClick={handleCopyFullText}
                  className="min-h-[36px] px-3 rounded-lg border border-[#D4A94E]/40 bg-[#163B27]/90 hover:bg-[#1D4C32] text-xs font-medium text-[#F2CE6B] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  {copiedText ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiar texto</span>
                    </>
                  )}
                </button>
              ) : null}
            </div>

            {officialDetail?.texto ? (
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
                  <div className="relative flex-1">
                    <Search
                      className="w-4 h-4 text-[#D8CBB0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={textQuery}
                      onChange={(e) => {
                        setTextQuery(e.target.value);
                        if (!e.target.value.trim()) setOnlyMatches(false);
                      }}
                      placeholder="Buscar dentro del texto completo de este Odu..."
                      aria-label="Buscar dentro del texto completo"
                      className="w-full min-h-[40px] pl-9 pr-9 rounded-xl border border-[#D4A94E]/35 bg-[#0C2115]/85 text-sm text-[#FBF5E6] placeholder:text-[#D8CBB0]/65 focus:outline-none focus:ring-2 focus:ring-[#E5B84B]/50"
                    />
                    {textQuery ? (
                      <button
                        type="button"
                        onClick={() => {
                          setTextQuery('');
                          setOnlyMatches(false);
                        }}
                        aria-label="Limpiar búsqueda en el texto"
                        className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 text-[#D8CBB0] hover:text-[#FBF5E6] cursor-pointer"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>

                  {normalizedTextQuery ? (
                    <button
                      type="button"
                      onClick={() => setOnlyMatches((v) => !v)}
                      className={`min-h-[40px] px-3 rounded-xl border text-xs font-medium whitespace-nowrap cursor-pointer ${
                        onlyMatches
                          ? 'bg-[#E5B84B] text-[#0C2115] border-[#E5B84B]'
                          : 'bg-[#163B27]/90 text-[#F2CE6B] border-[#D4A94E]/40 hover:bg-[#1D4C32]'
                      }`}
                    >
                      {matchingBlockCount} {matchingBlockCount === 1 ? 'bloque' : 'bloques'}
                      {onlyMatches ? ' · Ver todo' : ' · Solo coincidencias'}
                    </button>
                  ) : null}
                </div>

                <div className="rounded-2xl border border-[#D4A94E]/35 bg-[#0C2115]/82 p-4 sm:p-6 space-y-4 max-h-[75dvh] overflow-y-auto">
                  {renderedBlocks.length > 0 ? (
                    renderedBlocks.map((block, idx) => {
                      const matches =
                        normalizedTextQuery.length > 0 &&
                        normalizeSearch(block).includes(normalizedTextQuery);
                      return (
                        <p
                          key={idx}
                          className={`text-[0.88em] leading-[1.72] whitespace-pre-wrap break-words font-serif ${
                            matches
                              ? 'bg-[#E5B84B]/16 border-l-2 border-[#F2CE6B] pl-3 py-1.5 rounded-r-lg text-[#FBF5E6]'
                              : 'text-[#EFE6CF]/92'
                          }`}
                        >
                          {block}
                        </p>
                      );
                    })
                  ) : (
                    <p className="text-sm text-[#D8CBB0]">
                      No se encontraron coincidencias para «{textQuery}» dentro de este Odu.
                    </p>
                  )}
                </div>
              </div>
            ) : loadingOfficial ? (
              <p className="text-sm text-[#D8CBB0] py-4">
                Cargando el texto completo oficial de {displayTitle}…
              </p>
            ) : (
              <p className="text-sm text-amber-200 py-4">
                {officialError ?? 'No hay texto oficial disponible para este registro.'}
              </p>
            )}
          </section>

          {/* GUÍA DE ESTUDIO: DICE IFÁ, IRÉ / OSOGBO, EWES Y EBÓ */}
          {odu.treatise ? (
            <>
              <section
                id="dice-ifa"
                className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28 space-y-5"
              >
                <div>
                  <p className="text-xs font-medium text-[#F2CE6B]">Guía de estudio</p>
                  <h2 className="font-serif text-xl font-medium text-[#FBF5E6] mt-0.5">
                    Dice Ifá
                  </h2>
                </div>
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
              </section>

              <section id="ebo" className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28">
                <h2 className="font-serif text-xl font-medium text-[#FBF5E6] mb-4">
                  Ebó y atenciones de estudio
                </h2>
                {canViewEbo ? (
                  <>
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
                  </>
                ) : (
                  <div className="rounded-2xl border border-[#D4A94E]/45 bg-[#133522]/85 backdrop-blur-md p-5 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#FFD84D]/18 border border-[#FFD84D]/40 text-[#FFD84D] inline-flex items-center justify-center shrink-0">
                        <Lock className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-serif text-base font-medium text-[#FBF5E6]">
                          Obras y ebós reservados para iniciados o Membresía Pro
                        </h3>
                        <p className="text-xs text-[#D8CBB0] leading-relaxed">
                          El Rezo, Nace, Refranes, Patakís y texto completo siguen abiertos para su
                          estudio. Para consultar obras y ebós rituales, inicie sesión o active la
                          Membresía Estudio Pro / Vitalicia (100% sin anuncios).
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {!user && onRequireLogin ? (
                        <button
                          type="button"
                          onClick={onRequireLogin}
                          className="min-h-[38px] px-4 rounded-xl bg-white/12 hover:bg-white/20 border border-white/25 text-xs font-semibold text-[#FFF9E6] inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Entrar</span>
                        </button>
                      ) : null}
                      {onOpenMemberships ? (
                        <button
                          type="button"
                          onClick={onOpenMemberships}
                          className="min-h-[38px] px-4 rounded-xl bg-[#FFD84D] hover:bg-[#FFE600] text-[#2B4D27] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Crown className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Ver Membresía Pro</span>
                        </button>
                      ) : null}
                    </div>
                  </div>
                )}
                <p className="text-xs text-[#D8CBB0] mt-4 leading-relaxed">
                  Nota: las indicaciones de ebó se muestran con fines de lectura y estudio. Toda
                  ceremonia o consagración debe determinarse y realizarse con un babalawo consagrado.
                </p>
              </section>
            </>
          ) : (
            <section id="ewes" className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28">
              <h2 className="font-serif text-xl font-medium text-[#FBF5E6] mb-4">
                Orishas, ewes y patas constituyentes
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

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onOpenOdu(rightMeyiOdu.id)}
                  className="text-left rounded-xl border border-[#D4A94E]/35 bg-[#163B27]/90 p-3.5 hover:bg-[#1D4C32] hover:border-[#F2CE6B]/70 transition-colors cursor-pointer"
                >
                  <span className="text-[11px] font-medium text-[#F2CE6B]">1.ª pata · Derecha</span>
                  <p className="font-serif text-base font-medium text-[#FBF5E6] mt-0.5">
                    {rightMeyi.fullName}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenOdu(leftMeyiOdu.id)}
                  className="text-left rounded-xl border border-[#D4A94E]/35 bg-[#163B27]/90 p-3.5 hover:bg-[#1D4C32] hover:border-[#F2CE6B]/70 transition-colors cursor-pointer"
                >
                  <span className="text-[11px] font-medium text-[#EFE6CF]/85">
                    2.ª pata · Izquierda
                  </span>
                  <p className="font-serif text-base font-medium text-[#FBF5E6] mt-0.5">
                    {leftMeyi.fullName}
                  </p>
                </button>
              </div>
            </section>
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
              placeholder={`Escriba aquí sus notas sobre ${displayTitle}...`}
              aria-label={`Apuntes personales sobre ${displayTitle}`}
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

        {/* Navegación anterior / siguiente (numeración oficial 1–256) */}
        <nav
          aria-label="Odu anterior y siguiente"
          className="mt-10 pt-6 border-t border-[#D4A94E]/28 flex items-center justify-between gap-4"
        >
          <button
            type="button"
            onClick={() => onOpenOdu(prevOdu.id)}
            className="text-left group min-w-0 cursor-pointer"
          >
            <span className="text-xs text-[#D8CBB0] inline-flex items-center gap-1 tabular-nums">
              <ArrowLeft className="w-3.5 h-3.5 text-[#F2CE6B]" aria-hidden="true" />
              Anterior {prevMeta ? `#${prevMeta.numero}` : ''}
            </span>
            <span className="block font-serif text-sm sm:text-base font-medium text-[#FBF5E6] group-hover:text-[#F2CE6B] truncate">
              {prevMeta?.nombre ?? prevOdu.name}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenOdu(nextOdu.id)}
            className="text-right group min-w-0 cursor-pointer"
          >
            <span className="text-xs text-[#D8CBB0] inline-flex items-center justify-end gap-1 tabular-nums">
              Siguiente {nextMeta ? `#${nextMeta.numero}` : ''}
              <ArrowRight className="w-3.5 h-3.5 text-[#F2CE6B]" aria-hidden="true" />
            </span>
            <span className="block font-serif text-sm sm:text-base font-medium text-[#FBF5E6] group-hover:text-[#F2CE6B] truncate">
              {nextMeta?.nombre ?? nextOdu.name}
            </span>
          </button>
        </nav>

        <AdBanner
          placement="bottom-reader"
          variant="estera"
          onUpgrade={onOpenMemberships ?? onBack}
        />
      </article>
    </div>
  );
}
