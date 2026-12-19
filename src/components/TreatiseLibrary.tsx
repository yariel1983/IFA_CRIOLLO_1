import { useMemo, useRef, useState } from 'react';
import { ChevronRight, Plus, Search, Upload, X } from 'lucide-react';
import { DocCategory, TreatiseDoc } from '../types';
import { normalizeText } from '../data/oduIndex';
import { SafeImage } from './SafeImage';

interface TreatiseLibraryProps {
  docs: TreatiseDoc[];
  customDocs: TreatiseDoc[];
  onOpenDoc: (docId: string) => void;
  onAddCustomDoc: (doc: TreatiseDoc) => void;
}

const CATEGORIES: ('Todos' | DocCategory)[] = [
  'Todos',
  'Oráculo',
  'Liturgia',
  'Botánica',
  'Ceremonial',
  'Glosario',
  'Personal',
];

function parsePlainTextToSections(raw: string) {
  const blocks = raw
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  if (blocks.length === 0) {
    return [{ heading: 'Contenido', paragraphs: [raw.trim() || 'Documento vacío.'] }];
  }

  const sections: { heading: string; paragraphs: string[] }[] = [];
  let current: { heading: string; paragraphs: string[] } = { heading: 'Texto principal', paragraphs: [] };

  blocks.forEach((block) => {
    if (block.startsWith('#')) {
      if (current.paragraphs.length > 0) sections.push(current);
      current = { heading: block.replace(/^#+\s*/, '').trim() || 'Sección', paragraphs: [] };
    } else if (block.length <= 68 && !block.endsWith('.') && !block.includes('\n')) {
      if (current.paragraphs.length > 0) sections.push(current);
      current = { heading: block, paragraphs: [] };
    } else {
      current.paragraphs.push(block);
    }
  });

  if (current.paragraphs.length > 0) sections.push(current);
  return sections.length > 0 ? sections : [{ heading: 'Contenido', paragraphs: blocks }];
}

export function TreatiseLibrary({
  docs,
  customDocs,
  onOpenDoc,
  onAddCustomDoc,
}: TreatiseLibraryProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Todos' | DocCategory>('Todos');
  const [showComposer, setShowComposer] = useState(false);

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [body, setBody] = useState('');
  const [docCategory, setDocCategory] = useState<DocCategory>('Personal');
  const [formError, setFormError] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const allDocs = useMemo(() => [...customDocs, ...docs], [customDocs, docs]);

  const filtered = useMemo(() => {
    const q = normalizeText(query);
    return allDocs.filter((doc) => {
      if (category !== 'Todos' && doc.category !== category) return false;
      if (!q) return true;
      const haystack = normalizeText(
        [
          doc.title,
          doc.subtitle,
          doc.category,
          doc.source,
          ...doc.sections.map((s) => `${s.heading} ${(s.paragraphs ?? []).join(' ')}`),
        ].join(' ')
      );
      return haystack.includes(q);
    });
  }, [allDocs, category, query]);

  const showLead = !query.trim() && category === 'Todos' && filtered.length > 0;
  const leadDoc = showLead ? docs[0] : null;
  const remainingDocs = showLead ? filtered.filter((d) => d.id !== leadDoc?.id) : filtered;

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 400_000) {
      setFormError('El archivo supera el límite de 400 KB para lectura local.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      if (!title.trim()) {
        setTitle(file.name.replace(/\.(txt|md|markdown)$/i, '').replace(/[_-]+/g, ' '));
      }
      setBody(content);
      setFormError('');
    };
    reader.onerror = () => {
      setFormError('No se pudo leer el archivo seleccionado.');
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  const handleSaveDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      setFormError('Escriba un título y el contenido del documento.');
      return;
    }
    const words = body.trim().split(/\s+/).length;
    const newDoc: TreatiseDoc = {
      id: `doc-personal-${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim() || 'Documento incorporado a tu libreta local.',
      category: docCategory,
      readMinutes: Math.max(1, Math.round(words / 180)),
      source: 'Libreta personal (guardado en este dispositivo)',
      sections: parsePlainTextToSections(body),
      isCustom: true,
      updatedAt: new Date().toISOString(),
    };
    onAddCustomDoc(newDoc);
    setTitle('');
    setSubtitle('');
    setBody('');
    setDocCategory('Personal');
    setFormError('');
    setShowComposer(false);
    onOpenDoc(newDoc.id);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-12 lg:pt-8 lg:pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <header className="max-w-2xl">
          <h1 className="font-serif text-[28px] sm:text-[34px] font-medium text-ink leading-tight tracking-tight text-balance">
            Tratados y documentos
          </h1>
          <p className="text-sm sm:text-[15px] text-muted mt-1.5 leading-relaxed">
            Lecturas esenciales de Ifá criollo afrocubano. También puede importar sus propias
            libretas en texto (.txt o .md) para leerlas sin conexión.
          </p>
        </header>

        <button
          type="button"
          onClick={() => setShowComposer(true)}
          className="self-start sm:self-auto min-h-[44px] px-4 py-2 rounded-xl bg-orula hover:bg-orula-hover text-white text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          <span>Añadir documento</span>
        </button>
      </div>

      {/* Búsqueda y categorías */}
      <div className="mt-5 space-y-3">
        <div className="relative max-w-md">
          <Search
            className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar en tratados y libretas..."
            aria-label="Buscar documentos y tratados"
            className="w-full min-h-[44px] pl-10 pr-10 rounded-xl border border-line bg-surface text-sm text-ink placeholder:text-muted/75 focus:outline-none focus:ring-2 focus:ring-orula/35"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] inline-flex items-center justify-center text-muted hover:text-ink cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-1"
          role="tablist"
          aria-label="Filtrar por categoría"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-line bg-surface text-muted hover:text-ink'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tratado destacado (editorial split) */}
      {leadDoc ? (
        <article className="mt-6">
          <button
            type="button"
            onClick={() => onOpenDoc(leadDoc.id)}
            className="group w-full text-left rounded-2xl border border-line bg-surface overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch hover:border-orula/45 transition-colors cursor-pointer"
          >
            <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[300px] overflow-hidden bg-recessed">
              {leadDoc.coverImage ? (
                <SafeImage
                  src={leadDoc.coverImage}
                  alt={leadDoc.coverAlt ?? leadDoc.title}
                  fallbackLabel={leadDoc.title}
                  className="w-full h-full object-cover lg:h-full transition-transform duration-500 group-hover:scale-[1.02]"
                />
              ) : null}
            </div>
            <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs text-muted">
                  <span>{leadDoc.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="tabular-nums">{leadDoc.readMinutes} min de lectura</span>
                </p>
                <h2 className="font-serif text-[22px] sm:text-[26px] font-medium text-ink leading-snug mt-2 text-balance group-hover:text-orula-ink transition-colors">
                  {leadDoc.title}
                </h2>
                <p className="text-sm sm:text-[15px] text-muted leading-relaxed mt-2.5">
                  {leadDoc.subtitle}
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-line text-sm font-medium text-orula-ink inline-flex items-center gap-1">
                <span>Abrir tratado</span>
                <ChevronRight className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              </p>
            </div>
          </button>
        </article>
      ) : null}

      {/* Lista / grilla de documentos restantes */}
      {remainingDocs.length === 0 && !leadDoc ? (
        <div className="mt-10 py-12 px-6 text-center rounded-2xl border border-line bg-surface">
          <p className="font-serif text-lg text-ink">Sin documentos en esta vista</p>
          <p className="text-sm text-muted mt-1">
            {category === 'Personal'
              ? 'Todavía no ha añadido ninguna libreta personal. Puede crear o importar un archivo de texto.'
              : 'Pruebe con otra palabra clave o cambie la categoría.'}
          </p>
          {category === 'Personal' ? (
            <button
              type="button"
              onClick={() => setShowComposer(true)}
              className="mt-4 min-h-[40px] px-4 rounded-xl bg-orula text-white text-sm font-medium cursor-pointer"
            >
              Crear o importar documento
            </button>
          ) : null}
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {remainingDocs.map((doc) => (
            <article key={doc.id} className="flex">
              <button
                type="button"
                onClick={() => onOpenDoc(doc.id)}
                className="group w-full text-left rounded-2xl border border-line bg-surface overflow-hidden flex flex-col justify-between hover:border-orula/45 transition-colors cursor-pointer"
              >
                <div>
                  {doc.coverImage ? (
                    <div className="aspect-[16/10] overflow-hidden bg-recessed">
                      <SafeImage
                        src={doc.coverImage}
                        alt={doc.coverAlt ?? doc.title}
                        fallbackLabel={doc.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : null}
                  <div className="p-5">
                    <p className="text-xs text-muted">
                      <span className={doc.isCustom ? 'text-orula-ink font-medium' : ''}>
                        {doc.isCustom ? 'Libreta personal' : doc.category}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">{doc.readMinutes} min</span>
                    </p>
                    <h3 className="font-serif text-[19px] font-medium text-ink leading-snug mt-1.5 group-hover:text-orula-ink transition-colors text-balance">
                      {doc.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed mt-2 line-clamp-3">
                      {doc.subtitle}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-3 border-t border-line/70 flex items-center justify-between text-xs text-muted">
                  <span className="truncate pr-2">{doc.source}</span>
                  <ChevronRight
                    className="w-4 h-4 shrink-0 text-muted group-hover:text-orula-ink transition-colors"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </div>
              </button>
            </article>
          ))}
        </div>
      )}

      {/* Modal / hoja inferior para añadir o importar documento */}
      {showComposer ? (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-doc-title"
        >
          <div className="w-full sm:max-w-lg max-h-[90dvh] rounded-t-3xl sm:rounded-2xl bg-surface border border-line flex flex-col overflow-hidden">
            <div className="w-10 h-1 rounded-full bg-line mx-auto mt-3 sm:hidden" aria-hidden="true" />
            <div className="flex items-center justify-between px-5 py-4 border-b border-line">
              <h2 id="new-doc-title" className="font-serif text-lg font-medium text-ink">
                Añadir documento a tu libreta
              </h2>
              <button
                type="button"
                onClick={() => setShowComposer(false)}
                aria-label="Cerrar ventana"
                className="min-h-[40px] min-w-[40px] rounded-lg inline-flex items-center justify-center text-muted hover:text-ink hover:bg-recessed cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSaveDoc} className="p-5 space-y-4 overflow-y-auto">
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.md,.markdown,text/plain"
                  onChange={handleFileImport}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full min-h-[44px] px-4 rounded-xl border border-dashed border-line bg-canvas hover:bg-recessed text-sm font-medium text-ink inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Upload className="w-4 h-4 text-orula-ink" strokeWidth={1.8} aria-hidden="true" />
                  <span>Importar archivo .txt o .md</span>
                </button>
              </div>

              <label className="block">
                <span className="block text-xs font-medium text-muted mb-1">Título</span>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ej. Tratado de mi rama — Notas de estudio"
                  maxLength={120}
                  className="w-full min-h-[42px] rounded-xl border border-line bg-canvas px-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-orula/35"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="block text-xs font-medium text-muted mb-1">Descripción breve</span>
                  <input
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="Opcional"
                    maxLength={160}
                    className="w-full min-h-[42px] rounded-xl border border-line bg-canvas px-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-orula/35"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-medium text-muted mb-1">Categoría</span>
                  <select
                    value={docCategory}
                    onChange={(e) => setDocCategory(e.target.value as DocCategory)}
                    className="w-full min-h-[42px] rounded-xl border border-line bg-canvas px-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-orula/35"
                  >
                    {CATEGORIES.filter((c) => c !== 'Todos').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="block text-xs font-medium text-muted mb-1">
                  Contenido (separa párrafos con una línea en blanco)
                </span>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  rows={7}
                  placeholder="Escriba o pegue aquí el texto del tratado, rezo o patakí..."
                  className="w-full rounded-xl border border-line bg-canvas p-3 text-sm text-ink leading-relaxed focus:outline-none focus:ring-2 focus:ring-orula/35 resize-y"
                />
              </label>

              {formError ? <p className="text-xs text-red-700 dark:text-red-400">{formError}</p> : null}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowComposer(false)}
                  className="min-h-[42px] px-4 rounded-xl text-sm font-medium text-muted hover:text-ink cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="min-h-[42px] px-5 rounded-xl bg-orula hover:bg-orula-hover text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Guardar documento
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
