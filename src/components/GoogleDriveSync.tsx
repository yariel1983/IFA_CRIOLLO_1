import { useCallback, useEffect, useState } from 'react';
import {
  BookPlus,
  Check,
  Copy,
  ExternalLink,
  FileText,
  FolderOpen,
  Loader2,
  LogOut,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { TreatiseDoc, TreatiseSection } from '../types';
import {
  clearWorkspaceAccessToken,
  connectGoogleWorkspace,
  DriveFileItem,
  getWorkspaceAccessToken,
  listDriveDocuments,
  readDriveFileText,
  WorkspaceUnauthorizedError,
} from '../lib/workspaceAuth';
import { AudioReadButton } from './AudioReadButton';

interface GoogleDriveSyncProps {
  onImportDoc: (doc: TreatiseDoc) => void;
  onOpenDoc: (docId: string) => void;
}

function parseTextToSections(raw: string): TreatiseSection[] {
  const blocks = raw
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  if (blocks.length === 0) {
    return [{ heading: 'Contenido', paragraphs: ['El documento está vacío.'] }];
  }

  const sections: TreatiseSection[] = [];
  let current: TreatiseSection = { heading: 'Documento Maestro', paragraphs: [] };

  for (const block of blocks) {
    if (block.startsWith('#')) {
      if ((current.paragraphs?.length ?? 0) > 0) sections.push(current);
      current = {
        heading: block.replace(/^#+\s*/, '').trim() || 'Sección',
        paragraphs: [],
      };
    } else {
      current.paragraphs = [...(current.paragraphs ?? []), block];
    }
  }

  if ((current.paragraphs?.length ?? 0) > 0) sections.push(current);
  return sections.length > 0 ? sections : [{ heading: 'Contenido', paragraphs: blocks }];
}

function mimeLabel(mimeType: string): string {
  if (mimeType === 'application/vnd.google-apps.document') return 'Google Doc';
  if (mimeType === 'application/pdf') return 'PDF';
  if (mimeType === 'text/markdown') return 'Markdown';
  if (mimeType === 'application/json') return 'JSON';
  if (mimeType === 'text/plain') return 'Texto';
  return 'Archivo';
}

function GoogleSignInButton({
  onClick,
  loading,
}: {
  onClick: () => void;
  loading: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="min-h-[44px] px-5 rounded-full bg-white hover:bg-[#F8F9FA] text-[#1F1F1F] border border-[#747775]/45 shadow-sm text-sm font-medium inline-flex items-center justify-center gap-3 cursor-pointer transition-colors disabled:opacity-60"
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin text-[#4285F4]" aria-hidden="true" />
      ) : (
        <svg className="w-[18px] h-[18px] block shrink-0" viewBox="0 0 48 48" aria-hidden="true">
          <path
            fill="#EA4335"
            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
          />
          <path
            fill="#4285F4"
            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
          />
          <path
            fill="#FBBC05"
            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
          />
          <path
            fill="#34A853"
            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
          />
          <path fill="none" d="M0 0h48v48H0z" />
        </svg>
      )}
      <span>{loading ? 'Conectando…' : 'Sign in with Google'}</span>
    </button>
  );
}

export function GoogleDriveSync({ onImportDoc, onOpenDoc }: GoogleDriveSyncProps) {
  const [token, setToken] = useState<string | null>(() => getWorkspaceAccessToken());
  const [isConnecting, setIsConnecting] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [files, setFiles] = useState<DriveFileItem[]>([]);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [activeFile, setActiveFile] = useState<DriveFileItem | null>(null);
  const [fileText, setFileText] = useState('');
  const [fileReadable, setFileReadable] = useState(true);
  const [loadingText, setLoadingText] = useState(false);
  const [copied, setCopied] = useState(false);

  const fetchFiles = useCallback(async (activeToken: string, search: string) => {
    setLoadingFiles(true);
    setError(null);
    try {
      const results = await listDriveDocuments(activeToken, search);
      setFiles(results);
    } catch (err) {
      if (err instanceof WorkspaceUnauthorizedError) {
        setToken(null);
        setFiles([]);
        setAuthNotice(err.message);
      } else {
        setError(err instanceof Error ? err.message : 'No se pudieron listar los archivos de Drive.');
      }
    } finally {
      setLoadingFiles(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      void fetchFiles(token, query);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const handleConnect = async () => {
    setIsConnecting(true);
    setAuthNotice(null);
    setError(null);
    try {
      const res = await connectGoogleWorkspace();
      setToken(res.accessToken);
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      if (code === 'auth/popup-closed-by-user') {
        setAuthNotice('Inicio cancelado. Vuelve a intentarlo cuando desees conectar Drive.');
      } else {
        setAuthNotice(
          'No se pudo conectar Google Drive. Permite las ventanas emergentes e intenta nuevamente.'
        );
      }
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    clearWorkspaceAccessToken();
    setToken(null);
    setFiles([]);
    setActiveFile(null);
    setFileText('');
    setError(null);
    setAuthNotice(null);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (token) void fetchFiles(token, query);
  };

  const handleOpenFile = async (file: DriveFileItem) => {
    if (!token) return;
    setActiveFile(file);
    setLoadingText(true);
    setFileText('');
    setFileReadable(true);
    setError(null);
    try {
      const res = await readDriveFileText(token, file);
      setFileText(res.text);
      setFileReadable(res.readable);
    } catch (err) {
      if (err instanceof WorkspaceUnauthorizedError) {
        setToken(null);
        setActiveFile(null);
        setAuthNotice(err.message);
      } else {
        setError(err instanceof Error ? err.message : 'No se pudo leer este documento.');
      }
    } finally {
      setLoadingText(false);
    }
  };

  const handleCopy = async () => {
    if (!fileText) return;
    try {
      await navigator.clipboard.writeText(fileText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Sin acceso al portapapeles
    }
  };

  const handleImportToTreatises = () => {
    if (!activeFile || !fileText.trim()) return;
    const id = `drive-${activeFile.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40)}-${Date.now()}`;
    const wordCount = fileText.trim().split(/\s+/).length;
    const importedDoc: TreatiseDoc = {
      id,
      title: activeFile.name.slice(0, 120),
      subtitle: 'Importado desde Google Drive / Google Docs',
      category: 'Personal',
      readMinutes: Math.max(1, Math.round(wordCount / 200)),
      source: 'Google Drive (solo lectura)',
      sections: parseTextToSections(fileText),
      isCustom: true,
      updatedAt: new Date().toISOString(),
    };
    onImportDoc(importedDoc);
    onOpenDoc(id);
  };

  // Vista no conectada (sin datos simulados)
  if (!token) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-10 pb-16">
        <div className="glass-card p-6 sm:p-8 text-center space-y-5">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-[#2E7D32] text-[#FFD84D] inline-flex items-center justify-center shadow-md">
            <FolderOpen className="w-7 h-7" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#1A6F5D] dark:text-[#FFD84D]">
              Google Drive y Google Docs · Ifá Reo Adashe
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
              Conecta tu Documento Maestro
            </h1>
            <p className="text-sm text-muted leading-relaxed max-w-lg mx-auto">
              Con tu permiso, la aplicación leerá tus archivos de Google Drive y documentos de
              Google Docs (modo solo lectura) para que puedas buscar, escuchar en voz alta e
              importar tu Documento Maestro directamente a Tratados locales.
            </p>
          </div>

          {authNotice ? (
            <p className="text-xs text-amber-800 dark:text-amber-200 bg-amber-500/15 border border-amber-500/30 rounded-2xl px-4 py-2.5">
              {authNotice}
            </p>
          ) : null}

          <div className="pt-1 flex justify-center">
            <GoogleSignInButton onClick={handleConnect} loading={isConnecting} />
          </div>

          <p className="text-[11px] text-muted">
            El acceso es estrictamente de solo lectura y la sesión no se guarda en almacenamiento
            local.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-16 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#1A6F5D] dark:text-[#FFD84D] uppercase tracking-wide">
            Google Drive y Google Docs · Solo lectura
          </p>
          <h1 className="font-serif text-[28px] sm:text-[34px] font-semibold text-ink mt-1">
            Documentos en tu Drive
          </h1>
          <p className="text-sm text-muted mt-1">
            Busca tu Documento Maestro, revísalo o impórtalo a Tratados locales en este dispositivo.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDisconnect}
          className="min-h-[38px] px-3.5 rounded-2xl border border-line bg-surface hover:bg-recessed text-xs font-semibold text-ink inline-flex items-center gap-1.5 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Desconectar Drive</span>
        </button>
      </div>

      {/* Buscador */}
      <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nombre (ej. Documento Maestro, Ifá)..."
            className="w-full min-h-[44px] pl-10 pr-4 rounded-2xl border border-line bg-surface text-sm text-ink placeholder:text-muted/65 focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/40"
          />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loadingFiles}
            className="min-h-[44px] px-5 rounded-2xl bg-[#FFD84D] hover:bg-[#FFE600] text-[#2B4D27] text-xs font-semibold cursor-pointer"
          >
            Buscar
          </button>
          <button
            type="button"
            onClick={() => {
              setQuery('Documento Maestro');
              void fetchFiles(token, 'Documento Maestro');
            }}
            className="min-h-[44px] px-3.5 rounded-2xl bg-[#2E7D32] hover:bg-[#1A6F5D] text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
          >
            Documento Maestro
          </button>
          <button
            type="button"
            onClick={() => void fetchFiles(token, query)}
            aria-label="Actualizar lista de Drive"
            className="min-h-[44px] min-w-[44px] rounded-2xl border border-line bg-surface hover:bg-recessed text-ink inline-flex items-center justify-center cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${loadingFiles ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </form>

      {error ? (
        <div className="glass-card p-4 border border-red-500/30 bg-red-500/10 text-xs text-red-800 dark:text-red-200 flex items-center justify-between gap-3">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => void fetchFiles(token, query)}
            className="px-3 py-1.5 rounded-xl bg-white/80 text-red-900 font-semibold cursor-pointer shrink-0"
          >
            Reintentar
          </button>
        </div>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Lista de archivos reales */}
        <div className="lg:col-span-5 space-y-2.5">
          {loadingFiles ? (
            <div className="space-y-2.5" aria-label="Cargando archivos de Google Drive">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="glass-card p-4 animate-pulse space-y-2">
                  <div className="h-4 w-3/4 rounded bg-line/60" />
                  <div className="h-3 w-1/3 rounded bg-line/40" />
                </div>
              ))}
            </div>
          ) : files.length === 0 ? (
            <div className="glass-card p-8 text-center text-sm text-muted">
              No se encontraron documentos que coincidan con tu búsqueda en Google Drive.
            </div>
          ) : (
            files.map((file) => {
              const selected = activeFile?.id === file.id;
              return (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => void handleOpenFile(file)}
                  className={`w-full text-left glass-card p-4 transition-colors cursor-pointer ${
                    selected ? 'ring-2 ring-[#FFD84D] bg-[#2E7D32]/12' : 'hover:bg-recessed/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <FileText
                      className="w-5 h-5 text-[#2E7D32] dark:text-[#FFD84D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm text-ink truncate">{file.name}</p>
                      <p className="text-[11px] text-muted mt-0.5">
                        {mimeLabel(file.mimeType)}
                        {file.modifiedTime
                          ? ` · ${new Date(file.modifiedTime).toLocaleDateString('es-ES')}`
                          : ''}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Vista de lectura e importación */}
        <div className="lg:col-span-7">
          {!activeFile ? (
            <div className="glass-card p-10 text-center text-sm text-muted">
              Selecciona un archivo de la lista para leer su contenido o importarlo a tus Tratados
              locales.
            </div>
          ) : (
            <div className="glass-card p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-line">
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#1A6F5D] dark:text-[#FFD84D]">
                    {mimeLabel(activeFile.mimeType)}
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-ink break-words">
                    {activeFile.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFile(null);
                    setFileText('');
                  }}
                  aria-label="Cerrar vista previa"
                  className="p-2 rounded-xl hover:bg-recessed text-muted hover:text-ink cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {loadingText ? (
                <div className="py-12 text-center text-sm text-muted inline-flex items-center justify-center gap-2 w-full">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Leyendo documento…</span>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center gap-2">
                    {fileReadable && fileText ? (
                      <>
                        <button
                          type="button"
                          onClick={handleImportToTreatises}
                          className="min-h-[38px] px-4 rounded-xl bg-[#FFD84D] hover:bg-[#FFE600] text-[#2B4D27] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <BookPlus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Importar a Tratados</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="min-h-[38px] px-3.5 rounded-xl border border-line bg-surface hover:bg-recessed text-xs font-semibold text-ink inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copied ? 'Copiado' : 'Copiar texto'}</span>
                        </button>
                        <AudioReadButton text={fileText.slice(0, 8000)} label="Escuchar" compact />
                      </>
                    ) : null}

                    {activeFile.webViewLink && activeFile.webViewLink.startsWith('https://') ? (
                      <a
                        href={activeFile.webViewLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[38px] px-3.5 rounded-xl bg-[#2E7D32] hover:bg-[#1A6F5D] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Abrir en Drive</span>
                      </a>
                    ) : null}
                  </div>

                  <div className="max-h-[55dvh] overflow-y-auto rounded-2xl border border-line bg-surface/85 p-4 whitespace-pre-wrap text-sm leading-relaxed text-ink/92 font-serif">
                    {fileText || 'Este documento no contiene texto visible.'}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
