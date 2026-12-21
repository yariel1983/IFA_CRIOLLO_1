import { useCallback, useEffect, useId, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRightLeft,
  BookOpen,
  Check,
  Copy,
  Dices,
  History,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { LegBits, NotationMode, OduEntry, ShellState } from '../types';
import { ALL_ODUS, getOduByBits, getOduById, normalizeText, randomLegBits } from '../data/oduIndex';
import {
  fetchOfficialOdu,
  getOfficialMetaByPair,
  OfficialOduDetail,
} from '../utils/officialDb';
import { playShellClack, triggerHaptic } from '../utils/sound';
import { OduMark } from './OduMark';
import { AudioReadButton } from './AudioReadButton';

type ConsultationPolarity = 'Iré' | 'Osogbo';
type Firmness = 'Oyale' | 'Tesi' | 'Koto Yale';

interface PolarityOption {
  value: string;
  label: string;
  meaning: string;
}

const IRE_OPTIONS: PolarityOption[] = [
  {
    value: 'Iré Arikú',
    label: 'Iré Arikú',
    meaning: 'bendición de salud, vida larga y estabilidad física',
  },
  {
    value: 'Iré Omá',
    label: 'Iré Omá',
    meaning: 'inteligencia, claridad mental y buenas decisiones',
  },
  {
    value: 'Iré Owó',
    label: 'Iré Owó / Ajé',
    meaning: 'prosperidad material, sustento y progreso económico',
  },
  {
    value: 'Iré Isegun',
    label: 'Iré Isegun',
    meaning: 'vencimiento de dificultades y logro frente a pruebas',
  },
  {
    value: 'Iré Didara',
    label: 'Iré Didara',
    meaning: 'bienestar integral, paz y equilibrio',
  },
  {
    value: 'Iré Buyoko',
    label: 'Iré Buyoko',
    meaning: 'asentamiento, firmeza de hogar o posición',
  },
  {
    value: 'Iré Achegun Otá',
    label: 'Iré Achegun Otá',
    meaning: 'superación de obstáculos y contrariedades',
  },
  {
    value: 'Iré Oyale',
    label: 'Iré Oyale',
    meaning: 'bendición firme y segura que pide constancia',
  },
];

const OSOGBO_OPTIONS: PolarityOption[] = [
  {
    value: 'Osogbo Ikú',
    label: 'Osogbo Ikú',
    meaning: 'riesgo de cierre drástico, peligro mayor o descuido grave',
  },
  {
    value: 'Osogbo Arun',
    label: 'Osogbo Arun',
    meaning: 'quebranto de salud, agotamiento o descuido del cuerpo',
  },
  {
    value: 'Osogbo Ofó',
    label: 'Osogbo Ofó',
    meaning: 'pérdida material, de oportunidades o de estabilidad',
  },
  {
    value: 'Osogbo Eyó',
    label: 'Osogbo Eyó',
    meaning: 'tragedia, discusión fuerte o problema con consecuencias',
  },
  {
    value: 'Osogbo Arayé',
    label: 'Osogbo Arayé',
    meaning: 'conflictos, envidias, rivalidades o tensiones con terceros',
  },
  {
    value: 'Osogbo Iña',
    label: 'Osogbo Iña',
    meaning: 'líos, chismes, malentendidos o provocaciones',
  },
  {
    value: 'Osogbo Akoba',
    label: 'Osogbo Akoba',
    meaning: 'injusticia, acusación o complicación legal o laboral',
  },
  {
    value: 'Osogbo Fitzio',
    label: 'Osogbo Fitzio',
    meaning: 'pérdida inesperada o cambio brusco que exige previsión',
  },
];

interface SavedConsulta {
  id: string;
  timestamp: string;
  consultado: string;
  motivo: string;
  toyaleId: string;
  testigo1Id: string;
  testigo2Id: string;
  polarity: ConsultationPolarity;
  subtype: string;
  firmness: Firmness;
}

const STORAGE_KEY = 'ifa-reo-adashe:private-consultas-v1';

function loadSavedConsultas(): SavedConsulta[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveConsultas(items: SavedConsulta[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 60)));
  } catch {
    // Ignora si el almacenamiento está lleno
  }
}

