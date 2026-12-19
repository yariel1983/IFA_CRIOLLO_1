import { useMemo, useState } from 'react';
import { ChevronRight, Search, SlidersVertical, X } from 'lucide-react';
import { NotationMode, OduEntry } from '../types';
import { MEYIS } from '../data/meyis';
import { FULL_TREATISE_COUNT, searchOdus } from '../data/oduIndex';
import { OduMark } from './OduMark';

interface OduCatalogProps {
  notation: NotationMode;
  notes: Record<string, string>;
  onOpenOdu: (oduId: string) => void;
  onLoadInEkuele: (odu: OduEntry) => void;
}

type Scope = 'all' | 'meyi' | 'full' | 'notes';

export function OduCatalog({
  notation,
  notes,
  onOpenOdu,
  onLoadInEkuele,
}: OduCatalogProps) {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<Scope>('all');
  const [familyIndex, setFamilyIndex] = useState<number | null>(null);

  const notedIds = useMemo(() => {
    const set = new Set<string>();
    Object.entries(notes).forEach(([k, v]) => {
      if (v.trim().length > 0) set.add(k);
    });
    return set;
  }, [notes]);

  const results = useMemo(
    () => searchOdus(query, { scope, familyIndex, notedIds }),
    [query, scope, familyIndex, notedIds]
  );

  const hasFilters = query.trim().length > 0 || scope !== 'all' || familyIndex !== null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-12 lg:pt-8 lg:pb-16">
      <header className="max-w-2xl">
        <h1 className="font-serif text-[28px] sm:text-[34px] font-medium text-ink leading-tight tracking-tight text-balance">
          Los 256 Odus de Ifá
        </h1>
        <p className="text-sm sm:text-[15px] text-muted mt-1.5 leading-relaxed">
          Índice completo de Ifá criollo afrocubano con {FULL_TREATISE_COUNT} tratados completos y
          fichas de referencia para cada combinación. Busque por nombre, alias, refrán, Orisha o
          notación (ej. I0I0).
        </p>
      </header>

      {/* Buscador y filtros */}
      <div className="mt-5 space-y-3">
        <div className="relative max-w-xl">
          <Search
            className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar Odu, Orisha, ewé, refrán o marca I0I0..."
            aria-label="Buscar entre los 256 Odus"
            className="w-full min-h-[44px] pl-10 pr-10 rounded-xl border border-line bg-surface text-sm text-ink placeholder:text-muted/75 focus:outline-none focus:ring-2 focus:ring-orula/35"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] inline-flex items-center justify-center text-muted hover:text-ink rounded-lg cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {/* Pestañas segmentadas de alcance */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div
            className="inline-flex items-center p-1 rounded-xl bg-recessed border border-line overflow-x-auto no-scrollbar max-w-full"
            role="tablist"
            aria-label="Filtrar signos"
          >
            {(
              [
                { id: 'all', label: 'Todos (256)' },
                { id: 'meyi', label: '16 Meyis' },
                { id: 'full', label: `Completos (${FULL_TREATISE_COUNT})` },
                { id: 'notes', label: `Apuntes (${notedIds.size})` },
              ] as { id: Scope; label: string }[]
            ).map((item) => {
              const active = scope === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setScope(item.id)}
                  className={`min-h-[36px] px-3 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'bg-surface text-ink shadow-xs' : 'text-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-muted tabular-nums">
            {results.length} {results.length === 1 ? 'resultado' : 'resultados'}
          </p>
        </div>

        {/* Rail horizontal de las 16 familias (pata derecha) */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0"
          role="group"
          aria-label="Filtrar por familia de la primera pata"
        >
          <button
            type="button"
            onClick={() => setFamilyIndex(null)}
            className={`min-h-[34px] px-3 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              familyIndex === null
                ? 'border-ink bg-ink text-canvas'
                : 'border-line bg-surface text-muted hover:text-ink'
            }`}
          >
            Todas las casas
          </button>
          {MEYIS.map((m) => {
            const active = familyIndex === m.index;
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => setFamilyIndex(active ? null : m.index)}
                className={`min-h-[34px] px-3 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-orula bg-orula text-white'
                    : 'border-line bg-surface text-muted hover:text-ink'
                }`}
              >
                {m.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Listado de resultados */}
      {results.length === 0 ? (
        <div className="mt-10 py-12 px-6 text-center rounded-2xl border border-line bg-surface">
          <p className="font-serif text-lg text-ink">No se encontraron signos</p>
          <p className="text-sm text-muted mt-1">
            Pruebe con otro nombre criollo, un Orisha o limpie los filtros activos.
          </p>
          {hasFilters ? (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setScope('all');
                setFamilyIndex(null);
              }}
              className="mt-4 min-h-[40px] px-4 rounded-xl border border-line bg-canvas hover:bg-recessed text-sm font-medium text-ink transition-colors cursor-pointer"
            >
              Restablecer filtros
            </button>
          ) : null}
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:gap-3">
          {results.map((odu) => {
            const hasNote = notedIds.has(odu.id);
            return (
              <div
                key={odu.id}
                className="group flex items-center justify-between gap-2 py-3 border-b border-line md:border md:rounded-xl md:bg-surface md:px-4 md:py-3.5 md:hover:border-orula/45 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onOpenOdu(odu.id)}
                  className="flex items-center gap-3.5 min-w-0 flex-1 text-left cursor-pointer focus-visible:outline-none focus-visible:underline"
                >
                  <OduMark
                    rightBits={odu.rightBits}
                    leftBits={odu.leftBits}
                    notation={notation}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <p className="font-serif text-[16px] font-medium text-ink leading-snug truncate group-hover:text-orula-ink transition-colors">
                      {odu.name}
                    </p>
                    <p className="text-xs text-muted tabular-nums truncate mt-0.5">
                      {String(odu.number).padStart(3, '0')}
                      {' · '}
                      {odu.isMeyi ? 'Meyi' : odu.standardCombo}
                      {odu.hasFullTreatise ? ' · Completo' : ''}
                      {hasNote ? ' · Con apunte' : ''}
                    </p>
                  </div>
                </button>

                <div className="flex items-center shrink-0">
                  <button
                    type="button"
                    onClick={() => onLoadInEkuele(odu)}
                    title={`Cargar ${odu.name} en el ékuele`}
                    aria-label={`Cargar ${odu.name} en el ékuele`}
                    className="min-h-[40px] min-w-[40px] rounded-lg inline-flex items-center justify-center text-muted hover:text-orula-ink hover:bg-recessed transition-colors cursor-pointer"
                  >
                    <SlidersVertical className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenOdu(odu.id)}
                    aria-label={`Leer ${odu.name}`}
                    className="min-h-[40px] min-w-[28px] inline-flex items-center justify-center text-muted/70 group-hover:text-ink cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
