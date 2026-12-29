import { DailyActivity, UserState } from '../types';

const STORAGE_KEY = 'admigo_eka01_state_v1';

export function getTodayKey(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createDefaultUserState(): UserState {
  return {
    xp: 0,
    gems: 120,
    streak: 0,
    longestStreak: 0,
    lastActiveDate: null,
    streakFreezes: 1,
    doubleXpUntil: null,
    dailyGoalXp: 50,
    soundEnabled: true,
    mascotFrame: 'emerald',
    unlockedFrames: ['emerald'],
    lessonProgress: {},
    mistakeIds: [],
    dailyHistory: {},
    claimedQuestsByDate: {},
    examHistory: [],
    totalCorrectAnswers: 0,
    totalLessonsCompleted: 0,
    totalPerfectLessons: 0,
  };
}

export function loadUserState(): UserState {
  if (typeof window === 'undefined') return createDefaultUserState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultUserState();
    const parsed = JSON.parse(raw) as Partial<UserState>;
    const merged: UserState = {
      ...createDefaultUserState(),
      ...parsed,
      lessonProgress: parsed.lessonProgress ?? {},
      mistakeIds: Array.isArray(parsed.mistakeIds) ? parsed.mistakeIds : [],
      dailyHistory: parsed.dailyHistory ?? {},
      claimedQuestsByDate: parsed.claimedQuestsByDate ?? {},
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      unlockedFrames:
        Array.isArray(parsed.unlockedFrames) && parsed.unlockedFrames.length > 0
          ? parsed.unlockedFrames
          : ['emerald'],
    };

    const today = getTodayKey(0);
    const yesterday = getTodayKey(-1);
    if (
      merged.lastActiveDate &&
      merged.lastActiveDate !== today &&
      merged.lastActiveDate !== yesterday
    ) {
      const twoDaysAgo = getTodayKey(-2);
      if (merged.lastActiveDate === twoDaysAgo && merged.streakFreezes > 0 && merged.streak > 0) {
        merged.streakFreezes -= 1;
        merged.lastActiveDate = yesterday;
      } else {
        merged.streak = 0;
      }
    }

    return merged;
  } catch {
    return createDefaultUserState();
  }
}

export function saveUserState(state: UserState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function getTodayActivity(state: UserState): DailyActivity {
  const today = getTodayKey(0);
  return (
    state.dailyHistory[today] ?? {
      date: today,
      xp: 0,
      lessons: 0,
      perfectLessons: 0,
      correctAnswers: 0,
    }
  );
}

export function registerActivity(
  state: UserState,
  {
    xpDelta,
    lessonsDelta = 0,
    perfectLessonsDelta = 0,
    correctAnswersDelta = 0,
  }: {
    xpDelta: number;
    lessonsDelta?: number;
    perfectLessonsDelta?: number;
    correctAnswersDelta?: number;
  }
): { nextState: UserState; actualXpEarned: number; streakIncreased: boolean } {
  const today = getTodayKey(0);
  const yesterday = getTodayKey(-1);
  const hasDoubleXp = Boolean(state.doubleXpUntil && state.doubleXpUntil > Date.now());
  const actualXpEarned = hasDoubleXp ? xpDelta * 2 : xpDelta;

  const existing = state.dailyHistory[today] ?? {
    date: today,
    xp: 0,
    lessons: 0,
    perfectLessons: 0,
    correctAnswers: 0,
  };

  let streak = state.streak;
  let streakIncreased = false;
  if (xpDelta > 0) {
    if (state.lastActiveDate === today) {
      // Already active today
    } else if (state.lastActiveDate === yesterday || state.streak === 0) {
      streak = state.streak + 1;
      streakIncreased = true;
    } else {
      streak = 1;
      streakIncreased = true;
    }
  }

  const nextState: UserState = {
    ...state,
    xp: state.xp + actualXpEarned,
    streak,
    longestStreak: Math.max(state.longestStreak, streak),
    lastActiveDate: xpDelta > 0 ? today : state.lastActiveDate,
    totalLessonsCompleted: state.totalLessonsCompleted + lessonsDelta,
    totalPerfectLessons: state.totalPerfectLessons + perfectLessonsDelta,
    totalCorrectAnswers: state.totalCorrectAnswers + correctAnswersDelta,
    dailyHistory: {
      ...state.dailyHistory,
      [today]: {
        date: today,
        xp: existing.xp + actualXpEarned,
        lessons: existing.lessons + lessonsDelta,
        perfectLessons: existing.perfectLessons + perfectLessonsDelta,
        correctAnswers: existing.correctAnswers + correctAnswersDelta,
      },
    },
  };

  return { nextState, actualXpEarned, streakIncreased };
}

export function formatMsToMmSs(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
