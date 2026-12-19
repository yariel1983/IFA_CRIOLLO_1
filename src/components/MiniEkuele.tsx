import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { LegBits, NotationMode, OduEntry, ShellState } from '../types';
import { ESTERA_IMAGE } from '../data/treatiseDocs';
import { getOduByBits } from '../data/oduIndex';
import { playCastCascade, playShellClack, triggerHaptic } from '../utils/sound';

interface MiniEkueleProps {
  initialRightBits: LegBits;
  initialLeftBits: LegBits;
  currentOduId: string;
  notation: NotationMode;
  showMarks: boolean;
  soundEnabled: boolean;
  onSelectOdu: (odu: OduEntry) => void;
}

const CAST_DELAY_CLASSES = [
  '[animation-delay:0ms]',
  '[animation-delay:28ms]',
  '[animation-delay:56ms]',
  '[animation-delay:84ms]',
  '[animation-delay:20ms]',
  '[animation-delay:48ms]',
  '[animation-delay:76ms]',
  '[animation-delay:104ms]',
];

function MiniBrassLink() {
  return (
    <div className="flex flex-col items-center justify-center h-[7px] -my-[1px] pointer-events-none select-none z-0">
      <svg width="6" height="9" viewBox="0 0 10 20" fill="none" aria-hidden="true">
        <rect x="3" y="1" width="4" height="10" rx="2" stroke="#D4A94E" strokeWidth="2.1" />
        <rect x="3" y="9" width="4" height="10" rx="2" stroke="#9E792D" strokeWidth="2.1" />
      </svg>
    </div>
  );
}

interface MiniShellProps {
  state: ShellState;
  notation: NotationMode;
  showMarks: boolean;
  leg: 'right' | 'left';
  row: number;
  isCasting: boolean;
  castKey: number;
  uid: string;
  onClick: () => void;
}

function MiniShell({
  state,
  notation,
  showMarks,
  leg,
  row,
  isCasting,
  castKey,
  uid,
  onClick,
}: MiniShellProps) {
  const isOpen = state === 1;
  const legLabel = leg === 'right' ? 'Pata derecha' : 'Pata izquierda';
  const markText = isOpen ? 'boca arriba, I' : notation === 'criollo' ? 'boca abajo, 0' : 'boca abajo, II';
  const delayClass = CAST_DELAY_CLASSES[(leg === 'left' ? 4 : 0) + row] ?? '';

  return (
    <div
      key={isCasting ? `${castKey}-${leg}-${row}` : `${leg}-${row}`}
      className={`relative z-10 shell-perspective ${
        isCasting ? `animate-shell-cast ${delayClass}` : ''
      }`}
    >
      <button
        type="button"
        onClick={onClick}
        aria-pressed={isOpen}
        aria-label={`${legLabel}, concha ${row + 1}: ${markText}. Tocar para cambiar.`}
        className="group relative block w-[26px] h-[26px] sm:w-[29px] sm:h-[29px] rounded-full cursor-pointer active:scale-[0.9] transition-transform duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2CE6B]"
      >
        <span
          className={`shell-inner relative block w-full h-full rounded-full ${
            isOpen ? '' : 'is-closed'
          }`}
        >
          {/* Cara A: Boca arriba (I) */}
          <span className="shell-face absolute inset-0 rounded-full drop-shadow-[0_2px_4px_rgba(12,8,4,0.38)]">
            <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
              <circle cx="50" cy="50" r="47" fill={`url(#${uid}-rim)`} />
              <circle cx="50" cy="50" r="40" fill={`url(#${uid}-concave)`} />
              <circle cx="50" cy="7.5" r="3.4" fill="#C9A048" stroke="#5A3C14" strokeWidth="1" />
              <circle cx="50" cy="92.5" r="3.4" fill="#C9A048" stroke="#5A3C14" strokeWidth="1" />
              {showMarks ? (
                <g>
                  <rect x="44.5" y="29" width="11" height="42" rx="4" fill="#2A1809" />
                  <rect x="38" y="29" width="24" height="5.5" rx="2.2" fill="#2A1809" />
                  <rect x="38" y="65.5" width="24" height="5.5" rx="2.2" fill="#2A1809" />
                </g>
              ) : null}
            </svg>
          </span>

          {/* Cara B: Boca abajo (0 o II) */}
          <span className="shell-face shell-face-back absolute inset-0 rounded-full drop-shadow-[0_2px_5px_rgba(10,6,2,0.48)]">
            <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
              <circle cx="50" cy="50" r="47" fill={`url(#${uid}-convex)`} />
              <circle
                cx="50"
                cy="50"
                r="45.2"
                fill="none"
                stroke="rgba(212,169,78,0.4)"
                strokeWidth="1.8"
              />
              <circle cx="50" cy="7.5" r="3.4" fill="#C9A048" stroke="#231307" strokeWidth="1" />
              <circle cx="50" cy="92.5" r="3.4" fill="#C9A048" stroke="#231307" strokeWidth="1" />
              {showMarks ? (
                notation === 'criollo' ? (
                  <ellipse
                    cx="50"
                    cy="50"
                    rx="15"
                    ry="20"
                    fill="none"
                    stroke="#EFE1C2"
                    strokeWidth="7.5"
                  />
                ) : (
                  <g>
                    <rect x="34" y="30" width="9.5" height="40" rx="3.4" fill="#EFE1C2" />
                    <rect x="56.5" y="30" width="9.5" height="40" rx="3.4" fill="#EFE1C2" />
                  </g>
                )
              ) : null}
            </svg>
          </span>
        </span>
      </button>
    </div>
  );
}

