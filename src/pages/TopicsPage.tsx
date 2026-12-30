import React, { useEffect, useState } from 'react';
import {
  Search,
  CheckCircle2,
  Bookmark,
  BookmarkCheck,
  Mic,
  ArrowLeft,
  Timer,
  Play,
  RotateCcw,
} from 'lucide-react';
import { AppState, Level, SpeakingTopic } from '../types';
import { SPEAKING_TOPICS } from '../data/topics';
import { SpeakButton } from '../components/SpeakButton';

interface TopicsPageProps {
  state: AppState;
  initialTopicId?: string;
  onToggleTopicComplete: (topicId: string) => void;
  onToggleSaveWord: (wordKey: string) => void;
  onLaunchAI: (opts: { topic: string; level?: Level }) => void;
}

const CATEGORIES = ['All', 'Personal', 'Daily Life', 'Goals & Stories', 'Opinions & World'] as const;

export const TopicsPage: React.FC<TopicsPageProps> = ({
  state,
  initialTopicId,
  onToggleTopicComplete,
  onToggleSaveWord,
  onLaunchAI,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(initialTopicId || null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [sampleLevel, setSampleLevel] = useState<Level>(state.profile.level);
  const [timerSec, setTimerSec] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);

  const tamil = state.profile.tamilSupport;
  const { rate, voiceName } = state.speech;

  useEffect(() => {
    if (initialTopicId) setSelectedId(initialTopicId);
  }, [initialTopicId]);

  useEffect(() => {
    setTimerSec(60);
    setTimerRunning(false);
  }, [selectedId]);

  useEffect(() => {
    if (!timerRunning) return;
    if (timerSec <= 0) {
      setTimerRunning(false);
      return;
    }
    const id = window.setInterval(() => setTimerSec((s) => s - 1), 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, timerSec]);

  const selectedTopic: SpeakingTopic | undefined = SPEAKING_TOPICS.find((t) => t.id === selectedId);

  if (selectedTopic) {
    const done = state.progress.completedTopics.includes(selectedTopic.id);
    const activeSample =
      sampleLevel === 'beginner'
        ? selectedTopic.beginnerSample
        : sampleLevel === 'intermediate'
          ? selectedTopic.intermediateSample
          : selectedTopic.advancedSample;

    return (
      <div className="space-y-5 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E8E1D5] px-4 py-2 text-sm font-semibold text-[#1C2421] hover:border-[#0F6B5E]/40 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            All 25 topics
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleTopicComplete(selectedTopic.id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold cursor-pointer transition-colors ${
                done
                  ? 'bg-[#E6F3F0] border-[#0F6B5E]/30 text-[#0F6B5E]'
                  : 'bg-white border-[#E8E1D5] text-[#4B5853] hover:border-[#0F6B5E]/40'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {done ? 'Completed' : 'Mark complete'}
            </button>
            <button
              type="button"
              onClick={() => onLaunchAI({ topic: selectedTopic.title, level: sampleLevel })}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0F6B5E] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B5248] cursor-pointer"
            >
              <Mic className="h-4 w-4" />
              Practice with AI
            </button>
          </div>
        </div>

        {/* Title Card */}
        <section className="rounded-3xl bg-white border border-[#E8E1D5] p-6">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="rounded-full bg-[#F3EDE2] px-3 py-0.5 text-xs font-bold text-[#4B5853]">
              Topic #{selectedTopic.number}
            </span>
            <span className="rounded-full bg-[#E6F3F0] px-3 py-0.5 text-xs font-semibold text-[#0F6B5E]">
              {selectedTopic.category}
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-[#1C2421]">{selectedTopic.title}</h2>
          {tamil && <p className="text-sm font-tamil text-[#0F6B5E] mt-1">{selectedTopic.titleTa}</p>}

          {/* 3-Level Sample Answer Tabs */}
          <div className="mt-5 flex flex-wrap gap-2">
            {(['beginner', 'intermediate', 'advanced'] as Level[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setSampleLevel(lvl)}
                className={`rounded-full px-4 py-2 text-xs font-bold capitalize transition-colors cursor-pointer ${
                  sampleLevel === lvl
                    ? 'bg-[#0F6B5E] text-white'
                    : 'bg-[#FAF7F2] border border-[#E8E1D5] text-[#4B5853] hover:border-[#0F6B5E]/40'
                }`}
              >
                {lvl} Answer
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] p-5">
            <div className="flex items-start justify-between gap-3">
              <p className="text-base leading-relaxed text-[#1C2421]">{activeSample}</p>
              <SpeakButton text={activeSample} rate={rate} voiceName={voiceName} label="Listen" variant="solid" />
            </div>
            {sampleLevel === 'beginner' && tamil && (
              <p className="mt-3 pt-3 border-t border-[#E8E1D5] text-sm font-tamil text-[#4B5853]">
                {selectedTopic.beginnerSampleTa}
              </p>
            )}
            {sampleLevel === 'advanced' && (
              <div className="mt-4 pt-3 border-t border-[#E8E1D5]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0F6B5E] mb-2">
                  Speaking Structure Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedTopic.advancedStructure.map((step, i) => (
                    <span
                      key={step}
                      className="rounded-full bg-[#E6F3F0] px-3 py-1 text-xs font-semibold text-[#0F6B5E]"
                    >
                      {i + 1}. {step}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Vocabulary + Sentence Starters */}
        <div className="grid gap-5 lg:grid-cols-12">
          <section className="lg:col-span-7 rounded-3xl bg-white border border-[#E8E1D5] p-5 sm:p-6">
            <h3 className="font-extrabold text-[#1C2421] mb-3">Important Vocabulary</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {selectedTopic.vocabulary.map((v) => {
                const key = `topic:${v.word.toLowerCase()}`;
                const saved = state.progress.savedWords.includes(key);
                return (
                  <div key={v.word} className="rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-extrabold text-sm text-[#1C2421]">{v.word}</p>
                        <p className="text-[11px] text-[#6E7B76]">/{v.pronunciation}/</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <SpeakButton text={`${v.word}. ${v.example}`} rate={rate} voiceName={voiceName} variant="ghost" />
                        <button
                          type="button"
                          onClick={() => onToggleSaveWord(key)}
                          aria-label={saved ? `Remove ${v.word} from saved words` : `Save ${v.word}`}
                          className={`p-1.5 rounded-full cursor-pointer ${saved ? 'text-[#D97724]' : 'text-[#9AA5A0] hover:text-[#1C2421]'}`}
                        >
                          {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                    {tamil && <p className="text-xs font-tamil font-semibold text-[#0F6B5E] mt-1">{v.tamil}</p>}
                    <p className="text-xs text-[#4B5853] mt-1.5 italic">“{v.example}”</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="lg:col-span-5 rounded-3xl bg-white border border-[#E8E1D5] p-5 sm:p-6 space-y-4">
            <div>
              <h3 className="font-extrabold text-[#1C2421] mb-2.5">Helpful Sentence Starters</h3>
              <ul className="space-y-2">
                {selectedTopic.starters.map((s) => (
                  <li key={s} className="flex items-center justify-between gap-2 rounded-xl bg-[#FAF7F2] px-3 py-2">
                    <span className="text-sm font-medium text-[#1C2421]">{s}</span>
                    <SpeakButton text={s.replace('…', '')} rate={rate} voiceName={voiceName} variant="ghost" />
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-extrabold text-[#1C2421] mb-2">Practice & Follow-up Questions</h3>
              <ul className="space-y-1.5 text-sm text-[#4B5853]">
                {[...selectedTopic.questions, ...selectedTopic.followUps].map((q) => (
                  <li key={q} className="flex items-start gap-2">
                    <span className="text-[#0F6B5E] font-bold">•</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Speaking Task with 60s Timer */}
        <section className="rounded-3xl bg-[#FEF3E6] border border-[#D97724]/25 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9A4E11]">Your Speaking Task</p>
            <p className="text-base font-extrabold text-[#1C2421] mt-1">{selectedTopic.speakingTask}</p>
            {tamil && <p className="text-xs font-tamil text-[#9A4E11] mt-1">{selectedTopic.speakingTaskTa}</p>}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-2 rounded-full bg-white border border-[#D97724]/30 px-3.5 py-2">
              <Timer className="h-4 w-4 text-[#D97724]" />
              <span className="font-extrabold text-sm text-[#1C2421] tabular-nums">{timerSec}s</span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="inline-flex items-center gap-1 rounded-full bg-[#D97724] px-3 py-1 text-xs font-bold text-white cursor-pointer"
              >
                <Play className="h-3 w-3" />
                {timerRunning ? 'Pause' : 'Start'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setTimerSec(60);
                }}
                aria-label="Reset timer"
                className="p-1 text-[#6E7B76] hover:text-[#1C2421] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const filtered = SPEAKING_TOPICS.filter((t) => {
    const matchCat = category === 'All' || t.category === category;
    const q = query.trim().toLowerCase();
    const matchQ = !q || t.title.toLowerCase().includes(q) || t.titleTa.includes(q);
    return matchCat && matchQ;
  });

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header + Search */}
      <section className="rounded-3xl bg-white border border-[#E8E1D5] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-[#1C2421]">25 Everyday Speaking Topics</h2>
            {tamil && (
              <p className="text-xs font-tamil text-[#6E7B76] mt-0.5">
                ஒவ்வொரு தலைப்பிலும் தொடக்க, இடைநிலை, மேம்பட்ட மாதிரிகள் மற்றும் AI பயிற்சி உள்ளது.
              </p>
            )}
          </div>
          <span className="rounded-full bg-[#E6F3F0] px-3.5 py-1.5 text-xs font-bold text-[#0F6B5E] self-start sm:self-auto">
            {state.progress.completedTopics.length} / 25 completed
          </span>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9AA5A0]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topics (e.g., family, dream job, social media)…"
              className="w-full rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] pl-10 pr-4 py-2.5 text-sm text-[#1C2421] placeholder:text-[#9AA5A0] focus:border-[#0F6B5E] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#0F6B5E] text-white'
                    : 'bg-[#FAF7F2] border border-[#E8E1D5] text-[#4B5853] hover:border-[#0F6B5E]/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#E8E1D5] p-10 text-center">
          <p className="font-bold text-[#1C2421]">No matching topics found</p>
          <p className="text-sm text-[#6E7B76] mt-1">Try clearing your search or choosing “All”.</p>
        </div>
      ) : (
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((topic) => {
            const done = state.progress.completedTopics.includes(topic.id);
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedId(topic.id)}
                className={`text-left rounded-3xl border p-5 transition-all cursor-pointer flex flex-col justify-between group ${
                  done
                    ? 'bg-[#E6F3F0]/50 border-[#0F6B5E]/30'
                    : 'bg-white border-[#E8E1D5] hover:border-[#0F6B5E]/50 hover:shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F3EDE2] px-2.5 py-0.5 text-[11px] font-bold text-[#4B5853]">
                      #{topic.number} • {topic.category}
                    </span>
                    {done && <CheckCircle2 className="h-4 w-4 text-[#0F6B5E]" />}
                  </div>
                  <h3 className="mt-2.5 font-extrabold text-[#1C2421] group-hover:text-[#0F6B5E] transition-colors">
                    {topic.title}
                  </h3>
                  {tamil && <p className="mt-1 text-xs font-tamil text-[#6E7B76]">{topic.titleTa}</p>}
                </div>
                <div className="mt-4 pt-3 border-t border-[#E8E1D5]/70 flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#6E7B76]">{topic.vocabulary.length} key words</span>
                  <span className="text-[#0F6B5E]">Open lesson →</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