function extractDiceIfaExcerpt(rawText: string | undefined): string {
  if (!rawText) return '';
  const match = rawText.match(
    /(?:DICE\s+IF[ÁA]|ESTE\s+IF[ÁA]\s+DICE|HABLA\s+DE)[:.\-\s]+([\s\S]{40,420})/i
  );
  if (!match) return '';
  const cleaned = match[1]
    .replace(/\r/g, ' ')
    .replace(/\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const stopIdx = cleaned.search(/\b(REZO|SUYERE|PATAK[IÍ]|EBB?O|OBRA|HISTORIA|REFRANES)\b/i);
  const sliced = stopIdx > 50 ? cleaned.slice(0, stopIdx).trim() : cleaned;
  return sliced.length > 320 ? `${sliced.slice(0, 317).trim()}…` : sliced;
}

function cleanLine(text: string | undefined): string {
  if (!text) return '';
  return text.replace(/\s+/g, ' ').trim();
}

function uniqueStrings(values: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const val of values) {
    const c = cleanLine(val);
    if (!c) continue;
    const key = normalizeText(c);
    if (!seen.has(key)) {
      seen.add(key);
      out.push(c);
    }
  }
  return out;
}

interface SignAnalysis {
  roleLabel: string;
  odu: OduEntry;
  official: OfficialOduDetail | null;
  refran: string;
  nace: string;
  diceIfa: string;
  polarityNote: string;
  orishas: string[];
  ewes: string[];
  prohibiciones: string[];
  patakiTitle: string;
}

function analyzeSign(
  roleLabel: string,
  odu: OduEntry,
  official: OfficialOduDetail | null,
  polarity: ConsultationPolarity
): SignAnalysis {
  const refran =
    cleanLine(official?.refranes?.[0]) ||
    cleanLine(odu.treatise?.refranes?.[0]) ||
    cleanLine(odu.refranes[0]) ||
    'Respeto, humildad y obediencia ante Orunmila.';

  const nace =
    cleanLine(official?.nace?.[0]) ||
    cleanLine(odu.treatise?.nace?.[0]) ||
    '';

  const officialDice = extractDiceIfaExcerpt(official?.texto);
  const curatedDice = cleanLine(odu.treatise?.diceIfa?.[0]) || cleanLine(odu.summary);
  const diceIfa = officialDice || curatedDice;

  const polarityNote =
    polarity === 'Iré'
      ? cleanLine(odu.treatise?.orientacion?.ire) ||
        `En Iré, ${odu.name} invita a sostener la calma, agradecer y afirmar la bendición con respeto a los mayores y a sus Orishas.`
      : cleanLine(odu.treatise?.orientacion?.osogbo) ||
        `En Osogbo, ${odu.name} advierte prudencia, evitar impulsos y atender lo espiritual antes de que se agrave.`;

  const orishas = uniqueStrings(odu.orishas).slice(0, 4);
  const ewes = uniqueStrings(odu.ewes).slice(0, 4);
  const prohibiciones = uniqueStrings(odu.treatise?.prohibiciones ?? []).slice(0, 2);
  const patakiTitle =
    cleanLine(official?.patakies?.[0]?.title) ||
    cleanLine(odu.treatise?.pataki?.titulo) ||
    '';

  return {
    roleLabel,
    odu,
    official,
    refran,
    nace,
    diceIfa,
    polarityNote,
    orishas,
    ewes,
    prohibiciones,
    patakiTitle,
  };
}

function buildSpokenNarrative(params: {
  consultado: string;
  motivo: string;
  polarity: ConsultationPolarity;
  subtypeOption: PolarityOption;
  firmness: Firmness;
  toyale: SignAnalysis;
  testigo1: SignAnalysis;
  testigo2: SignAnalysis;
  sharedOrishas: string[];
  sharedEwes: string[];
}): string {
  const {
    consultado,
    motivo,
    polarity,
    subtypeOption,
    firmness,
    toyale,
    testigo1,
    testigo2,
    sharedOrishas,
    sharedEwes,
  } = params;

  const targetName = consultado.trim() || 'el consultado';
  const motivoPhrase = motivo.trim() ? ` sobre «${motivo.trim()}»` : '';
  const firmnessPhrase =
    firmness === 'Oyale'
      ? 'viene firme y seguro (Oyale)'
      : firmness === 'Tesi'
        ? 'viene en proceso y pide constancia (Tesi)'
        : 'no viene firme todavía (Koto Yale), por lo que conviene confirmar en estera';

  const intro =
    polarity === 'Iré'
      ? `Lectura de los tres signos para ${targetName}${motivoPhrase}. La consulta sale en ${subtypeOption.label}, que representa ${subtypeOption.meaning}, y ${firmnessPhrase}.`
      : `Lectura de los tres signos para ${targetName}${motivoPhrase}. La consulta advierte ${subtypeOption.label}, señalando ${subtypeOption.meaning}, y ${firmnessPhrase}.`;

  const p1 = `En primer lugar, el Odu Toyale que rige esta consulta es ${toyale.odu.name}. Su refrán principal dice: «${toyale.refran}». ${toyale.diceIfa} ${toyale.polarityNote}`;

  const p2 =
    polarity === 'Iré'
      ? `Como Primer Testigo, ${testigo1.odu.name} amplía cómo se manifiesta el bien. Su enseñanza recuerda: «${testigo1.refran}». ${testigo1.diceIfa} ${testigo1.polarityNote}`
      : `Como Primer Testigo, ${testigo1.odu.name} señala dónde está la raíz de la alerta. Su enseñanza advierte: «${testigo1.refran}». ${testigo1.diceIfa} ${testigo1.polarityNote}`;

  const p3 = `Finalmente, el Segundo Testigo, ${testigo2.odu.name}, sella la conversación de Ifá y marca el consejo final para ${targetName}. Su refrán afirma: «${testigo2.refran}». ${testigo2.diceIfa} ${testigo2.polarityNote}`;

  const commonParts: string[] = [];
  if (sharedOrishas.length > 0) {
    commonParts.push(`Las deidades que acompañan o reclaman atención en esta consulta son ${sharedOrishas.join(', ')}.`);
  }
  if (sharedEwes.length > 0) {
    commonParts.push(`Entre las hierbas (ewes) afines aparecen ${sharedEwes.join(', ')}.`);
  }

  const closing =
    polarity === 'Iré'
      ? `En conjunto, los tres signos hablan a ${targetName} de proteger el ${subtypeOption.label} con gratitud, disciplina, respeto a los mayores y sin confiarse demasiado. Si se confirma alguna obra o atención, se realiza bajo guía en el tablero de Ifá.`
      : `En conjunto, los tres signos aconsejan a ${targetName} actuar con prudencia frente a ${subtypeOption.label}, no responder con impulsos, cuidar la salud, la palabra y los acuerdos, y realizar oportunamente el ebó correspondiente confirmado en estera.`;

  return [intro, p1, p2, p3, commonParts.join(' '), closing].filter(Boolean).join('\n\n');
}

