import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Flame,
  Mic,
  BookOpen,
  Briefcase,
  Languages,
  Sparkles,
  Play,
} from 'lucide-react';
import { AIPreset, AppState, LessonIndexItem, PageId } from '../types';
import { TASK_PLAN } from '../data/tasks';
import { MILESTONES } from '../data/learningPath';
import { loadLessonsIndex, loadLessonsMeta, loadVocabMeta, LessonsMeta, VocabMeta } from '../utils/dataLoader';
import { computeRealStreak } from '../utils/storage';

interface HomePageProps {
  state: AppState;
  onNavigate: (page: PageId, opts?: { lessonId?: string; grammarId?: string }) => void;
  onToggleTask: (taskId: string) => void;
  onLaunchAI: (preset: AIPreset) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ state, onNavigate, onToggleTask, onLaunchAI }) => {
  const { profile, progress } = state;
  const tamil = profile.tamilSupport;

  const [lessonsMeta, setLessonsMeta] = useState<LessonsMeta | null>(null);
  const [vocabMeta, setVocabMeta] = useState<VocabMeta | null>(null);
  const [recommended, setRecommended] = useState<LessonIndexItem[]>([]);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let mounted = true;
    Promise.all([loadLessonsMeta(), loadVocabMeta(), loadLessonsIndex()])
      .then(([lm, vm, idx]) => {
        if (!mounted) return;
        setLessonsMeta(lm);
        setVocabMeta(vm);
        const matches = idx.filter(
          (l) =>
            !progress.completedLessons.includes(l.id) &&
            l.level === profile.level &&
            (l.goal === profile.goal || l.learnerTypes.includes(profile.learnerType))
        );
        const fallback = idx.filter((l) => !progress.completedLessons.includes(l.id) && l.level === profile.level);
        setRecommended((matches.length >= 3 ? matches : fallback).slice(0, 4));
      })
      .catch(() => {
        if (mounted) setLoadError(true);
      });
    return () => {
      mounted = false;
    };
  }, [profile.level, profile.goal, profile.learnerType, progress.completedLessons]);

  const realStreak = computeRealStreak(progress.activeDays);
  const completedLessonsCount = progress.completedLessons.length;
  const totalLessons = lessonsMeta?.total ?? 0;

  const currentMilestone =
    [...MILESTONES].reverse().find((m) => completedLessonsCount >= m.requiredLessons) || MILESTONES[0];
  const nextMilestone = MILESTONES.find((m) => m.requiredLessons > completedLessonsCount);

  const dailyTasks = TASK_PLAN.filter((t) => t.period === 'daily');
  const dailyDone = dailyTasks.filter((t) => progress.completedTasks.includes(t.id)).length;

  const personaLabel =
    profile.learnerType === 'school'
      ? 'School Student'
      : profile.learnerType === 'college'
        ? 'College Student'
        : profile.learnerType === 'professor'
          ? 'Professor / Educator'
          : 'Working Professional';

  const recommendedRole =
    profile.goal === 'interview'
      ? 'interviewer'
      : profile.goal === 'teaching' || profile.learnerType === 'professor'
        ? 'professor'
        : profile.goal === 'workplace'
          ? 'manager'
          : profile.goal === 'college'
            ? 'classmate'
            : 'friendly tutor';

  const continueLesson = recommended[0];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#0F6B5E] text-white p-6 sm:p-8 shadow-sm">
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/8" />
        <div className="pointer-events-none absolute right-24 -bottom-16 h-44 w-44 rounded-full bg-[#D97724]/25" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white/95 mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              {personaLabel} • {profile.level} • {profile.dailyMinutes} min/day
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Vanakkam{profile.name.trim() ? `, ${profile.name.trim()}` : ''}! Ready to practice speaking today?
            </h2>
            {tamil && (
              <p className="mt-2 text-sm text-white/90 font-tamil leading-relaxed">
                தவறுகளுக்குப் பயப்பட வேண்டாம். இன்று {profile.dailyMinutes} நிமிடங்கள் பயிற்சி செய்தாலே போதும் — தெளிவான ஆங்கிலம் படிப்படியாக வளரும்!
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  onLaunchAI({
                    topic: continueLesson?.title || 'Introducing yourself and describing your goals',
                    lessonGoal: profile.goal,
                    grammarFocus: continueLesson?.grammarFocus,
                    level: profile.level,
                    role: recommendedRole,
                  })
                }
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-[#0F6B5E] hover:bg-[#FAF7F2] transition-colors cursor-pointer shadow-xs"
              >
                <Mic className="h-4 w-4" />
                Start speaking
              </button>
              <button
                type="button"
                onClick={() =>
                  continueLesson
                    ? onNavigate('lesson-detail', { lessonId: continueLesson.id })
                    : onNavigate('path')
                }
                className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/25 transition-colors cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Continue learning
              </button>
            </div>
          </div>

          {/* STRICTLY REAL Stats */}
          <div className="grid grid-cols-2 gap-3 sm:w-64 shrink-0">
            <div className="rounded-2xl bg-white/12 border border-white/15 p-3.5">
              <div className="flex items-center gap-1.5 text-white/80 text-xs font-medium">
                <Flame className="h-3.5 w-3.5 text-[#FDBA74]" />
                Real Streak
              </div>
              <p className="mt-1 text-2xl font-extrabold">{realStreak}d</p>
            </div>
            <div className="rounded-2xl bg-white/12 border border-white/15 p-3.5">
              <p className="text-white/80 text-xs font-medium">Lessons done</p>
              <p className="mt-1 text-2xl font-extrabold">
                {completedLessonsCount}
                {totalLessons > 0 && <span className="text-xs font-medium text-white/70">/{totalLessons}</span>}
              </p>
            </div>
            <div className="rounded-2xl bg-white/12 border border-white/15 p-3.5">
              <p className="text-white/80 text-xs font-medium">Saved words</p>
              <p className="mt-1 text-2xl font-extrabold">{progress.savedWords.length}</p>
            </div>
            <div className="rounded-2xl bg-white/12 border border-[#fff]/15 p-3.5">
              <p className="text-white/80 text-xs font-medium">AI turns</p>
              <p className="mt-1 text-2xl font-extrabold">{progress.aiTurnsCount}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Real Library Summary Bar */}
      {!loadError && (lessonsMeta || vocabMeta) && (
        <section className="grid gap-3 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigate('path')}
            className="text-left rounded-2xl bg-white border border-[#E8E1D5] p-4 hover:border-[#0F6B5E]/40 transition-colors cursor-pointer"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F6B5E]">Structured Lessons</p>
            <p className="text-2xl font-extrabold text-[#1C2421] mt-1">{lessonsMeta?.total.toLocaleString() ?? '…'}</p>
            <p className="text-xs text-[#6E7B76] mt-0.5">
              {lessonsMeta ? `${lessonsMeta.beginner} Beg · ${lessonsMeta.intermediate} Int · ${lessonsMeta.advanced} Adv (${lessonsMeta.skillsCount} skills)` : 'Loading catalog…'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('vocabulary')}
            className="text-left rounded-2xl bg-white border border-[#E8E1D5] p-4 hover:border-[#0F6B5E]/40 transition-colors cursor-pointer"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F6B5E]">Vocabulary Bank</p>
            <p className="text-2xl font-extrabold text-[#1C2421] mt-1">{vocabMeta?.total.toLocaleString() ?? '…'}</p>
            <p className="text-xs text-[#6E7B76] mt-0.5">
              {vocabMeta ? `${vocabMeta.categories.length} categories · flashcards & spaced review` : 'Loading words…'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('speak')}
            className="text-left rounded-2xl bg-white border border-[#E8E1D5] p-4 hover:border-[#0F6B5E]/40 transition-colors cursor-pointer"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-[#D97724]">AI Tutor Roles</p>
            <p className="text-2xl font-extrabold text-[#1C2421] mt-1">7 Roles</p>
            <p className="text-xs text-[#6E7B76] mt-0.5">
              Tutor · Professor · Classmate · Interviewer · Colleague · Manager · Client
            </p>
          </button>
        </section>
      )}

      {/* Milestone Strip */}
      <section className="rounded-3xl bg-white border border-[#E8E1D5] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F6B5E]">Real Learning Progress</p>
            <h3 className="text-lg font-extrabold text-[#1C2421] mt-0.5">{currentMilestone.label}</h3>
            {tamil && <p className="text-xs font-tamil text-[#6E7B76]">{currentMilestone.labelTa}</p>}
          </div>
          {nextMilestone && (
            <p className="text-xs font-bold text-[#D97724]">
              Next: {nextMilestone.label} ({nextMilestone.requiredLessons - completedLessonsCount} lessons left)
            </p>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {MILESTONES.map((m) => {
            const reached = completedLessonsCount >= m.requiredLessons;
            return (
              <div
                key={m.id}
                className={`rounded-xl px-3 py-2 border text-xs ${
                  reached
                    ? 'bg-[#E6F3F0] border-[#0F6B5E]/25 text-[#0F6B5E] font-semibold'
                    : 'bg-[#FAF7F2] border-[#E8E1D5] text-[#6E7B76]'
                }`}
              >
                <span className="block font-bold">{m.requiredLessons === 0 ? 'Start' : `${m.requiredLessons} lessons`}</span>
                <span className="line-clamp-2">{m.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Today's Tasks + Quick Links */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="lg:col-span-7 rounded-3xl bg-white border border-[#E8E1D5] p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-extrabold text-[#1C2421]">Today’s Practice Plan</h3>
              {tamil && (
                <p className="text-xs font-tamil text-[#6E7B76]">
                  இன்றைய பயிற்சிகள் ({dailyDone}/{dailyTasks.length})
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('planner')}
              className="text-xs font-bold text-[#0F6B5E] hover:underline cursor-pointer"
            >
              Open planner →
            </button>
          </div>
          <div className="space-y-2.5">
            {dailyTasks.map((task) => {
              const done = progress.completedTasks.includes(task.id);
              return (
                <div
                  key={task.id}
                  className={`flex items-start gap-3 rounded-2xl border p-3.5 ${
                    done ? 'bg-[#E6F3F0]/55 border-[#0F6B5E]/20' : 'bg-[#FAF7F2] border-[#E8E1D5]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onToggleTask(task.id)}
                    aria-label={done ? `Mark ${task.title} incomplete` : `Mark ${task.title} complete`}
                    className="mt-0.5 shrink-0 cursor-pointer text-[#0F6B5E]"
                  >
                    {done ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5 text-[#9AA5A0]" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className={`text-sm font-bold ${done ? 'line-through text-[#6E7B76]' : 'text-[#1C2421]'}`}>
                        {task.title}
                      </p>
                      <span className="text-[11px] font-semibold text-[#6E7B76] bg-white border border-[#E8E1D5] rounded-full px-2 py-0.5 shrink-0">
                        {task.durationLabel}
                      </span>
                    </div>
                    {tamil && <p className="text-xs font-tamil text-[#4B5853] mt-0.5">{task.titleTa}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(task.targetPage, { lessonId: task.targetLessonId })}
                    className="self-center text-xs font-bold text-[#0F6B5E] hover:underline shrink-0 cursor-pointer"
                  >
                    Go
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-5 grid grid-cols-2 gap-3 content-start">
          <button
            type="button"
            onClick={() => onNavigate('grammar')}
            className="rounded-3xl bg-white border border-[#E8E1D5] p-5 text-left hover:border-[#0F6B5E]/40 transition-colors cursor-pointer"
          >
            <BookOpen className="h-5 w-5 text-[#0F6B5E] mb-2.5" />
            <p className="font-extrabold text-sm text-[#1C2421]">Grammar Library</p>
            <p className="text-xs text-[#6E7B76] mt-0.5">All 12 tenses & rules</p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('vocabulary')}
            className="rounded-3xl bg-white border border-[#E8E1D5] p-5 text-left hover:border-[#0F6B5E]/40 transition-colors cursor-pointer"
          >
            <Languages className="h-5 w-5 text-[#0F6B5E] mb-2.5" />
            <p className="font-extrabold text-sm text-[#1C2421]">Flashcards</p>
            <p className="text-xs text-[#6E7B76] mt-0.5">Spaced revision</p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('career')}
            className="rounded-3xl bg-white border border-[#E8E1D5] p-5 text-left hover:border-[#0F6B5E]/40 transition-colors cursor-pointer col-span-2 flex items-center justify-between"
          >
            <div>
              <Briefcase className="h-5 w-5 text-[#D97724] mb-2" />
              <p className="font-extrabold text-sm text-[#1C2421]">Work, Teaching & Interview English</p>
              <p className="text-xs text-[#6E7B76] mt-0.5">Self-intro builder, professor phrases, role-play scenarios</p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#0F6B5E] shrink-0" />
          </button>
        </section>
      </div>

      {/* Recommended Lessons for Learner Profile */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-[#1C2421]">Recommended for {personaLabel}s</h3>
            {tamil && (
              <p className="text-xs font-tamil text-[#6E7B76]">உங்கள் நிலை மற்றும் இலக்கிற்குப் பொருத்தமான அடுத்த பாடங்கள்</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('path')}
            className="text-xs font-bold text-[#0F6B5E] hover:underline cursor-pointer"
          >
            Browse all {totalLessons > 0 ? totalLessons.toLocaleString() : ''} →
          </button>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {recommended.map((lesson) => (
            <button
              key={lesson.id}
              type="button"
              onClick={() => onNavigate('lesson-detail', { lessonId: lesson.id })}
              className="text-left rounded-3xl bg-white border border-[#E8E1D5] p-5 hover:border-[#0F6B5E]/50 hover:shadow-xs transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex rounded-full bg-[#E6F3F0] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#0F6B5E]">
                  {lesson.level} • {lesson.durationMinutes}m
                </span>
                <h4 className="mt-2.5 font-extrabold text-sm text-[#1C2421] group-hover:text-[#0F6B5E] transition-colors line-clamp-2">
                  {lesson.title}
                </h4>
                {tamil && <p className="mt-1 text-xs font-tamil text-[#6E7B76] line-clamp-1">{lesson.titleTa}</p>}
              </div>
              <p className="mt-3 text-xs font-semibold text-[#0F6B5E]">{lesson.context} →</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
