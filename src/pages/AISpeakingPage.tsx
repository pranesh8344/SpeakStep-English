import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  Send,
  Lightbulb,
  RotateCcw,
  Sparkles,
  AlertCircle,
  Info,
  Loader2,
  CheckCircle2,
  BookmarkPlus,
  BookmarkCheck,
  History,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  AIPreset,
  AIRole,
  AIStatus,
  AppState,
  ChatTurn,
  LearningGoal,
  Level,
  SavedChatSession,
  VocabItem,
} from '../types';
import { SpeakButton } from '../components/SpeakButton';
import { createSpeechRecognizer, isSTTSupported, RecognitionController, speakText } from '../utils/speech';

interface AISpeakingPageProps {
  state: AppState;
  preset?: AIPreset | null;
  onClearPreset: () => void;
  onSessionUpdate: (session: SavedChatSession, incrementedTurn: boolean) => void;
  onAddWordToBank: (item: Omit<VocabItem, 'id'>) => void;
}

const ROLES: { id: AIRole; label: string; ta: string }[] = [
  { id: 'friendly tutor', label: 'Friendly Tutor', ta: 'ஆசிரியர்' },
  { id: 'professor', label: 'Professor', ta: 'பேராசிரியர்' },
  { id: 'classmate', label: 'Classmate', ta: 'வகுப்பு நண்பர்' },
  { id: 'interviewer', label: 'Interviewer', ta: 'நேர்காணல்' },
  { id: 'colleague', label: 'Colleague', ta: 'சக ஊழியர்' },
  { id: 'manager', label: 'Manager', ta: 'மேலாளர்' },
  { id: 'client', label: 'Client', ta: 'வாடிக்கையாளர்' },
];

const QUICK_TOPICS = [
  'Introducing yourself and describing your goals',
  'Asking a professor for clarification on a lecture',
  'Explaining assignments, research, and projects',
  'Participating in class and group discussions',
  'Giving presentations and progress updates',
  'Sharing ideas and disagreeing politely',
  'Handling customer questions and workplace problems',
  'Discussing deadlines, workload, and responsibilities',
  'Interview introductions, strengths, challenges, and career goals',
  'Meetings, negotiation, leadership, and client communication',
];

