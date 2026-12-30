import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Search,
  Sparkles,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
  Layers,
  Clock,
} from 'lucide-react';
import { AppState, Level, VocabItem } from '../types';
import { loadVocabulary, loadVocabMeta, VocabMeta } from '../utils/dataLoader';
import { todayISO } from '../utils/storage';
import { SpeakButton } from '../components/SpeakButton';

interface VocabularyPageProps {
  state: AppState;
  onToggleSaveWord: (id: string) => void;
  onReviewWord: (id: string, remembered: boolean) => void;
  onSaveQuizScore: (quizId: string, score: number) => void;
}

const PAGE_SIZE = 30;

export const VocabularyPage: React.FC<VocabularyPageProps> = ({
  state,
  onToggleSaveWord,
  onReviewWord,
  onSaveQuizScore,
}) => {
  const [library, setLibrary] = useState<VocabItem[]>([]);
  const [meta, setMeta] = useState<VocabMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [mode, setMode] = useState<'browse' | 'flashcards' | 'saved' | 'quiz'>('browse');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState<'all' | Level>('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  // Flashcards & Spaced Revision
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Quiz
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const tamil = state.profile.tamilSupport;
  const { rate, voiceName } = state.speech;

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    Promise.all([loadVocabulary(), loadVocabMeta()])
      .then(([items, m]) => {
        if (!mounted) return;
        setLibrary(items);
        setMeta(m);
        setLoading(false);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err instanceof Error ? err.message : 'Unable to load vocabulary.');
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Merge AI/lesson custom word bank ahead of the 5,686+ core bank
  const combined = useMemo(() => {
    const customIds = new Set(state.progress.customWordBank.map((w) => w.word.toLowerCase()));
    return [
      ...state.progress.customWordBank,
      ...library.filter((w) => !customIds.has(w.word.toLowerCase())),
    ];
  }, [library, state.progress.customWordBank]);

  const savedItems = useMemo(
    () => combined.filter((item) => state.progress.savedWords.includes(item.id)),
    [combined, state.progress.savedWords]
  );

  const dueItems = useMemo(() => {
    const today = todayISO();
    const due = savedItems.filter((item) => {
      const rev = state.progress.wordReviewState[item.id];
      return !rev || rev.nextReview <= today;
    });
    return due.length > 0 ? due : savedItems.length > 0 ? savedItems : combined.slice(0, 20);
  }, [savedItems, state.progress.wordReviewState, combined]);

  const filtered = useMemo(() => {
    const source = mode === 'saved' ? savedItems : combined;
    const q = query.trim().toLowerCase();
    return source.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (level !== 'all' && item.level !== level) return false;
      if (
        q &&
        !item.word.toLowerCase().includes(q) &&
        !item.tamil.includes(q) &&
        !item.meaningEn.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [mode, savedItems, combined, category, level, query]);

  useEffect(() => {
    setPage(1);
    setCardIdx(0);
    setFlipped(false);
  }, [mode, category, level, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  // Flashcard deck prioritizes due spaced-revision cards
  const deck = useMemo(() => (filtered.length > 0 ? filtered.slice(0, 40) : dueItems), [filtered, dueItems]);
  const currentCard = deck[cardIdx % Math.max(1, deck.length)];
  const currentCardReview = currentCard ? state.progress.wordReviewState[currentCard.id] : undefined;

  // Deterministic 5-question quiz
  const quizQuestions = useMemo(() => {
    const pool = savedItems.length >= 5 ? savedItems : combined.slice(0, 50);
    const picked = pool.slice(0, 5);
    return picked.map((target, idx) => {
      const distractors = combined
        .filter((v) => v.id !== target.id)
        .slice((idx * 17) % 60, ((idx * 17) % 60) + 3)
        .map((d) => (tamil ? d.tamil : d.meaningEn));
      const correctText = tamil ? target.tamil : target.meaningEn;
      const options = [...distractors];
      const answerIndex = idx % 4;
      options.splice(answerIndex, 0, correctText);
      return { target, options, answerIndex };
    });
  }, [savedItems, combined, tamil]);

  const handleFlashcardRate = (remembered: boolean) => {
    if (!currentCard) return;
    onReviewWord(currentCard.id, remembered);
    setFlipped(false);
    setCardIdx((i) => (i + 1) % Math.max(1, deck.length));
  };

  const handleQuizChoice = (idx: number) => {
    if (selectedChoice !== null || !quizQuestions[quizIndex]) return;
    setSelectedChoice(idx);
    const correct = idx === quizQuestions[quizIndex].answerIndex;
    const nextScore = correct ? quizScore + 1 : quizScore;
    if (correct) setQuizScore(nextScore);
    if (quizIndex === quizQuestions.length - 1) {
      onSaveQuizScore('vocab:revision', Math.round((nextScore / quizQuestions.length) * 100));
    }
  };

  if (loading) {
    return (
      <div className="rounded-3xl bg-white border border-[#E8E1D5] p-14 flex flex-col items-center gap-2 text-[#4B5853]">
        <Loader2 className="h-6 w-6 animate-spin text-[#0F6B5E]" />
        <p className="text-sm font-semibold">Loading verified vocabulary bank…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" className="rounded-3xl bg-red-50 border border-red-200 p-6 flex items-center gap-3 text-red-800 text-sm">
        <AlertCircle className="h-5 w-5" />
        <span>{error}</span>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Mode Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode('browse')}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer ${
              mode === 'browse' ? 'bg-[#0F6B5E] text-white' : 'bg-white border border-[#E8E1D5] text-[#4B5853]'
            }`}
          >
            All Words ({combined.length.toLocaleString()})
          </button>
          <button
            type="button"
            onClick={() => setMode('flashcards')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer ${
              mode === 'flashcards' ? 'bg-[#0F6B5E] text-white' : 'bg-white border border-[#E8E1D5] text-[#4B5853]'
            }`}
          >
            <Layers className="h-4 w-4" />
            Flashcards & Spaced Review
          </button>
          <button
            type="button"
            onClick={() => setMode('saved')}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer ${
              mode === 'saved' ? 'bg-[#D97724] text-white' : 'bg-white border border-[#E8E1D5] text-[#4B5853]'
            }`}
          >
            My Word Bank ({savedItems.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('quiz');
              setQuizIndex(0);
              setSelectedChoice(null);
              setQuizScore(0);
              setQuizFinished(false);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer ${
              mode === 'quiz' ? 'bg-[#1C2421] text-white' : 'bg-white border border-[#E8E1D5] text-[#4B5853]'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            Quiz
          </button>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F3F0] px-3 py-1.5 text-xs font-bold text-[#0F6B5E]">
          <Clock className="h-3.5 w-3.5" />
          {dueItems.length} due for review
        </span>
      </div>

      {/* Shared Filters for Browse / Flashcards / Saved */}
      {mode !== 'quiz' && (
        <section className="rounded-3xl bg-white border border-[#E8E1D5] p-5 space-y-3">
          <div className="grid gap-3 sm:grid-cols-12">
            <div className="relative sm:col-span-6">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9AA5A0]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search English word, phrase, or Tamil meaning…"
                className="w-full rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] pl-10 pr-4 py-2.5 text-sm focus:border-[#0F6B5E] focus:outline-none"
              />
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter vocabulary category"
              className="sm:col-span-4 rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2.5 text-sm font-semibold text-[#1C2421]"
            >
              <option value="All">All 8 Categories</option>
              {meta?.categories.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name} ({c.count})
                </option>
              ))}
            </select>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as 'all' | Level)}
              aria-label="Filter vocabulary level"
              className="sm:col-span-2 rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2.5 text-sm font-semibold text-[#1C2421]"
            >
              <option value="all">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </section>
      )}

      {mode === 'flashcards' ? (
        <section className="max-w-xl mx-auto space-y-4">
          {currentCard ? (
            <>
              <div className="flex items-center justify-between text-xs font-bold text-[#6E7B76]">
                <span>Card {(cardIdx % deck.length) + 1} of {deck.length}</span>
                <span>
                  {currentCardReview
                    ? `Box ${currentCardReview.box}/5 · Next: ${currentCardReview.nextReview}`
                    : 'New card'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="w-full min-h-[260px] rounded-3xl bg-white border-2 border-[#E8E1D5] hover:border-[#0F6B5E]/50 p-8 text-center flex flex-col items-center justify-center gap-3 shadow-xs cursor-pointer transition-all"
              >
                <span className="rounded-full bg-[#E6F3F0] px-3 py-0.5 text-[11px] font-bold uppercase text-[#0F6B5E]">
                  {currentCard.category} · {currentCard.level}
                </span>
                <p className="text-3xl font-extrabold text-[#1C2421]">{currentCard.word}</p>
                <p className="text-xs text-[#6E7B76]">/{currentCard.pronunciation}/ · {currentCard.partOfSpeech}</p>

                {flipped ? (
                  <div className="mt-3 pt-4 border-t border-[#E8E1D5] w-full space-y-2 animate-fade-in">
                    {tamil && <p className="text-xl font-tamil font-bold text-[#0F6B5E]">{currentCard.tamil}</p>}
                    <p className="text-sm text-[#4B5853]">{currentCard.meaningEn}</p>
                    <p className="text-sm text-[#1C2421] italic">“{currentCard.example}”</p>
                    {currentCard.relatedPhrases && currentCard.relatedPhrases.length > 0 && (
                      <p className="text-xs text-[#6E7B76]">Related: {currentCard.relatedPhrases.join(', ')}</p>
                    )}
                  </div>
                ) : (
                  <p className="text-xs font-semibold text-[#0F6B5E] mt-4">Tap card to reveal Tamil meaning & example</p>
                )}
              </button>

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <SpeakButton text={`${currentCard.word}. ${currentCard.example}`} rate={rate} voiceName={voiceName} label="Listen" size="md" />
                <button
                  type="button"
                  onClick={() => handleFlashcardRate(false)}
                  className="rounded-full bg-[#FEF3E6] border border-[#D97724]/30 px-5 py-2.5 text-sm font-bold text-[#9A4E11] cursor-pointer"
                >
                  Review again (1d)
                </button>
                <button
                  type="button"
                  onClick={() => handleFlashcardRate(true)}
                  className="rounded-full bg-[#0F6B5E] px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
                >
                  Know it ✓
                </button>
              </div>
            </>
          ) : (
            <p className="text-center text-sm text-[#6E7B76]">No cards match your filter.</p>
          )}
        </section>
      ) : mode === 'quiz' ? (
        <section className="max-w-2xl mx-auto rounded-3xl bg-white border border-[#E8E1D5] p-6 sm:p-8 space-y-5">
          {quizFinished ? (
            <div className="text-center py-6 space-y-3">
              <h2 className="text-2xl font-extrabold text-[#1C2421]">
                You scored {quizScore} / {quizQuestions.length}
              </h2>
              <p className="text-sm text-[#4B5853]">
                Your score is saved to your real progress history.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuizIndex(0);
                  setSelectedChoice(null);
                  setQuizScore(0);
                  setQuizFinished(false);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#0F6B5E] px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Try again
              </button>
            </div>
          ) : quizQuestions[quizIndex] ? (
            <>
              <div className="flex justify-between text-xs font-bold text-[#6E7B76]">
                <span>Question {quizIndex + 1} of {quizQuestions.length}</span>
                <span>Score: {quizScore}</span>
              </div>
              <div className="rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] p-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-[#6E7B76]">Choose the matching meaning:</p>
                  <p className="text-2xl font-extrabold text-[#0F6B5E] mt-1">{quizQuestions[quizIndex].target.word}</p>
                </div>
                <SpeakButton text={quizQuestions[quizIndex].target.word} rate={rate} voiceName={voiceName} label="Listen" variant="solid" />
              </div>
              <div className="grid gap-2.5">
                {quizQuestions[quizIndex].options.map((opt, idx) => {
                  const answered = selectedChoice !== null;
                  let cls = 'bg-white border-[#E8E1D5] text-[#1C2421] hover:border-[#0F6B5E]/40';
                  if (answered) {
                    if (idx === quizQuestions[quizIndex].answerIndex) cls = 'bg-[#E6F3F0] border-[#0F6B5E] text-[#0F6B5E] font-bold';
                    else if (idx === selectedChoice) cls = 'bg-[#FEF3E6] border-[#D97724] text-[#9A4E11]';
                  }
                  return (
                    <button
                      key={`${opt}-${idx}`}
                      type="button"
                      onClick={() => handleQuizChoice(idx)}
                      className={`text-left rounded-2xl border px-4 py-3 text-sm cursor-pointer ${tamil ? 'font-tamil' : ''} ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {selectedChoice !== null && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (quizIndex >= quizQuestions.length - 1) setQuizFinished(true);
                      else {
                        setQuizIndex((i) => i + 1);
                        setSelectedChoice(null);
                      }
                    }}
                    className="rounded-full bg-[#0F6B5E] px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
                  >
                    {quizIndex === quizQuestions.length - 1 ? 'See Score' : 'Next →'}
                  </button>
                </div>
              )}
            </>
          ) : null}
        </section>
      ) : visible.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#E8E1D5] p-10 text-center">
          <p className="font-bold text-[#1C2421]">
            {mode === 'saved' ? 'Your Word Bank is empty' : 'No matching words'}
          </p>
          <p className="text-sm text-[#6E7B76] mt-1">
            {mode === 'saved'
              ? 'Save words here from lessons, the vocabulary list, or AI Tutor suggestions!'
              : 'Try clearing your search or changing filters.'}
          </p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between text-xs text-[#6E7B76] px-1">
            <span>
              Showing {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)} of{' '}
              {filtered.length.toLocaleString()} items
            </span>
            <span>Page {safePage} / {totalPages}</span>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => {
              const saved = state.progress.savedWords.includes(item.id);
              const rev = state.progress.wordReviewState[item.id];
              return (
                <article
                  key={item.id}
                  className="rounded-3xl bg-white border border-[#E8E1D5] p-5 flex flex-col justify-between hover:border-[#0F6B5E]/40 transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-bold uppercase text-[#0F6B5E] bg-[#E6F3F0] px-2 py-0.5 rounded-full">
                            {item.level}
                          </span>
                          <span className="text-[11px] text-[#6E7B76]">{item.partOfSpeech}</span>
                          {item.source === 'ai' && (
                            <span className="text-[10px] font-bold text-[#9A4E11] bg-[#FEF3E6] px-2 py-0.5 rounded-full">
                              AI word
                            </span>
                          )}
                        </div>
                        <h3 className="text-base font-extrabold text-[#1C2421] mt-1.5">{item.word}</h3>
                        <p className="text-[11px] text-[#6E7B76]">/{item.pronunciation}/</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <SpeakButton text={`${item.word}. ${item.example}`} rate={rate} voiceName={voiceName} variant="ghost" />
                        <button
                          type="button"
                          onClick={() => onToggleSaveWord(item.id)}
                          aria-label={saved ? `Remove ${item.word}` : `Save ${item.word}`}
                          className={`p-2 rounded-full cursor-pointer ${
                            saved ? 'text-[#D97724] bg-[#FEF3E6]' : 'text-[#9AA5A0] hover:bg-[#FAF7F2]'
                          }`}
                        >
                          {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    {tamil && <p className="mt-2 text-sm font-tamil font-bold text-[#0F6B5E]">{item.tamil}</p>}
                    <p className="text-xs text-[#4B5853] mt-0.5">{item.meaningEn}</p>
                    {rev && (
                      <p className="text-[10px] font-semibold text-[#6E7B76] mt-1">
                        Spaced review box {rev.box}/5 · Next: {rev.nextReview}
                      </p>
                    )}
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#E8E1D5]">
                    <p className="text-xs text-[#1C2421] italic">“{item.example}”</p>
                    {item.relatedPhrases && item.relatedPhrases.length > 0 && (
                      <p className="text-[11px] text-[#6E7B76] mt-1">Related: {item.relatedPhrases.join(', ')}</p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={safePage <= 1}
              className="inline-flex items-center gap-1 rounded-full bg-white border border-[#E8E1D5] px-4 py-2 text-xs font-bold disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </button>
            <span className="text-xs font-bold text-[#4B5853]">Page {safePage} / {totalPages}</span>
            <button
              type="button"
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={safePage >= totalPages}
              className="inline-flex items-center gap-1 rounded-full bg-white border border-[#E8E1D5] px-4 py-2 text-xs font-bold disabled:opacity-40 cursor-pointer"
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
