import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Mic,
  Bookmark,
  BookmarkCheck,
  Loader2,
  AlertCircle,
  MessageSquare,
  BookOpen,
} from 'lucide-react';
import { AIPreset, AppState, LessonDetail, Level, VocabItem } from '../types';
import { loadLessonDetail } from '../utils/dataLoader';
import { SpeakButton } from '../components/SpeakButton';

interface LessonDetailPageProps {
  state: AppState;
  lessonId: string;
  levelHint?: Level;
  onBack: () => void;
  onToggleComplete: (lessonId: string) => void;
  onAddWordToBank: (item: Omit<VocabItem, 'id'>) => void;
  onSaveQuizScore: (quizId: string, score: number) => void;
  onLaunchAI: (preset: AIPreset) => void;
}

export const LessonDetailPage: React.FC<LessonDetailPageProps> = ({
  state,
  lessonId,
  levelHint,
  onBack,
  onToggleComplete,
  onAddWordToBank,
  onSaveQuizScore,
  onLaunchAI,
}) => {
  const [lesson, setLesson] = useState<LessonDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const tamil = state.profile.tamilSupport;
  const { rate, voiceName } = state.speech;

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    setAnswers({});
    loadLessonDetail(lessonId, levelHint)
      .then((found) => {
        if (!mounted) return;
        if (!found) setError('Lesson could not be found.');
        setLesson(found);
        setLoading(false);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err instanceof Error ? err.message : 'Unable to load lesson.');
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [lessonId, levelHint]);

  if (loading) {
    return (
      <div className="rounded-3xl bg-white border border-[#E8E1D5] p-16 flex flex-col items-center gap-2 text-[#4B5853]">
        <Loader2 className="h-6 w-6 animate-spin text-[#0F6B5E]" />
        <p className="text-sm font-semibold">Loading full lesson…</p>
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E8E1D5] px-4 py-2 text-sm font-semibold cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to library
        </button>
        <div role="alert" className="rounded-2xl bg-red-50 border border-red-200 p-5 flex items-center gap-3 text-red-800 text-sm">
          <AlertCircle className="h-5 w-5" />
          <span>{error || 'Lesson not found.'}</span>
        </div>
      </div>
    );
  }

  const done = state.progress.completedLessons.includes(lesson.id);

  const handleExercise = (exId: string, idx: number) => {
    const next = { ...answers, [exId]: idx };
    setAnswers(next);
    const allAnswered = lesson.exercises.every((ex) => next[ex.id] !== undefined);
    if (allAnswered && lesson.exercises.length > 0) {
      const correct = lesson.exercises.filter((ex) => next[ex.id] === ex.answerIndex).length;
      onSaveQuizScore(`lesson:${lesson.id}`, Math.round((correct / lesson.exercises.length) * 100));
    }
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E8E1D5] px-4 py-2 text-sm font-semibold text-[#1C2421] hover:border-[#0F6B5E]/40 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to library
        </button>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onToggleComplete(lesson.id)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold cursor-pointer ${
              done
                ? 'bg-[#E6F3F0] border-[#0F6B5E]/30 text-[#0F6B5E]'
                : 'bg-white border-[#E8E1D5] text-[#4B5853] hover:border-[#0F6B5E]/40'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {done ? 'Completed' : 'Mark lesson complete'}
          </button>

          <button
            type="button"
            onClick={() =>
              onLaunchAI({
                topic: lesson.title,
                lessonId: lesson.id,
                lessonGoal: lesson.goal,
                grammarFocus: lesson.grammarFocus,
                level: lesson.level,
                role: lesson.recommendedRole,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0F6B5E] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B5248] cursor-pointer"
          >
            <Mic className="h-4 w-4" />
            Practice with AI ({lesson.recommendedRole})
          </button>
        </div>
      </div>

      {/* Header + Reading Passage */}
      <section className="rounded-3xl bg-white border border-[#E8E1D5] p-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-[#E6F3F0] px-3 py-0.5 text-xs font-bold capitalize text-[#0F6B5E]">
            {lesson.level}
          </span>
          <span className="rounded-full bg-[#F3EDE2] px-3 py-0.5 text-xs font-semibold text-[#4B5853]">
            {lesson.context}
          </span>
          <span className="rounded-full bg-[#FEF3E6] px-3 py-0.5 text-xs font-semibold text-[#9A4E11]">
            {lesson.durationMinutes} min · {lesson.goal.replace('_', ' ')}
          </span>
        </div>

        <div>
          <h2 className="text-2xl font-extrabold text-[#1C2421] leading-snug">{lesson.title}</h2>
          {tamil && <p className="text-sm font-tamil text-[#0F6B5E] mt-1">{lesson.titleTa}</p>}
          <p className="text-sm text-[#4B5853] mt-2">
            <strong>Goal:</strong> {lesson.objective}
          </p>
        </div>

        <div className="rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F6B5E] inline-flex items-center gap-1.5">
              <BookOpen className="h-4 w-4" />
              Model Passage / Answer
            </span>
            <SpeakButton text={lesson.readingPassage} rate={rate} voiceName={voiceName} label="Listen" variant="solid" />
          </div>
          <p className="text-sm sm:text-base text-[#1C2421] leading-relaxed">{lesson.readingPassage}</p>
          {tamil && lesson.readingPassageTa && (
            <p className="text-xs font-tamil text-[#4B5853] pt-2 border-t border-[#E8E1D5]">{lesson.readingPassageTa}</p>
          )}
        </div>
      </section>

      {/* Realistic Dialogue */}
      <section className="rounded-3xl bg-white border border-[#E8E1D5] p-6 space-y-3">
        <h3 className="text-lg font-extrabold text-[#1C2421] inline-flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-[#0F6B5E]" />
          Realistic Dialogue
        </h3>
        <div className="space-y-2.5">
          {lesson.dialogue.map((d, i) => (
            <div
              key={`${d.speaker}-${i}`}
              className={`rounded-2xl p-4 border ${
                i % 2 === 0 ? 'bg-[#E6F3F0]/55 border-[#0F6B5E]/20' : 'bg-[#FAF7F2] border-[#E8E1D5]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#0F6B5E]">
                    {d.speaker} <span className="text-[#6E7B76] font-normal">({d.role})</span>
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#1C2421] mt-1">{d.line}</p>
                  {tamil && d.lineTa && <p className="text-xs font-tamil text-[#4B5853] mt-1">{d.lineTa}</p>}
                </div>
                <SpeakButton text={d.line} rate={rate} voiceName={voiceName} variant="ghost" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Topic Vocabulary + Grammar Focus */}
      <div className="grid gap-5 lg:grid-cols-12">
        <section className="lg:col-span-6 rounded-3xl bg-white border border-[#E8E1D5] p-5 sm:p-6 space-y-3">
          <h3 className="font-extrabold text-[#1C2421]">Topic Vocabulary</h3>
          <div className="space-y-2.5">
            {lesson.vocabulary.map((v) => {
              const saved = state.progress.customWordBank.some(
                (w) => w.word.toLowerCase() === v.word.toLowerCase()
              );
              return (
                <div key={v.word} className="rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-extrabold text-sm text-[#1C2421]">
                        {v.word} <span className="text-[11px] font-normal text-[#6E7B76]">({v.partOfSpeech})</span>
                      </p>
                      <p className="text-[11px] text-[#6E7B76]">/{v.pronunciation}/</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <SpeakButton text={`${v.word}. ${v.example}`} rate={rate} voiceName={voiceName} variant="ghost" />
                      <button
                        type="button"
                        onClick={() =>
                          onAddWordToBank({
                            word: v.word,
                            tamil: v.tamil,
                            pronunciation: v.pronunciation,
                            partOfSpeech: v.partOfSpeech,
                            meaningEn: `Key word from: ${lesson.title}`,
                            example: v.example,
                            category: lesson.goal === 'college' ? 'College & Research' : lesson.goal === 'teaching' ? 'Teaching & Academic' : lesson.goal === 'interview' ? 'Interviews & Career' : 'Meetings, Teamwork & Emails',
                            level: lesson.level,
                            source: 'library',
                          })
                        }
                        aria-label={saved ? `${v.word} saved` : `Save ${v.word} to word bank`}
                        className={`p-1.5 rounded-full cursor-pointer ${saved ? 'text-[#D97724]' : 'text-[#9AA5A0] hover:text-[#1C2421]'}`}
                      >
                        {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  {tamil && <p className="text-xs font-tamil font-semibold text-[#0F6B5E] mt-1">{v.tamil}</p>}
                  <p className="text-xs text-[#4B5853] mt-1 italic">“{v.example}”</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-6 rounded-3xl bg-white border border-[#E8E1D5] p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="font-extrabold text-[#1C2421]">Grammar & Communication Focus</h3>
            <div className="mt-2 rounded-2xl bg-[#FEF3E6] border border-[#D97724]/25 p-3.5">
              <p className="text-xs font-bold text-[#9A4E11]">{lesson.grammarFocus}</p>
              <p className="text-sm font-extrabold text-[#1C2421] mt-1">{lesson.grammarPattern}</p>
            </div>
            <p className="text-sm text-[#4B5853] mt-2 leading-relaxed">{lesson.grammarExplanation}</p>
            {tamil && <p className="text-xs font-tamil text-[#0F6B5E] mt-1.5">{lesson.grammarExplanationTa}</p>}
          </div>

          <div>
            <h4 className="font-extrabold text-sm text-[#1C2421] mb-2">Useful Phrases</h4>
            <ul className="space-y-1.5">
              {lesson.usefulPhrases.map((p) => (
                <li key={p.en} className="flex items-start justify-between gap-2 rounded-xl bg-[#FAF7F2] px-3 py-2">
                  <div>
                    <p className="text-xs font-bold text-[#1C2421]">{p.en}</p>
                    {tamil && <p className="text-[11px] font-tamil text-[#6E7B76]">{p.ta}</p>}
                  </div>
                  <SpeakButton text={p.en} rate={rate} voiceName={voiceName} variant="ghost" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Interactive Practice Activities */}
      <section className="rounded-3xl bg-white border border-[#E8E1D5] p-6 space-y-4">
        <h3 className="font-extrabold text-[#1C2421]">Practice Activities</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {lesson.exercises.map((ex, i) => {
            const chosen = answers[ex.id];
            const isAnswered = chosen !== undefined;
            const correct = chosen === ex.answerIndex;
            return (
              <div key={ex.id} className="rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] p-4 space-y-2.5">
                <p className="text-sm font-bold text-[#1C2421]">
                  {i + 1}. {ex.prompt}
                </p>
                <div className="space-y-1.5">
                  {ex.options.map((opt, idx) => {
                    let cls = 'bg-white border-[#E8E1D5] text-[#1C2421] hover:border-[#0F6B5E]/40';
                    if (isAnswered) {
                      if (idx === ex.answerIndex) cls = 'bg-[#E6F3F0] border-[#0F6B5E] text-[#0F6B5E] font-bold';
                      else if (idx === chosen) cls = 'bg-[#FEF3E6] border-[#D97724] text-[#9A4E11]';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleExercise(ex.id, idx)}
                        className={`w-full text-left rounded-xl border px-3 py-2 text-xs transition-colors cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <div className={`text-xs rounded-xl p-2.5 ${correct ? 'bg-[#E6F3F0] text-[#0F6B5E]' : 'bg-[#FEF3E6] text-[#9A4E11]'}`}>
                    <p className="font-bold">{correct ? 'Correct!' : 'Good try!'} <span className="font-normal text-[#1C2421]">{ex.explanation}</span></p>
                    {tamil && <p className="font-tamil text-[#4B5853] mt-0.5">{ex.explanationTa}</p>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Speaking Task + AI Prompts */}
      <section className="rounded-3xl bg-[#FEF3E6] border border-[#D97724]/25 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#9A4E11]">Speaking Task & AI Prompts</p>
          <p className="text-base font-extrabold text-[#1C2421]">{lesson.speakingTask}</p>
          {tamil && <p className="text-xs font-tamil text-[#9A4E11]">{lesson.speakingTaskTa}</p>}
          <ul className="text-xs text-[#4B5853] space-y-1 pt-1">
            {[...lesson.aiQuestions, ...lesson.followUpQuestions].map((q) => (
              <li key={q}>• {q}</li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={() =>
            onLaunchAI({
              topic: lesson.title,
              lessonId: lesson.id,
              lessonGoal: lesson.goal,
              grammarFocus: lesson.grammarFocus,
              level: lesson.level,
              role: lesson.recommendedRole,
            })
          }
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F6B5E] px-5 py-3 text-sm font-bold text-white hover:bg-[#0B5248] cursor-pointer shrink-0"
        >
          <Mic className="h-4 w-4" />
          Start Speaking with AI
        </button>
      </section>
    </div>
  );
};
