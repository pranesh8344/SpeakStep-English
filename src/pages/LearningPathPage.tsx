import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { AppState, LessonIndexItem, Level } from '../types';
import { loadLessonsIndex, loadLessonsMeta, LessonsMeta } from '../utils/dataLoader';
import { ALPHABET_DATA, SENTENCE_PATTERNS } from '../data/learningPath';
import { SpeakButton } from '../components/SpeakButton';

interface LearningPathPageProps {
  state: AppState;
  onOpenLesson: (lessonId: string, level: Level) => void;
}

const PAGE_SIZE = 24;

export const LearningPathPage: React.FC<LearningPathPageProps> = ({ state, onOpenLesson }) => {
  const [lessons, setLessons] = useState<LessonIndexItem[]>([]);
  const [meta, setMeta] = useState<LessonsMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [levelFilter, setLevelFilter] = useState<'all' | Level>(state.profile.level);
  const [contextFilter, setContextFilter] = useState('all');
  const [goalFilter, setGoalFilter] = useState<'all' | 'for-me'>('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const [showFoundations, setShowFoundations] = useState(state.profile.level === 'beginner');
  const [selectedPattern, setSelectedPattern] = useState(0);
  const [selectedOption, setSelectedOption] = useState(0);

  const tamil = state.profile.tamilSupport;

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    Promise.all([loadLessonsIndex(), loadLessonsMeta()])
      .then(([idx, m]) => {
        if (!mounted) return;
        setLessons(idx);
        setMeta(m);
        setLoading(false);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err instanceof Error ? err.message : 'Unable to load lesson catalog.');
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lessons.filter((item) => {
      if (levelFilter !== 'all' && item.level !== levelFilter) return false;
      if (contextFilter !== 'all' && item.context !== contextFilter) return false;
      if (goalFilter === 'for-me' && item.goal !== state.profile.goal && !item.learnerTypes.includes(state.profile.learnerType)) {
        return false;
      }
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.titleTa.includes(q) &&
        !item.skill.toLowerCase().includes(q) &&
        !item.context.toLowerCase().includes(q) &&
        !item.grammarFocus.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [lessons, levelFilter, contextFilter, goalFilter, query, state.profile.goal, state.profile.learnerType]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [levelFilter, contextFilter, goalFilter, query]);

  const builtSentence = `${SENTENCE_PATTERNS[selectedPattern].starter} ${SENTENCE_PATTERNS[selectedPattern].options[selectedOption].en}`;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Summary Header */}
      <section className="rounded-3xl bg-white border border-[#E8E1D5] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-[#1C2421]">
              Learning Path & Lesson Library
            </h2>
            <p className="text-xs text-[#6E7B76] mt-0.5">
              {meta
                ? `${meta.total.toLocaleString()} verified lessons (${meta.beginner} Beginner · ${meta.intermediate} Intermediate · ${meta.advanced} Advanced) across ${meta.contexts.length} contexts & ${meta.skillsCount} skills`
                : 'Loading real curriculum counts…'}
            </p>
            {tamil && (
              <p className="text-xs font-tamil text-[#0F6B5E] mt-0.5">
                உங்கள் நிலை, சூழல் அல்லது திறமை அடிப்படையில் தேடிப் படிக்கலாம்.
              </p>
            )}
          </div>
          <span className="rounded-full bg-[#E6F3F0] px-3.5 py-1.5 text-xs font-bold text-[#0F6B5E] self-start sm:self-auto">
            {state.progress.completedLessons.length} completed
          </span>
        </div>

        {/* Search & Filters */}
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9AA5A0]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, skill, grammar, or Tamil…"
              className="w-full rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] pl-10 pr-4 py-2.5 text-sm focus:border-[#0F6B5E] focus:outline-none"
            />
          </div>

          <select
            value={contextFilter}
            onChange={(e) => setContextFilter(e.target.value)}
            aria-label="Filter by context"
            className="md:col-span-4 rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-sm font-semibold text-[#1C2421]"
          >
            <option value="all">All 10 Contexts</option>
            {meta?.contexts.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name} ({c.count})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setGoalFilter((g) => (g === 'all' ? 'for-me' : 'all'))}
            className={`md:col-span-3 inline-flex items-center justify-center gap-1.5 rounded-2xl border px-3 py-2.5 text-xs font-bold cursor-pointer transition-colors ${
              goalFilter === 'for-me'
                ? 'bg-[#D97724] border-[#D97724] text-white'
                : 'bg-[#FAF7F2] border-[#E8E1D5] text-[#4B5853] hover:border-[#D97724]/50'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {goalFilter === 'for-me' ? 'Showing my picks' : 'Recommended for me'}
          </button>
        </div>

        {/* Level Chips */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold capitalize cursor-pointer transition-colors ${
                  levelFilter === lvl
                    ? 'bg-[#0F6B5E] text-white'
                    : 'bg-[#FAF7F2] border border-[#E8E1D5] text-[#4B5853] hover:border-[#0F6B5E]/40'
                }`}
              >
                {lvl === 'all' ? `All (${meta?.total ?? '…'})` : lvl}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowFoundations((v) => !v)}
            className="text-xs font-bold text-[#0F6B5E] hover:underline cursor-pointer"
          >
            {showFoundations ? 'Hide A–Z & Sentence Builder ▲' : 'Show A–Z & Sentence Builder ▼'}
          </button>
        </div>
      </section>

      {/* Collapsible Beginner Foundations Lab */}
      {showFoundations && (
        <section className="space-y-4">
          <div className="rounded-3xl bg-white border border-[#E8E1D5] p-5 space-y-3">
            <h3 className="font-extrabold text-[#1C2421]">Sentence Pattern Builder</h3>
            <div className="flex flex-wrap gap-2">
              {SENTENCE_PATTERNS.map((p, idx) => (
                <button
                  key={p.starter}
                  type="button"
                  onClick={() => {
                    setSelectedPattern(idx);
                    setSelectedOption(0);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                    selectedPattern === idx ? 'bg-[#0F6B5E] text-white' : 'bg-[#F3EDE2] text-[#4B5853]'
                  }`}
                >
                  {p.starter}…
                </button>
              ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {SENTENCE_PATTERNS[selectedPattern].options.map((opt, idx) => (
                <button
                  key={opt.en}
                  type="button"
                  onClick={() => setSelectedOption(idx)}
                  className={`text-left rounded-xl border p-2.5 text-xs cursor-pointer ${
                    selectedOption === idx ? 'bg-[#E6F3F0] border-[#0F6B5E]' : 'bg-[#FAF7F2] border-[#E8E1D5]'
                  }`}
                >
                  <p className="font-semibold text-[#1C2421]">{opt.en}</p>
                  {tamil && <p className="font-tamil text-[#6E7B76] mt-0.5">{opt.ta}</p>}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] px-4 py-3">
              <p className="font-extrabold text-sm text-[#0F6B5E]">{builtSentence}</p>
              <SpeakButton text={builtSentence} rate={state.speech.rate} voiceName={state.speech.voiceName} label="Listen" variant="solid" />
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-[#E8E1D5] p-5">
            <h3 className="font-extrabold text-[#1C2421] mb-3">Alphabet A–Z & Sounds</h3>
            <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9 gap-2">
              {ALPHABET_DATA.map((a) => (
                <div key={a.letter} className="rounded-xl bg-[#FAF7F2] border border-[#E8E1D5] p-2 text-center">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-base text-[#0F6B5E]">{a.letter}</span>
                    <SpeakButton text={`${a.letter}. ${a.word}`} rate={0.85} voiceName={state.speech.voiceName} variant="ghost" />
                  </div>
                  <p className="text-[10px] font-bold text-[#1C2421]">{a.word}</p>
                  {tamil && <p className="text-[10px] font-tamil text-[#6E7B76]">{a.wordTa}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Loading / Error / Empty / Paginated Grid */}
      {loading ? (
        <div className="rounded-3xl bg-white border border-[#E8E1D5] p-12 flex flex-col items-center gap-2 text-[#4B5853]">
          <Loader2 className="h-6 w-6 animate-spin text-[#0F6B5E]" />
          <p className="text-sm font-semibold">Loading lesson catalog…</p>
        </div>
      ) : error ? (
        <div role="alert" className="rounded-3xl bg-red-50 border border-red-200 p-6 flex items-center gap-3 text-red-800 text-sm">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      ) : visible.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#E8E1D5] p-10 text-center">
          <p className="font-bold text-[#1C2421]">No lessons match your filters</p>
          <p className="text-sm text-[#6E7B76] mt-1">Try resetting your search or switching level to All.</p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between text-xs text-[#6E7B76] px-1">
            <span>
              Showing {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)} of{' '}
              {filtered.length.toLocaleString()} lessons
            </span>
            <span>Page {safePage} of {totalPages}</span>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((lesson) => {
              const done = state.progress.completedLessons.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => onOpenLesson(lesson.id, lesson.level)}
                  className={`text-left rounded-3xl border p-5 transition-all cursor-pointer flex flex-col justify-between group ${
                    done
                      ? 'bg-[#E6F3F0]/55 border-[#0F6B5E]/30'
                      : 'bg-white border-[#E8E1D5] hover:border-[#0F6B5E]/50 hover:shadow-xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#F3EDE2] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#4B5853]">
                        #{lesson.number} · {lesson.level}
                      </span>
                      <span className="text-[11px] font-semibold text-[#6E7B76] flex items-center gap-1">
                        {done && <CheckCircle2 className="h-3.5 w-3.5 text-[#0F6B5E]" />}
                        {lesson.durationMinutes} min
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-extrabold text-sm text-[#1C2421] group-hover:text-[#0F6B5E] transition-colors line-clamp-2">
                      {lesson.title}
                    </h3>
                    {tamil && <p className="mt-1 text-xs font-tamil text-[#6E7B76] line-clamp-1">{lesson.titleTa}</p>}
                    <p className="mt-2 text-xs text-[#4B5853] line-clamp-2">{lesson.context} · {lesson.grammarFocus}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E8E1D5]/70 flex items-center justify-between text-xs font-bold">
                    <span className="text-[#6E7B76] capitalize">{lesson.goal.replace('_', ' ')}</span>
                    <span className="text-[#0F6B5E]">Open lesson →</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={safePage <= 1}
              className="inline-flex items-center gap-1 rounded-full bg-white border border-[#E8E1D5] px-4 py-2 text-xs font-bold text-[#1C2421] disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>
            <span className="text-xs font-bold text-[#4B5853]">
              Page {safePage} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={safePage >= totalPages}
              className="inline-flex items-center gap-1 rounded-full bg-white border border-[#E8E1D5] px-4 py-2 text-xs font-bold text-[#1C2421] disabled:opacity-40 cursor-pointer"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
};
