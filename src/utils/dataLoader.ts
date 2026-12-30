import { LessonDetail, LessonIndexItem, Level, VocabItem } from '../types';

export interface LessonsMeta {
  total: number;
  beginner: number;
  intermediate: number;
  advanced: number;
  contexts: { id: string; name: string; nameTa: string; count: number }[];
  skillsCount: number;
}

export interface VocabMeta {
  total: number;
  categories: { name: string; count: number }[];
  byLevel: { beginner: number; intermediate: number; advanced: number };
}

let lessonsMetaCache: LessonsMeta | null = null;
let lessonsIndexCache: LessonIndexItem[] | null = null;
const lessonsLevelCache: Partial<Record<Level, LessonDetail[]>> = {};

let vocabMetaCache: VocabMeta | null = null;
let vocabCache: VocabItem[] | null = null;

async function fetchJSON<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to load ${url} (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export async function loadLessonsMeta(): Promise<LessonsMeta> {
  if (lessonsMetaCache) return lessonsMetaCache;
  lessonsMetaCache = await fetchJSON<LessonsMeta>('/data/lessons-meta.json');
  return lessonsMetaCache;
}

export async function loadLessonsIndex(): Promise<LessonIndexItem[]> {
  if (lessonsIndexCache) return lessonsIndexCache;
  lessonsIndexCache = await fetchJSON<LessonIndexItem[]>('/data/lessons-index.json');
  return lessonsIndexCache;
}

export async function loadLessonDetail(lessonId: string, levelHint?: Level): Promise<LessonDetail | null> {
  const level: Level =
    levelHint ||
    (lessonId.startsWith('int-') ? 'intermediate' : lessonId.startsWith('adv-') ? 'advanced' : 'beginner');

  if (!lessonsLevelCache[level]) {
    lessonsLevelCache[level] = await fetchJSON<LessonDetail[]>(`/data/lessons-${level}.json`);
  }
  return lessonsLevelCache[level]!.find((l) => l.id === lessonId) || null;
}

export async function loadVocabMeta(): Promise<VocabMeta> {
  if (vocabMetaCache) return vocabMetaCache;
  vocabMetaCache = await fetchJSON<VocabMeta>('/data/vocabulary-meta.json');
  return vocabMetaCache;
}

export async function loadVocabulary(): Promise<VocabItem[]> {
  if (vocabCache) return vocabCache;
  vocabCache = await fetchJSON<VocabItem[]>('/data/vocabulary.json');
  return vocabCache;
}
