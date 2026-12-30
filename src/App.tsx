import React, { useCallback, useEffect, useState } from 'react';
import {
  AIPreset,
  AppState,
  Level,
  PageId,
  SavedChatSession,
  SpeechSettings,
  UserProfile,
  VocabItem,
} from './types';
import {
  addCustomWord,
  computeRealStreak,
  loadAppState,
  nextReviewEntry,
  recordActivity,
  resetAppState,
  saveAppState,
} from './utils/storage';
import { MobileBottomNav, Sidebar, TopBar } from './components/Navigation';
import { OnboardingModal } from './components/OnboardingModal';
import { HomePage } from './pages/HomePage';
import { LearningPathPage } from './pages/LearningPathPage';
import { LessonDetailPage } from './pages/LessonDetailPage';
import { AISpeakingPage } from './pages/AISpeakingPage';
import { GrammarPage } from './pages/GrammarPage';
import { VocabularyPage } from './pages/VocabularyPage';
import { CareerPage } from './pages/CareerPage';
import { PlannerPage } from './pages/PlannerPage';
import { SettingsPage } from './pages/SettingsPage';

function toggleId(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [selectedLesson, setSelectedLesson] = useState<{ id: string; level?: Level } | null>(null);
  const [selectedGrammarId, setSelectedGrammarId] = useState<string | undefined>(undefined);
  const [aiPreset, setAiPreset] = useState<AIPreset | null>(null);

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const realStreak = computeRealStreak(state.progress.activeDays);

  const navigate = useCallback((page: PageId, opts?: { lessonId?: string; grammarId?: string }) => {
    if (opts?.lessonId) {
      setSelectedLesson({ id: opts.lessonId });
      setCurrentPage('lesson-detail');
    } else {
      if (opts?.grammarId) setSelectedGrammarId(opts.grammarId);
      else if (page !== 'grammar') setSelectedGrammarId(undefined);
      setCurrentPage(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openLesson = useCallback((lessonId: string, level: Level) => {
    setSelectedLesson({ id: lessonId, level });
    setCurrentPage('lesson-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const launchAI = useCallback((preset: AIPreset) => {
    setAiPreset(preset);
    setCurrentPage('speak');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const clearAIPreset = useCallback(() => setAiPreset(null), []);

  const handleToggleTamil = () => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, tamilSupport: !prev.profile.tamilSupport },
    }));
  };

  const handleUpdateProfile = (profile: UserProfile) => {
    setState((prev) => ({ ...prev, profile }));
  };

  const handleUpdateSpeech = (speech: SpeechSettings) => {
    setState((prev) => ({ ...prev, speech }));
  };

  const handleToggleLessonComplete = (lessonId: string) => {
    setState((prev) => {
      const adding = !prev.progress.completedLessons.includes(lessonId);
      const next = {
        ...prev.progress,
        completedLessons: toggleId(prev.progress.completedLessons, lessonId),
      };
      return {
        ...prev,
        progress: adding ? recordActivity(next) : next,
      };
    });
  };

  const handleToggleGrammar = (grammarId: string) => {
    setState((prev) => {
      const adding = !prev.progress.completedGrammar.includes(grammarId);
      const next = {
        ...prev.progress,
        completedGrammar: toggleId(prev.progress.completedGrammar, grammarId),
      };
      return {
        ...prev,
        progress: adding ? recordActivity(next) : next,
      };
    });
  };

  const handleToggleSaveWord = (wordId: string) => {
    setState((prev) => {
      const adding = !prev.progress.savedWords.includes(wordId);
      const next = {
        ...prev.progress,
        savedWords: toggleId(prev.progress.savedWords, wordId),
      };
      return {
        ...prev,
        progress: adding ? recordActivity(next) : next,
      };
    });
  };

  const handleAddWordToBank = (item: Omit<VocabItem, 'id'>) => {
    setState((prev) => ({
      ...prev,
      progress: addCustomWord(prev.progress, item),
    }));
  };

  const handleReviewWord = (wordId: string, remembered: boolean) => {
    setState((prev) => ({
      ...prev,
      progress: recordActivity({
        ...prev.progress,
        savedWords: prev.progress.savedWords.includes(wordId)
          ? prev.progress.savedWords
          : [wordId, ...prev.progress.savedWords],
        wordReviewState: {
          ...prev.progress.wordReviewState,
          [wordId]: nextReviewEntry(prev.progress.wordReviewState[wordId], remembered),
        },
      }),
    }));
  };

  const handleToggleTask = (taskId: string) => {
    setState((prev) => {
      const adding = !prev.progress.completedTasks.includes(taskId);
      const next = {
        ...prev.progress,
        completedTasks: toggleId(prev.progress.completedTasks, taskId),
      };
      return {
        ...prev,
        progress: adding ? recordActivity(next) : next,
      };
    });
  };

  const handleSaveQuizScore = (quizId: string, score: number) => {
    setState((prev) => ({
      ...prev,
      progress: recordActivity({
        ...prev.progress,
        quizScores: { ...prev.progress.quizScores, [quizId]: score },
      }),
    }));
  };

  const handleSessionUpdate = (session: SavedChatSession, incrementedTurn: boolean) => {
    setState((prev) => {
      const existing = prev.progress.chatSessions.filter((s) => s.id !== session.id);
      const base = {
        ...prev.progress,
        chatSessions: [session, ...existing].slice(0, 20),
        aiSessionsCount: prev.progress.chatSessions.some((s) => s.id === session.id)
          ? prev.progress.aiSessionsCount
          : prev.progress.aiSessionsCount + 1,
        aiTurnsCount: incrementedTurn ? prev.progress.aiTurnsCount + 1 : prev.progress.aiTurnsCount,
      };
      return {
        ...prev,
        progress: incrementedTurn ? recordActivity(base) : base,
      };
    });
  };

  const handleUpdateMonthlyGoal = (goal: string) => {
    setState((prev) => ({
      ...prev,
      progress: { ...prev.progress, monthlyGoal: goal },
    }));
  };

  const handleResetDailyChecklist = () => {
    setState((prev) => ({
      ...prev,
      progress: {
        ...prev.progress,
        completedTasks: prev.progress.completedTasks.filter((id) => !id.startsWith('d-')),
      },
    }));
  };

  const handleResetAll = () => {
    setState(resetAppState());
    setCurrentPage('home');
    setSelectedLesson(null);
  };

  return (
    <div className="min-h-screen flex bg-[#FAF7F2] text-[#1C2421]">
      {!state.profile.onboarded && (
        <OnboardingModal initialProfile={state.profile} onComplete={handleUpdateProfile} />
      )}

      <Sidebar
        currentPage={currentPage}
        tamilSupport={state.profile.tamilSupport}
        streakDays={realStreak}
        onNavigate={(page) => navigate(page)}
        onToggleTamil={handleToggleTamil}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          currentPage={currentPage}
          tamilSupport={state.profile.tamilSupport}
          level={state.profile.level}
          streakDays={realStreak}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onToggleTamil={handleToggleTamil}
          onStartSpeaking={() => navigate('speak')}
        />

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-10">
          {currentPage === 'home' && (
            <HomePage
              state={state}
              onNavigate={navigate}
              onToggleTask={handleToggleTask}
              onLaunchAI={launchAI}
            />
          )}

          {currentPage === 'path' && (
            <LearningPathPage state={state} onOpenLesson={openLesson} />
          )}

          {currentPage === 'lesson-detail' && selectedLesson && (
            <LessonDetailPage
              state={state}
              lessonId={selectedLesson.id}
              levelHint={selectedLesson.level}
              onBack={() => navigate('path')}
              onToggleComplete={handleToggleLessonComplete}
              onAddWordToBank={handleAddWordToBank}
              onSaveQuizScore={handleSaveQuizScore}
              onLaunchAI={launchAI}
            />
          )}

          {currentPage === 'speak' && (
            <AISpeakingPage
              state={state}
              preset={aiPreset}
              onClearPreset={clearAIPreset}
              onSessionUpdate={handleSessionUpdate}
              onAddWordToBank={handleAddWordToBank}
            />
          )}

          {currentPage === 'grammar' && (
            <GrammarPage
              state={state}
              initialGrammarId={selectedGrammarId}
              onToggleGrammarComplete={handleToggleGrammar}
              onSaveQuizScore={handleSaveQuizScore}
            />
          )}

          {currentPage === 'vocabulary' && (
            <VocabularyPage
              state={state}
              onToggleSaveWord={handleToggleSaveWord}
              onReviewWord={handleReviewWord}
              onSaveQuizScore={handleSaveQuizScore}
            />
          )}

          {currentPage === 'career' && <CareerPage state={state} onLaunchAI={launchAI} />}

          {currentPage === 'planner' && (
            <PlannerPage
              state={state}
              onToggleTask={handleToggleTask}
              onUpdateMonthlyGoal={handleUpdateMonthlyGoal}
              onResetDailyChecklist={handleResetDailyChecklist}
              onNavigate={navigate}
            />
          )}

          {currentPage === 'settings' && (
            <SettingsPage
              state={state}
              onUpdateProfile={handleUpdateProfile}
              onUpdateSpeech={handleUpdateSpeech}
              onResetAll={handleResetAll}
            />
          )}
        </main>
      </div>

      <MobileBottomNav currentPage={currentPage} onNavigate={(page) => navigate(page)} />
    </div>
  );
}
