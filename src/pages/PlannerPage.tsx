import React, { useState } from 'react';
import { CheckCircle2, Circle, Flame, Calendar, Printer, RotateCcw, ArrowRight } from 'lucide-react';
import { AppState, PageId } from '../types';
import { TASK_PLAN } from '../data/tasks';
import { computeRealStreak } from '../utils/storage';

interface PlannerPageProps {
  state: AppState;
  onToggleTask: (taskId: string) => void;
  onUpdateMonthlyGoal: (goal: string) => void;
  onResetDailyChecklist: () => void;
  onNavigate: (page: PageId, opts?: { lessonId?: string }) => void;
}

export const PlannerPage: React.FC<PlannerPageProps> = ({
  state,
  onToggleTask,
  onUpdateMonthlyGoal,
  onResetDailyChecklist,
  onNavigate,
}) => {
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [goalDraft, setGoalDraft] = useState(state.progress.monthlyGoal);
  const [goalSaved, setGoalSaved] = useState(false);

  const tamil = state.profile.tamilSupport;
  const realStreak = computeRealStreak(state.progress.activeDays);
  const tasks = TASK_PLAN.filter((t) => t.period === period);
  const doneCount = tasks.filter((t) => state.progress.completedTasks.includes(t.id)).length;
  const pct = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;

  const saveGoal = () => {
    onUpdateMonthlyGoal(goalDraft.trim() || state.progress.monthlyGoal);
    setGoalSaved(true);
    window.setTimeout(() => setGoalSaved(false), 1600);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <section className="rounded-3xl bg-white border border-[#E8E1D5] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-[#FEF3E6] text-[#D97724] flex items-center justify-center shrink-0">
            <Flame className={`h-7 w-7 ${realStreak > 0 ? 'text-[#D97724]' : 'text-[#B7B0A4]'}`} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#9A4E11]">Real Active Streak</p>
            <h2 className="text-2xl font-extrabold text-[#1C2421]">
              {realStreak > 0 ? `${realStreak} consecutive day${realStreak === 1 ? '' : 's'}` : '0 days — start today!'}
            </h2>
            <p className="text-xs text-[#6E7B76]">
              Counted strictly from actual days you completed a lesson, task, quiz, word review, or AI reply ({state.progress.activeDays.length} total active day{state.progress.activeDays.length === 1 ? '' : 's'}).
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onResetDailyChecklist}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E1D5] bg-[#FAF7F2] px-4 py-2 text-xs font-bold text-[#4B5853] cursor-pointer self-start md:self-center"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset daily ticks
        </button>
      </section>

      {/* Period Tabs */}
      <div className="grid grid-cols-3 gap-2.5">
        {(
          [
            { id: 'daily', label: 'Daily Plan', ta: 'தினசரி' },
            { id: 'weekly', label: 'Weekly Plan', ta: 'வாராந்திர' },
            { id: 'monthly', label: 'Monthly Plan', ta: 'மாதாந்திர' },
          ] as const
        ).map((tab) => {
          const active = period === tab.id;
          const tList = TASK_PLAN.filter((t) => t.period === tab.id);
          const tDone = tList.filter((t) => state.progress.completedTasks.includes(t.id)).length;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setPeriod(tab.id)}
              className={`rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                active ? 'bg-[#0F6B5E] border-[#0F6B5E] text-white' : 'bg-white border-[#E8E1D5] text-[#1C2421]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-extrabold text-xs sm:text-sm">{tab.label}</span>
                <span className={`text-xs font-bold ${active ? 'text-white/90' : 'text-[#0F6B5E]'}`}>
                  {tDone}/{tList.length}
                </span>
              </div>
              {tamil && <p className={`text-[11px] font-tamil mt-0.5 ${active ? 'text-white/80' : 'text-[#6E7B76]'}`}>{tab.ta}</p>}
            </button>
          );
        })}
      </div>

      {/* Checklist */}
      <section className="rounded-3xl bg-white border border-[#E8E1D5] p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold capitalize text-[#1C2421]">{period} Checklist</h3>
            <p className="text-xs text-[#6E7B76]">{doneCount} of {tasks.length} completed ({pct}%)</p>
          </div>
          <div className="w-28 sm:w-44 h-2.5 rounded-full bg-[#F3EDE2] overflow-hidden">
            <div className="h-full bg-[#0F6B5E] transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="space-y-2.5">
          {tasks.map((task) => {
            const done = state.progress.completedTasks.includes(task.id);
            return (
              <div
                key={task.id}
                className={`flex items-start gap-3 rounded-2xl border p-4 ${
                  done ? 'bg-[#E6F3F0]/55 border-[#0F6B5E]/25' : 'bg-[#FAF7F2] border-[#E8E1D5]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onToggleTask(task.id)}
                  aria-label={done ? `Mark ${task.title} incomplete` : `Mark ${task.title} complete`}
                  className="mt-0.5 shrink-0 text-[#0F6B5E] cursor-pointer"
                >
                  {done ? <CheckCircle2 className="h-6 w-6" /> : <Circle className="h-6 w-6 text-[#B7B0A4]" />}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className={`text-sm font-extrabold ${done ? 'line-through text-[#6E7B76]' : 'text-[#1C2421]'}`}>
                      {task.title}
                    </p>
                    <span className="rounded-full bg-white border border-[#E8E1D5] px-2.5 py-0.5 text-[11px] font-semibold text-[#6E7B76]">
                      {task.durationLabel}
                    </span>
                  </div>
                  {tamil && <p className="text-xs font-tamil text-[#0F6B5E] mt-0.5">{task.titleTa}</p>}
                  <p className="text-xs text-[#4B5853] mt-1">{task.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(task.targetPage, { lessonId: task.targetLessonId })}
                  className="self-center inline-flex items-center gap-1 rounded-full bg-white border border-[#E8E1D5] px-3 py-1.5 text-xs font-bold text-[#0F6B5E] shrink-0 cursor-pointer"
                >
                  Go
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Real Progress Summary & Goal */}
      <section className="rounded-3xl bg-white border border-[#E8E1D5] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Calendar className="h-5 w-5 text-[#0F6B5E]" />
            <div>
              <h3 className="text-lg font-extrabold text-[#1C2421]">Real Progress Report</h3>
              <p className="text-xs text-[#6E7B76]">Computed live from your saved browser activity.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-1.5 rounded-full border border-[#E8E1D5] bg-[#FAF7F2] px-4 py-2 text-xs font-bold cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save PDF
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: 'Lessons done', val: state.progress.completedLessons.length },
            { label: 'Grammar done', val: state.progress.completedGrammar.length },
            { label: 'Saved words', val: state.progress.savedWords.length },
            { label: 'Reviewed cards', val: Object.keys(state.progress.wordReviewState).length },
            { label: 'AI turns', val: state.progress.aiTurnsCount },
            { label: 'Tasks ticked', val: state.progress.completedTasks.length },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] p-3.5 text-center">
              <p className="text-xl font-extrabold text-[#0F6B5E]">{stat.val}</p>
              <p className="text-[11px] font-semibold text-[#6E7B76] mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-[#FEF3E6]/70 border border-[#D97724]/25 p-4 space-y-2">
          <label htmlFor="monthly-goal" className="block text-xs font-bold uppercase tracking-wider text-[#9A4E11]">
            My Monthly Learning Goal
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id="monthly-goal"
              type="text"
              value={goalDraft}
              onChange={(e) => setGoalDraft(e.target.value)}
              className="flex-1 rounded-xl border border-[#E8E1D5] bg-white px-3.5 py-2.5 text-sm text-[#1C2421]"
            />
            <button
              type="button"
              onClick={saveGoal}
              className="no-print rounded-xl bg-[#D97724] px-5 py-2.5 text-xs font-bold text-white cursor-pointer shrink-0"
            >
              {goalSaved ? 'Saved ✓' : 'Update goal'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