function BrassLink() {
  return (
    <div className="flex flex-col items-center justify-center h-[8px] -my-[1px] pointer-events-none select-none z-0">
      <svg width="7" height="10" viewBox="0 0 10 20" fill="none" aria-hidden="true">
        <rect x="3" y="1" width="4" height="10" rx="2" stroke="#D4A94E" strokeWidth="2.1" />
        <rect x="3" y="9" width="4" height="10" rx="2" stroke="#9E792D" strokeWidth="2.1" />
      </svg>
    </div>
  );
}

interface ClickableShellProps {
  state: ShellState;
  notation: NotationMode;
  showMarks: boolean;
  label: string;
  uid: string;
  onClick: () => void;
}

function ClickableShell({
  state,
  notation,
  showMarks,
  label,
  uid,
  onClick,
}: ClickableShellProps) {
  const isOpen = state === 1;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isOpen}
      aria-label={`${label}: ${isOpen ? 'abierta (I)' : notation === 'criollo' ? 'cerrada (0)' : 'cerrada (II)'}. Tocar para cambiar.`}
      className="relative block w-[36px] h-[36px] sm:w-[40px] sm:h-[40px] rounded-full cursor-pointer active:scale-[0.9] transition-transform duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD84D]"
    >
      <span className={`shell-inner relative block w-full h-full rounded-full ${isOpen ? '' : 'is-closed'}`}>
        {/* Cara A: boca arriba (I) */}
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

        {/* Cara B: boca abajo (0 o II) */}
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
  );
}

interface EkueleSignPickerProps {
  label: string;
  roleDesc: string;
  odu: OduEntry;
  notation: NotationMode;
  showMarks: boolean;
  soundEnabled: boolean;
  onChangeOdu: (nextOdu: OduEntry) => void;
  onUseMainEkuele: () => void;
}

