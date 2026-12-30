import { AppState, SpacedReviewEntry, VocabItem } from '../types';

const STORAGE_KEY = 'speakstep_english_state_v2';
const LEGACY_KEY = 'speakstep_english_state_v1';

export function todayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDaysISO(baseISO: string, days: number): string {
  const [y, m, d] = baseISO.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

/** Compute REAL consecutive streak strictly from recorded activeDays. Returns 0 if none. */
export function computeRealStreak(activeDays: string[]): number {
  if (!Array.isArray(activeDays) || activeDays.length === 0) return 0;
  const set = new Set(activeDays);
  const today = todayISO();
  const yesterday = addDaysISO(today, -1);

  let cursor = set.has(today) ? today : set.has(yesterday) ? yesterday : '';
  if (!cursor) return 0;

  let streak = 0;
  while (set.has(cursor)) {
    streak += 1;
    cursor = addDaysISO(cursor, -1);
  }
  return streak;
}

export function nextReviewEntry(prev: SpacedReviewEntry | undefined, remembered: boolean): SpacedReviewEntry {
  const today = todayISO();
  const currentBox = prev?.box ?? 1;
  const reviews = (prev?.reviews ?? 0) + 1;
  const lapses = (prev?.lapses ?? 0) + (remembered ? 0 : 1);

  // Leitner spaced intervals (days): box1=1, box2=3, box3=7, box4=14, box5=30
  const intervals = [1, 3, 7, 14, 30];
  const nextBox = remembered ? Math.min(5, currentBox + 1) : 1;
  const intervalDays = remembered ? intervals[nextBox - 1] : 1;

  return {
    box: nextBox,
    reviews,
    lapses,
    lastReviewed: today,
    nextReview: addDaysISO(today, intervalDays),
  };
}

export function createDefaultState(): AppState {
  return {
    profile: {
      name: '',
      learnerType: 'college',
      level: 'beginner',
      goal: 'college',
      dailyMinutes: 15,
      tamilSupport: true,
      onboarded: false,
    },
    speech: {
      rate: 0.92,
      voiceName: '',
      autoSpeak: true,
    },
    progress: {
      completedUnits: [],
      completedLessons: [],
      completedGrammar: [],
      savedWords: [],
      customWordBank: [],
      wordReviewState: {},
      completedTasks: [],
      lastDailyResetDate: todayISO(),
      lastActiveDate: '',
      activeDays: [],
      aiSessionsCount: 0,
      aiTurnsCount: 0,
      quizScores: {},
      monthlyGoal: 'Complete 4 lessons and speak for 2 minutes confidently',
      monthlyGoalTa: '4 பாடங்களை முடித்து 2 நிமிடங்கள் தன்னம்பிக்கையுடன் பேசுவது',
      chatSessions: [],
    },
  };
}

function migrateGoal(oldGoal: string | undefined): AppState['profile']['goal'] {
  if (oldGoal === 'academic_confidence') return 'college';
  if (oldGoal === 'job_interviews') return 'interview';
  if (oldGoal === 'workplace_communication') return 'workplace';
  if (oldGoal === 'college' || oldGoal === 'teaching' || oldGoal === 'workplace' || oldGoal === 'interview') {
    return oldGoal;
  }
  return 'daily_conversation';
}

export function loadAppState(): AppState {
  const base = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppState>;
      const mergedProgress = {
        ...base.progress,
        ...(parsed.progress || {}),
        customWordBank: Array.isArray(parsed.progress?.customWordBank) ? parsed.progress!.customWordBank : [],
        wordReviewState: parsed.progress?.wordReviewState || {},
        chatSessions: Array.isArray(parsed.progress?.chatSessions) ? parsed.progress!.chatSessions.slice(0, 20) : [],
        activeDays: Array.isArray(parsed.progress?.activeDays) ? parsed.progress!.activeDays : [],
      };
      return {
        profile: {
          ...base.profile,
          ...(parsed.profile || {}),
          goal: migrateGoal(parsed.profile?.goal),
        },
        speech: { ...base.speech, ...(parsed.speech || {}) },
        progress: mergedProgress,
      };
    }

    // One-time gentle migration from v1
    const legacyRaw = localStorage.getItem(LEGACY_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw);
      const lp = legacy?.progress || {};
      const migrated: AppState = {
        profile: {
          ...base.profile,
          ...(legacy?.profile || {}),
          goal: migrateGoal(legacy?.profile?.goal),
        },
        speech: { ...base.speech, ...(legacy?.speech || {}) },
        progress: {
          ...base.progress,
          completedUnits: Array.isArray(lp.completedUnits) ? lp.completedUnits : [],
          completedLessons: Array.isArray(lp.completedTopics) ? lp.completedTopics : [],
          completedGrammar: Array.isArray(lp.completedGrammar) ? lp.completedGrammar : [],
          savedWords: Array.isArray(lp.savedWords) ? lp.savedWords : [],
          completedTasks: Array.isArray(lp.completedTasks) ? lp.completedTasks : [],
          quizScores: lp.quizScores || {},
          monthlyGoal: lp.monthlyGoal || base.progress.monthlyGoal,
          aiSessionsCount: typeof lp.aiSessionsCount === 'number' ? lp.aiSessionsCount : 0,
        },
      };
      saveAppState(migrated);
      return migrated;
    }
  } catch {
    // Ignore storage read errors gracefully
  }
  return base;
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function resetAppState(): AppState {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(LEGACY_KEY);
  } catch {
    // ignore
  }
  return createDefaultState();
}

/** Records today as an active day strictly when a learner completes a genuine learning action. */
export function recordActivity(progress: AppState['progress']): AppState['progress'] {
  const today = todayISO();
  const activeDays = progress.activeDays.includes(today)
    ? progress.activeDays
    : [...progress.activeDays, today].slice(-120);
  return {
    ...progress,
    lastActiveDate: today,
    activeDays,
  };
}

export function addCustomWord(
  progress: AppState['progress'],
  item: Omit<VocabItem, 'id'> & { id?: string }
): AppState['progress'] {
  const norm = item.word.trim().toLowerCase();
  const exists = progress.customWordBank.some((w) => w.word.trim().toLowerCase() === norm);
  if (exists) return progress;
  const id = item.id || `ai:${norm.replace(/[^a-z0-9]+/g, '-')}`;
  const full: VocabItem = {
    ...item,
    id,
    source: item.source || 'ai',
  };
  return recordActivity({
    ...progress,
    customWordBank: [full, ...progress.customWordBank].slice(0, 300),
    savedWords: progress.savedWords.includes(id) ? progress.savedWords : [id, ...progress.savedWords],
  });
}
