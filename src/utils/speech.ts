// Accessible Text-to-Speech and Speech-to-Text helpers with graceful fallbacks.

export interface SpeechVoiceOption {
  name: string;
  lang: string;
  localService: boolean;
}

export function isTTSSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function isSTTSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as Record<string, unknown>;
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function getEnglishVoices(): SpeechVoiceOption[] {
  if (!isTTSSupported()) return [];
  const all = window.speechSynthesis.getVoices();
  const english = all.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const list = english.length > 0 ? english : all;
  return list
    .map((v) => ({ name: v.name, lang: v.lang, localService: v.localService }))
    .sort((a, b) => {
      // Slightly prefer Indian English or US/UK natural voices for Tamil learners
      const score = (lang: string) =>
        lang.startsWith('en-IN') ? 0 : lang.startsWith('en-GB') ? 1 : lang.startsWith('en-US') ? 2 : 3;
      return score(a.lang) - score(b.lang);
    });
}

export function stopSpeaking(): void {
  if (!isTTSSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

export function speakText(
  text: string,
  options?: {
    rate?: number;
    voiceName?: string;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): void {
  if (!isTTSSupported() || !text.trim()) {
    options?.onError?.();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();

    if (options?.voiceName) {
      const match = voices.find((v) => v.name === options.voiceName);
      if (match) utterance.voice = match;
    } else {
      const preferred =
        voices.find((v) => v.lang.startsWith('en-IN')) ||
        voices.find((v) => v.lang.startsWith('en-GB')) ||
        voices.find((v) => v.lang.startsWith('en-US')) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (preferred) utterance.voice = preferred;
    }

    utterance.lang = utterance.voice?.lang || 'en-IN';
    utterance.rate = Math.min(1.3, Math.max(0.65, options?.rate ?? 0.92));
    utterance.pitch = 1;

    utterance.onstart = () => options?.onStart?.();
    utterance.onend = () => options?.onEnd?.();
    utterance.onerror = () => options?.onError?.();

    window.speechSynthesis.speak(utterance);
  } catch {
    options?.onError?.();
  }
}

export interface RecognitionController {
  start: () => void;
  stop: () => void;
}

export interface RecognitionCallbacks {
  onResult: (transcript: string, isFinal: boolean) => void;
  onStart?: () => void;
  onEnd?: () => void;
  onError: (code: 'permission' | 'unsupported' | 'network' | 'no-speech' | 'unknown', message: string) => void;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onresult: ((event: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  start: () => void;
  stop: () => void;
}

export function createSpeechRecognizer(callbacks: RecognitionCallbacks): RecognitionController | null {
  if (!isSTTSupported()) {
    callbacks.onError(
      'unsupported',
      'Voice input is not supported in this browser. Please use Chrome, Edge, or Safari — or type your answer below.'
    );
    return null;
  }

  const w = window as unknown as Record<string, new () => SpeechRecognitionInstance>;
  const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
  const recognition = new SR();
  recognition.lang = 'en-IN';
  recognition.continuous = true;
  recognition.interimResults = true;

  let finalTranscript = '';

  recognition.onstart = () => {
    finalTranscript = '';
    callbacks.onStart?.();
  };

  recognition.onresult = (event) => {
    let interim = '';
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const result = event.results[i];
      const text = result[0]?.transcript || '';
      if (result.isFinal) {
        finalTranscript += text + ' ';
      } else {
        interim += text;
      }
    }
    const combined = (finalTranscript + interim).trim();
    callbacks.onResult(combined, interim.length === 0);
  };

  recognition.onerror = (event) => {
    const code = event?.error || 'unknown';
    if (code === 'not-allowed' || code === 'service-not-allowed') {
      callbacks.onError(
        'permission',
        'Microphone permission was blocked. Please allow microphone access in your browser address bar, or type your answer below.'
      );
    } else if (code === 'no-speech') {
      callbacks.onError('no-speech', 'We did not hear speech yet. Tap the mic and try again slowly, or type your answer.');
    } else if (code === 'network') {
      callbacks.onError('network', 'Speech recognition needs a brief network connection. Please type your answer below if offline.');
    } else if (code !== 'aborted') {
      callbacks.onError('unknown', 'Microphone paused unexpectedly. You can tap to speak again or type your answer.');
    }
  };

  recognition.onend = () => {
    callbacks.onEnd?.();
  };

  return {
    start: () => {
      try {
        recognition.start();
      } catch {
        // Already started
      }
    },
    stop: () => {
      try {
        recognition.stop();
      } catch {
        // ignore
      }
    },
  };
}
