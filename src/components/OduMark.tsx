import { LegBits, NotationMode } from '../types';

interface OduMarkProps {
  rightBits: LegBits;
  leftBits: LegBits;
  notation: NotationMode;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  tone?: 'default' | 'estera';
  className?: string;
}

const SIZE_MAP = {
  xs: {
    gap: 'gap-x-1.5 gap-y-0',
    text: 'text-[10px] leading-[12px] w-2.5',
    textWide: 'text-[9px] leading-[12px] w-3.5',
  },
  sm: {
    gap: 'gap-x-2 gap-y-0',
    text: 'text-[11px] leading-[14px] w-3',
    textWide: 'text-[10px] leading-[14px] w-4',
  },
  md: {
    gap: 'gap-x-2.5 gap-y-0.5',
    text: 'text-[14px] leading-[17px] w-3.5',
    textWide: 'text-[13px] leading-[17px] w-5',
  },
  lg: {
    gap: 'gap-x-3.5 gap-y-0.5',
    text: 'text-[18px] leading-[22px] w-4.5',
    textWide: 'text-[16px] leading-[22px] w-6',
  },
};

/**
 * Representación gráfica tradicional de un Odu en Ifá criollo:
 * columna izquierda = 2.ª pata, columna derecha = 1.ª pata (se lee de derecha a izquierda).
 */
export function OduMark({
  rightBits,
  leftBits,
  notation,
  size = 'sm',
  tone = 'default',
  className = '',
}: OduMarkProps) {
  const cfg = SIZE_MAP[size];
  const cellCls = notation === 'clasico' ? cfg.textWide : cfg.text;
  const symbol = (bit: 0 | 1) => (bit === 1 ? 'I' : notation === 'criollo' ? '0' : 'II');
  const rootColor = tone === 'estera' ? 'text-[#EFE6CF]' : 'text-ink';

  return (
    <div
      className={`inline-grid grid-cols-2 font-mono font-semibold tabular-nums select-none shrink-0 ${rootColor} ${cfg.gap} ${className}`}
      aria-hidden="true"
    >
      {[0, 1, 2, 3].map((row) => (
        <div key={row} className="contents">
          <span
            className={`text-center ${cellCls} ${
              leftBits[row] === 0 ? (tone === 'estera' ? 'opacity-75' : 'opacity-70') : ''
            }`}
          >
            {symbol(leftBits[row])}
          </span>
          <span
            className={`text-center ${cellCls} ${
              tone === 'estera'
                ? rightBits[row] === 0
                  ? 'text-[#F2CE6B]/80'
                  : 'text-[#F2CE6B]'
                : rightBits[row] === 0
                ? 'text-orula-ink/75'
                : 'text-orula-ink'
            }`}
          >
            {symbol(rightBits[row])}
          </span>
        </div>
      ))}
    </div>
  );
}
