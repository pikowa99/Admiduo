import { ClipboardCheck, Flame, Gem, ShieldCheck, Zap } from 'lucide-react';
import { DAILY_QUESTS } from '../data/eka01Data';
import { UserState } from '../types';
import { formatMsToMmSs, getTodayActivity, getTodayKey } from '../utils/storage';

interface RightRailProps {
  state: UserState;
  onClaimQuest: (questId: string, rewardGems: number) => void;
  onStartExam: () => void;
  onChangeDailyGoal: (goal: 20 | 50 | 100) => void;
  onOpenShop: () => void;
}

export function RightRail({
  state,
  onClaimQuest,
  onStartExam,
  onChangeDailyGoal,
  onOpenShop,
}: RightRailProps) {
  const today = getTodayKey(0);
  const todayActivity = getTodayActivity(state);
  const claimedToday = state.claimedQuestsByDate[today] ?? [];
  const goalPct = Math.min(100, Math.round((todayActivity.xp / state.dailyGoalXp) * 100));
  const hasDoubleXp = Boolean(state.doubleXpUntil && state.doubleXpUntil > Date.now());

  return (
    <aside className="hidden xl:flex flex-col w-[336px] shrink-0 sticky top-0 h-screen overflow-y-auto px-6 py-6 gap-5 bg-white">
      {/* Top Stat Row */}
      <div className="flex items-center justify-between gap-2 pb-2">
        <div
          className="flex items-center gap-1.5 font-display font-extrabold text-[15px] tabular-nums"
          title="Seria dni z rzędu"
        >
          <Flame
            className="w-5 h-5"
            style={{ color: state.streak > 0 ? '#FF9600' : '#D1D5DB' }}
            fill={state.streak > 0 ? '#FF9600' : 'none'}
          />
          <span className={state.streak > 0 ? 'text-[#E07A00]' : 'text-[#9CA3AF]'}>
            {state.streak}
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenShop}
          className="flex items-center gap-1.5 font-display font-extrabold text-[15px] text-[#1899D6] tabular-nums hover:opacity-80 transition-opacity"
          title="Klejnoty — otwórz sklep"
        >
          <Gem className="w-5 h-5 text-[#1CB0F6]" fill="#DDF4FF" />
          <span>{state.gems}</span>
        </button>



        <div
          className="flex items-center gap-1 font-display font-extrabold text-[15px] text-[#C48200] tabular-nums"
          title="Łącznie zdobyte XP"
        >
          <Zap className="w-5 h-5 text-[#FFC800]" fill="#FFC800" />
          <span>{state.xp}</span>
        </div>
      </div>

      {/* Active Boosts Row (only if active) */}
      {(hasDoubleXp || state.streakFreezes > 0) && (
        <div className="flex items-center gap-3 text-xs font-semibold text-[#4B5563]">
          {state.streakFreezes > 0 && (
            <span className="inline-flex items-center gap-1.5 text-[#1174A5]">
              <ShieldCheck className="w-4 h-4 text-[#1CB0F6]" />
              Zamrożenie serii: <span className="tabular-nums font-bold">{state.streakFreezes}</span>
            </span>
          )}
          {hasDoubleXp && state.doubleXpUntil && (
            <span className="inline-flex items-center gap-1 text-[#B45309] ml-auto">
              <Zap className="w-4 h-4 text-[#FFC800]" fill="#FFC800" />
              2× XP ({formatMsToMmSs(state.doubleXpUntil - Date.now())})
            </span>
          )}
        </div>
      )}

      {/* Daily Goal Card */}
      <section className="rounded-2xl border-2 border-[#E5E7EB] p-5">
        <div className="flex items-baseline justify-between mb-3">
          <h3 className="font-display text-[17px] font-bold text-[#1F2937]">Cel dzienny</h3>
          <span className="text-sm font-bold text-[#6B7280] tabular-nums">
            {todayActivity.xp} / {state.dailyGoalXp} XP
          </span>
        </div>

        <div className="h-3.5 w-full bg-[#E5E7EB] rounded-full overflow-hidden mb-4">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${goalPct}%`,
              backgroundColor: goalPct >= 100 ? '#58CC02' : '#FFC800',
            }}
          />
        </div>

        <div className="grid grid-cols-3 gap-1.5 bg-[#F3F4F6] p-1 rounded-xl">
          {([20, 50, 100] as const).map((goal) => {
            const active = state.dailyGoalXp === goal;
            return (
              <button
                key={goal}
                type="button"
                onClick={() => onChangeDailyGoal(goal)}
                className={`py-1.5 rounded-lg text-xs font-bold tabular-nums transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-white text-[#1F2937] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#1F2937]'
                }`}
              >
                {goal} XP
              </button>
            );
          })}
        </div>
      </section>

      {/* Daily Quests Card */}
      <section className="rounded-2xl border-2 border-[#E5E7EB] p-5">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="font-display text-[17px] font-bold text-[#1F2937]">Dzienne zadania</h3>
          <span className="text-xs font-semibold text-[#6B7280] tabular-nums">
            {claimedToday.length}/{DAILY_QUESTS.length}
          </span>
        </div>

        <div className="flex flex-col gap-4">
          {DAILY_QUESTS.map((quest) => {
            const current = Math.min(quest.target, quest.getCurrent(state));
            const done = current >= quest.target;
            const claimed = claimedToday.includes(quest.id);
            const pct = Math.round((current / quest.target) * 100);

            return (
              <div key={quest.id} className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#1F2937] leading-snug">
                    {quest.title}
                  </span>
                  {claimed ? (
                    <span className="text-xs font-bold text-[#46A302] whitespace-nowrap">
                      Odebrano
                    </span>
                  ) : done ? (
                    <button
                      type="button"
                      onClick={() => onClaimQuest(quest.id, quest.rewardGems)}
                      className="btn-tactile px-2.5 py-1 rounded-xl bg-[#FFC800] border-b-[3px] border-[#D99B00] text-[#4A2E00] text-xs font-extrabold whitespace-nowrap"
                    >
                      +{quest.rewardGems} klej.
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-[#1899D6] tabular-nums whitespace-nowrap">
                      +{quest.rewardGems}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="flex-1 h-2.5 bg-[#E5E7EB] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: done ? '#58CC02' : '#1CB0F6',
                      }}
                    />
                  </div>
                  <span className="text-xs font-bold text-[#6B7280] tabular-nums w-10 text-right">
                    {current}/{quest.target}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mock Exam Quick Callout */}
      <section className="rounded-2xl border-2 border-[#E5E7EB] p-5 flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#EAF8FF] flex items-center justify-center shrink-0">
            <ClipboardCheck className="w-5 h-5 text-[#1899D6]" strokeWidth={2.4} />
          </div>
          <div>
            <h3 className="font-display text-[16px] font-bold text-[#1F2937]">
              Symulator CKE EKA.01
            </h3>
            <p className="text-xs text-[#6B7280] leading-relaxed mt-0.5">
              Sprawdź się w teście z zegarem i progiem zdawalności 50%.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onStartExam}
          className="btn-tactile w-full py-2.5 rounded-2xl bg-[#1CB0F6] hover:bg-[#14A3E8] border-b-4 border-[#1899D6] text-white font-display font-bold text-[15px] whitespace-nowrap"
        >
          Rozpocznij egzamin
        </button>
      </section>
    </aside>
  );
}
