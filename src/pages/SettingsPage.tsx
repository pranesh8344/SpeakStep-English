import React, { useEffect, useState } from 'react';
import { Volume2, User, Server, Trash2, Check } from 'lucide-react';
import { AIStatus, AppState, LearnerType, LearningGoal, Level, SpeechSettings, UserProfile } from '../types';
import { getEnglishVoices, isTTSSupported, speakText, SpeechVoiceOption } from '../utils/speech';

interface SettingsPageProps {
  state: AppState;
  onUpdateProfile: (profile: UserProfile) => void;
  onUpdateSpeech: (speech: SpeechSettings) => void;
  onResetAll: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  state,
  onUpdateProfile,
  onUpdateSpeech,
  onResetAll,
}) => {
  const [voices, setVoices] = useState<SpeechVoiceOption[]>([]);
  const [aiStatus, setAiStatus] = useState<AIStatus | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const tamil = state.profile.tamilSupport;

  useEffect(() => {
    if (!isTTSSupported()) return;
    const load = () => setVoices(getEnglishVoices());
    load();
    window.speechSynthesis.onvoiceschanged = load;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  useEffect(() => {
    fetch('/api/ai/status')
      .then((r) => r.json())
      .then((d: AIStatus) => setAiStatus(d))
      .catch(() =>
        setAiStatus({
          configured: false,
          mode: 'local-practice',
          provider: 'Backend offline',
          model: 'none',
        })
      );
  }, []);

  const flashSaved = () => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1400);
  };

  const handleReset = () => {
    if (window.confirm('Reset all saved lessons, word bank, review history, AI conversations, and tasks? This cannot be undone.')) {
      onResetAll();
    }
  };

  return (
    <div className="max-w-3xl space-y-6 animate-fade-in">
      {savedNotice && (
        <div className="fixed bottom-20 lg:bottom-6 right-6 z-40 inline-flex items-center gap-1.5 rounded-full bg-[#0F6B5E] px-4 py-2 text-xs font-bold text-white shadow-lg">
          <Check className="h-3.5 w-3.5" />
          Saved
        </div>
      )}

      {/* Learner Profile */}
      <section className="rounded-3xl bg-white border border-[#E8E1D5] p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <User className="h-5 w-5 text-[#0F6B5E]" />
          <h2 className="text-lg font-extrabold text-[#1C2421]">Learner Profile & Preferences</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-xs font-bold text-[#4B5853]">
            Name
            <input
              type="text"
              value={state.profile.name}
              onChange={(e) => {
                onUpdateProfile({ ...state.profile, name: e.target.value });
                flashSaved();
              }}
              placeholder="Your name"
              className="mt-1.5 w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C2421]"
            />
          </label>

          <label className="block text-xs font-bold text-[#4B5853]">
            I am a…
            <select
              value={state.profile.learnerType}
              onChange={(e) => {
                onUpdateProfile({ ...state.profile, learnerType: e.target.value as LearnerType });
                flashSaved();
              }}
              className="mt-1.5 w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C2421]"
            >
              <option value="school">School Student (பள்ளி மாணவர்)</option>
              <option value="college">College Student (கல்லூரி மாணவர்)</option>
              <option value="professor">Professor / Educator (பேராசிரியர் / ஆசிரியர்)</option>
              <option value="professional">Working Professional (பணிபுரிபவர்)</option>
            </select>
          </label>

          <label className="block text-xs font-bold text-[#4B5853]">
            English Level
            <select
              value={state.profile.level}
              onChange={(e) => {
                onUpdateProfile({ ...state.profile, level: e.target.value as Level });
                flashSaved();
              }}
              className="mt-1.5 w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C2421]"
            >
              <option value="beginner">Beginner (தொடக்க நிலை)</option>
              <option value="intermediate">Intermediate (இடைநிலை)</option>
              <option value="advanced">Advanced (மேம்பட்ட நிலை)</option>
            </select>
          </label>

          <label className="block text-xs font-bold text-[#4B5853]">
            Main Learning Goal
            <select
              value={state.profile.goal}
              onChange={(e) => {
                onUpdateProfile({ ...state.profile, goal: e.target.value as LearningGoal });
                flashSaved();
              }}
              className="mt-1.5 w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C2421]"
            >
              <option value="daily_conversation">Daily conversation</option>
              <option value="college">College & study</option>
              <option value="teaching">Teaching & academic</option>
              <option value="workplace">Workplace & clients</option>
              <option value="interview">Job interviews</option>
            </select>
          </label>

          <label className="block text-xs font-bold text-[#4B5853]">
            Daily Practice Time
            <select
              value={state.profile.dailyMinutes}
              onChange={(e) => {
                onUpdateProfile({ ...state.profile, dailyMinutes: Number(e.target.value) as 10 | 15 | 20 | 30 });
                flashSaved();
              }}
              className="mt-1.5 w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C2421]"
            >
              <option value={10}>10 minutes / day</option>
              <option value={15}>15 minutes / day</option>
              <option value={20}>20 minutes / day</option>
              <option value={30}>30 minutes / day</option>
            </select>
          </label>
        </div>

        <div className="flex items-center justify-between rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] p-4">
          <div>
            <p className="text-sm font-bold text-[#1C2421]">Tamil support & explanations</p>
            <p className="text-xs text-[#6E7B76]">
              {tamil ? 'Tamil hints and meanings are visible.' : 'English-only practice mode is active.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onUpdateProfile({ ...state.profile, tamilSupport: !tamil });
              flashSaved();
            }}
            aria-pressed={tamil}
            className={`relative inline-flex h-7 w-12 items-center rounded-full p-1 transition-colors cursor-pointer ${
              tamil ? 'bg-[#0F6B5E]' : 'bg-[#D9D1C3]'
            }`}
          >
            <span
              className={`h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
                tamil ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </section>

      {/* Speech Settings */}
      <section className="rounded-3xl bg-white border border-[#E8E1D5] p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <Volume2 className="h-5 w-5 text-[#0F6B5E]" />
          <h2 className="text-lg font-extrabold text-[#1C2421]">Speech & Voice Settings</h2>
        </div>

        {!isTTSSupported() ? (
          <p className="text-sm text-[#9A4E11] bg-[#FEF3E6] rounded-2xl p-3.5">
            Browser text-to-speech is not available here. Try Chrome, Edge, or Safari.
          </p>
        ) : (
          <div className="space-y-4">
            <label className="block text-xs font-bold text-[#4B5853]">
              Voice
              <select
                value={state.speech.voiceName}
                onChange={(e) => {
                  onUpdateSpeech({ ...state.speech, voiceName: e.target.value });
                  flashSaved();
                }}
                className="mt-1.5 w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C2421]"
              >
                <option value="">Auto-select English voice (prefers en-IN)</option>
                {voices.map((v) => (
                  <option key={v.name} value={v.name}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </label>

            <div>
              <div className="flex justify-between text-xs font-bold text-[#4B5853] mb-1">
                <span>Speaking speed</span>
                <span className="text-[#0F6B5E]">{state.speech.rate.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min={0.65}
                max={1.25}
                step={0.05}
                value={state.speech.rate}
                onChange={(e) => onUpdateSpeech({ ...state.speech, rate: Number(e.target.value) })}
                className="w-full accent-[#0F6B5E]"
              />
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] p-4">
              <div>
                <p className="text-sm font-bold text-[#1C2421]">Auto-speak tutor replies</p>
                <p className="text-xs text-[#6E7B76]">Read each new tutor question aloud automatically.</p>
              </div>
              <button
                type="button"
                onClick={() => onUpdateSpeech({ ...state.speech, autoSpeak: !state.speech.autoSpeak })}
                aria-pressed={state.speech.autoSpeak}
                className={`relative inline-flex h-7 w-12 items-center rounded-full p-1 cursor-pointer ${
                  state.speech.autoSpeak ? 'bg-[#0F6B5E]' : 'bg-[#D9D1C3]'
                }`}
              >
                <span className={`h-5 w-5 rounded-full bg-white transition-transform ${state.speech.autoSpeak ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                speakText('Vanakkam! Welcome to SpeakStep English. Let us practice clearly.', {
                  rate: state.speech.rate,
                  voiceName: state.speech.voiceName,
                })
              }
              className="rounded-full bg-[#E6F3F0] px-4 py-2 text-xs font-bold text-[#0F6B5E] cursor-pointer"
            >
              Test selected voice
            </button>
          </div>
        )}
      </section>

      {/* AI Status */}
      <section className="rounded-3xl bg-white border border-[#E8E1D5] p-6 space-y-2">
        <div className="flex items-center gap-2.5">
          <Server className="h-5 w-5 text-[#0F6B5E]" />
          <h2 className="text-lg font-extrabold text-[#1C2421]">AI Backend Status (POST /api/chat)</h2>
        </div>
        <p className="text-sm text-[#4B5853]">
          Current mode:{' '}
          <strong className={aiStatus?.mode === 'live' ? 'text-[#0F6B5E]' : 'text-[#9A4E11]'}>
            {aiStatus?.mode === 'live'
              ? `LIVE (${aiStatus.provider} / ${aiStatus.model})`
              : 'Local Practice Mode (no API key configured)'}
          </strong>
        </p>
        <p className="text-xs text-[#6E7B76] leading-relaxed">
          API keys are read strictly on the server from <code>.env</code> and never exposed to browser storage, frontend code, or chat history. See <code>SETUP.md</code> for setup instructions.
        </p>
      </section>

      {/* Reset */}
      <section className="rounded-3xl bg-white border border-[#E8E1D5] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-extrabold text-[#1C2421]">Reset Local Progress</h2>
          <p className="text-xs text-[#6E7B76]">Clears completed lessons, word bank, review history, and tasks.</p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-700 cursor-pointer shrink-0"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Reset progress
        </button>
      </section>
    </div>
  );
};
