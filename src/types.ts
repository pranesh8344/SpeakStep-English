export type LearnerType = 'school' | 'college' | 'professor' | 'professional';
export type Level = 'beginner' | 'intermediate' | 'advanced';
export type AIRole =
  | 'friendly tutor'
  | 'professor'
  | 'classmate'
  | 'interviewer'
  | 'colleague'
  | 'manager'
  | 'client';

export type PageId =
  | 'home'
  | 'path'
  | 'lesson-detail'
  | 'speak'
  | 'grammar'
  | 'vocabulary'
  | 'planner'
  | 'career'
  | 'settings';

export type LearningGoal =
  | 'daily_conversation'
  | 'college'
  | 'teaching'
  | 'workplace'
  | 'interview';

export interface UserProfile {
  name: string;
  learnerType: LearnerType;
  level: Level;
  goal: LearningGoal;
  dailyMinutes: 10 | 15 | 20 | 30;
  tamilSupport: boolean;
  onboarded: boolean;
}

export interface SpeechSettings {
  rate: number; // 0.65 to 1.25
  voiceName: string;
  autoSpeak: boolean;
}

export interface TaskItem {
  id: string;
  period: 'daily' | 'weekly' | 'monthly';
  title: string;
  titleTa: string;
  description: string;
  descriptionTa: string;
  durationLabel: string;
  targetPage: PageId;
  targetLessonId?: string;
}

export interface LessonDialogueLine {
  speaker: string;
  role: string;
  line: string;
  lineTa?: string;
}

export interface LessonVocabItem {
  word: string;
  pronunciation: string;
  tamil: string;
  partOfSpeech: string;
  example: string;
}

export interface LessonExercise {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  explanationTa: string;
}

export interface LessonIndexItem {
  id: string;
  number: number;
  title: string;
  titleTa: string;
  level: Level;
  context: string;
  contextTa: string;
  skill: string;
  skillTa: string;
  goal: LearningGoal;
  learnerTypes: LearnerType[];
  durationMinutes: number;
  grammarFocus: string;
  summary: string;
}

export interface LessonDetail extends LessonIndexItem {
  objective: string;
  objectiveTa: string;
  readingPassage: string;
  readingPassageTa?: string;
  dialogue: LessonDialogueLine[];
  vocabulary: LessonVocabItem[];
  grammarExplanation: string;
  grammarExplanationTa: string;
  grammarPattern: string;
  starters: string[];
  usefulPhrases: { en: string; ta: string }[];
  exercises: LessonExercise[];
  speakingTask: string;
  speakingTaskTa: string;
  aiQuestions: string[];
  followUpQuestions: string[];
  recommendedRole: AIRole;
}

export interface GrammarExampleGroup {
  tense?: string;
  positive: string;
  positiveTa: string;
  negative: string;
  negativeTa: string;
  question: string;
  questionTa: string;
}

export interface GrammarQuestion {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  explanationTa: string;
}

export interface GrammarLesson {
  id: string;
  level: Level;
  category: string;
  title: string;
  titleTa: string;
  summary: string;
  summaryTa: string;
  pattern: string;
  explanation: string;
  explanationTa: string;
  examples: { en: string; ta: string }[];
  tenseForms?: GrammarExampleGroup[];
  commonMistakes?: { wrong: string; right: string; note: string; noteTa: string }[];
  quiz: GrammarQuestion[];
}

export interface CommonMistake {
  id: string;
  category: string;
  wrong: string;
  right: string;
  whyEn: string;
  whyTa: string;
}

export type VocabCategory =
  | 'Everyday English'
  | 'College & Research'
  | 'Teaching & Academic'
  | 'Technology & Online Learning'
  | 'Interviews & Career'
  | 'Meetings, Teamwork & Emails'
  | 'Business, Leadership & Clients'
  | 'Feelings, Travel & Social';

export interface VocabItem {
  id: string;
  word: string;
  partOfSpeech: string;
  pronunciation: string;
  tamil: string;
  meaningEn: string;
  example: string;
  exampleTa?: string;
  relatedPhrases?: string[];
  category: VocabCategory;
  level: Level;
  source?: 'library' | 'ai';
}

export interface SpacedReviewEntry {
  box: number; // 1..5 Leitner box
  reviews: number;
  lapses: number;
  lastReviewed: string; // YYYY-MM-DD
  nextReview: string; // YYYY-MM-DD
}

export interface LearningPathUnit {
  id: string;
  level: Level;
  order: number;
  title: string;
  titleTa: string;
  description: string;
  descriptionTa: string;
  estimatedMinutes: number;
  targetPage: PageId;
  targetLessonId?: string;
  targetGrammarId?: string;
  recommendedFor?: LearnerType[];
}

export interface Milestone {
  id: string;
  label: string;
  labelTa: string;
  requiredLessons: number;
}

export interface GrammarErrorItem {
  original: string;
  correction: string;
  explanation: string;
  explanationTa: string;
}

export interface SuggestedVocabItem {
  word: string;
  tamil: string;
  example: string;
  partOfSpeech?: string;
  pronunciation?: string;
}

export interface PhraseToAvoidItem {
  phrase: string;
  betterAlternative: string;
  explanation: string;
  explanationTa: string;
}

export interface InterviewScore {
  clarity: number;
  structure: number;
  confidence: number;
  relevance: number;
  note: string;
}

export interface ChatFeedback {
  correctedSentence: string;
  grammarErrors: GrammarErrorItem[];
  suggestedVocabulary: SuggestedVocabItem[];
  phrasesToAvoid: PhraseToAvoidItem[];
  strength: string;
  tamilSummary: string;
  interviewScores?: InterviewScore;
}

export interface ChatTurn {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  timestamp: number;
  feedback?: ChatFeedback;
  followUpQuestion?: string;
  tamilHint?: string;
  starters?: string[];
  mode?: 'live' | 'local-practice';
}

export interface SavedChatSession {
  id: string;
  topic: string;
  level: Level;
  role: AIRole;
  lessonGoal?: LearningGoal;
  grammarFocus?: string;
  updatedAt: number;
  turns: ChatTurn[];
}

export interface AIStatus {
  configured: boolean;
  mode: 'live' | 'local-practice';
  provider: string;
  model: string;
}

export interface AIPreset {
  topic?: string;
  lessonId?: string;
  lessonGoal?: LearningGoal;
  grammarFocus?: string;
  level?: Level;
  role?: AIRole;
}

export interface ProgressState {
  completedUnits: string[];
  completedLessons: string[];
  completedGrammar: string[];
  savedWords: string[]; // IDs of library words OR custom ai:* words
  customWordBank: VocabItem[]; // AI-suggested & lesson words added by learner
  wordReviewState: Record<string, SpacedReviewEntry>;
  completedTasks: string[];
  lastDailyResetDate: string; // YYYY-MM-DD
  lastActiveDate: string; // YYYY-MM-DD or '' when no activity yet
  activeDays: string[]; // Actual days learner completed an action
  aiSessionsCount: number;
  aiTurnsCount: number;
  quizScores: Record<string, number>;
  monthlyGoal: string;
  monthlyGoalTa: string;
  chatSessions: SavedChatSession[];
}

export interface AppState {
  profile: UserProfile;
  speech: SpeechSettings;
  progress: ProgressState;
}
