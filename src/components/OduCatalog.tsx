import { useMemo, useState } from 'react';
import { ChevronRight, ScrollText, Search, SlidersVertical, X } from 'lucide-react';
import { NotationMode, OduEntry } from '../types';
import { getOduByPair } from '../data/oduIndex';
import {
  OFFICIAL_CASAS,
  OFFICIAL_DB_INFO,
  OFFICIAL_ODU_MANIFEST,
  OfficialOduMeta,
} from '../utils/officialDb';
import { OduMark } from './OduMark';

interface OduCatalogProps {
  notation: NotationMode;
  notes: Record<string, string>;
  onOpenOdu: (oduId: string) => void;
  onLoadInEkuele: (odu: OduEntry) => void;
}

type Scope = 'all' | 'meyi' | 'notes';
type SortMode = 'numero' | 'casa' | 'patakis';

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function OduCatalog({
  notation,
  notes,
  onOpenOdu,
  onLoadInEkuele,
}: OduCatalogProps) {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<Scope>('all');
  const [selectedCasa, setSelectedCasa] = useState<string | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>('casa');

  const notedIds = useMemo(() => {
    const set = new Set<string>();
    Object.entries(notes).forEach(([k, v]) => {
      if (v.trim().length > 0) set.add(k);
    });
    return set;
  }, [notes]);

  const enriched = useMemo(() => {
    return OFFICIAL_ODU_MANIFEST.map((meta) => {
      const odu = getOduByPair(meta.rightIndex, meta.leftIndex);
      const compactBinary = meta.patronBinario.replace(/\s+/g, '');
      const fullSearch = normalizeText(
        `${meta.searchHint} ${meta.numero} ${meta.id} ${odu.name} ${odu.standardCombo} ${odu.aliases.join(' ')} ${odu.bitsKey} ${compactBinary} ${meta.patronBinario} ${odu.searchBlob}`
      );
      return { meta, odu, fullSearch, hasNote: notedIds.has(odu.id) };
    });
  }, [notedIds]);

  const results = useMemo(() => {
    const q = normalizeText(query);
    const qCompact = q.replace(/\s+/g, '');

    const filtered = enriched.filter(({ meta, fullSearch, hasNote }) => {
      if (scope === 'meyi' && !meta.esMeyi) return false;
      if (scope === 'notes' && !hasNote) return false;
      if (selectedCasa && meta.casa !== selectedCasa) return false;
      if (!q) return true;
      if (fullSearch.includes(q)) return true;
      if (qCompact.length >= 2 && /^[01io]+$/.test(qCompact)) {
        const binaryNorm = meta.patronBinario.replace(/\s+/g, '').toLowerCase().replace(/o/g, '0');
        const queryNorm = qCompact.replace(/o/g, '0');
        return binaryNorm.includes(queryNorm);
      }
      return false;
    });

    if (sortMode === 'patakis') {
      return [...filtered].sort(
        (a, b) => b.meta.patakiCount - a.meta.patakiCount || a.meta.numero - b.meta.numero
      );
    }

    return [...filtered].sort((a, b) => a.meta.numero - b.meta.numero);
  }, [enriched, query, scope, selectedCasa, sortMode]);

  const groupedByCasa = useMemo(() => {
    if (sortMode !== 'casa') return null;
    const map = new Map<string, typeof results>();
    for (const item of results) {
      const list = map.get(item.meta.casa) ?? [];
      list.push(item);
      map.set(item.meta.casa, list);
    }
    return OFFICIAL_CASAS.filter((casa) => map.has(casa)).map((casa) => ({
      casa,
      items: map.get(casa)!,
    }));
  }, [results, sortMode]);

  const hasFilters = query.trim().length > 0 || scope !== 'all' || selectedCasa !== null;

  const renderCard = (item: {
    meta: OfficialOduMeta;
    odu: OduEntry;
    hasNote: boolean;
  }) => {
    const { meta, odu, hasNote } = item;
    return (
      <div
        key={meta.id}
        className="group flex items-stretch justify-between gap-2 rounded-xl border border-line bg-surface px-3.5 py-3 hover:border-orula/55 transition-colors"
      >
        <button
          type="button"
          onClick={() => onOpenOdu(odu.id)}
          className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer focus-visible:outline-none focus-visible:underline"
        >
          <div className="shrink-0 flex flex-col items-center gap-1">
            <OduMark
              rightBits={odu.rightBits}
              leftBits={odu.leftBits}
              notation={notation}
              size="sm"
            />
            <pre
              aria-label={`Patrón binario ${meta.patronBinario.replace(/\n/g, ' / ')}`}
              className="font-mono text-[10px] leading-[1.15] text-muted bg-recessed border border-line/80 rounded px-1.5 py-0.5 tabular-nums"
            >
              {meta.patronBinario}
            </pre>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[11px] font-semibold text-orula-ink tabular-nums shrink-0">
                #{String(meta.numero).padStart(3, '0')}
              </span>
              {meta.esMeyi ? (
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-orula/12 text-orula-ink whitespace-nowrap shrink-0">
                  Meyi
                </span>
              ) : null}
              {hasNote ? (
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-recessed text-ink whitespace-nowrap shrink-0">
                  Apunte
                </span>
              ) : null}
            </div>

            <p className="font-serif text-[16px] font-medium text-ink leading-snug truncate mt-0.5 group-hover:text-orula-ink transition-colors">
              {meta.nombre}
            </p>

            <p className="text-[11px] text-muted truncate mt-0.5 tabular-nums">
              {meta.casa} · págs. {meta.paginas}
            </p>

            <p className="text-[11px] text-muted/90 mt-1 flex items-center gap-2 tabular-nums">
              <span className="inline-flex items-center gap-1">
                <ScrollText className="w-3 h-3 text-orula-ink" aria-hidden="true" />
                {meta.patakiCount} patakís
              </span>
              <span>·</span>
              <span>{meta.palabras.toLocaleString('es-ES')} pal.</span>
            </p>
          </div>
        </button>

        <div className="flex flex-col items-center justify-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={() => onLoadInEkuele(odu)}
            title={`Cargar ${meta.nombre} en el ékuele`}
            aria-label={`Cargar ${meta.nombre} en el ékuele`}
            className="min-h-[36px] min-w-[36px] rounded-lg inline-flex items-center justify-center text-muted hover:text-orula-ink hover:bg-recessed transition-colors cursor-pointer"
          >
            <SlidersVertical className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onOpenOdu(odu.id)}
            aria-label={`Leer ${meta.nombre}`}
            className="min-h-[32px] min-w-[36px] inline-flex items-center justify-center text-muted/70 group-hover:text-ink cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-12 lg:pt-8 lg:pb-16">
      <header className="max-w-3xl">
        <p className="text-xs font-medium text-orula-ink tabular-nums">
          Base oficial · {OFFICIAL_DB_INFO.cobertura256} signos ·{' '}
          {OFFICIAL_DB_INFO.totalPatakies.toLocaleString('es-ES')} patakís ·{' '}
          {OFFICIAL_DB_INFO.documentoOrigen}
        </p>
        <h1 className="font-serif text-[28px] sm:text-[34px] font-medium text-ink leading-tight tracking-tight mt-1 text-balance">
          Los 256 Odus de Ifá
        </h1>
        <p className="text-sm sm:text-[15px] text-muted mt-1.5 leading-relaxed">
          Organizados por casa, número oficial (1–256) y nombre, mostrando el patrón binario y el
          texto íntegro de cada signo. Busque por nombre, número, casa, alias, refrán o patrón
          binario (ej. I0I0).
        </p>
      </header>

      {/* Buscador y filtros */}
      <div className="mt-5 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-xl">
            <Search
              className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar Odu, n.º (1–256), casa, alias, refrán o binario..."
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

          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            aria-label="Organizar listado"
            className="min-h-[44px] px-3.5 rounded-xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-orula/35 sm:w-[205px]"
          >
            <option value="casa">Organizar por casa</option>
            <option value="numero">Número (1–256)</option>
            <option value="patakis">Más patakís</option>
          </select>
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
            {results.length} {results.length === 1 ? 'signo' : 'signos'}
          </p>
        </div>

        {/* Rail horizontal de las 16 casas oficiales */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0"
          role="group"
          aria-label="Filtrar por casa oficial"
        >
          <button
            type="button"
            onClick={() => setSelectedCasa(null)}
            className={`min-h-[34px] px-3 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCasa === null
                ? 'border-ink bg-ink text-canvas'
                : 'border-line bg-surface text-muted hover:text-ink'
            }`}
          >
            Todas las casas (16)
          </button>
          {OFFICIAL_CASAS.map((casa) => {
            const active = selectedCasa === casa;
            return (
              <button
                key={casa}
                type="button"
                onClick={() => setSelectedCasa(active ? null : casa)}
                className={`min-h-[34px] px-3 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-orula bg-orula text-white'
                    : 'border-line bg-surface text-muted hover:text-ink'
                }`}
              >
                {casa}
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
            Pruebe con otro nombre, número (1–256), patrón binario o limpie los filtros activos.
          </p>
          {hasFilters ? (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setScope('all');
                setSelectedCasa(null);
              }}
              className="mt-4 min-h-[40px] px-4 rounded-xl border border-line bg-canvas hover:bg-recessed text-sm font-medium text-ink transition-colors cursor-pointer"
            >
              Restablecer filtros
            </button>
          ) : null}
        </div>
      ) : groupedByCasa ? (
        <div className="mt-6 space-y-8">
          {groupedByCasa.map(({ casa, items }) => {
            const firstNum = items[0].meta.numero;
            const lastNum = items[items.length - 1].meta.numero;
            const totalPatakis = items.reduce((acc, i) => acc + i.meta.patakiCount, 0);
            return (
              <section key={casa} aria-label={`Casa ${casa}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 mb-3 border-b border-line">
                  <h2 className="font-serif text-xl font-medium text-ink">Casa de {casa}</h2>
                  <p className="text-xs text-muted tabular-nums">
                    N.º {firstNum}–{lastNum} · {items.length}{' '}
                    {items.length === 1 ? 'signo' : 'signos'} · {totalPatakis} patakís
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {items.map(renderCard)}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {results.map(renderCard)}
        </div>
      )}
    </div>
  );
}