function EkueleSignPicker({
  label,
  roleDesc,
  odu,
  notation,
  showMarks,
  soundEnabled,
  onChangeOdu,
  onUseMainEkuele,
}: EkueleSignPickerProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const toggleShell = (leg: 'right' | 'left', row: number) => {
    const nextRight = [...odu.rightBits] as LegBits;
    const nextLeft = [...odu.leftBits] as LegBits;
    let opened = true;
    if (leg === 'right') {
      nextRight[row] = nextRight[row] === 1 ? 0 : 1;
      opened = nextRight[row] === 1;
    } else {
      nextLeft[row] = nextLeft[row] === 1 ? 0 : 1;
      opened = nextLeft[row] === 1;
    }
    if (soundEnabled) playShellClack(opened, 0, 0.72);
    triggerHaptic(8);
    onChangeOdu(getOduByBits(nextRight, nextLeft));
  };

  const handleSwapLegs = () => {
    if (soundEnabled) playShellClack(true, 0, 0.65);
    triggerHaptic(8);
    onChangeOdu(getOduByBits([...odu.leftBits] as LegBits, [...odu.rightBits] as LegBits));
  };

  const handleReset = () => {
    if (soundEnabled) playShellClack(true, 0, 0.65);
    triggerHaptic(8);
    onChangeOdu(getOduByBits([1, 1, 1, 1], [1, 1, 1, 1]));
  };

  const handleRandom = () => {
    if (soundEnabled) playShellClack(true, 0, 0.72);
    triggerHaptic(10);
    onChangeOdu(getOduByBits(randomLegBits(), randomLegBits()));
  };

  const formatLeg = (bits: LegBits) =>
    bits.map((b) => (b === 1 ? 'I' : notation === 'criollo' ? '0' : 'II')).join(' ');

  return (
    <div className="rounded-2xl border border-[#2E7D32]/28 bg-[#123320] text-[#FBF5E6] p-4 flex flex-col justify-between gap-3 shadow-sm">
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

      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#FFD84D]">
            {label}
          </p>
          <p className="text-[11px] text-[#EFE6CF]/75">{roleDesc}</p>
        </div>
        <button
          type="button"
          onClick={onUseMainEkuele}
          className="px-2 py-1 rounded-lg bg-[#FFD84D]/18 hover:bg-[#FFD84D]/30 text-[#FFD84D] text-[10.5px] font-semibold whitespace-nowrap cursor-pointer"
        >
          Del Ékuele
        </button>
      </div>

      {/* Cadena interactiva de Ékuele (tocar conchas para formar el signo) */}
      <div className="rounded-xl border border-[#D4A94E]/35 bg-[#0C2516]/90 px-3 py-3 flex flex-col items-center">
        <svg viewBox="0 0 160 22" className="w-[126px] h-[18px] -mb-[2px] pointer-events-none" fill="none" aria-hidden="true">
          <path
            d="M 28 22 C 28 5, 48 4, 80 4 C 112 4, 132 5, 132 22"
            stroke="#D4A94E"
            strokeWidth="2.3"
            strokeDasharray="4 2.5"
            strokeLinecap="round"
          />
          <circle cx="68" cy="5" r="2.5" fill="#1E6B42" stroke="#0C2E1C" strokeWidth="0.6" />
          <circle cx="74" cy="4.2" r="2.5" fill="#E3B33B" stroke="#6E5111" strokeWidth="0.6" />
          <circle cx="80" cy="4" r="2.8" fill="#1E6B42" stroke="#0C2E1C" strokeWidth="0.6" />
          <circle cx="86" cy="4.2" r="2.5" fill="#E3B33B" stroke="#6E5111" strokeWidth="0.6" />
          <circle cx="92" cy="5" r="2.5" fill="#1E6B42" stroke="#0C2E1C" strokeWidth="0.6" />
        </svg>

        <div className="flex items-start justify-center gap-10">
          {/* Pata izquierda (2.ª) */}
          <div className="flex flex-col items-center">
            <span className="text-[9px] text-[#D8CBB0]/75 mb-1">2.ª pata</span>
            {odu.leftBits.map((bit, row) => (
              <div key={row} className="flex flex-col items-center">
                <ClickableShell
                  state={bit}
                  notation={notation}
                  showMarks={showMarks}
                  uid={uid}
                  label={`${label} · pata izquierda · concha ${row + 1}`}
                  onClick={() => toggleShell('left', row)}
                />
                {row < 3 ? <BrassLink /> : null}
              </div>
            ))}
          </div>

          {/* Pata derecha (1.ª) */}
          <div className="flex flex-col items-center">
            <span className="text-[9px] text-[#D8CBB0]/75 mb-1">1.ª pata</span>
            {odu.rightBits.map((bit, row) => (
              <div key={row} className="flex flex-col items-center">
                <ClickableShell
                  state={bit}
                  notation={notation}
                  showMarks={showMarks}
                  uid={uid}
                  label={`${label} · pata derecha · concha ${row + 1}`}
                  onClick={() => toggleShell('right', row)}
                />
                {row < 3 ? <BrassLink /> : null}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 text-center">
          <p className="font-serif text-lg font-semibold text-[#FFD84D] leading-tight">
            {odu.name}
          </p>
          <p className="font-mono text-[10.5px] text-[#D8CBB0]/85 mt-0.5">
            {odu.standardCombo} · {formatLeg(odu.leftBits)} | {formatLeg(odu.rightBits)}
          </p>
        </div>
      </div>

      {/* Acciones compactas por signo */}
      <div className="grid grid-cols-3 gap-1.5 text-[11px]">
        <button
          type="button"
          onClick={handleSwapLegs}
          className="min-h-[32px] rounded-xl bg-white/10 hover:bg-white/18 text-[#FBF5E6] font-medium inline-flex items-center justify-center gap-1 cursor-pointer"
        >
          <ArrowRightLeft className="w-3 h-3" aria-hidden="true" />
          <span>Invertir</span>
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="min-h-[32px] rounded-xl bg-white/10 hover:bg-white/18 text-[#FBF5E6] font-medium inline-flex items-center justify-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          <span>Eyiogbe</span>
        </button>
        <button
          type="button"
          onClick={handleRandom}
          className="min-h-[32px] rounded-xl bg-[#FFD84D]/22 hover:bg-[#FFD84D]/35 text-[#FFD84D] font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
        >
          <Dices className="w-3 h-3" aria-hidden="true" />
          <span>Tirar</span>
        </button>
      </div>
    </div>
  );
}

interface ConsultaTresSignosProps {
  notation: NotationMode;
  showMarks: boolean;
  soundEnabled: boolean;
  currentEkueleOduId: string;
  onOpenOdu: (oduId: string) => void;
  onNotify: (message: string) => void;
}

export function ConsultaTresSignos({
  notation,
  showMarks,
  soundEnabled,
  currentEkueleOduId,
  onOpenOdu,
  onNotify,
}: ConsultaTresSignosProps) {
  const defaultId = ALL_ODUS[0]?.id ?? 'baba-eyiogbe';
  const [consultado, setConsultado] = useState('');
  const [motivo, setMotivo] = useState('');
  const [toyaleId, setToyaleId] = useState(currentEkueleOduId || defaultId);
  const [testigo1Id, setTestigo1Id] = useState(ALL_ODUS[1]?.id ?? defaultId);
  const [testigo2Id, setTestigo2Id] = useState(ALL_ODUS[14]?.id ?? defaultId);
  const [polarity, setPolarity] = useState<ConsultationPolarity>('Iré');
  const [subtype, setSubtype] = useState<string>(IRE_OPTIONS[0].value);
  const [firmness, setFirmness] = useState<Firmness>('Oyale');

  const [officialMap, setOfficialMap] = useState<Record<string, OfficialOduDetail | null>>({});
  const [loadingOfficial, setLoadingOfficial] = useState(false);
  const [copied, setCopied] = useState(false);
  const [savedList, setSavedList] = useState<SavedConsulta[]>(() => loadSavedConsultas());

  const polarityOptions = polarity === 'Iré' ? IRE_OPTIONS : OSOGBO_OPTIONS;
  const activeSubtypeOption =
    polarityOptions.find((o) => o.value === subtype) ?? polarityOptions[0];

  useEffect(() => {
    const valid = polarityOptions.some((o) => o.value === subtype);
    if (!valid) {
      setSubtype(polarityOptions[0].value);
    }
  }, [polarity, polarityOptions, subtype]);

  const toyaleOdu = getOduById(toyaleId) ?? ALL_ODUS[0];
  const testigo1Odu = getOduById(testigo1Id) ?? ALL_ODUS[0];
  const testigo2Odu = getOduById(testigo2Id) ?? ALL_ODUS[0];

  const loadOfficialDetails = useCallback(async (odus: OduEntry[]) => {
    setLoadingOfficial(true);
    try {
      const updates: Record<string, OfficialOduDetail | null> = {};
      await Promise.all(
        odus.map(async (odu) => {
          const meta = getOfficialMetaByPair(odu.rightIndex, odu.leftIndex);
          if (!meta) {
            updates[odu.id] = null;
            return;
          }
          try {
            updates[odu.id] = await fetchOfficialOdu(meta.id);
          } catch {
            updates[odu.id] = null;
          }
        })
      );
      setOfficialMap((prev) => ({ ...prev, ...updates }));
    } finally {
      setLoadingOfficial(false);
    }
  }, []);

  useEffect(() => {
    void loadOfficialDetails([toyaleOdu, testigo1Odu, testigo2Odu]);
  }, [toyaleOdu, testigo1Odu, testigo2Odu, loadOfficialDetails]);

  const analysis = useMemo(() => {
    const t = analyzeSign('Odu Toyale', toyaleOdu, officialMap[toyaleOdu.id] ?? null, polarity);
    const w1 = analyzeSign(
      'Primer Testigo',
      testigo1Odu,
      officialMap[testigo1Odu.id] ?? null,
      polarity
    );
    const w2 = analyzeSign(
      'Segundo Testigo',
      testigo2Odu,
      officialMap[testigo2Odu.id] ?? null,
      polarity
    );

    const orishaCounts = new Map<string, number>();
    const eweCounts = new Map<string, number>();
    for (const s of [t, w1, w2]) {
      for (const o of s.orishas) orishaCounts.set(o, (orishaCounts.get(o) ?? 0) + 1);
      for (const e of s.ewes) eweCounts.set(e, (eweCounts.get(e) ?? 0) + 1);
    }

    const sortByFreq = (map: Map<string, number>, max: number) =>
      Array.from(map.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, max)
        .map(([k]) => k);

    const sharedOrishas = sortByFreq(orishaCounts, 5);
    const sharedEwes = sortByFreq(eweCounts, 5);
    const prohibiciones = uniqueStrings([
      ...t.prohibiciones,
      ...w1.prohibiciones,
      ...w2.prohibiciones,
    ]).slice(0, 5);

    const narrative = buildSpokenNarrative({
      consultado,
      motivo,
      polarity,
      subtypeOption: activeSubtypeOption,
      firmness,
      toyale: t,
      testigo1: w1,
      testigo2: w2,
      sharedOrishas,
      sharedEwes,
    });

    return {
      signs: [t, w1, w2],
      sharedOrishas,
      sharedEwes,
      prohibiciones,
      narrative,
    };
  }, [
    toyaleOdu,
    testigo1Odu,
    testigo2Odu,
    officialMap,
    polarity,
    consultado,
    motivo,
    activeSubtypeOption,
    firmness,
  ]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(analysis.narrative);
      setCopied(true);
      onNotify('Lectura de los 3 signos copiada');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('No se pudo copiar automáticamente');
    }
  };

  const handleSaveConsulta = () => {
    const entry: SavedConsulta = {
      id: `cons-${Date.now()}`,
      timestamp: new Date().toISOString(),
      consultado: consultado.trim(),
      motivo: motivo.trim(),
      toyaleId,
      testigo1Id,
      testigo2Id,
      polarity,
      subtype: activeSubtypeOption.value,
      firmness,
    };
    const next = [entry, ...savedList].slice(0, 60);
    setSavedList(next);
    saveConsultas(next);
    onNotify('Consulta guardada en este dispositivo');
  };

  const handleLoadSaved = (item: SavedConsulta) => {
    setConsultado(item.consultado);
    setMotivo(item.motivo);
    setToyaleId(item.toyaleId);
    setTestigo1Id(item.testigo1Id);
    setTestigo2Id(item.testigo2Id);
    setPolarity(item.polarity);
    setSubtype(item.subtype);
    setFirmness(item.firmness);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    onNotify('Consulta cargada');
  };

  const handleDeleteSaved = (id: string) => {
    const next = savedList.filter((i) => i.id !== id);
    setSavedList(next);
    saveConsultas(next);
    onNotify('Registro eliminado');
  };

  const handleSwapWitnesses = () => {
    const prev1 = testigo1Id;
    setTestigo1Id(testigo2Id);
    setTestigo2Id(prev1);
  };

  const isIre = polarity === 'Iré';

  return (
    <section
      aria-label="Consulta de tres signos con ékuele"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6"
    >
      {/* Panel principal de los 3 Ékueles */}
      <div className="glass-card p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
              Consulta de 3 Signos (Osode)
            </h1>
            <p className="text-sm text-muted max-w-2xl">
              Toca las conchas de cada Ékuele para formar el Toyale y los dos testigos (sin menús
              desplegables). Elige Iré u Osogbo para escuchar lo que hablan los tres signos al consultado.
            </p>
          </div>
          <button
            type="button"
            onClick={handleSwapWitnesses}
            className="min-h-[38px] px-3 rounded-xl border border-line bg-surface hover:bg-recessed text-xs font-semibold text-ink inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Invertir testigos</span>
          </button>
        </div>

        {/* Datos del consultado */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block">
            <span className="block text-xs font-semibold text-ink mb-1">
              Nombre del consultado (opcional)
            </span>
            <input
              type="text"
              value={consultado}
              onChange={(e) => setConsultado(e.target.value)}
              placeholder="Ej. Carlos / Iniciales"
              maxLength={80}
              className="w-full min-h-[42px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/35"
            />
          </label>
          <label className="block">
            <span className="block text-xs font-semibold text-ink mb-1">
              Motivo o pregunta de la consulta (opcional)
            </span>
            <input
              type="text"
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              placeholder="Ej. Salud, trabajo, viaje, estabilidad familiar"
              maxLength={120}
              className="w-full min-h-[42px] px-3.5 rounded-2xl border border-line bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/35"
            />
          </label>
        </div>

        {/* Los 3 Ékueles interactivos (sin scroll down) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <EkueleSignPicker
            label="1. Odu Toyale"
            roleDesc="Signo principal que rige la consulta"
            odu={toyaleOdu}
            notation={notation}
            showMarks={showMarks}
            soundEnabled={soundEnabled}
            onChangeOdu={(next) => setToyaleId(next.id)}
            onUseMainEkuele={() => {
              setToyaleId(currentEkueleOduId);
              onNotify('Signo del Ékuele principal cargado en Toyale');
            }}
          />
          <EkueleSignPicker
            label="2. Primer Testigo"
            roleDesc="Explica y amplía el motivo principal"
            odu={testigo1Odu}
            notation={notation}
            showMarks={showMarks}
            soundEnabled={soundEnabled}
            onChangeOdu={(next) => setTestigo1Id(next.id)}
            onUseMainEkuele={() => {
              setTestigo1Id(currentEkueleOduId);
              onNotify('Signo del Ékuele principal cargado en Primer Testigo');
            }}
          />
          <EkueleSignPicker
            label="3. Segundo Testigo"
            roleDesc="Cierra y confirma la palabra al consultado"
            odu={testigo2Odu}
            notation={notation}
            showMarks={showMarks}
            soundEnabled={soundEnabled}
            onChangeOdu={(next) => setTestigo2Id(next.id)}
            onUseMainEkuele={() => {
              setTestigo2Id(currentEkueleOduId);
              onNotify('Signo del Ékuele principal cargado en Segundo Testigo');
            }}
          />
        </div>

        {/* Selector de Iré / Osogbo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <span className="block text-xs font-semibold text-ink mb-1.5">Orientación</span>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl border border-line bg-surface">
              <button
                type="button"
                onClick={() => setPolarity('Iré')}
                className={`min-h-[38px] rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  isIre ? 'bg-[#2E7D32] text-[#FFD84D]' : 'text-ink hover:bg-recessed'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Iré</span>
              </button>
              <button
                type="button"
                onClick={() => setPolarity('Osogbo')}
                className={`min-h-[38px] rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  !isIre ? 'bg-red-700 text-white' : 'text-ink hover:bg-recessed'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Osogbo</span>
              </button>
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-ink mb-1.5">
              Tipo de {polarity}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {polarityOptions.map((opt) => {
                const active = opt.value === activeSubtypeOption.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSubtype(opt.value)}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer border ${
                      active
                        ? isIre
                          ? 'bg-[#2E7D32] border-[#2E7D32] text-[#FFD84D]'
                          : 'bg-red-700 border-red-700 text-white'
                        : 'bg-surface border-line text-ink hover:bg-recessed'
                    }`}
                  >
                    {opt.label.replace(/^(Iré|Osogbo)\s+/i, '')}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-ink mb-1.5">Firmeza</span>
            <div className="grid grid-cols-3 gap-1.5">
              {(['Oyale', 'Tesi', 'Koto Yale'] as Firmness[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFirmness(f)}
                  className={`min-h-[40px] px-2 rounded-xl text-[11px] font-semibold border transition-colors cursor-pointer ${
                    firmness === f
                      ? 'bg-[#FFD84D] border-[#C9A048] text-[#2B4D27]'
                      : 'bg-surface border-line text-ink hover:bg-recessed'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lectura hablada integrada */}
      <div
        className={`glass-card p-5 sm:p-7 space-y-4 border ${
          isIre ? 'border-[#2E7D32]/35' : 'border-red-600/35'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p
              className={`text-xs font-semibold uppercase tracking-wide ${
                isIre ? 'text-[#2E7D32] dark:text-[#49D17A]' : 'text-red-700 dark:text-red-300'
              }`}
            >
              {activeSubtypeOption.label} · {firmness}
              {loadingOfficial ? ' · cargando tratados…' : ''}
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
              Lo que hablan los tres signos al consultado
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <AudioReadButton text={analysis.narrative} label="Escuchar lectura" />
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[36px] px-3 rounded-xl border border-line bg-surface hover:bg-recessed text-xs font-semibold text-ink inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#2E7D32]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copiado' : 'Copiar'}</span>
            </button>
            <button
              type="button"
              onClick={handleSaveConsulta}
              className="min-h-[36px] px-3 rounded-xl bg-[#2E7D32] hover:bg-[#1A6F5D] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Guardar consulta</span>
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-surface/85 border border-line p-4 sm:p-5 space-y-3 text-sm leading-relaxed text-ink">
          {analysis.narrative.split('\n\n').map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {/* Síntesis común */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-2xl border border-line bg-surface/70 p-4 space-y-1.5">
            <p className="text-xs font-semibold text-[#1A6F5D] dark:text-[#FFD84D]">
              Orishas que acompañan
            </p>
            <p className="text-xs text-ink leading-relaxed">
              {analysis.sharedOrishas.length > 0
                ? analysis.sharedOrishas.join(' · ')
                : 'Orunmila, Obatalá y Elegguá.'}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface/70 p-4 space-y-1.5">
            <p className="text-xs font-semibold text-[#1A6F5D] dark:text-[#FFD84D]">
              Ewes afines
            </p>
            <p className="text-xs text-ink leading-relaxed">
              {analysis.sharedEwes.length > 0
                ? analysis.sharedEwes.join(' · ')
                : 'Confirmar ewe de obra en consulta.'}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface/70 p-4 space-y-1.5">
            <p
              className={`text-xs font-semibold ${
                isIre ? 'text-[#2E7D32] dark:text-[#49D17A]' : 'text-red-700 dark:text-red-300'
              }`}
            >
              {isIre ? 'Clave para sostener el Iré' : 'Alertas / Prohibiciones'}
            </p>
            <p className="text-xs text-ink leading-relaxed">
              {analysis.prohibiciones.length > 0
                ? analysis.prohibiciones.join(' · ')
                : isIre
                  ? 'Mantener humildad, obediencia a mayores y gratitud con Eggun y Orishas.'
                  : 'Evitar discusiones, excesos y decisiones impulsivas; confirmar ebó en tablero.'}
            </p>
          </div>
        </div>
      </div>

      {/* Desglose por signo */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {analysis.signs.map((sign) => (
          <article key={`${sign.roleLabel}-${sign.odu.id}`} className="glass-card p-5 space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#1A6F5D] dark:text-[#FFD84D]">
                    {sign.roleLabel}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-ink leading-tight mt-0.5">
                    {sign.odu.name}
                  </h3>
                  <p className="text-[11px] text-muted">{sign.odu.standardCombo}</p>
                </div>
                <div className="shrink-0 rounded-xl border border-[#2E7D32]/20 bg-[#FFF9E6] dark:bg-[#102A1B] p-2">
                  <OduMark
                    rightBits={sign.odu.rightBits}
                    leftBits={sign.odu.leftBits}
                    notation={notation}
                    size="sm"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-[#FFD84D]/18 border border-[#2E7D32]/15 px-3 py-2">
                <p className="text-[11px] font-semibold text-[#2B4D27] dark:text-[#FFD84D]">
                  Refrán principal
                </p>
                <p className="text-xs text-ink italic mt-0.5">«{sign.refran}»</p>
              </div>

              <div className="space-y-1">
                <p className="text-[11px] font-semibold text-muted uppercase tracking-wide">
                  Qué dice en {polarity}
                </p>
                <p className="text-xs text-ink leading-relaxed">{sign.polarityNote}</p>
              </div>

              {sign.nace ? (
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold text-muted uppercase tracking-wide">
                    Qué nace
                  </p>
                  <p className="text-xs text-ink leading-relaxed">{sign.nace}</p>
                </div>
              ) : null}

              {sign.patakiTitle ? (
                <p className="text-[11px] text-muted">
                  <strong>Patakí de referencia:</strong> {sign.patakiTitle}
                </p>
              ) : null}
            </div>

            <div className="pt-3 border-t border-line flex items-center justify-between gap-2">
              <AudioReadButton
                compact
                label="Escuchar signo"
                text={`${sign.roleLabel}: ${sign.odu.name}. Refrán: ${sign.refran}. ${sign.diceIfa}. ${sign.polarityNote}`}
              />
              <button
                type="button"
                onClick={() => onOpenOdu(sign.odu.id)}
                className="text-xs font-semibold text-[#1A6F5D] dark:text-[#FFD84D] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ver tratado</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Historial local */}
      <div className="glass-card p-5 sm:p-6 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-serif text-lg font-semibold text-ink inline-flex items-center gap-2">
            <History className="w-4 h-4 text-[#2E7D32] dark:text-[#FFD84D]" aria-hidden="true" />
            <span>Historial de consultas ({savedList.length})</span>
          </h2>
          <p className="text-[11px] text-muted">Guardado solo en este dispositivo</p>
        </div>

        {savedList.length === 0 ? (
          <p className="text-xs text-muted py-2">
            Aún no has guardado consultas de 3 signos. Usa «Guardar consulta» arriba para conservarla aquí.
          </p>
        ) : (
          <div className="divide-y divide-line">
            {savedList.map((item) => {
              const t = getOduById(item.toyaleId)?.name ?? item.toyaleId;
              const w1 = getOduById(item.testigo1Id)?.name ?? item.testigo1Id;
              const w2 = getOduById(item.testigo2Id)?.name ?? item.testigo2Id;
              return (
                <div
                  key={item.id}
                  className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5 min-w-0">
                    <p className="font-semibold text-ink">
                      {item.consultado || 'Consulta sin nombre'} ·{' '}
                      <span
                        className={
                          item.polarity === 'Iré'
                            ? 'text-[#2E7D32] dark:text-[#49D17A]'
                            : 'text-red-700 dark:text-red-300'
                        }
                      >
                        {item.subtype} ({item.firmness})
                      </span>
                    </p>
                    <p className="text-muted">
                      {t} → {w1} → {w2}
                      {item.motivo ? ` · ${item.motivo}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleLoadSaved(item)}
                      className="px-2.5 py-1.5 rounded-xl border border-line bg-surface hover:bg-recessed font-semibold text-ink cursor-pointer"
                    >
                      Abrir
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSaved(item.id)}
                      aria-label="Eliminar consulta guardada"
                      className="p-1.5 rounded-xl text-muted hover:text-red-600 hover:bg-red-500/10 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
