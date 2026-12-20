import { useEffect, useMemo, useRef, useState } from 'react';
import { Camera, CheckCircle2, ExternalLink, Leaf, RefreshCw, Search, X } from 'lucide-react';

interface BotanicalLensModalProps {
  onClose: () => void;
}

type LensScanStatus = 'focusing' | 'identifying' | 'identified' | 'not_found';

const EWE_REFERENCE = [
  { name: 'Bleo Blanco (Ewe Tete)', orisha: 'Obatalá / Elegba', use: 'Limpieza, frescura, omiero y rogación de cabeza.' },
  { name: 'Verdolaga (Ewe Orisa)', orisha: 'Obatalá / Yemayá', use: 'Refrescar el ilé, baños de calma y equilibrio.' },
  { name: 'Albahaca Morada (Ewe Efirin)', orisha: 'Orishaoko / Elegba / Obatalá', use: 'Despojos, clarificación y protección del hogar.' },
  { name: 'Ceiba (Iroko / Araba)', orisha: 'Orishas mayores / Eggun', use: 'Árbol sagrado de respeto, fundamento y ofrendas.' },
  { name: 'Alamo (Ewe Ofa)', orisha: 'Shangó / Obatalá', use: 'Victoria, fuerza, limpieza y baños rituales.' },
  { name: 'Atiponlá (Ewe Atiponlá)', orisha: 'Obatalá / Elegba', use: 'Hierba esencial del omiero para frescura y salud.' },
  { name: 'Rompezaragüey', orisha: 'Shangó / Oggún / Elegba', use: 'Despojos fuertes y alejamiento de osogbos.' },
  { name: 'Helecho de Río (Igbá)', orisha: 'Oshún / Yemayá', use: 'Evolución, frescura y obras junto al río.' },
  { name: 'Botón de Oro', orisha: 'Oshún', use: 'Dulzura, atracción de iré y prosperidad.' },
  { name: 'Prodigiosa (Ewe Dun Dun)', orisha: 'Obatalá', use: 'Paz, frescura mental y rogaciones.' },
  { name: 'Peregun', orisha: 'Oggún / Oshosi / Obatalá', use: 'Firmeza, apertura de camino y protección.' },
  { name: 'Pata de Gallina (Ewe Eran)', orisha: 'Elegba / Oggún', use: 'Firmeza y estabilidad ante contratiempos.' },
];

