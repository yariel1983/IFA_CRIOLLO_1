import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import {
  fetchOfficialOdu,
  fetchOfficialPatakis,
  getOfficialMetaById,
  OFFICIAL_CASAS,
  OFFICIAL_DB_INFO,
  OfficialPatakiItem,
} from '../utils/officialDb';
import { getOduByPair } from '../data/oduIndex';
import { AudioReadButton } from './AudioReadButton';

export interface PatakiSearchItem {
  id: string;
  title: string;
  odu: string;
  oduId?: string;
  oduNumero?: number;
  casa?: string;
  refran?: string;
  content?: string;
  description?: string;
  category?: string;
  patakiNum?: number;
}

interface PatakisSearchAndFilterProps {
  patakis?: PatakiSearchItem[];
  onOpenOdu?: (oduId: string) => void;
}

const PAGE_SIZE = 36;

/**
 * Componente de búsqueda y filtrado de patakís sobre la base oficial de 256 Odus.
 */
export function PatakisSearchAndFilter({
  patakis: externalPatakis,
  onOpenOdu,
}: PatakisSearchAndFilterProps) {
  const [loadedPatakis, setLoadedPatakis] = useState<OfficialPatakiItem[]>([]);
  const [loading, setLoading] = useState(!externalPatakis?.length);
  const [error, setError] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCasa, setSelectedCasa] = useState('ALL');
  const [selectedOdu, setSelectedOdu] = useState('ALL');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [activeItem, setActiveItem] = useState<PatakiSearchItem | null>(null);
  const [fullContent, setFullContent] = useState<string>('');
  const [loadingFull, setLoadingFull] = useState(false);

  useEffect(() => {
    if (externalPatakis && externalPatakis.length > 0) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetchOfficialPatakis()
      .then((list) => {
        if (!cancelled) {
          setLoadedPatakis(list);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('No se pudo cargar la base de patakís.');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [externalPatakis]);

  const patakis: PatakiSearchItem[] =
    externalPatakis && externalPatakis.length > 0 ? externalPatakis : loadedPatakis;

  const uniqueOdus = useMemo(() => {
    const source =
      selectedCasa === 'ALL' ? patakis : patakis.filter((p) => p.casa === selectedCasa);
    const seen = new Set<string>();
    const list: string[] = [];
    for (const p of source) {
      if (p.odu && !seen.has(p.odu)) {
        seen.add(p.odu);
        list.push(p.odu);
      }
    }
    return ['ALL', ...list];
  }, [patakis, selectedCasa]);

  const filteredPatakis = useMemo(() => {
    const term = searchTerm
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    return patakis.filter((item) => {
      if (selectedCasa !== 'ALL' && item.casa !== selectedCasa) return false;
      if (selectedOdu !== 'ALL' && item.odu !== selectedOdu) return false;
      if (!term) return true;
      const haystack = `${item.title ?? ''} ${item.content ?? ''} ${item.description ?? ''} ${item.odu ?? ''} ${item.refran ?? ''} ${item.casa ?? ''}`
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      return haystack.includes(term);
    });
  }, [patakis, searchTerm, selectedCasa, selectedOdu]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchTerm, selectedCasa, selectedOdu]);

  const handleOpenPataki = async (item: PatakiSearchItem) => {
    setActiveItem(item);
    setFullContent(item.content || item.description || '');
    if (!item.oduId) return;
    setLoadingFull(true);
    try {
      const detail = await fetchOfficialOdu(item.oduId);
      const found =
        detail.patakies.find((p) => p.id === item.id) ??
        detail.patakies.find((p) => p.numero === item.patakiNum);
      if (found) {
        setFullContent(found.content);
      }
    } catch {
      // Mantiene el resumen ya cargado
    } finally {
      setLoadingFull(false);
    }
  };

  const handleJumpToOdu = (officialId?: string) => {
    if (!officialId || !onOpenOdu) return;
    const meta = getOfficialMetaById(officialId);
    if (!meta) return;
    const oduEntry = getOduByPair(meta.rightIndex, meta.leftIndex);
    setActiveItem(null);
    onOpenOdu(oduEntry.id);
  };

  const shown = filteredPatakis.slice(0, visibleCount);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-16 space-y-5">
      <div>
        <p className="text-xs font-medium text-orula-ink">
          Base oficial · {OFFICIAL_DB_INFO.documentoOrigen}
        </p>
        <h1 className="font-serif text-[28px] sm:text-[36px] font-medium text-ink leading-tight mt-1">
          Patakís de los 256 Odus
        </h1>
        <p className="text-sm text-muted mt-1 max-w-2xl">
          Busca por título, contenido, refrán, casa u Odu entre los{' '}
          <span className="tabular-nums font-medium text-ink">
            {patakis.length || OFFICIAL_DB_INFO.totalPatakies}
          </span>{' '}
          relatos extraídos directamente del tratado oficial sin mezclar signos.
        </p>
      </div>

      {/* Barra de búsqueda y filtros */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Buscar patakís por título, contenido, refrán u Odu..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Buscar patakís"
            className="w-full min-h-[44px] pl-10 pr-4 rounded-xl border border-line bg-surface text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-orula/35"
          />
        </div>

        <select
          value={selectedCasa}
          onChange={(e) => {
            setSelectedCasa(e.target.value);
            setSelectedOdu('ALL');
          }}
          aria-label="Filtrar por casa"
          className="min-h-[44px] px-3.5 rounded-xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-orula/35 md:w-[190px]"
        >
          <option value="ALL">Todas las casas (16)</option>
          {OFFICIAL_CASAS.map((casa) => (
            <option key={casa} value={casa}>
              {casa}
            </option>
          ))}
        </select>

        <select
          value={selectedOdu}
          onChange={(e) => setSelectedOdu(e.target.value)}
          aria-label="Filtrar por Odu"
          className="min-h-[44px] px-3.5 rounded-xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-orula/35 md:w-[210px]"
        >
          <option value="ALL">Todos los Odus</option>
          {uniqueOdus
            .filter((o) => o !== 'ALL')
            .map((odu) => (
              <option key={odu} value={odu}>
                {odu}
              </option>
            ))}
        </select>
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm text-muted">Cargando patakís oficiales…</div>
      ) : error ? (
        <div className="py-12 text-center text-sm text-red-700 dark:text-red-400">{error}</div>
      ) : (
        <>
          <div className="flex items-center justify-between text-xs text-muted">
            <span className="tabular-nums">
              {filteredPatakis.length} {filteredPatakis.length === 1 ? 'patakí encontrado' : 'patakís encontrados'}
            </span>
            {(searchTerm || selectedCasa !== 'ALL' || selectedOdu !== 'ALL') ? (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCasa('ALL');
                  setSelectedOdu('ALL');
                }}
                className="text-orula-ink font-medium hover:underline cursor-pointer"
              >
                Limpiar filtros
              </button>
            ) : null}
          </div>

          <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {shown.length > 0 ? (
              shown.map((pataki, index) => (
                <button
                  key={pataki.id || index}
                  type="button"
                  onClick={() => handleOpenPataki(pataki)}
                  className="text-left p-4 rounded-2xl border border-[#D4A94E]/35 bg-[#133522] hover:bg-[#19462D] hover:border-[#F2CE6B]/65 text-[#FBF5E6] transition-colors flex flex-col gap-2 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <h3 className="font-serif text-base font-medium leading-snug text-[#FBF5E6]">
                      {pataki.title}
                    </h3>
                    <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-[#E5B84B]/20 text-[#F2CE6B] border border-[#E5B84B]/35 whitespace-nowrap shrink-0">
                      {pataki.odu || 'Ifá'}
                    </span>
                  </div>

                  {pataki.casa ? (
                    <p className="text-[11px] text-[#D8CBB0] tabular-nums">
                      Casa: {pataki.casa}
                      {pataki.oduNumero ? ` · N.º ${pataki.oduNumero}` : ''}
                    </p>
                  ) : null}

                  {pataki.refran ? (
                    <p className="text-xs font-serif italic text-[#F2CE6B]/90 line-clamp-2">
                      «{pataki.refran}»
                    </p>
                  ) : null}

                  <p className="text-xs text-[#EFE6CF]/88 leading-relaxed line-clamp-3 mt-auto pt-1">
                    {pataki.content || pataki.description}
                  </p>
                </button>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-sm text-muted">
                No se encontraron patakís que coincidan con la búsqueda.
              </div>
            )}
          </div>

          {filteredPatakis.length > visibleCount ? (
            <div className="pt-4 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="min-h-[44px] px-6 rounded-xl bg-orula hover:bg-orula-hover text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Mostrar más ({filteredPatakis.length - visibleCount} restantes)
              </button>
            </div>
          ) : null}
        </>
      )}

      {/* Lector modal completo del patakí */}
      {activeItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pataki-modal-title"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="w-full sm:max-w-2xl max-h-[88dvh] bg-[#0F2A1B] border border-[#D4A94E]/45 text-[#EFE6CF] rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#D4A94E]/35 bg-[#0C2115] flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-[#F2CE6B] tabular-nums">
                  {activeItem.odu}
                  {activeItem.casa ? ` · ${activeItem.casa}` : ''}
                  {activeItem.oduNumero ? ` · N.º ${activeItem.oduNumero} de 256` : ''}
                </p>
                <h2
                  id="pataki-modal-title"
                  className="font-serif text-xl font-medium text-[#FBF5E6] leading-snug mt-0.5"
                >
                  {activeItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Cerrar patakí"
                className="min-h-[40px] min-w-[40px] rounded-lg inline-flex items-center justify-center text-[#FBF5E6] hover:bg-[#19402B] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
              {activeItem.refran ? (
                <p className="font-serif italic text-sm text-[#F2CE6B] bg-[#163B27]/85 border border-[#D4A94E]/30 rounded-xl px-4 py-3">
                  «{activeItem.refran}»
                </p>
              ) : null}

              {loadingFull ? (
                <p className="text-sm text-[#D8CBB0]">Cargando relato completo…</p>
              ) : (
                <>
                  <div className="flex justify-end">
                    <AudioReadButton
                      text={`${activeItem.title}. ${activeItem.refran ? activeItem.refran + '. ' : ''}${fullContent}`}
                      label="Escuchar patakí"
                      compact
                    />
                  </div>
                  <div className="text-[15.5px] leading-[1.78] whitespace-pre-line text-[#EFE6CF]/95">
                    {fullContent}
                  </div>
                </>
              )}
            </div>

            {activeItem.oduId && onOpenOdu ? (
              <div className="px-5 py-3.5 border-t border-[#D4A94E]/35 bg-[#0C2115] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="min-h-[40px] px-3 text-xs font-medium text-[#D8CBB0] hover:text-[#FBF5E6] cursor-pointer"
                >
                  Cerrar
                </button>
                <button
                  type="button"
                  onClick={() => handleJumpToOdu(activeItem.oduId)}
                  className="min-h-[40px] px-4 rounded-xl bg-[#E5B84B] hover:bg-[#F2CE6B] text-[#0C2115] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Abrir tratado de {activeItem.odu}</span>
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
