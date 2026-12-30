import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, HeartHandshake, BookOpen, Sparkles, Search } from 'lucide-react';
import { AppState, Level } from '../types';
import { COMMON_MISTAKES, GRAMMAR_LESSONS } from '../data/grammar';
import { SpeakButton } from '../components/SpeakButton';

interface GrammarPageProps {
  state: AppState;
  initialGrammarId?: string;
  onToggleGrammarComplete: (id: string) => void;
  onSaveQuizScore: (quizId: string, score: number) => void;
}

export const GrammarPage: React.FC<GrammarPageProps> = ({
  state,
  initialGrammarId,
  onToggleGrammarComplete,
  onSaveQuizScore,
}) => {
  const [tab, setTab] = useState<'lessons' | 'mistakes'>('lessons');
  const [levelFilter, setLevelFilter] = useState<Level | 'all'>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(initialGrammarId || GRAMMAR_LESSONS[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const tamil = state.profile.tamilSupport;
  const { rate, voiceName } = state.speech;

  useEffect(() => {
    if (initialGrammarId) {
      setTab('lessons');
      setSelectedId(initialGrammarId);
    }
  }, [initialGrammarId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GRAMMAR_LESSONS.filter((g) => {
      if (levelFilter !== 'all' && g.level !== levelFilter) return false;
      if (
        q &&
        !g.title.toLowerCase().includes(q) &&
        !g.category.toLowerCase().includes(q) &&
        !g.summary.toLowerCase().includes(q) &&
        !g.titleTa.includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [levelFilter, query]);

  const activeLesson = GRAMMAR_LESSONS.find((g) => g.id === selectedId) || filtered[0] || GRAMMAR_LESSONS[0];
  const lessonDone = state.progress.completedGrammar.includes(activeLesson.id);

  const handleAnswer = (qId: string, choiceIdx: number) => {
    const next = { ...answers, [qId]: choiceIdx };
    setAnswers(next);
    const allAnswered = activeLesson.quiz.every((q) => next[q.id] !== undefined);
    if (allAnswered && activeLesson.quiz.length > 0) {
      const correct = activeLesson.quiz.filter((q) => next[q.id] === q.answerIndex).length;
      onSaveQuizScore(`grammar:${activeLesson.id}`, Math.round((correct / activeLesson.quiz.length) * 100));
    }
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('lessons')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold cursor-pointer ${
            tab === 'lessons' ? 'bg-[#0F6B5E] text-white' : 'bg-white border border-[#E8E1D5] text-[#4B5853]'
          }`}
        >
          <BookOpen className="h-4 w-4" />
          Grammar Path ({GRAMMAR_LESSONS.length} Guides)
        </button>
        <button
          type="button"
          onClick={() => setTab('mistakes')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold cursor-pointer ${
            tab === 'mistakes' ? 'bg-[#D97724] text-white' : 'bg-white border border-[#E8E1D5] text-[#4B5853]'
          }`}
        >
          <HeartHandshake className="h-4 w-4" />
          Common Tamil-Speaker Errors ({COMMON_MISTAKES.length})
        </button>
      </div>

      {tab === 'lessons' ? (
        <div className="grid gap-5 lg:grid-cols-12">
          <aside className="lg:col-span-4 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9AA5A0]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tenses, modals, clauses…"
                className="w-full rounded-2xl border border-[#E8E1D5] bg-white pl-9 pr-3 py-2 text-sm focus:border-[#0F6B5E] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`rounded-full px-3 py-1 text-xs font-bold capitalize cursor-pointer ${
                    levelFilter === lvl ? 'bg-[#1C2421] text-white' : 'bg-white border border-[#E8E1D5] text-[#4B5853]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <div className="space-y-2 max-h-[680px] overflow-y-auto pr-1">
              {filtered.map((g) => {
                const active = g.id === activeLesson.id;
                const done = state.progress.completedGrammar.includes(g.id);
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedId(g.id)}
                    className={`w-full text-left rounded-2xl border p-3.5 transition-all cursor-pointer ${
                      active ? 'bg-[#E6F3F0] border-[#0F6B5E]' : 'bg-white border-[#E8E1D5] hover:border-[#0F6B5E]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase text-[#0F6B5E]">
                        {g.level} · {g.category}
                      </span>
                      {done && <CheckCircle2 className="h-4 w-4 text-[#0F6B5E]" />}
                    </div>
                    <p className="font-extrabold text-sm text-[#1C2421] mt-0.5">{g.title}</p>
                    {tamil && <p className="text-[11px] font-tamil text-[#6E7B76] mt-0.5 line-clamp-1">{g.titleTa}</p>}
                  </button>
                );
              })}
            </div>
          </aside>

          <section className="lg:col-span-8 rounded-3xl bg-white border border-[#E8E1D5] p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="rounded-full bg-[#E6F3F0] px-3 py-0.5 text-xs font-bold capitalize text-[#0F6B5E]">
                  {activeLesson.level} · {activeLesson.category}
                </span>
                <h2 className="text-2xl font-extrabold text-[#1C2421] mt-2">{activeLesson.title}</h2>
                {tamil && <p className="text-sm font-tamil text-[#0F6B5E] mt-0.5">{activeLesson.titleTa}</p>}
              </div>
              <button
                type="button"
                onClick={() => onToggleGrammarComplete(activeLesson.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold cursor-pointer ${
                  lessonDone
                    ? 'bg-[#E6F3F0] border-[#0F6B5E]/30 text-[#0F6B5E]'
                    : 'bg-[#FAF7F2] border-[#E8E1D5] text-[#4B5853]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {lessonDone ? 'Completed' : 'Mark complete'}
              </button>
            </div>

            <div className="rounded-2xl bg-[#FEF3E6] border border-[#D97724]/25 px-4 py-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A4E11]">Sentence Pattern</p>
              <p className="text-sm sm:text-base font-extrabold text-[#1C2421] mt-0.5">{activeLesson.pattern}</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm sm:text-base text-[#1C2421] leading-relaxed">{activeLesson.explanation}</p>
              {tamil && (
                <p className="text-sm font-tamil text-[#4B5853] bg-[#FAF7F2] rounded-2xl p-4 border border-[#E8E1D5]">
                  {activeLesson.explanationTa}
                </p>
              )}
            </div>

            {/* All 12 Tenses Grid (Positive / Negative / Question) */}
            {activeLesson.tenseForms && activeLesson.tenseForms.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-extrabold text-[#1C2421]">All 12 Tense Forms — Positive, Negative & Question</h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {activeLesson.tenseForms.map((tf) => (
                    <div key={tf.tense} className="rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] p-4 space-y-2 text-xs">
                      <p className="font-extrabold text-[#0F6B5E] text-sm">{tf.tense}</p>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-bold text-[#0F6B5E]">+ </span>
                          <span className="font-semibold text-[#1C2421]">{tf.positive}</span>
                          {tamil && <p className="font-tamil text-[#6E7B76]">{tf.positiveTa}</p>}
                        </div>
                        <SpeakButton text={tf.positive} rate={rate} voiceName={voiceName} variant="ghost" />
                      </div>
                      <div>
                        <span className="font-bold text-[#9A4E11]">− </span>
                        <span className="text-[#1C2421]">{tf.negative}</span>
                        {tamil && <p className="font-tamil text-[#6E7B76]">{tf.negativeTa}</p>}
                      </div>
                      <div>
                        <span className="font-bold text-[#1C2421]">? </span>
                        <span className="text-[#1C2421]">{tf.question}</span>
                        {tamil && <p className="font-tamil text-[#6E7B76]">{tf.questionTa}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Natural Examples */}
            <div>
              <h3 className="font-extrabold text-[#1C2421] mb-2">Natural Examples</h3>
              <div className="space-y-2">
                {activeLesson.examples.map((ex) => (
                  <div key={ex.en} className="flex items-start justify-between gap-3 rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] p-3.5">
                    <div>
                      <p className="text-sm font-bold text-[#1C2421]">{ex.en}</p>
                      {tamil && <p className="text-xs font-tamil text-[#6E7B76] mt-0.5">{ex.ta}</p>}
                    </div>
                    <SpeakButton text={ex.en} rate={rate} voiceName={voiceName} label="Listen" />
                  </div>
                ))}
              </div>
            </div>

            {activeLesson.commonMistakes && activeLesson.commonMistakes.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-extrabold text-[#1C2421]">Common Mistake to Watch</h3>
                {activeLesson.commonMistakes.map((m) => (
                  <div key={m.wrong} className="rounded-2xl bg-[#FEF3E6]/75 border border-[#D97724]/25 p-3.5 text-xs space-y-1">
                    <p><span className="line-through text-[#9A4E11]">{m.wrong}</span> → <strong className="text-[#0F6B5E]">{m.right}</strong></p>
                    <p className="text-[#4B5853]">{m.note}</p>
                    {tamil && <p className="font-tamil text-[#9A4E11]">{m.noteTa}</p>}
                  </div>
                ))}
              </div>
            )}

            {/* Interactive Exercise */}
            <div className="pt-4 border-t border-[#E8E1D5] space-y-3">
              <h3 className="font-extrabold text-[#1C2421] inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#0F6B5E]" />
                Quick Check
              </h3>
              {activeLesson.quiz.map((q, qIdx) => {
                const chosen = answers[q.id];
                const isAnswered = chosen !== undefined;
                const isCorrect = chosen === q.answerIndex;
                return (
                  <div key={q.id} className="rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] p-4 space-y-3">
                    <p className="text-sm font-bold text-[#1C2421]">{qIdx + 1}. {q.prompt}</p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {q.options.map((opt, idx) => {
                        let cls = 'bg-white border-[#E8E1D5] text-[#1C2421] hover:border-[#0F6B5E]/40';
                        if (isAnswered) {
                          if (idx === q.answerIndex) cls = 'bg-[#E6F3F0] border-[#0F6B5E] text-[#0F6B5E] font-bold';
                          else if (idx === chosen) cls = 'bg-[#FEF3E6] border-[#D97724] text-[#9A4E11]';
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleAnswer(q.id, idx)}
                            className={`text-left rounded-xl border px-3.5 py-2.5 text-sm cursor-pointer ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {isAnswered && (
                      <div className={`text-xs rounded-xl p-3 ${isCorrect ? 'bg-[#E6F3F0] text-[#0F6B5E]' : 'bg-[#FEF3E6] text-[#9A4E11]'}`}>
                        <p className="font-bold">{isCorrect ? 'Correct!' : 'Good try!'} <span className="font-normal text-[#1C2421]">{q.explanation}</span></p>
                        {tamil && <p className="font-tamil text-[#4B5853] mt-0.5">{q.explanationTa}</p>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      ) : (
        <div className="grid gap-3.5 md:grid-cols-2">
          {COMMON_MISTAKES.map((item) => (
            <article key={item.id} className="rounded-3xl bg-white border border-[#E8E1D5] p-5 space-y-2">
              <span className="rounded-full bg-[#F3EDE2] px-2.5 py-0.5 text-[11px] font-bold text-[#4B5853]">
                {item.category}
              </span>
              <p className="text-sm text-[#9A4E11] line-through">“{item.wrong}”</p>
              <div className="flex items-start justify-between gap-2">
                <p className="text-base font-extrabold text-[#0F6B5E]">“{item.right}”</p>
                <SpeakButton text={item.right} rate={rate} voiceName={voiceName} variant="ghost" />
              </div>
              <p className="text-xs text-[#4B5853]">{item.whyEn}</p>
              {tamil && <p className="text-xs font-tamil text-[#6E7B76]">{item.whyTa}</p>}
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
