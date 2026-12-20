import { useMemo, useState } from 'react';
import { Bookmark, ChevronRight, Download, Trash2 } from 'lucide-react';
import { NotationMode, ReadingOrientation, ReadingRecord, TreatiseDoc } from '../types';
import { getOduById } from '../data/oduIndex';
import { OduMark } from './OduMark';

interface LibretaViewProps {
  notation: NotationMode;
  bookmarkedOduIds: string[];
  bookmarkedDocIds: string[];
  allDocs: TreatiseDoc[];
  history: ReadingRecord[];
  notes: Record<string, string>;
  onOpenOdu: (oduId: string) => void;
  onOpenDoc: (docId: string) => void;
  onToggleOduBookmark: (oduId: string) => void;
  onToggleDocBookmark: (docId: string) => void;
  onDeleteHistory: (recordId: string) => void;
  onGoToEkuele: () => void;
}

type LibretaTab = 'guardados' | 'consultas' | 'apuntes';

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function LibretaView({
  notation,
  bookmarkedOduIds,
  bookmarkedDocIds,
  allDocs,
  history,
  notes,
  onOpenOdu,
  onOpenDoc,
  onToggleOduBookmark,
  onToggleDocBookmark,
  onDeleteHistory,
  onGoToEkuele,
}: LibretaViewProps) {
  const [tab, setTab] = useState<LibretaTab>('guardados');
  const [orientationFilter, setOrientationFilter] = useState<'Todos' | ReadingOrientation>('Todos');

  const savedOdus = useMemo(
    () =>
      bookmarkedOduIds
        .map((id) => getOduById(id))
        .filter((o): o is NonNullable<typeof o> => Boolean(o)),
    [bookmarkedOduIds]
  );

  const savedDocs = useMemo(
    () => allDocs.filter((d) => bookmarkedDocIds.includes(d.id)),
    [allDocs, bookmarkedDocIds]
  );

  const filteredHistory = useMemo(() => {
    if (orientationFilter === 'Todos') return history;
    return history.filter((r) => r.orientation === orientationFilter);
  }, [history, orientationFilter]);

  const notedEntries = useMemo(
    () =>
      Object.entries(notes)
        .filter(([, text]) => text.trim().length > 0)
        .map(([id, text]) => ({ odu: getOduById(id), text }))
        .filter((item): item is { odu: NonNullable<typeof item.odu>; text: string } =>
          Boolean(item.odu)
        ),
    [notes]
  );

  const customDocs = useMemo(() => allDocs.filter((d) => d.isCustom), [allDocs]);

  const handleExportBackup = () => {
    const payload = {
      app: 'Ifá Reo Adashe',
      exportedAt: new Date().toISOString(),
      bookmarkedOduIds,
      bookmarkedDocIds,
      history,
      notes,
      customDocs,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `libreta-ifa-reo-adashe-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4 pb-12 lg:pt-8 lg:pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <header>
          <h1 className="font-serif text-[28px] sm:text-[34px] font-medium text-ink leading-tight tracking-tight">
            Mi Libreta
          </h1>
          <p className="text-sm sm:text-[15px] text-muted mt-1">
            Lecturas guardadas, tiradas registradas y apuntes personales en este dispositivo.
          </p>
        </header>

        <button
          type="button"
          onClick={handleExportBackup}
          className="self-start sm:self-auto min-h-[42px] px-3.5 rounded-xl border border-line bg-surface hover:bg-recessed text-xs font-medium text-ink inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
          <span>Exportar respaldo</span>
        </button>
      </div>

      {/* Pestañas segmentadas */}
      <div
        className="mt-5 inline-flex items-center p-1 rounded-xl bg-recessed border border-line"
        role="tablist"
        aria-label="Secciones de mi libreta"
      >
        {(
          [
            { id: 'guardados', label: `Guardados (${savedOdus.length + savedDocs.length})` },
            { id: 'consultas', label: `Tiradas (${history.length})` },
            { id: 'apuntes', label: `Apuntes (${notedEntries.length + customDocs.length})` },
          ] as { id: LibretaTab; label: string }[]
        ).map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`min-h-[36px] px-3 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                active ? 'bg-surface text-ink shadow-xs' : 'text-muted hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Guardados */}
      {tab === 'guardados' ? (
        <div className="mt-6 space-y-8">
          {savedOdus.length === 0 && savedDocs.length === 0 ? (
            <div className="py-12 px-6 text-center rounded-2xl border border-line bg-surface">
              <p className="font-serif text-lg text-ink">Aún no tiene lecturas guardadas</p>
              <p className="text-sm text-muted mt-1">
                Pulse el marcador en cualquier Odu o tratado para tenerlo siempre a mano.
              </p>
              <button
                type="button"
                onClick={onGoToEkuele}
                className="mt-4 min-h-[40px] px-4 rounded-xl bg-orula text-white text-sm font-medium cursor-pointer"
              >
                Ir al ékuele
              </button>
            </div>
          ) : (
            <>
              {savedOdus.length > 0 ? (
                <section>
                  <h2 className="text-xs font-medium text-muted mb-2.5">Odus marcados</h2>
                  <div className="divide-y divide-line border-y border-line">
                    {savedOdus.map((odu) => (
                      <div key={odu.id} className="py-3 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenOdu(odu.id)}
                          className="flex items-center gap-3.5 min-w-0 flex-1 text-left group cursor-pointer"
                        >
                          <OduMark
                            rightBits={odu.rightBits}
                            leftBits={odu.leftBits}
                            notation={notation}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <p className="font-serif text-base font-medium text-ink group-hover:text-orula-ink truncate">
                              {odu.name}
                            </p>
                            <p className="text-xs text-muted truncate mt-0.5">
                              {odu.isMeyi ? 'Meyi' : odu.standardCombo} · «{odu.refranes[0]}»
                            </p>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleOduBookmark(odu.id)}
                          aria-label={`Quitar ${odu.name} de guardados`}
                          className="min-h-[40px] min-w-[40px] rounded-lg inline-flex items-center justify-center text-orula-ink hover:bg-recessed shrink-0 cursor-pointer"
                        >
                          <Bookmark className="w-4 h-4" fill="currentColor" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}

              {savedDocs.length > 0 ? (
                <section>
                  <h2 className="text-xs font-medium text-muted mb-2.5">Tratados marcados</h2>
                  <div className="divide-y divide-line border-y border-line">
                    {savedDocs.map((doc) => (
                      <div key={doc.id} className="py-3 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenDoc(doc.id)}
                          className="min-w-0 flex-1 text-left group cursor-pointer"
                        >
                          <p className="font-serif text-base font-medium text-ink group-hover:text-orula-ink truncate">
                            {doc.title}
                          </p>
                          <p className="text-xs text-muted mt-0.5">
                            {doc.category} · <span className="tabular-nums">{doc.readMinutes} min</span>
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleDocBookmark(doc.id)}
                          aria-label={`Quitar ${doc.title} de guardados`}
                          className="min-h-[40px] min-w-[40px] rounded-lg inline-flex items-center justify-center text-orula-ink hover:bg-recessed shrink-0 cursor-pointer"
                        >
                          <Bookmark className="w-4 h-4" fill="currentColor" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}
            </>
          )}
        </div>
      ) : null}

      {/* Tab 2: Historial de tiradas registradas */}
      {tab === 'consultas' ? (
        <div className="mt-6">
          <div className="flex items-center gap-1.5 mb-4 overflow-x-auto no-scrollbar">
            {(['Todos', 'Estudio', 'Iré', 'Osogbo'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setOrientationFilter(item)}
                className={`min-h-[34px] px-3 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  orientationFilter === item
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-line bg-surface text-muted hover:text-ink'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {filteredHistory.length === 0 ? (
            <div className="py-12 px-6 text-center rounded-2xl border border-line bg-surface">
              <p className="font-serif text-lg text-ink">Sin tiradas registradas</p>
              <p className="text-sm text-muted mt-1">
                Desde el ékuele, pulse «Registrar tirada» para guardar la fecha, si vino en Iré u
                Osogbo y una nota breve.
              </p>
              <button
                type="button"
                onClick={onGoToEkuele}
                className="mt-4 min-h-[40px] px-4 rounded-xl bg-orula text-white text-sm font-medium cursor-pointer"
              >
                Abrir ékuele
              </button>
            </div>
          ) : (
            <div className="divide-y divide-line border-y border-line">
              {filteredHistory.map((rec) => {
                const odu = getOduById(rec.oduId);
                if (!odu) return null;
                return (
                  <div key={rec.id} className="py-3.5 flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenOdu(odu.id)}
                      className="flex items-start gap-3.5 min-w-0 flex-1 text-left group cursor-pointer"
                    >
                      <OduMark
                        rightBits={odu.rightBits}
                        leftBits={odu.leftBits}
                        notation={notation}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <p className="font-serif text-base font-medium text-ink group-hover:text-orula-ink">
                          {odu.name}
                        </p>
                        <p className="text-xs text-muted tabular-nums mt-0.5">
                          <span
                            className={
                              rec.orientation === 'Iré'
                                ? 'text-orula-ink font-medium'
                                : rec.orientation === 'Osogbo'
                                  ? 'text-brass font-medium'
                                  : ''
                            }
                          >
                            {rec.orientation}
                          </span>
                          {' · '}
                          {formatDate(rec.timestamp)}
                        </p>
                        {rec.note ? (
                          <p className="text-sm text-ink/85 mt-1.5 leading-snug">{rec.note}</p>
                        ) : null}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteHistory(rec.id)}
                      aria-label={`Eliminar registro de ${odu.name}`}
                      className="min-h-[40px] min-w-[40px] rounded-lg inline-flex items-center justify-center text-muted hover:text-red-700 dark:hover:text-red-400 hover:bg-recessed shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : null}

      {/* Tab 3: Apuntes personales y documentos propios */}
      {tab === 'apuntes' ? (
        <div className="mt-6 space-y-8">
          {notedEntries.length === 0 && customDocs.length === 0 ? (
            <div className="py-12 px-6 text-center rounded-2xl border border-line bg-surface">
              <p className="font-serif text-lg text-ink">Tu cuaderno de apuntes está vacío</p>
              <p className="text-sm text-muted mt-1">
                Al final de cada Odu puede anotar rezos, patakíes o consejos de su rama, o importar
                documentos en la sección de Tratados.
              </p>
            </div>
          ) : (
            <>
              {notedEntries.length > 0 ? (
                <section>
                  <h2 className="text-xs font-medium text-muted mb-2.5">Notas sobre Odus</h2>
                  <div className="space-y-3">
                    {notedEntries.map(({ odu, text }) => (
                      <button
                        key={odu.id}
                        type="button"
                        onClick={() => onOpenOdu(odu.id)}
                        className="w-full text-left p-4 rounded-xl border border-line bg-surface hover:border-orula/45 transition-colors flex items-start justify-between gap-3 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="font-serif text-base font-medium text-ink">{odu.name}</p>
                          <p className="text-sm text-muted line-clamp-3 mt-1 whitespace-pre-line">
                            {text}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-muted shrink-0 mt-1" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </section>
              ) : null}

              {customDocs.length > 0 ? (
                <section>
                  <h2 className="text-xs font-medium text-muted mb-2.5">Documentos propios</h2>
                  <div className="divide-y divide-line border-y border-line">
                    {customDocs.map((doc) => (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => onOpenDoc(doc.id)}
                        className="w-full py-3.5 flex items-center justify-between gap-3 text-left group cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="font-serif text-base font-medium text-ink group-hover:text-orula-ink truncate">
                            {doc.title}
                          </p>
                          <p className="text-xs text-muted mt-0.5 truncate">{doc.subtitle}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-muted shrink-0" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </section>
              ) : null}
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}
