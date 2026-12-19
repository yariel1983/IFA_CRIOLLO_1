import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Bookmark, Minus, Plus, Trash2 } from 'lucide-react';
import { FontScale, NotationMode, TreatiseDoc } from '../types';
import { MEYIS } from '../data/meyis';
import { ESTERA_IMAGE } from '../data/treatiseDocs';
import { getOduByPair } from '../data/oduIndex';
import { OduMark } from './OduMark';
import { SafeImage } from './SafeImage';

interface DocReaderProps {
  doc: TreatiseDoc;
  notation: NotationMode;
  fontScale: FontScale;
  isBookmarked: boolean;
  onBack: () => void;
  onToggleBookmark: () => void;
  onChangeFontScale: (scale: FontScale) => void;
  onDeleteCustomDoc?: (docId: string) => void;
  onOpenOdu: (oduId: string) => void;
}

const FONT_CLASS: Record<FontScale, string> = {
  sm: 'text-[15px] leading-[1.72]',
  md: 'text-[17px] leading-[1.78]',
  lg: 'text-[19px] leading-[1.82]',
};

const SCALES: FontScale[] = ['sm', 'md', 'lg'];

function shortenHeading(heading: string): string {
  const cleaned = heading.replace(/^\d+[\.\)\-–—]\s*/, '').trim();
  if (cleaned.length <= 26) return cleaned;
  const cut = cleaned.slice(0, 24);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 10 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

