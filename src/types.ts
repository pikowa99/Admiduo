export type NavTab = 'learn' | 'practice' | 'exam' | 'guide' | 'shop' | 'profile';

export type QuestionType =
  | 'multiple_choice'
  | 'match_pairs'
  | 'fill_blank'
  | 'true_false'
  | 'order_steps';

export interface BaseQuestion {
  id: string;
  unitId: string;
  lessonId: string;
  type: QuestionType;
  prompt: string;
  explanation: string;
  legalRef?: string;
  source?: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple_choice';
  options: string[];
  correctIndex: number;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true_false';
  correct: boolean;
}

export interface MatchPair {
  left: string;
  right: string;
}

export interface MatchPairsQuestion extends BaseQuestion {
  type: 'match_pairs';
  pairs: MatchPair[];
}

export interface FillBlankQuestion extends BaseQuestion {
  type: 'fill_blank';
  before: string;
  after: string;
  options: string[];
  correctOption: string;
}

export interface OrderStepsQuestion extends BaseQuestion {
  type: 'order_steps';
  /** Items listed in the CORRECT order. UI will shuffle them for the learner. */
  steps: string[];
}

export type Question =
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | MatchPairsQuestion
  | FillBlankQuestion
  | OrderStepsQuestion;

export interface GuideTableRow {
  label: string;
  value: string;
  note?: string;
}

export interface GuideSection {
  title: string;
  summary: string;
  rows?: GuideTableRow[];
  bullets?: string[];
  tip?: string;
}

export interface Flashcard {
  id: string;
  unitId: string;
  front: string;
  back: string;
  legalRef?: string;
}

export type LessonIconName =
  | 'scale'
  | 'book'
  | 'stamp'
  | 'clock'
  | 'users'
  | 'archive'
  | 'briefcase'
  | 'shield'
  | 'award'
  | 'file'
  | 'building'
  | 'compass';

export interface LessonMeta {
  id: string;
  unitId: string;
  title: string;
  subtitle: string;
  questionIds: string[];
  xpReward: number;
  icon: LessonIconName;
}

export interface UnitColorScheme {
  primary: string;
  dark: string;
  soft: string;
  text: string;
  ring: string;
}

export interface Unit {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  color: UnitColorScheme;
  lessons: LessonMeta[];
  guideSections: GuideSection[];
}

export type LessonMode = 'lesson' | 'review' | 'endless_practice' | 'unit_jump';

export interface ActiveLessonSession {
  mode: LessonMode;
  lessonId?: string;
  unitId?: string;
  title: string;
  accentColor: string;
  accentDark: string;
  questions: Question[];
  xpReward: number;
}

export interface LessonCompletionRecord {
  completions: number;
  bestAccuracy: number;
  legendary: boolean;
  lastCompletedAt: string;
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  xp: number;
  lessons: number;
  perfectLessons: number;
  correctAnswers: number;
}

export interface ExamHistoryItem {
  id: string;
  date: string;
  totalQuestions: number;
  correctCount: number;
  percentage: number;
  passed: boolean;
  durationSec: number;
}

export type MascotFrame = 'emerald' | 'azure' | 'gold' | 'ruby';

export interface UserState {
  xp: number;
  gems: number;
  streak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  streakFreezes: number;
  doubleXpUntil: number | null;
  dailyGoalXp: 20 | 50 | 100;
  soundEnabled: boolean;
  mascotFrame: MascotFrame;
  unlockedFrames: MascotFrame[];
  lessonProgress: Record<string, LessonCompletionRecord>;
  mistakeIds: string[];
  dailyHistory: Record<string, DailyActivity>;
  claimedQuestsByDate: Record<string, string[]>;
  examHistory: ExamHistoryItem[];
  totalCorrectAnswers: number;
  totalLessonsCompleted: number;
  totalPerfectLessons: number;
}