/**
 * Réplica compacta del ékuele con la estera verde y amarilla con elefante.
 * Permite tocar las 8 conchas dentro de cualquier tratado para buscar y abrir otro Odu al instante.
 */
export function MiniEkuele({
  initialRightBits,
  initialLeftBits,
  currentOduId,
  notation,
  showMarks,
  soundEnabled,
  onSelectOdu,
}: MiniEkueleProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const [rightBits, setRightBits] = useState<LegBits>(() => [...initialRightBits] as LegBits);
  const [leftBits, setLeftBits] = useState<LegBits>(() => [...initialLeftBits] as LegBits);
  const [castKey, setCastKey] = useState(0);
  const [isCasting, setIsCasting] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setRightBits([...initialRightBits] as LegBits);
    setLeftBits([...initialLeftBits] as LegBits);
    setIsCasting(false);
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, [currentOduId, initialRightBits, initialLeftBits]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const selectedOdu = useMemo(
    () => getOduByBits(rightBits, leftBits),
    [rightBits, leftBits],
  );
  const isDifferent = selectedOdu.id !== currentOduId;

  const handleToggle = (leg: 'right' | 'left', row: number) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setIsCasting(false);

    if (leg === 'right') {
      setRightBits((prev) => {
        const next = [...prev] as LegBits;
        next[row] = prev[row] === 1 ? 0 : 1;
        if (soundEnabled) playShellClack(next[row] === 1, 0, 0.72);
        return next;
      });
    } else {
      setLeftBits((prev) => {
        const next = [...prev] as LegBits;
        next[row] = prev[row] === 1 ? 0 : 1;
        if (soundEnabled) playShellClack(next[row] === 1, 0, 0.72);
        return next;
      });
    }
    triggerHaptic(8);
  };

  const handleCast = () => {
    const target = selectedOdu;
    setCastKey((k) => k + 1);
    setIsCasting(true);
    if (soundEnabled) {
      playCastCascade([...rightBits, ...leftBits].map((b) => b === 1));
    }
    triggerHaptic([10, 18, 12]);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setIsCasting(false);
      onSelectOdu(target);
    }, 420);
  };

  return (
    <div
      className="relative w-[142px] sm:w-[154px] shrink-0 rounded-xl border border-[#E5B84B]/55 overflow-hidden bg-[#173B27] shadow-[0_6px_18px_rgba(0,0,0,0.34)]"
      role="region"
      aria-label="Buscador rápido con ékuele pequeño"
    >
      {/* Misma estera verde y amarilla con elefante */}
      <img
        src={ESTERA_IMAGE}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.36] -translate-y-[8%] brightness-[0.98] pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0E2619]/20 via-transparent to-[#0B1E14]/65 pointer-events-none"
      />

      <svg className="sr-only" width="0" height="0" aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}-rim`} cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#855A30" />
            <stop offset="55%" stopColor="#5A391B" />
            <stop offset="100%" stopColor="#331E0C" />
          </radialGradient>
          <radialGradient id={`${uid}-concave`} cx="56%" cy="58%" r="60%">
            <stop offset="0%" stopColor="#FBF6EA" />
            <stop offset="58%" stopColor="#EADBC0" />
            <stop offset="86%" stopColor="#CBB183" />
            <stop offset="100%" stopColor="#9A7A4A" />
          </radialGradient>
          <radialGradient id={`${uid}-convex`} cx="34%" cy="28%" r="70%">
            <stop offset="0%" stopColor="#7C532E" />
            <stop offset="38%" stopColor="#4F3118" />
            <stop offset="78%" stopColor="#2F1B0C" />
            <stop offset="100%" stopColor="#1B0E05" />
          </radialGradient>
        </defs>
      </svg>

      <div className="relative z-10 flex flex-col">
        <div className="px-2.5 pt-2 pb-1.5">
          {/* Arco superior con cuentas de Orula */}
          <div className="flex justify-center -mb-[2px] pointer-events-none select-none">
            <svg viewBox="0 0 140 22" className="w-[104px] h-[16px]" fill="none" aria-hidden="true">
              <path
                d="M 27 22 C 27 6, 44 4, 70 4 C 96 4, 113 6, 113 22"
                stroke="#D4A94E"
                strokeWidth="2.1"
                strokeDasharray="4 2.5"
                strokeLinecap="round"
              />
              <circle cx="58" cy="5.5" r="2.2" fill="#1E6B42" stroke="#0C2E1C" strokeWidth="0.6" />
              <circle cx="64" cy="4.4" r="2.2" fill="#E3B33B" stroke="#6E5111" strokeWidth="0.6" />
              <circle cx="70" cy="4" r="2.5" fill="#1E6B42" stroke="#0C2E1C" strokeWidth="0.6" />
              <circle cx="76" cy="4.4" r="2.2" fill="#E3B33B" stroke="#6E5111" strokeWidth="0.6" />
              <circle cx="82" cy="5.5" r="2.2" fill="#1E6B42" stroke="#0C2E1C" strokeWidth="0.6" />
            </svg>
          </div>

          <div className="relative">
            {/* Botón central pequeño para tirar/abrir el Odu seleccionado */}
            <button
              type="button"
              onClick={handleCast}
              aria-label={`Tirar ékuele y abrir ${selectedOdu.name}`}
              className={`absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 z-20 w-[34px] h-[34px] sm:w-[37px] sm:h-[37px] rounded-full bg-[#0F2C1C]/94 hover:bg-[#173F28] border border-[#E5B84B] shadow-[0_4px_12px_rgba(0,0,0,0.48)] flex flex-col items-center justify-center text-[#FBF5E6] cursor-pointer active:scale-[0.9] transition-transform duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2CE6B] ${
                isCasting ? 'scale-[0.92]' : ''
              }`}
            >
              <BookOpen className="w-2.5 h-2.5 text-[#F2CE6B]" strokeWidth={2.2} aria-hidden="true" />
              <span className="text-[7.5px] font-semibold leading-none mt-[1px] tracking-tight">
                Tirar
              </span>
            </button>

            <div className="flex items-start justify-center gap-[44px] sm:gap-[46px]">
              {/* Columna izquierda: 2.ª pata */}
              <div className="flex flex-col items-center">
                {leftBits.map((bit, row) => (
                  <div key={row} className="flex flex-col items-center">
                    <MiniShell
                      state={bit}
                      notation={notation}
                      showMarks={showMarks}
                      leg="left"
                      row={row}
                      isCasting={isCasting}
                      castKey={castKey}
                      uid={uid}
                      onClick={() => handleToggle('left', row)}
                    />
                    {row < 3 ? <MiniBrassLink /> : null}
                  </div>
                ))}
              </div>

              {/* Columna derecha: 1.ª pata */}
              <div className="flex flex-col items-center">
                {rightBits.map((bit, row) => (
                  <div key={row} className="flex flex-col items-center">
                    <MiniShell
                      state={bit}
                      notation={notation}
                      showMarks={showMarks}
                      leg="right"
                      row={row}
                      isCasting={isCasting}
                      castKey={castKey}
                      uid={uid}
                      onClick={() => handleToggle('right', row)}
                    />
                    {row < 3 ? <MiniBrassLink /> : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Franja inferior con el nombre del signo buscado y acceso rápido */}
        <button
          type="button"
          onClick={handleCast}
          className={`w-full px-2 py-1.5 border-t border-[#D4A94E]/40 text-center transition-colors cursor-pointer ${
            isDifferent
              ? 'bg-[#E5B84B] hover:bg-[#F2CE6B] text-[#0C2115]'
              : 'bg-[#0F2A1B]/90 hover:bg-[#163B27] text-[#FBF5E6]'
          }`}
        >
          <span className="block font-serif text-[11px] font-semibold leading-tight truncate">
            {selectedOdu.name}
          </span>
          <span
            className={`block text-[8.5px] font-medium leading-tight mt-[1px] ${
              isDifferent ? 'text-[#0C2115]/90' : 'text-[#F2CE6B]'
            }`}
          >
            {isDifferent ? 'Ver tratado →' : 'Buscar otro Odu'}
          </span>
        </button>
      </div>
    </div>
  );
}