export function DocReader({
  doc,
  notation,
  fontScale,
  isBookmarked,
  onBack,
  onToggleBookmark,
  onChangeFontScale,
  onDeleteCustomDoc,
  onOpenOdu,
}: DocReaderProps) {
  const jumpLinks = useMemo(() => {
    const links = doc.sections.map((section, idx) => ({
      id: `doc-sec-${idx}`,
      label: shortenHeading(section.heading),
    }));
    if (doc.id === 'jerarquia-meyis-igbo') {
      links.push({ id: 'tabla-meyis', label: '16 Meyis' });
    }
    return links;
  }, [doc.id, doc.sections]);

  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(jumpLinks[0]?.id ?? '');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setConfirmDelete(false);
    setActiveSection(jumpLinks[0]?.id ?? '');
  }, [doc.id, jumpLinks]);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(
        total <= 0 ? 0 : Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100))),
      );

      if (jumpLinks.length === 0) return;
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
  }, [doc.id, jumpLinks]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || !activeSection) return;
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

          <p className="font-serif text-sm font-medium text-[#FBF5E6] truncate">{doc.title}</p>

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
              aria-label={isBookmarked ? 'Quitar de guardados' : 'Guardar documento'}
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

      {/* Menú fijo de secciones del documento */}
      {jumpLinks.length > 0 ? (
        <nav
          ref={navRef}
          aria-label="Índice del documento"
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
      ) : null}

      <article className="relative z-10 max-w-2xl mx-auto px-5 sm:px-6 pt-7 pb-20">
        <p className="text-xs text-[#F2CE6B]/90">
          {doc.isCustom ? 'Libreta personal' : doc.category} ·{' '}
          <span className="tabular-nums">{doc.readMinutes} min de lectura</span>
        </p>
        <h1 className="font-serif text-[30px] sm:text-[40px] font-medium text-[#FBF5E6] leading-[1.1] tracking-tight mt-2 text-balance">
          {doc.title}
        </h1>
        <p className="text-base text-[#EFE6CF]/85 leading-relaxed mt-3">{doc.subtitle}</p>
        <p className="text-xs text-[#D8CBB0] mt-3 italic">{doc.source}</p>

        {doc.coverImage ? (
          <figure className="mt-7">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#D4A94E]/35 bg-[#163B27]/90">
              <SafeImage
                src={doc.coverImage}
                alt={doc.coverAlt ?? doc.title}
                fallbackLabel={doc.title}
                className="w-full h-full object-cover"
              />
            </div>
            {doc.coverAlt ? (
              <figcaption className="text-xs font-serif italic text-[#D8CBB0] mt-2">
                {doc.coverAlt}
              </figcaption>
            ) : null}
          </figure>
        ) : null}

        <div className={`mt-9 space-y-10 text-[#EFE6CF]/95 ${FONT_CLASS[fontScale]}`}>
          {doc.sections.map((section, idx) => (
            <section
              key={idx}
              id={`doc-sec-${idx}`}
              className={
                idx > 0
                  ? 'scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28 space-y-4'
                  : 'scroll-mt-[104px] space-y-4'
              }
            >
              <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#FBF5E6]">
                {section.heading}
              </h2>
              {section.paragraphs?.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {section.items?.length ? (
                <dl className="divide-y divide-[#D4A94E]/24 text-[0.94em]">
                  {section.items.map((item, i) => (
                    <div key={i} className="py-3.5 space-y-1">
                      <dt className="font-serif font-medium text-[#F2CE6B] text-[1.04em]">
                        {item.label}
                      </dt>
                      <dd className="text-[#EFE6CF]/92 leading-relaxed">{item.detail}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {section.quote ? (
                <blockquote className="py-4 px-5 rounded-xl border border-[#D4A94E]/35 bg-[#163B27]/90 font-serif italic text-[1.08em] text-[#FBF5E6] leading-relaxed">
                  {section.quote}
                </blockquote>
              ) : null}
            </section>
          ))}

          {/* Tabla interactiva de los 16 Meyi dentro del tratado de jerarquía */}
          {doc.id === 'jerarquia-meyis-igbo' ? (
            <section
              id="tabla-meyis"
              className="scroll-mt-[104px] pt-8 border-t border-[#D4A94E]/28"
            >
              <h2 className="font-serif text-xl font-medium text-[#FBF5E6] mb-4">
                Tabla de antigüedad (pulse para leer)
              </h2>
              <div className="divide-y divide-[#D4A94E]/24 border-y border-[#D4A94E]/30">
                {MEYIS.map((m) => {
                  const meyiOdu = getOduByPair(m.index, m.index);
                  return (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => onOpenOdu(meyiOdu.id)}
                      className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-[#19422B]/80 px-2 rounded-lg transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-xs text-[#F2CE6B] tabular-nums w-5 shrink-0">
                          {String(m.rank).padStart(2, '0')}
                        </span>
                        <OduMark
                          rightBits={m.bits}
                          leftBits={m.bits}
                          notation={notation}
                          size="xs"
                          tone="estera"
                        />
                        <div className="min-w-0">
                          <span className="block font-serif text-base font-medium text-[#FBF5E6] truncate">
                            {m.fullName}
                          </span>
                          <span className="block text-xs text-[#D8CBB0] truncate">
                            {m.polaridad} · {m.orishas.slice(0, 3).join(', ')}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-[#F2CE6B] shrink-0">Leer</span>
                    </button>
                  );
                })}
              </div>
            </section>
          ) : null}
        </div>

        {/* Eliminación segura para documentos personales */}
        {doc.isCustom && onDeleteCustomDoc ? (
          <div className="mt-14 pt-6 border-t border-[#D4A94E]/28">
            {!confirmDelete ? (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="min-h-[40px] px-3 rounded-lg text-xs font-medium text-red-300 hover:bg-red-500/15 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Eliminar este documento</span>
              </button>
            ) : (
              <div className="flex items-center justify-between gap-3 flex-wrap p-4 rounded-xl border border-[#D4A94E]/35 bg-[#163B27]/90">
                <p className="text-sm text-[#FBF5E6]">¿Eliminar «{doc.title}» de este dispositivo?</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="min-h-[38px] px-3 text-xs font-medium text-[#D8CBB0] hover:text-[#FBF5E6] cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteCustomDoc(doc.id)}
                    className="min-h-[38px] px-4 rounded-lg bg-red-700 text-white text-xs font-medium hover:bg-red-800 cursor-pointer"
                  >
                    Confirmar eliminación
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : null}
      </article>
    </div>
  );
}