export function BotanicalLensModal({ onClose }: BotanicalLensModalProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [scanStatus, setScanStatus] = useState<LensScanStatus>('focusing');
  const [identifiedName, setIdentifiedName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previewUrlRef = useRef<string | null>(null);

  useEffect(() => {
    previewUrlRef.current = previewUrl;
  }, [previewUrl]);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return EWE_REFERENCE;
    return EWE_REFERENCE.filter((e) =>
      `${e.name} ${e.orisha} ${e.use}`.toLowerCase().includes(q)
    );
  }, [query]);

  // Si la búsqueda manual no encuentra ningún ewe, refleja estado de planta no reconocida
  const effectiveStatus: LensScanStatus =
    query.trim().length > 0 && filtered.length === 0 ? 'not_found' : scanStatus;

  const statusLabel =
    effectiveStatus === 'focusing'
      ? '🔍 Enfocando planta...'
      : effectiveStatus === 'identifying'
        ? '🌿 Identificando con Google Lens...'
        : effectiveStatus === 'identified' && identifiedName
          ? `✨ Planta identificada: ${identifiedName}`
          : '⚠️ Planta no reconocida. Intenta enfocar nuevamente.';

  const badgeToneClass =
    effectiveStatus === 'focusing'
      ? 'bg-[#FFF9E6]/88 border-white/65 text-[#2B4D27]'
      : effectiveStatus === 'identifying'
        ? 'bg-[#2E7D32]/82 border-white/45 text-[#FFD84D]'
        : effectiveStatus === 'identified'
          ? 'bg-[#2E7D32]/90 border-[#FFD84D]/70 text-[#FFD84D]'
          : 'bg-[#7A3E00]/88 border-[#FFD84D]/55 text-[#FFF9E6]';

  const handleCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(URL.createObjectURL(file));
    setIdentifiedName(null);
    setScanStatus('identifying');
  };

  const handleSelectEwe = (name: string) => {
    setIdentifiedName(name);
    setScanStatus('identified');
  };

  const handleResetFocus = () => {
    setIdentifiedName(null);
    setQuery('');
    setScanStatus('focusing');
  };

  const handleClose = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cámara botánica y Google Lens"
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-lg max-h-[90dvh] glass-card bg-[#FFF9E6] dark:bg-[#102A1B] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-[#2E7D32] text-[#FFF9E6] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-[#FFD84D]" aria-hidden="true" />
            <h2 className="font-serif text-lg font-semibold">Cámara botánica y Google Lens</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar"
            className="p-2 rounded-xl hover:bg-white/15 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4">
          <p className="text-xs text-muted leading-relaxed">
            Fotografíe una planta o ewe con la cámara de su dispositivo, ábrala en Google Lens para
            identificarla y luego seleccione la coincidencia en nuestra guía de ewes afrocubanos.
          </p>

          {/* Visor de cámara con indicador flotante Glassmorphism (Sección 2.10) */}
          <div className="relative rounded-[20px] overflow-hidden border border-[#2E7D32]/30 bg-gradient-to-br from-[#1A6F5D]/20 via-[#2E7D32]/15 to-[#FFD84D]/20 min-h-[180px] flex items-center justify-center">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Planta capturada"
                className="w-full max-h-60 object-contain bg-black/15"
              />
            ) : (
              <div className="p-6 text-center space-y-2">
                <div className="mx-auto w-14 h-14 rounded-2xl border-2 border-dashed border-[#2E7D32]/45 bg-[#FFF9E6]/60 dark:bg-[#102A1B]/50 flex items-center justify-center">
                  <Camera className="w-6 h-6 text-[#2E7D32] dark:text-[#FFD84D]" aria-hidden="true" />
                </div>
                <p className="text-xs font-medium text-ink/80">
                  Enfoque el ewe dentro del recuadro y capture una foto nítida
                </p>
              </div>
            )}

            {/* Etiqueta flotante de estado (iOS Glassmorphism) */}
            <div
              role="status"
              aria-live="polite"
              className={`absolute top-3 left-3 right-3 mx-auto w-fit max-w-[calc(100%-24px)] px-3.5 py-2 rounded-2xl border backdrop-blur-md shadow-[0_8px_24px_rgba(43,77,39,0.2)] text-xs font-semibold text-center leading-snug transition-colors ${badgeToneClass}`}
            >
              {statusLabel}
            </div>

            {effectiveStatus === 'identifying' || effectiveStatus === 'not_found' ? (
              <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
                {effectiveStatus === 'identifying' ? (
                  <button
                    type="button"
                    onClick={() => setScanStatus('not_found')}
                    className="px-2.5 py-1.5 rounded-xl bg-black/55 hover:bg-black/70 backdrop-blur-md text-[11px] font-medium text-[#FFF9E6] border border-white/25 cursor-pointer"
                  >
                    Sin coincidencia
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={handleResetFocus}
                  className="px-2.5 py-1.5 rounded-xl bg-[#FFD84D]/92 hover:bg-[#FFE600] text-[11px] font-semibold text-[#2B4D27] border border-white/40 inline-flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" aria-hidden="true" />
                  <span>Reintentar enfoque</span>
                </button>
              </div>
            ) : null}
          </div>

          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleCapture}
            className="hidden"
          />

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex-1 min-h-[44px] px-4 rounded-2xl bg-[#FFD84D] hover:bg-[#FFE600] text-[#2B4D27] text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>Tomar / elegir foto</span>
            </button>

            <a
              href="https://lens.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setIdentifiedName(null);
                setScanStatus('identifying');
              }}
              className="flex-1 min-h-[44px] px-4 rounded-2xl bg-[#2E7D32] hover:bg-[#1A6F5D] text-white text-xs font-semibold inline-flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Abrir Google Lens</span>
            </a>
          </div>

          <div className="pt-2 border-t border-line space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#1A6F5D] dark:text-[#FFD84D]">
                Guía de ewes afrocubanos
              </p>
              <span className="text-[11px] text-muted">Toque un ewe para confirmar</span>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar ewe u Orisha..."
                className="w-full min-h-[40px] pl-9 pr-3 rounded-2xl border border-line bg-surface text-xs text-ink"
              />
            </div>

            <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
              {filtered.length > 0 ? (
                filtered.map((e) => {
                  const selected = identifiedName === e.name && scanStatus === 'identified';
                  return (
                    <button
                      key={e.name}
                      type="button"
                      onClick={() => handleSelectEwe(e.name)}
                      className={`w-full text-left p-3 rounded-2xl border text-xs space-y-0.5 transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#2E7D32]/12 border-[#2E7D32]/50 dark:bg-[#FFD84D]/14 dark:border-[#FFD84D]/55'
                          : 'border-line bg-surface hover:bg-recessed'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-ink">{e.name}</p>
                        {selected ? (
                          <CheckCircle2
                            className="w-4 h-4 text-[#2E7D32] dark:text-[#FFD84D] shrink-0"
                            aria-hidden="true"
                          />
                        ) : null}
                      </div>
                      <p className="text-[#1A6F5D] dark:text-[#FFD84D] font-medium">{e.orisha}</p>
                      <p className="text-muted">{e.use}</p>
                    </button>
                  );
                })
              ) : (
                <div className="p-4 rounded-2xl border border-line bg-surface text-center space-y-2">
                  <p className="text-xs text-muted">
                    No encontramos «{query}» en la guía local.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFocus}
                    className="min-h-[34px] px-3 rounded-xl bg-[#FFD84D] text-[#2B4D27] text-xs font-semibold cursor-pointer"
                  >
                    Reintentar enfoque
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
