import { useId } from 'react';
import { ArrowLeft, BookOpen, ChevronRight } from 'lucide-react';
import { LegBits, NotationMode, OduEntry, ShellState } from '../types';
import { ESTERA_IMAGE } from '../data/treatiseDocs';
import { getMeyiByBits } from '../data/oduIndex';

interface InteractiveEkueleProps {
  rightBits: LegBits;
  leftBits: LegBits;
  currentOdu: OduEntry;
  notation: NotationMode;
  showMarks: boolean;
  castKey: number;
  isCasting: boolean;
  onToggleShell: (leg: 'right' | 'left', row: number) => void;
  onCast: () => void;
  onOpenOduReader: (oduId: string) => void;
}

interface ShellButtonProps {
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

function BrassLink({ vertical = true }: { vertical?: boolean }) {
  if (!vertical) return null;
  return (
    <div className="flex flex-col items-center justify-center h-[16px] sm:h-[20px] -my-[2px] pointer-events-none select-none z-0">
      <svg width="10" height="22" viewBox="0 0 10 22" fill="none" aria-hidden="true">
        <rect
          x="3"
          y="1"
          width="4"
          height="11"
          rx="2"
          stroke="#9E792D"
          strokeWidth="1.6"
          className="dark:stroke-[#C99F45]"
        />
        <rect
          x="3"
          y="10"
          width="4"
          height="11"
          rx="2"
          stroke="#7A5A1A"
          strokeWidth="1.6"
          className="dark:stroke-[#A88130]"
        />
      </svg>
    </div>
  );
}

function ShellButton({
  state,
  notation,
  showMarks,
  leg,
  row,
  isCasting,
  castKey,
  uid,
  onClick,
}: ShellButtonProps) {
  const isOpen = state === 1;
  const legLabel = leg === 'right' ? 'Pata derecha' : 'Pata izquierda';
  const markText = isOpen ? 'boca arriba, una raya' : notation === 'criollo' ? 'boca abajo, cero' : 'boca abajo, dos rayas';
  const CAST_DELAY_CLASSES = [
    '[animation-delay:0ms]',
    '[animation-delay:38ms]',
    '[animation-delay:76ms]',
    '[animation-delay:114ms]',
    '[animation-delay:28ms]',
    '[animation-delay:66ms]',
    '[animation-delay:104ms]',
    '[animation-delay:142ms]',
  ];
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
        aria-label={`${legLabel}, concha ${row + 1}: ${markText}. Pulsar para voltear.`}
        className="group relative block w-[68px] h-[68px] sm:w-[78px] sm:h-[78px] rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orula focus-visible:ring-offset-2 focus-visible:ring-offset-recessed active:scale-[0.94] transition-transform duration-150"
      >
        <span
          className={`shell-inner relative block w-full h-full rounded-full ${
            isOpen ? '' : 'is-closed'
          }`}
        >
          {/* Cara A: Boca arriba (cóncava / interior clara -> I) */}
          <span className="shell-face absolute inset-0 rounded-full drop-shadow-[0_4px_7px_rgba(32,20,8,0.24)] dark:drop-shadow-[0_6px_12px_rgba(0,0,0,0.62)]">
            <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
              {/* Borde exterior de cáscara oscura */}
              <circle cx="50" cy="50" r="47" fill={`url(#${uid}-rim)`} />
              {/* Bisel interior cálido */}
              <circle cx="50" cy="50" r="41" fill={`url(#${uid}-concave)`} />
              {/* Sombra cóncava sutil */}
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="rgba(66,40,16,0.22)"
                strokeWidth="3.2"
              />
              {/* Vetas orgánicas interiores */}
              <ellipse
                cx="50"
                cy="52"
                rx="28"
                ry="30"
                fill="none"
                stroke="rgba(122,86,44,0.16)"
                strokeWidth="1"
              />
              <ellipse
                cx="50"
                cy="54"
                rx="18"
                ry="21"
                fill="none"
                stroke="rgba(122,86,44,0.11)"
                strokeWidth="0.9"
              />
              {/* Ojales de latón superior e inferior */}
              <circle cx="50" cy="7.5" r="2.6" fill="#C9A048" stroke="#5A3C14" strokeWidth="0.9" />
              <circle cx="50" cy="92.5" r="2.6" fill="#C9A048" stroke="#5A3C14" strokeWidth="0.9" />
              {/* Marca I tallada */}
              {showMarks ? (
                <g>
                  <rect x="46.7" y="33" width="6.6" height="34" rx="2.6" fill="#2A1809" />
                  <rect x="43" y="33" width="14" height="3.2" rx="1.4" fill="#2A1809" />
                  <rect x="43" y="63.8" width="14" height="3.2" rx="1.4" fill="#2A1809" />
                </g>
              ) : null}
            </svg>
          </span>

          {/* Cara B: Boca abajo (convexa / dorso oscuro -> 0 o II) */}
          <span className="shell-face shell-face-back absolute inset-0 rounded-full drop-shadow-[0_5px_9px_rgba(20,11,4,0.34)] dark:drop-shadow-[0_7px_14px_rgba(0,0,0,0.72)]">
            <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
              {/* Contorno externo */}
              <circle cx="50" cy="50" r="47" fill={`url(#${uid}-convex)`} />
              {/* Borde fino de latón/semilla */}
              <circle
                cx="50"
                cy="50"
                r="45.8"
                fill="none"
                stroke="rgba(212,169,78,0.34)"
                strokeWidth="1.2"
              />
              {/* Nervadura natural sutil del dorso de la semilla */}
              <path
                d="M50 14 C44 36, 44 64, 50 86"
                fill="none"
                stroke="rgba(255,228,185,0.09)"
                strokeWidth="1.2"
              />
              <path
                d="M31 25 C22 44, 22 60, 32 76"
                fill="none"
                stroke="rgba(0,0,0,0.22)"
                strokeWidth="1"
              />
              {/* Brillo satinado convexo superior izquierdo */}
              <ellipse
                cx="36"
                cy="31"
                rx="16"
                ry="10"
                transform="rotate(-28 36 31)"
                fill="rgba(255,235,204,0.13)"
              />
              {/* Ojales de latón superior e inferior */}
              <circle cx="50" cy="7.5" r="2.6" fill="#C9A048" stroke="#231307" strokeWidth="0.9" />
              <circle cx="50" cy="92.5" r="2.6" fill="#C9A048" stroke="#231307" strokeWidth="0.9" />
              {/* Marca 0 o II */}
              {showMarks ? (
                notation === 'criollo' ? (
                  <ellipse
                    cx="50"
                    cy="50"
                    rx="11.5"
                    ry="16"
                    fill="none"
                    stroke="#EFE1C2"
                    strokeWidth="4.6"
                  />
                ) : (
                  <g>
                    <rect x="38" y="34" width="6" height="32" rx="2.4" fill="#EFE1C2" />
                    <rect x="56" y="34" width="6" height="32" rx="2.4" fill="#EFE1C2" />
                    <rect x="35" y="34" width="12" height="3" rx="1.2" fill="#EFE1C2" />
                    <rect x="35" y="63" width="12" height="3" rx="1.2" fill="#EFE1C2" />
                    <rect x="53" y="34" width="12" height="3" rx="1.2" fill="#EFE1C2" />
                    <rect x="53" y="63" width="12" height="3" rx="1.2" fill="#EFE1C2" />
                  </g>
                )
              ) : null}
            </svg>
          </span>
        </span>

        {/* Aro sutil al pasar el cursor */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-full border border-transparent group-hover:border-orula/35 dark:group-hover:border-brass/45 transition-colors duration-150"
        />
      </button>
    </div>
  );
}

/**
 * Ékuele interactivo de 8 círculos paralelos sobre estera tejida.
 * Columna derecha = 1.ª pata (lectura inicial). Columna izquierda = 2.ª pata.
 */
export function InteractiveEkuele({
  rightBits,
  leftBits,
  currentOdu,
  notation,
  showMarks,
  castKey,
  isCasting,
  onToggleShell,
  onCast,
  onOpenOduReader,
}: InteractiveEkueleProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const rightMeyi = getMeyiByBits(rightBits);
  const leftMeyi = getMeyiByBits(leftBits);
  const fmt = (bits: LegBits) =>
    bits.map((b) => (b === 1 ? 'I' : notation === 'criollo' ? '0' : 'II')).join(' ');

  return (
    <div className="relative rounded-2xl border border-[#2A593E]/65 dark:border-[#9E792D]/50 overflow-hidden bg-[#173B27] shadow-[0_6px_24px_rgba(16,43,28,0.16)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.5)]">
      {/* Estera tejida verde y amarillo con elefante centrado sobre el botón central */}
      <img
        src={ESTERA_IMAGE}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.36] -translate-y-[9%] brightness-[1.03] dark:brightness-[0.82] pointer-events-none select-none"
      />
      {/* Velo ligero solo para equilibrar el contraste sin ocultar el verde, el amarillo ni el elefante */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0E2619]/16 via-transparent to-[#0B1E14]/56 dark:from-[#08150E]/38 dark:via-[#08150E]/16 dark:to-[#07120C]/70 pointer-events-none"
      />

      {/* Definiciones SVG compartidas para las 8 conchas */}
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
        <div className="px-3.5 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-3.5">
          {/* Arco superior de cadena de latón con cuentas verdes y amarillas de Orula */}
          <div className="flex justify-center -mb-1 pointer-events-none select-none">
            <svg
              viewBox="0 0 280 42"
              className="w-[242px] sm:w-[278px] h-[34px] sm:h-[40px] drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
              fill="none"
              aria-hidden="true"
            >
              {/* Arco metálico */}
              <path
                d="M 54 42 C 54 12, 88 7, 140 7 C 192 7, 226 12, 226 42"
                stroke="#D4A94E"
                strokeWidth="3"
                strokeDasharray="6 3.5"
                strokeLinecap="round"
              />
              <path
                d="M 54 42 C 54 12, 88 7, 140 7 C 192 7, 226 12, 226 42"
                stroke="#6F5117"
                strokeWidth="1"
                opacity="0.65"
              />
              {/* Cuentas de Orula en el centro de la cadena (verde y amarillo ocre) */}
              <circle cx="116" cy="9" r="3.6" fill="#1E6B42" stroke="#0C2E1C" strokeWidth="0.8" />
              <circle cx="124" cy="7.6" r="3.6" fill="#E3B33B" stroke="#6E5111" strokeWidth="0.8" />
              <circle cx="132" cy="7" r="3.6" fill="#1E6B42" stroke="#0C2E1C" strokeWidth="0.8" />
              <circle cx="140" cy="6.8" r="4.2" fill="#E3B33B" stroke="#6E5111" strokeWidth="0.85" />
              <circle cx="148" cy="7" r="3.6" fill="#1E6B42" stroke="#0C2E1C" strokeWidth="0.8" />
              <circle cx="156" cy="7.6" r="3.6" fill="#E3B33B" stroke="#6E5111" strokeWidth="0.8" />
              <circle cx="164" cy="9" r="3.6" fill="#1E6B42" stroke="#0C2E1C" strokeWidth="0.8" />
            </svg>
          </div>

          {/* Dos columnas paralelas de 4 conchas con botón central Tirar ékuele */}
          <div className="relative">
            {/* Botón central en medio del ékuele: tira el signo escogido y abre su tratado */}
            <button
              type="button"
              onClick={onCast}
              aria-label={`Tirar ékuele y abrir el tratado de ${currentOdu.name}`}
              className={`absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 z-20 w-[82px] h-[82px] sm:w-[92px] sm:h-[92px] rounded-full bg-[#0F2C1C]/92 hover:bg-[#173F28] border-[1.5px] border-[#E5B84B] ring-2 ring-[#0A1E13]/50 shadow-[0_8px_22px_rgba(0,0,0,0.48)] flex flex-col items-center justify-center gap-1 text-[#FBF5E6] cursor-pointer active:scale-[0.93] transition-transform duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2CE6B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#173B27] ${
                isCasting ? 'scale-[0.95]' : ''
              }`}
            >
              <BookOpen
                className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#F2CE6B]"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-[12px] font-semibold leading-[1.12] tracking-wide text-center px-1">
                Tirar
                <br />
                ékuele
              </span>
            </button>

            <div
              className="flex items-start justify-center gap-[96px] sm:gap-[112px]"
              role="group"
              aria-label="Ékuele interactivo de ocho conchas. Pulse cada concha para cambiar su cara."
            >
              {/* Columna izquierda: 2.ª pata */}
              <div className="w-[74px] sm:w-[88px] flex flex-col items-center">
                {leftBits.map((bit, row) => (
                  <div key={row} className="flex flex-col items-center">
                    <ShellButton
                      state={bit}
                      notation={notation}
                      showMarks={showMarks}
                      leg="left"
                      row={row}
                      isCasting={isCasting}
                      castKey={castKey}
                      uid={uid}
                      onClick={() => onToggleShell('left', row)}
                    />
                    {row < 3 ? <BrassLink /> : null}
                  </div>
                ))}

                {/* Remate inferior pata izquierda (2 cuentas + argolla) */}
                <div className="flex flex-col items-center mt-0.5 pointer-events-none select-none drop-shadow-[0_2px_3px_rgba(0,0,0,0.5)]">
                  <svg width="26" height="28" viewBox="0 0 26 28" fill="none" aria-hidden="true">
                    <line x1="13" y1="0" x2="13" y2="18" stroke="#D4A94E" strokeWidth="2" />
                    <circle cx="13" cy="6" r="3.2" fill="#1E6B42" stroke="#0C2E1C" strokeWidth="0.7" />
                    <circle cx="13" cy="13" r="3.2" fill="#E3B33B" stroke="#6E5111" strokeWidth="0.7" />
                    <circle cx="13" cy="21" r="4" stroke="#D4A94E" strokeWidth="1.7" />
                  </svg>
                </div>
              </div>

              {/* Columna derecha: 1.ª pata (se lee primero) */}
              <div className="w-[74px] sm:w-[88px] flex flex-col items-center">
                {rightBits.map((bit, row) => (
                  <div key={row} className="flex flex-col items-center">
                    <ShellButton
                      state={bit}
                      notation={notation}
                      showMarks={showMarks}
                      leg="right"
                      row={row}
                      isCasting={isCasting}
                      castKey={castKey}
                      uid={uid}
                      onClick={() => onToggleShell('right', row)}
                    />
                    {row < 3 ? <BrassLink /> : null}
                  </div>
                ))}

                {/* Remate inferior pata derecha (3 cuentas + pequeño caracol/medalla distintiva) */}
                <div className="flex flex-col items-center mt-0.5 pointer-events-none select-none drop-shadow-[0_2px_3px_rgba(0,0,0,0.5)]">
                  <svg width="32" height="28" viewBox="0 0 32 28" fill="none" aria-hidden="true">
                    <line x1="16" y1="0" x2="16" y2="18" stroke="#D4A94E" strokeWidth="2" />
                    <circle cx="16" cy="5.5" r="3.1" fill="#E3B33B" stroke="#6E5111" strokeWidth="0.7" />
                    <circle cx="16" cy="11.5" r="3.1" fill="#1E6B42" stroke="#0C2E1C" strokeWidth="0.7" />
                    <circle cx="10.5" cy="16.5" r="2.2" fill="#E3B33B" />
                    <circle cx="21.5" cy="16.5" r="2.2" fill="#E3B33B" />
                    <ellipse cx="16" cy="21.5" rx="4.2" ry="5.2" fill="#EFE4CC" stroke="#7A5A1A" strokeWidth="1.2" />
                    <line x1="16" y1="18" x2="16" y2="25" stroke="#5A3C14" strokeWidth="1.1" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Base translúcida verde oscuro con detalles dorados: patas + acceso directo al tratado del signo */}
        <div className="bg-[#0F2A1B]/88 dark:bg-[#0C1D13]/92 backdrop-blur-xs border-t border-[#D4A94E]/40 px-3.5 pt-2.5 pb-3 sm:px-6">
          <div className="flex items-start justify-center gap-[96px] sm:gap-[112px]">
            <div className="w-[74px] sm:w-[88px] text-center">
              <p className="text-[10.5px] font-medium text-[#E9DFC5]/80 whitespace-nowrap">Izquierda · 2.ª</p>
              <p className="font-serif text-[14.5px] font-medium text-[#FBF5E6] leading-tight mt-0.5 truncate">
                {leftMeyi.shortName}
              </p>
              <p className="font-mono text-[10.5px] text-[#E9DFC5]/85 tabular-nums tracking-wider mt-0.5 whitespace-nowrap">
                {fmt(leftBits)}
              </p>
            </div>
            <div className="w-[74px] sm:w-[88px] text-center">
              <p className="text-[10.5px] font-medium text-[#F2CE6B] whitespace-nowrap">Derecha · 1.ª</p>
              <p className="font-serif text-[14.5px] font-semibold text-[#FBF5E6] leading-tight mt-0.5 truncate">
                {rightMeyi.shortName}
              </p>
              <p className="font-mono text-[10.5px] text-[#F2CE6B] tabular-nums tracking-wider mt-0.5 whitespace-nowrap">
                {fmt(rightBits)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenOduReader(currentOdu.id)}
            className="mt-2.5 w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#163B27]/85 hover:bg-[#1D4C32] border border-[#E5B84B]/45 transition-colors cursor-pointer text-left"
          >
            <div className="min-w-0">
              <p className="text-[10.5px] text-[#F2CE6B]/90 leading-none">
                {currentOdu.hasFullTreatise ? 'Tratado completo' : 'Ficha del signo'}
              </p>
              <p className="font-serif text-[16px] font-medium text-[#FBF5E6] truncate mt-0.5 leading-tight">
                {currentOdu.name}
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-[#F2CE6B] whitespace-nowrap">
              <span>Ver tratado</span>
              <ChevronRight className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
            </span>
          </button>

          <div className="mt-2 pt-1.5 border-t border-[#D4A94E]/20 flex items-center justify-center gap-1.5 text-[10.5px] text-[#EFE6CF]/85">
            <ArrowLeft className="w-3 h-3 text-[#F2CE6B] shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Elige las conchas y toca «Tirar ékuele» para abrir su tratado</span>
          </div>
        </div>
      </div>
    </div>
  );
}
