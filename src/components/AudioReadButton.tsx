import { useEffect, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';

interface AudioReadButtonProps {
  text: string;
  label?: string;
  compact?: boolean;
}

export function AudioReadButton({ text, label = 'Escuchar', compact = false }: AudioReadButtonProps) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }

  const toggleSpeak = () => {
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    const clean = text.replace(/\s+/g, ' ').trim().slice(0, 6000);
    if (!clean) return;
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'es-ES';
    utter.rate = 0.96;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(utter);
  };

  return (
    <button
      type="button"
      onClick={toggleSpeak}
      aria-label={speaking ? 'Detener lectura en voz alta' : 'Leer en voz alta'}
      className={`inline-flex items-center gap-1.5 rounded-xl border border-[#2E7D32]/30 bg-[#FFD84D]/85 hover:bg-[#FFE600] text-[#2B4D27] font-semibold transition-colors cursor-pointer shrink-0 ${
        compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3 py-2 text-xs'
      }`}
    >
      {speaking ? (
        <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
      ) : (
        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
      )}
      <span>{speaking ? 'Detener' : label}</span>
    </button>
  );
}
