import React, { useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import { isTTSSupported, speakText, stopSpeaking } from '../utils/speech';

interface SpeakButtonProps {
  text: string;
  rate?: number;
  voiceName?: string;
  label?: string;
  size?: 'sm' | 'md';
  variant?: 'soft' | 'ghost' | 'solid';
  className?: string;
}

export const SpeakButton: React.FC<SpeakButtonProps> = ({
  text,
  rate = 0.92,
  voiceName = '',
  label,
  size = 'sm',
  variant = 'soft',
  className = '',
}) => {
  const [speaking, setSpeaking] = useState(false);
  const supported = isTTSSupported();

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!supported) return;
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    speakText(text, {
      rate,
      voiceName,
      onEnd: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  if (!supported) {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full border border-[#E8E1D5] bg-[#F3EDE2]/60 px-2.5 py-1 text-xs text-[#6E7B76] ${className}`}
        title="Audio playback is not supported in this browser"
      >
        <Volume2 className="h-3.5 w-3.5 opacity-50" />
        No audio
      </span>
    );
  }

  const sizeClass = size === 'sm' ? 'px-2.5 py-1.5 text-xs gap-1.5' : 'px-3.5 py-2 text-sm gap-2';
  const variantClass =
    variant === 'solid'
      ? 'bg-[#0F6B5E] text-white hover:bg-[#0B5248]'
      : variant === 'ghost'
        ? 'text-[#0F6B5E] hover:bg-[#E6F3F0]'
        : 'bg-[#E6F3F0] text-[#0F6B5E] hover:bg-[#d5ece7] border border-[#0F6B5E]/15';

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={speaking ? 'Stop reading aloud' : label ? `${label}: ${text}` : `Listen to: ${text}`}
      className={`inline-flex items-center justify-center rounded-full font-semibold transition-colors cursor-pointer shrink-0 ${sizeClass} ${variantClass} ${className}`}
    >
      {speaking ? <Square className="h-3.5 w-3.5 fill-current" /> : <Volume2 className="h-3.5 w-3.5" />}
      {label && <span>{speaking ? 'Stop' : label}</span>}
    </button>
  );
};
