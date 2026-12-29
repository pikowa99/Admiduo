import { useState } from 'react';
import {
  Award,
  Check,
  Flame,
  Gem,
  ShieldCheck,
  Trash2,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { ACHIEVEMENTS, ALL_LESSONS } from '../data/eka01Data';
import { MascotFrame, UserState } from '../types';
import { formatMsToMmSs, getTodayKey } from '../utils/storage';
import { FRAME_STYLES, MascotImage } from './MascotImage';
import { PWAInstallButton } from './PWAInstallButton';

interface ShopViewProps {
  state: UserState;
  onBuyFreeze: () => void;
  onBuyDoubleXp: () => void;
  onSelectOrBuyFrame: (frame: MascotFrame) => void;
}

export function ShopView({
  state,
  onBuyFreeze,
  onBuyDoubleXp,
  onSelectOrBuyFrame,
}: ShopViewProps) {
  const hasDoubleXp = Boolean(state.doubleXpUntil && state.doubleXpUntil > Date.now());

  return (
    <div className="w-full max-w-[720px] mx-auto px-4 py-6 pb-28 lg:pb-16 flex flex-col gap-7">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1F2937]">
            Sklep
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Wydawaj klejnoty zdobyte za lekcje i zadania dzienne.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border-2 border-[#E5E7EB] bg-white font-display font-extrabold text-lg text-[#1899D6] tabular-nums shrink-0">
          <Gem className="w-5 h-5 text-[#1CB0F6]" fill="#DDF4FF" />
          {state.gems}
        </div>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="font-display text-lg font-bold text-[#1F2937]">Wzmocnienia</h2>

        {/* Streak Freeze */}
        <div className="rounded-2xl border-2 border-[#E5E7EB] bg-white p-4 sm:p-5 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#EAF8FF] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-7 h-7 text-[#1CB0F6]" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-base font-extrabold text-[#1F2937]">
              Zamrożenie serii
            </h3>
            <p className="text-xs sm:text-sm text-[#6B7280] leading-snug mt-0.5">
              Chroni serię dni, jeśli pominiesz jeden dzień nauki. Posiadasz: {state.streakFreezes}/2.
            </p>
          </div>
          <button
            type="button"
            disabled={state.streakFreezes >= 2 || state.gems < 50}
            onClick={onBuyFreeze}
            className={`btn-tactile px-4 py-2.5 rounded-2xl border-b-4 font-display font-bold text-sm tabular-nums whitespace-nowrap shrink-0 ${
              state.streakFreezes >= 2 || state.gems < 50
                ? 'bg-[#E5E7EB] border-[#D1D5DB] text-[#9CA3AF]'
                : 'bg-[#1CB0F6] border-[#1899D6] text-white'
            }`}
          >
            {state.streakFreezes >= 2 ? 'Maks. (2/2)' : '50 klej.'}
          </button>
        </div>

        {/* Double XP Boost */}
        <div className="rounded-2xl border-2 border-[#E5E7EB] bg-white p-4 sm:p-5 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#FFF7E0] flex items-center justify-center shrink-0">
            <Zap className="w-7 h-7 text-[#F59E0B]" fill="#FFC800" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-base font-extrabold text-[#1F2937]">
              Podwójne XP (15 min)
            </h3>
            <p className="text-xs sm:text-sm text-[#6B7280] leading-snug mt-0.5">
              {hasDoubleXp && state.doubleXpUntil
                ? `Aktywne! Pozostało ${formatMsToMmSs(state.doubleXpUntil - Date.now())}`
                : 'Każda ukończona lekcja daje 2× więcej punktów XP przez 15 minut.'}
            </p>
          </div>
          <button
            type="button"
            disabled={state.gems < 40}
            onClick={onBuyDoubleXp}
            className={`btn-tactile px-4 py-2.5 rounded-2xl border-b-4 font-display font-bold text-sm tabular-nums whitespace-nowrap shrink-0 ${
              state.gems < 40
                ? 'bg-[#E5E7EB] border-[#D1D5DB] text-[#9CA3AF]'
                : 'bg-[#FFC800] border-[#D99B00] text-[#5B3A00]'
            }`}
          >
            {hasDoubleXp ? 'Przedłuż (40)' : '40 klej.'}
          </button>
        </div>
      </section>

      {/* Mascot Profile Frames */}
      <section className="flex flex-col gap-3">
        <h2 className="font-display text-lg font-bold text-[#1F2937]">Ramki maskotki</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {(Object.keys(FRAME_STYLES) as MascotFrame[]).map((frameKey) => {
            const info = FRAME_STYLES[frameKey];
            const owned = state.unlockedFrames.includes(frameKey);
            const active = state.mascotFrame === frameKey;
            return (
              <div
                key={frameKey}
                className="rounded-2xl border-2 border-[#E5E7EB] bg-white p-3 flex flex-col items-center gap-2.5"
              >
                <MascotImage
                  mood="happy"
                  framed
                  frame={frameKey}
                  className="w-20 h-20"
                />
                <span className="text-xs font-bold text-[#1F2937]">{info.label}</span>
                <button
                  type="button"
                  disabled={!owned && state.gems < info.price}
                  onClick={() => onSelectOrBuyFrame(frameKey)}
                  className={`btn-tactile w-full py-1.5 rounded-xl border-b-[3px] text-xs font-bold tabular-nums ${
                    active
                      ? 'bg-[#EEFAD9] border-[#58CC02] text-[#3B7D00]'
                      : owned
                      ? 'bg-[#F3F4F6] border-[#D1D5DB] text-[#374151]'
                      : state.gems >= info.price
                      ? 'bg-[#1CB0F6] border-[#1899D6] text-white'
                      : 'bg-[#E5E7EB] border-[#D1D5DB] text-[#9CA3AF]'
                  }`}
                >
                  {active ? 'Aktywna' : owned ? 'Wybierz' : `${info.price} klej.`}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

interface ProfileViewProps {
  state: UserState;
  onToggleSound: () => void;
  onChangeDailyGoal: (goal: 20 | 50 | 100) => void;
  onResetProgress: () => void;
}

const WEEKDAY_SHORT = ['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb'];

export function ProfileView({
  state,
  onToggleSound,
  onChangeDailyGoal,
  onResetProgress,
}: ProfileViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const completedLessons = Object.values(state.lessonProgress).filter(
    (r) => r.completions > 0
  ).length;
  const coursePct = Math.round((completedLessons / Math.max(1, ALL_LESSONS.length)) * 100);

  // Last 7 days XP bars
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const offset = i - 6;
    const key = getTodayKey(offset);
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return {
      key,
      label: WEEKDAY_SHORT[d.getDay()],
      xp: state.dailyHistory[key]?.xp ?? 0,
      isToday: offset === 0,
    };
  });
  const maxXp = Math.max(state.dailyGoalXp, ...last7.map((d) => d.xp), 20);

  return (
    <div className="w-full max-w-[740px] mx-auto px-4 py-6 pb-28 lg:pb-16 flex flex-col gap-6">
      {/* Header Card */}
      <section className="rounded-3xl border-2 border-[#E5E7EB] bg-white p-6 flex flex-col sm:flex-row items-center gap-5">
        <MascotImage
          mood={coursePct >= 50 ? 'exam' : 'happy'}
          framed
          frame={state.mascotFrame}
          className="w-28 h-28 shrink-0"
        />
        <div className="text-center sm:text-left flex-1 min-w-0">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1F2937]">
            Kandydat EKA.01
          </h1>
          <p className="text-sm text-[#6B7280] mt-1 tabular-nums">
            Postęp kursu: {completedLessons}/{ALL_LESSONS.length} lekcji ({coursePct}%)
          </p>
          <div className="h-3 w-full max-w-xs bg-[#E5E7EB] rounded-full overflow-hidden mt-3 mx-auto sm:mx-0">
            <div
              className="h-full bg-[#58CC02] rounded-full transition-all duration-300"
              style={{ width: `${coursePct}%` }}
            />
          </div>
          <div className="mt-4 flex justify-center sm:justify-start">
            <PWAInstallButton compact />
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-2xl border-2 border-[#E5E7EB] bg-white p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#6B7280]">
            <Flame className="w-4 h-4 text-[#FF9600]" />
            Seria
          </div>
          <p className="font-display text-2xl font-extrabold text-[#1F2937] mt-1 tabular-nums">
            {state.streak} dni
          </p>
        </div>

        <div className="rounded-2xl border-2 border-[#E5E7EB] bg-white p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#6B7280]">
            <Zap className="w-4 h-4 text-[#FFC800]" />
            Punkty XP
          </div>
          <p className="font-display text-2xl font-extrabold text-[#1F2937] mt-1 tabular-nums">
            {state.xp}
          </p>
        </div>

        <div className="rounded-2xl border-2 border-[#E5E7EB] bg-white p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#6B7280]">
            <Check className="w-4 h-4 text-[#58CC02]" />
            Poprawne
          </div>
          <p className="font-display text-2xl font-extrabold text-[#1F2937] mt-1 tabular-nums">
            {state.totalCorrectAnswers}
          </p>
        </div>

        <div className="rounded-2xl border-2 border-[#E5E7EB] bg-white p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#6B7280]">
            <Award className="w-4 h-4 text-[#1CB0F6]" />
            Egzaminy
          </div>
          <p className="font-display text-2xl font-extrabold text-[#1F2937] mt-1 tabular-nums">
            {state.examHistory.filter((e) => e.passed).length}/{state.examHistory.length}
          </p>
        </div>
      </section>

      {/* Weekly Activity Chart */}
      <section className="rounded-2xl border-2 border-[#E5E7EB] bg-white p-5">
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="font-display text-lg font-bold text-[#1F2937]">
            Aktywność z ostatnich 7 dni
          </h2>
          <span className="text-xs font-semibold text-[#6B7280] tabular-nums">
            Cel: {state.dailyGoalXp} XP/dzień
          </span>
        </div>

        <div className="grid grid-cols-7 gap-2 items-end h-36 pt-4">
          {last7.map((day) => {
            const pct = Math.max(day.xp > 0 ? 12 : 4, Math.round((day.xp / maxXp) * 100));
            return (
              <div key={day.key} className="flex flex-col items-center h-full justify-end gap-1.5">
                <span className="text-[11px] font-bold text-[#6B7280] tabular-nums">
                  {day.xp > 0 ? day.xp : ''}
                </span>
                <div className="w-full max-w-[38px] bg-[#F3F4F6] rounded-t-xl h-full flex items-end overflow-hidden">
                  <div
                    className="w-full rounded-t-xl transition-all duration-300"
                    style={{
                      height: `${pct}%`,
                      backgroundColor:
                        day.xp >= state.dailyGoalXp
                          ? '#58CC02'
                          : day.xp > 0
                          ? '#1CB0F6'
                          : '#E5E7EB',
                    }}
                  />
                </div>
                <span
                  className={`text-xs font-bold ${
                    day.isToday ? 'text-[#1899D6]' : 'text-[#6B7280]'
                  }`}
                >
                  {day.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievements */}
      <section className="rounded-2xl border-2 border-[#E5E7EB] bg-white p-5">
        <h2 className="font-display text-lg font-bold text-[#1F2937] mb-4">
          Osiągnięcia
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ACHIEVEMENTS.map((ach) => {
            const current = Math.min(ach.target, ach.getCurrent(state));
            const done = current >= ach.target;
            const pct = Math.round((current / ach.target) * 100);
            return (
              <div
                key={ach.id}
                className={`rounded-2xl border-2 p-4 flex flex-col gap-2 ${
                  done ? 'border-[#FFC800] bg-[#FFFBEB]' : 'border-[#E5E7EB] bg-[#F9FAFB]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-[15px] font-extrabold text-[#1F2937]">
                      {ach.title}
                    </h3>
                    <p className="text-xs text-[#6B7280] mt-0.5">{ach.description}</p>
                  </div>
                  <span
                    className={`text-xs font-extrabold tabular-nums shrink-0 ${
                      done ? 'text-[#B45309]' : 'text-[#6B7280]'
                    }`}
                  >
                    {current}/{ach.target}
                  </span>
                </div>
                <div className="h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: done ? '#FFC800' : '#1CB0F6',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Preferences & Reset */}
      <section className="rounded-2xl border-2 border-[#E5E7EB] bg-white p-5 flex flex-col gap-4">
        <h2 className="font-display text-lg font-bold text-[#1F2937]">Ustawienia</h2>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {state.soundEnabled ? (
              <Volume2 className="w-5 h-5 text-[#1899D6]" />
            ) : (
              <VolumeX className="w-5 h-5 text-[#9CA3AF]" />
            )}
            <span className="text-sm font-bold text-[#1F2937]">Efekty dźwiękowe</span>
          </div>
          <button
            type="button"
            onClick={onToggleSound}
            className={`px-4 py-1.5 rounded-xl border-2 text-xs font-bold transition-colors ${
              state.soundEnabled
                ? 'bg-[#EEFAD9] border-[#58CC02] text-[#3B7D00]'
                : 'bg-[#F3F4F6] border-[#D1D5DB] text-[#6B7280]'
            }`}
          >
            {state.soundEnabled ? 'Włączone' : 'Wyłączone'}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#F3F4F6]">
          <span className="text-sm font-bold text-[#1F2937]">Dzienny cel nauki</span>
          <div className="flex items-center gap-1 bg-[#F3F4F6] p-1 rounded-xl">
            {([20, 50, 100] as const).map((goal) => (
              <button
                key={goal}
                type="button"
                onClick={() => onChangeDailyGoal(goal)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold tabular-nums transition-colors ${
                  state.dailyGoalXp === goal
                    ? 'bg-white text-[#1F2937] shadow-sm'
                    : 'text-[#6B7280]'
                }`}
              >
                {goal} XP
              </button>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-[#F3F4F6] flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm font-bold text-[#6B7280]">Postęp lokalny w przeglądarce</span>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-[#EA2B2B] hover:bg-[#FFF0F0]"
            >
              <Trash2 className="w-4 h-4" />
              Wyzeruj postęp
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-3 py-1.5 rounded-xl bg-[#FF4B4B] text-white text-xs font-bold"
              >
                Potwierdź reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-xl bg-[#F3F4F6] text-[#4B5563] text-xs font-bold"
              >
                Anuluj
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
