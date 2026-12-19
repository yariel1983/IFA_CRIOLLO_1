let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

/**
 * Reproduce un toque suave de semilla/concha seca sobre estera.
 * Sin archivos externos; totalmente silencioso si Web Audio no está disponible.
 */
export function playShellClack(isOpen: boolean, delayMs = 0, gainScale = 1): void {
  const ctx = getContext();
  if (!ctx) return;

  try {
    const start = ctx.currentTime + delayMs / 1000;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    // Concha boca arriba (cóncava) suena ligeramente más clara y hueca
    const baseFreq = isOpen ? 510 : 340;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq * (0.94 + Math.random() * 0.12), start);
    osc.frequency.exponentialRampToValueAtTime(115, start + 0.055);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(isOpen ? 1050 : 680, start);
    filter.Q.setValueAtTime(2.6, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.11 * gainScale, start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.068);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + 0.075);
  } catch {
    // Ignorar errores de política de reproducción
  }
}

export function playCastCascade(states: boolean[]): void {
  states.forEach((isOpen, idx) => {
    const jitter = idx * 38 + Math.random() * 24;
    playShellClack(isOpen, jitter, 0.72);
  });
}

export function triggerHaptic(pattern: number | number[] = 10): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
    } catch {
      // No soportado
    }
  }
}