export const AISpeakingPage: React.FC<AISpeakingPageProps> = ({
  state,
  preset,
  onClearPreset,
  onSessionUpdate,
  onAddWordToBank,
}) => {
  const [topic, setTopic] = useState(preset?.topic || QUICK_TOPICS[0]);
  const [lessonGoal, setLessonGoal] = useState<LearningGoal>(preset?.lessonGoal || state.profile.goal);
  const [grammarFocus, setGrammarFocus] = useState(preset?.grammarFocus || 'Clear, polite natural sentences');
  const [level, setLevel] = useState<Level>(preset?.level || state.profile.level);
  const [role, setRole] = useState<AIRole>(preset?.role || 'friendly tutor');

  const [sessionId, setSessionId] = useState<string>(() => `chat-${Date.now()}`);
  const [aiStatus, setAiStatus] = useState<AIStatus | null>(null);
  const [showSetup, setShowSetup] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [hintLoading, setHintLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [failedAction, setFailedAction] = useState<'start' | 'turn' | null>(null);

  const [listening, setListening] = useState(false);
  const [speechWarning, setSpeechWarning] = useState<string | null>(null);
  const [activeHint, setActiveHint] = useState<{ tamilHint: string; starters?: string[] } | null>(null);
  const [showHintBox, setShowHintBox] = useState(false);
  const [lastUserText, setLastUserText] = useState('');

  const recognizerRef = useRef<RecognitionController | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const sttSupported = isSTTSupported();
  const tamil = state.profile.tamilSupport;

  useEffect(() => {
    if (preset) {
      if (preset.topic) setTopic(preset.topic);
      if (preset.lessonGoal) setLessonGoal(preset.lessonGoal);
      if (preset.grammarFocus) setGrammarFocus(preset.grammarFocus);
      if (preset.level) setLevel(preset.level);
      if (preset.role) setRole(preset.role);
      setSessionId(`chat-${Date.now()}`);
      setTurns([]);
      setActiveHint(null);
      setShowHintBox(false);
      onClearPreset();
    }
  }, [preset, onClearPreset]);

  useEffect(() => {
    let mounted = true;
    fetch('/api/ai/status')
      .then((r) => r.json())
      .then((data: AIStatus) => {
        if (mounted) setAiStatus(data);
      })
      .catch(() => {
        if (mounted) {
          setAiStatus({
            configured: false,
            mode: 'local-practice',
            provider: 'Backend unreachable (run npm.cmd run dev:all)',
            model: 'offline',
          });
        }
      });
    return () => {
      mounted = false;
      recognizerRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [turns, loading]);

  const maybeSpeak = (text: string) => {
    if (state.speech.autoSpeak) {
      speakText(text, { rate: state.speech.rate, voiceName: state.speech.voiceName });
    }
  };

  const persistSession = (updatedTurns: ChatTurn[], idToUse: string, incrementedTurn: boolean) => {
    onSessionUpdate(
      {
        id: idToUse,
        topic,
        level,
        role,
        lessonGoal,
        grammarFocus,
        updatedAt: Date.now(),
        turns: updatedTurns.slice(-24),
      },
      incrementedTurn
    );
  };

  const startConversation = async (forceLocal = false) => {
    const newId = `chat-${Date.now()}`;
    setSessionId(newId);
    setLoading(true);
    setErrorMsg(null);
    setFailedAction(null);
    setTurns([]);
    setActiveHint(null);
    setShowHintBox(false);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'start',
          topic,
          lessonGoal,
          grammarFocus,
          level,
          role,
          learnerType: state.profile.learnerType,
          tamilSupport: tamil,
          forceLocal,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFailedAction('start');
        throw new Error(data?.error || data?.detail || 'Could not start session.');
      }

      const firstTurn: ChatTurn = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.question,
        timestamp: Date.now(),
        tamilHint: data.tamilHint,
        starters: data.starters,
        mode: data.mode,
      };
      setTurns([firstTurn]);
      if (data.tamilHint) setActiveHint({ tamilHint: data.tamilHint, starters: data.starters });
      persistSession([firstTurn], newId, false);
      maybeSpeak(data.question);
    } catch (err) {
      setFailedAction('start');
      setErrorMsg(err instanceof Error ? err.message : 'Unable to start the speaking session.');
    } finally {
      setLoading(false);
    }
  };

  const sendAnswer = async (textOverride?: string, forceLocal = false) => {
    const clean = (textOverride ?? draft).trim();
    if (!clean || loading) return;
    if (listening) {
      recognizerRef.current?.stop();
      setListening(false);
    }

    setErrorMsg(null);
    setFailedAction(null);
    setSpeechWarning(null);
    setShowHintBox(false);
    setLastUserText(clean);

    const isRetryTurn = Boolean(
      textOverride && turns[turns.length - 1]?.role === 'user' && turns[turns.length - 1]?.content === clean
    );
    const baseTurns = isRetryTurn ? turns.slice(0, -1) : turns;

    const userTurn: ChatTurn = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: clean,
      timestamp: Date.now(),
    };
    const withUser = [...baseTurns, userTurn];
    setTurns(withUser);
    setDraft('');
    setLoading(true);

    try {
      const turnIndex = withUser.filter((t) => t.role === 'user').length;
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'turn',
          topic,
          lessonGoal,
          grammarFocus,
          level,
          role,
          learnerType: state.profile.learnerType,
          tamilSupport: tamil,
          message: clean,
          history: baseTurns.map((t) => ({ role: t.role, content: t.content })),
          turnIndex,
          forceLocal,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFailedAction('turn');
        throw new Error(data?.error || data?.detail || 'Could not process answer.');
      }

      const replyText = [data.tutorReply, data.followUpQuestion].filter(Boolean).join(' ');
      const aiTurn: ChatTurn = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.tutorReply || '',
        followUpQuestion: data.followUpQuestion || '',
        timestamp: Date.now(),
        mode: data.mode,
        tamilHint: data.tamilHint,
        starters: data.starters,
        feedback: {
          correctedSentence: data.correctedSentence || clean,
          grammarErrors: Array.isArray(data.grammarErrors) ? data.grammarErrors : [],
          suggestedVocabulary: Array.isArray(data.suggestedVocabulary) ? data.suggestedVocabulary : [],
          phrasesToAvoid: Array.isArray(data.phrasesToAvoid) ? data.phrasesToAvoid : [],
          strength: data.strength || 'Good effort!',
          tamilSummary: data.tamilSummary || '',
          interviewScores: data.interviewScores,
        },
      };
      const updated = [...withUser, aiTurn];
      setTurns(updated);
      if (data.tamilHint) setActiveHint({ tamilHint: data.tamilHint, starters: data.starters });
      persistSession(updated, sessionId, true);
      maybeSpeak(replyText);
    } catch (err) {
      setFailedAction('turn');
      setErrorMsg(err instanceof Error ? err.message : 'Network error reaching AI backend.');
    } finally {
      setLoading(false);
    }
  };

  const requestTamilHint = async () => {
    setShowHintBox(true);
    if (activeHint) return;
    setHintLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'hint',
          topic,
          level,
          role,
          history: turns.map((t) => ({ role: t.role, content: `${t.content} ${t.followUpQuestion || ''}` })),
          turnIndex: turns.length,
        }),
      });
      const data = await res.json();
      if (data?.tamilHint) setActiveHint({ tamilHint: data.tamilHint, starters: data.starters });
    } catch {
      setActiveHint({
        tamilHint: 'எளிய இரண்டு வாக்கியங்கள் சொல்லுங்கள்: "I think..." அல்லது "For example..." என்று தொடங்குங்கள்.',
        starters: ['I think…', 'One example is…'],
      });
    } finally {
      setHintLoading(false);
    }
  };

  const toggleMic = () => {
    setSpeechWarning(null);
    if (listening) {
      recognizerRef.current?.stop();
      setListening(false);
      return;
    }
    const controller = createSpeechRecognizer({
      onStart: () => setListening(true),
      onResult: (transcript) => setDraft(transcript),
      onEnd: () => setListening(false),
      onError: (_code, message) => {
        setListening(false);
        setSpeechWarning(message);
      },
    });
    recognizerRef.current = controller;
    controller?.start();
  };

  const resumeSession = (s: SavedChatSession) => {
    setSessionId(s.id);
    setTopic(s.topic);
    setLevel(s.level);
    setRole(s.role);
    if (s.lessonGoal) setLessonGoal(s.lessonGoal);
    if (s.grammarFocus) setGrammarFocus(s.grammarFocus);
    setTurns(s.turns);
    setShowHistory(false);
    setErrorMsg(null);
  };

  const isLocal = !aiStatus || aiStatus.mode !== 'live';

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Transparent AI Backend Status Banner */}
      <div
        className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          isLocal ? 'bg-[#FEF3E6] border-[#D97724]/30' : 'bg-[#E6F3F0] border-[#0F6B5E]/30'
        }`}
      >
        <div className="flex items-start gap-2.5">
          <Info className={`h-5 w-5 shrink-0 mt-0.5 ${isLocal ? 'text-[#D97724]' : 'text-[#0F6B5E]'}`} />
          <div>
            <p className={`text-sm font-extrabold ${isLocal ? 'text-[#9A4E11]' : 'text-[#0F6B5E]'}`}>
              {isLocal
                ? 'Local Practice Mode — Live AI key not configured'
                : `Live Generative AI Connected (${aiStatus?.provider})`}
            </p>
            <p className="text-xs text-[#4B5853] mt-0.5 leading-relaxed">
              {isLocal
                ? 'Scripted local checks are clearly labelled and NEVER pretend to be generative AI. Configure a server key in .env to enable live AI.'
                : `Model: ${aiStatus?.model}. API keys stay strictly on the server (POST /api/chat). Note: feedback analyzes text only — not voice accent/pronunciation.`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {state.progress.chatSessions.length > 0 && (
            <button
              type="button"
              onClick={() => setShowHistory((h) => !h)}
              className="inline-flex items-center gap-1 rounded-full bg-white border border-[#E8E1D5] px-3 py-1.5 text-xs font-bold text-[#1C2421] cursor-pointer"
            >
              <History className="h-3.5 w-3.5" />
              History ({state.progress.chatSessions.length})
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowSetup((s) => !s)}
            className="inline-flex items-center gap-1 rounded-full bg-white border border-[#E8E1D5] px-3 py-1.5 text-xs font-bold text-[#4B5853] cursor-pointer"
          >
            Setup
            {showSetup ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {showSetup && (
        <div className="rounded-2xl bg-white border border-[#E8E1D5] p-5 text-xs sm:text-sm space-y-2">
          <p className="font-extrabold text-[#1C2421]">Server-Side AI Setup (POST /api/chat)</p>
          <p className="text-[#4B5853]">
            Keys stay strictly inside <code>.env</code> on the backend server — never in frontend code or browser storage. Copy <code>.env.example</code> to <code>.env</code>, set <code>GEMINI_API_KEY</code> or <code>AI_API_KEY</code>, and restart.
          </p>
        </div>
      )}

      {showHistory && (
        <div className="rounded-2xl bg-white border border-[#E8E1D5] p-4 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6E7B76]">Recent Saved Conversations</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {state.progress.chatSessions.slice(0, 6).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => resumeSession(s)}
                className="text-left rounded-xl bg-[#FAF7F2] border border-[#E8E1D5] p-3 hover:border-[#0F6B5E]/40 cursor-pointer"
              >
                <p className="text-xs font-extrabold text-[#1C2421] line-clamp-1">{s.topic}</p>
                <p className="text-[11px] text-[#6E7B76] capitalize mt-0.5">
                  {s.role} · {s.level} · {s.turns.length} turns
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Session Controls */}
      <section className="rounded-3xl bg-white border border-[#E8E1D5] p-5 space-y-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="md:col-span-6">
            <label htmlFor="ai-topic-input" className="block text-xs font-bold uppercase tracking-wider text-[#6E7B76] mb-1">
              Topic
            </label>
            <input
              id="ai-topic-input"
              list="speakstep-quick-topics"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-sm font-semibold text-[#1C2421] focus:border-[#0F6B5E] focus:outline-none"
            />
            <datalist id="speakstep-quick-topics">
              {QUICK_TOPICS.map((t) => (
                <option key={t} value={t} />
              ))}
            </datalist>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="ai-goal" className="block text-xs font-bold uppercase tracking-wider text-[#6E7B76] mb-1">
              Goal
            </label>
            <select
              id="ai-goal"
              value={lessonGoal}
              onChange={(e) => setLessonGoal(e.target.value as LearningGoal)}
              className="w-full rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2.5 text-sm font-semibold text-[#1C2421]"
            >
              <option value="daily_conversation">Daily conversation</option>
              <option value="college">College</option>
              <option value="teaching">Teaching</option>
              <option value="workplace">Workplace</option>
              <option value="interview">Interview</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="ai-level" className="block text-xs font-bold uppercase tracking-wider text-[#6E7B76] mb-1">
              Level
            </label>
            <select
              id="ai-level"
              value={level}
              onChange={(e) => setLevel(e.target.value as Level)}
              className="w-full rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2.5 text-sm font-semibold text-[#1C2421] capitalize"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </div>

        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-[#6E7B76] mb-1.5">
            Select Tutor Role (7 options)
          </span>
          <div className="flex flex-wrap gap-2">
            {ROLES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRole(r.id)}
                className={`rounded-2xl border px-3 py-2 text-left cursor-pointer transition-colors ${
                  role === r.id
                    ? 'bg-[#E6F3F0] border-[#0F6B5E] text-[#0F6B5E]'
                    : 'bg-[#FAF7F2] border-[#E8E1D5] text-[#4B5853] hover:border-[#0F6B5E]/40'
                }`}
              >
                <p className="text-xs font-extrabold">{r.label}</p>
                {tamil && <p className="text-[10px] font-tamil opacity-80">{r.ta}</p>}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <p className="text-xs text-[#6E7B76]">
            Grammar focus: <strong className="text-[#4B5853]">{grammarFocus}</strong>
          </p>
          <button
            type="button"
            onClick={() => startConversation(false)}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full bg-[#0F6B5E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0B5248] disabled:opacity-60 cursor-pointer"
          >
            {turns.length > 0 ? <RotateCcw className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
            {turns.length > 0 ? 'New session' : 'Start conversation'}
          </button>
        </div>
      </section>

      {/* Outage / Retry Banner */}
      {errorMsg && (
        <div role="alert" className="rounded-2xl bg-[#FEF3E6] border border-[#D97724]/35 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-[#D97724]" />
            <div>
              <p className="text-sm font-bold text-[#9A4E11]">Live AI is temporarily unavailable</p>
              <p className="text-xs text-[#4B5853] mt-0.5">{errorMsg}</p>
            </div>
          </div>
          {failedAction && (
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => (failedAction === 'start' ? startConversation(false) : sendAnswer(lastUserText, false))}
                disabled={loading}
                className="rounded-full bg-[#0F6B5E] px-3.5 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                Retry Live AI
              </button>
              <button
                type="button"
                onClick={() => (failedAction === 'start' ? startConversation(true) : sendAnswer(lastUserText, true))}
                disabled={loading}
                className="rounded-full bg-white border border-[#D97724]/40 px-3.5 py-1.5 text-xs font-bold text-[#9A4E11] cursor-pointer"
              >
                Use Local Practice
              </button>
            </div>
          )}
        </div>
      )}

      {/* Conversation Canvas */}
      <section className="rounded-3xl bg-white border border-[#E8E1D5] overflow-hidden flex flex-col">
        <div className="p-5 sm:p-6 min-h-[280px] max-h-[600px] overflow-y-auto space-y-5 bg-[#FAF7F2]/40">
          {turns.length === 0 && !loading && (
            <div className="py-12 text-center max-w-md mx-auto">
              <div className="mx-auto h-14 w-14 rounded-2xl bg-[#E6F3F0] text-[#0F6B5E] flex items-center justify-center mb-3">
                <Mic className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-extrabold text-[#1C2421]">Ready to speak!</h3>
              <p className="text-sm text-[#6E7B76] mt-1">
                Choose a topic and role above, then tap <strong>Start conversation</strong>. Your tutor remembers earlier turns and gives honest, structured feedback.
              </p>
            </div>
          )}

          {turns.map((turn) => (
            <div key={turn.id} className="space-y-3">
              {/* Structured 6-Part Coaching Card */}
              {turn.feedback && (
                <div className="rounded-2xl bg-white border border-[#0F6B5E]/20 p-4 sm:p-5 shadow-xs space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0F6B5E]">
                      <CheckCircle2 className="h-4 w-4" />
                      Structured Sentence Analysis
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        turn.mode === 'live'
                          ? 'bg-[#E6F3F0] text-[#0F6B5E]'
                          : 'bg-[#FEF3E6] text-[#9A4E11]'
                      }`}
                    >
                      {turn.mode === 'live' ? 'Live AI feedback' : 'Local rule check (not generative AI)'}
                    </span>
                  </div>

                  {/* Strength */}
                  <div className="rounded-xl bg-[#E6F3F0]/60 p-3 text-sm">
                    <p className="text-[11px] font-bold uppercase text-[#0F6B5E]">Strength</p>
                    <p className="text-[#1C2421] mt-0.5">{turn.feedback.strength}</p>
                  </div>

                  {/* Corrected Version */}
                  <div className="rounded-xl bg-[#FAF7F2] border border-[#E8E1D5] p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-bold uppercase text-[#4B5853]">Natural Corrected Version</p>
                      <SpeakButton
                        text={turn.feedback.correctedSentence}
                        rate={state.speech.rate}
                        voiceName={state.speech.voiceName}
                        label="Listen"
                      />
                    </div>
                    <p className="text-sm font-semibold text-[#1C2421] mt-1">“{turn.feedback.correctedSentence}”</p>
                  </div>

                  {/* Grammar Errors (ONLY shown if real errors exist) */}
                  {turn.feedback.grammarErrors.length > 0 ? (
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold uppercase text-[#9A4E11]">Grammar & Structure Fixes</p>
                      {turn.feedback.grammarErrors.map((err, i) => (
                        <div key={`${err.original}-${i}`} className="rounded-xl bg-[#FEF3E6]/75 p-3 text-xs space-y-0.5">
                          <p>
                            <span className="line-through text-[#9A4E11]">{err.original}</span>{' '}
                            <span className="font-bold text-[#0F6B5E]">→ {err.correction}</span>
                          </p>
                          <p className="text-[#1C2421]">{err.explanation}</p>
                          {tamil && err.explanationTa && <p className="font-tamil text-[#4B5853]">{err.explanationTa}</p>}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs font-semibold text-[#0F6B5E] bg-[#E6F3F0]/40 rounded-xl px-3 py-2">
                      No real grammar mistakes detected in this answer!
                    </p>
                  )}

                  {/* Phrases to Avoid */}
                  {turn.feedback.phrasesToAvoid.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold uppercase text-[#4B5853]">Awkward Phrases → Better Alternatives</p>
                      {turn.feedback.phrasesToAvoid.map((p, i) => (
                        <div key={`${p.phrase}-${i}`} className="rounded-xl bg-[#FAF7F2] border border-[#E8E1D5] p-3 text-xs">
                          <p>
                            <span className="line-through text-[#9A4E11]">{p.phrase}</span>{' '}
                            <span className="font-bold text-[#0F6B5E]">→ {p.betterAlternative}</span>
                          </p>
                          <p className="text-[#4B5853] mt-0.5">{p.explanation}</p>
                          {tamil && p.explanationTa && <p className="font-tamil text-[#6E7B76] mt-0.5">{p.explanationTa}</p>}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Suggested Vocabulary with One-Tap Add to Word Bank */}
                  {turn.feedback.suggestedVocabulary.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-[11px] font-bold uppercase text-[#0F6B5E]">Useful Topic Vocabulary (Add to Word Bank)</p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {turn.feedback.suggestedVocabulary.map((v) => {
                          const alreadySaved = state.progress.customWordBank.some(
                            (w) => w.word.toLowerCase() === v.word.toLowerCase()
                          );
                          return (
                            <div key={v.word} className="rounded-xl bg-[#FAF7F2] border border-[#E8E1D5] p-3 text-xs flex flex-col justify-between gap-2">
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <span className="font-extrabold text-[#1C2421]">{v.word}</span>
                                  <SpeakButton text={`${v.word}. ${v.example}`} rate={state.speech.rate} voiceName={state.speech.voiceName} variant="ghost" />
                                </div>
                                {tamil && <p className="font-tamil text-[#0F6B5E] mt-0.5">{v.tamil}</p>}
                                <p className="text-[#4B5853] italic mt-1">“{v.example}”</p>
                              </div>
                              <button
                                type="button"
                                disabled={alreadySaved}
                                onClick={() =>
                                  onAddWordToBank({
                                    word: v.word,
                                    tamil: v.tamil,
                                    example: v.example,
                                    partOfSpeech: v.partOfSpeech || 'phrase',
                                    pronunciation: v.pronunciation || v.word.toLowerCase(),
                                    meaningEn: `Suggested during AI practice on "${topic}"`,
                                    category:
                                      lessonGoal === 'college'
                                        ? 'College & Research'
                                        : lessonGoal === 'teaching'
                                          ? 'Teaching & Academic'
                                          : lessonGoal === 'interview'
                                            ? 'Interviews & Career'
                                            : lessonGoal === 'workplace'
                                              ? 'Meetings, Teamwork & Emails'
                                              : 'Everyday English',
                                    level,
                                    source: 'ai',
                                  })
                                }
                                className={`inline-flex items-center justify-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                                  alreadySaved
                                    ? 'bg-[#E6F3F0] text-[#0F6B5E]'
                                    : 'bg-white border border-[#E8E1D5] text-[#1C2421] hover:border-[#0F6B5E]/40'
                                }`}
                              >
                                {alreadySaved ? <BookmarkCheck className="h-3.5 w-3.5" /> : <BookmarkPlus className="h-3.5 w-3.5" />}
                                {alreadySaved ? 'In Word Bank' : 'Save word'}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Tamil Summary */}
                  {tamil && turn.feedback.tamilSummary && (
                    <div className="rounded-xl bg-[#FAF7F2] border border-[#E8E1D5] p-3 text-xs font-tamil text-[#1C2421]">
                      <span className="font-bold text-[#0F6B5E]">தமிழ் சுருக்கம்: </span>
                      {turn.feedback.tamilSummary}
                    </div>
                  )}

                  {/* Interview Scores */}
                  {turn.feedback.interviewScores && (
                    <div className="pt-2 border-t border-[#E8E1D5]">
                      <p className="text-[11px] font-bold uppercase text-[#9A4E11] mb-2">Interview Rubric</p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {(
                          [
                            ['Clarity', turn.feedback.interviewScores.clarity],
                            ['Structure', turn.feedback.interviewScores.structure],
                            ['Confidence', turn.feedback.interviewScores.confidence],
                            ['Relevance', turn.feedback.interviewScores.relevance],
                          ] as [string, number][]
                        ).map(([lbl, score]) => (
                          <div key={lbl} className="rounded-xl bg-[#FAF7F2] border border-[#E8E1D5] px-3 py-2 text-xs">
                            <div className="flex justify-between font-bold">
                              <span>{lbl}</span>
                              <span className="text-[#0F6B5E]">{score}/5</span>
                            </div>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-[#4B5853] mt-1.5">{turn.feedback.interviewScores.note}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Chat Bubble */}
              <div className={`flex ${turn.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3.5 shadow-xs ${
                    turn.role === 'user'
                      ? 'bg-[#0F6B5E] text-white rounded-br-sm'
                      : 'bg-white border border-[#E8E1D5] text-[#1C2421] rounded-bl-sm'
                  }`}
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider opacity-75 mb-1">
                    {turn.role === 'user' ? 'You said' : role}
                  </p>
                  {turn.content && <p className="text-sm sm:text-[15px] leading-relaxed">{turn.content}</p>}
                  {turn.followUpQuestion && (
                    <p className="text-sm sm:text-[15px] font-bold text-[#0F6B5E] mt-2">{turn.followUpQuestion}</p>
                  )}
                  {turn.role === 'assistant' && (
                    <div className="mt-2.5">
                      <SpeakButton
                        text={`${turn.content} ${turn.followUpQuestion || ''}`.trim()}
                        rate={state.speech.rate}
                        voiceName={state.speech.voiceName}
                        label="Replay"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-sm text-[#4B5853] px-2">
              <Loader2 className="h-4 w-4 animate-spin text-[#0F6B5E]" />
              <span>Analyzing your sentence & preparing one follow-up question…</span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Tamil Hint Box */}
        {showHintBox && (
          <div className="border-t border-[#D97724]/25 bg-[#FEF3E6] px-5 py-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-xs font-extrabold text-[#9A4E11] inline-flex items-center gap-1.5">
                <Lightbulb className="h-4 w-4" />
                Hint in Tamil
              </p>
              <button
                type="button"
                onClick={() => setShowHintBox(false)}
                className="text-xs font-semibold text-[#9A4E11] hover:underline cursor-pointer"
              >
                Hide
              </button>
            </div>
            {hintLoading ? (
              <p className="text-xs text-[#9A4E11]">Loading hint…</p>
            ) : (
              <>
                <p className="text-sm font-tamil text-[#1C2421]">{activeHint?.tamilHint}</p>
                {activeHint?.starters && (
                  <div className="flex flex-wrap gap-1.5">
                    {activeHint.starters.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setDraft(s.replace('…', ' '))}
                        className="rounded-full bg-white border border-[#D97724]/30 px-3 py-1 text-xs font-semibold text-[#9A4E11] cursor-pointer"
                      >
                        + {s}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Composer */}
        <div className="border-t border-[#E8E1D5] bg-white p-4 space-y-2.5">
          {speechWarning && (
            <div role="status" className="rounded-xl bg-[#FEF3E6] border border-[#D97724]/25 px-3 py-2 text-xs text-[#9A4E11] flex items-start gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{speechWarning}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={requestTamilHint}
              disabled={turns.length === 0}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D97724]/35 bg-[#FEF3E6] px-3.5 py-1.5 text-xs font-bold text-[#9A4E11] disabled:opacity-45 cursor-pointer"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              Hint in Tamil
            </button>
            {!sttSupported && (
              <span className="text-[11px] text-[#6E7B76]">Voice input unavailable in this browser — type below.</span>
            )}
          </div>

          <div className="flex items-end gap-2.5">
            <button
              type="button"
              onClick={toggleMic}
              disabled={turns.length === 0 || !sttSupported}
              aria-label={listening ? 'Stop microphone recording' : 'Start speaking with microphone'}
              aria-pressed={listening}
              className={`h-12 w-12 shrink-0 rounded-2xl flex items-center justify-center cursor-pointer disabled:opacity-40 ${
                listening ? 'bg-[#D97724] text-white animate-mic-pulse' : 'bg-[#E6F3F0] text-[#0F6B5E]'
              }`}
            >
              {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>

            <textarea
              rows={2}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendAnswer();
                }
              }}
              disabled={turns.length === 0}
              placeholder={
                turns.length === 0
                  ? 'Tap "Start conversation" above first…'
                  : listening
                    ? 'Listening… review your transcript before sending.'
                    : 'Tap the mic to speak, or type your answer in English…'
              }
              className="flex-1 resize-none rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] px-4 py-2.5 text-sm focus:border-[#0F6B5E] focus:outline-none disabled:opacity-60"
            />

            <button
              type="button"
              onClick={() => sendAnswer()}
              disabled={turns.length === 0 || !draft.trim() || loading}
              aria-label="Send answer"
              className="h-12 px-4 sm:px-5 shrink-0 rounded-2xl bg-[#0F6B5E] text-white font-bold text-sm inline-flex items-center gap-1.5 hover:bg-[#0B5248] disabled:opacity-45 cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
