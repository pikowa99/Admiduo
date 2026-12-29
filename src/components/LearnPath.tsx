import { useState } from 'react';
import {
  Archive,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Check,
  Clock,
  Compass,
  Crown,
  FileText,
  Flame,
  Gem,
  Lock,
  Scale,
  Shield,
  Stamp,
  Star,
  Users,
  Zap,
} from 'lucide-react';
import { ALL_LESSONS, UNITS } from '../data/eka01Data';
import { LessonIconName, LessonMeta, Unit, UserState } from '../types';
import { MascotImage } from './MascotImage';
import { PWAInstallButton } from './PWAInstallButton';

const LESSON_ICONS: Record<LessonIconName, typeof BookOpen> = {
  scale: Scale,
  book: BookOpen,
  stamp: Stamp,
  clock: Clock,
  users: Users,
  archive: Archive,
  briefcase: Briefcase,
  shield: Shield,
  award: Award,
  file: FileText,
  building: Building2,
  compass: Compass,
};

// Authentic Duolingo winding S-curve offsets (px horizontal shift)
const PATH_OFFSETS = [0, 56, 86, 40, -28, -76, -54, 10];

interface LearnPathProps {
  state: UserState;
  onStartLesson: (lesson: LessonMeta, unit: Unit) => void;
  onOpenGuide: (unit: Unit) => void;
  onJumpUnit: (unit: Unit) => void;
  onOpenShop: () => void;
}

export function LearnPath({
  state,
  onStartLesson,
  onOpenGuide,
  onJumpUnit,
  onOpenShop,
}: LearnPathProps) {
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [shakingLessonId, setShakingLessonId] = useState<string | null>(null);

  // Determine unlocked lessons:
  // First lesson is always unlocked; each lesson unlocks when the previous one is completed.
  const firstIncompleteIndex = ALL_LESSONS.findIndex(
    (l) => !state.lessonProgress[l.id]?.completions
  );
  const activeLessonId =
    firstIncompleteIndex === -1
      ? ALL_LESSONS[ALL_LESSONS.length - 1]?.id
      : ALL_LESSONS[firstIncompleteIndex]?.id;

  const isLessonUnlocked = (lessonId: string): boolean => {
    const idx = ALL_LESSONS.findIndex((l) => l.id === lessonId);
    if (idx <= 0) return true;
    const prevLesson = ALL_LESSONS[idx - 1];
    return Boolean(state.lessonProgress[prevLesson.id]?.completions);
  };

  let globalNodeIndex = 0;

  return (
    <div className="w-full max-w-[680px] mx-auto px-4 pt-5 pb-28 lg:pb-16">
      {/* Compact mobile/tablet top stat bar (hidden on xl where RightRail is shown) */}
      <div className="xl:hidden flex items-center justify-between mb-5 px-3 py-2.5 rounded-2xl border-2 border-[#E5E7EB] bg-white">
        <span className="font-display text-lg font-extrabold text-[#58CC02] lg:hidden">
          AdmiGo
        </span>
        <div className="flex items-center gap-4 ml-auto">
          <span className="flex items-center gap-1 font-display font-extrabold text-sm tabular-nums text-[#E07A00]">
            <Flame
              className="w-4 h-4"
              style={{ color: state.streak > 0 ? '#FF9600' : '#D1D5DB' }}
              fill={state.streak > 0 ? '#FF9600' : 'none'}
            />
            {state.streak}
          </span>
          <button
            type="button"
            onClick={onOpenShop}
            className="flex items-center gap-1 font-display font-extrabold text-sm tabular-nums text-[#1899D6]"
          >
            <Gem className="w-4 h-4 text-[#1CB0F6]" fill="#DDF4FF" />
            {state.gems}
          </button>
          <span className="flex items-center gap-1 font-display font-extrabold text-sm tabular-nums text-[#C48200]">
            <Zap className="w-4 h-4 text-[#FFC800]" fill="#FFC800" />
            {state.xp}
          </span>
        </div>
      </div>

      <div className="lg:hidden mb-4 flex justify-end">
        <PWAInstallButton compact />
      </div>

      {/* Friendly Welcome Greeting Strip on Fresh Start */}
      {state.totalLessonsCompleted === 0 && (
        <div className="mb-6 rounded-3xl border-2 border-[#E5E7EB] bg-[#F9FAFB] p-4 sm:p-5 flex items-center gap-4">
          <MascotImage
            mood="happy"
            className="w-20 h-20 sm:w-24 sm:h-24 shrink-0"
          />
          <div className="min-w-0">
            <h1 className="font-display text-xl sm:text-2xl font-extrabold text-[#1F2937] leading-tight">
              Cześć! Zdajmy razem EKA.01
            </h1>
            <p className="text-sm text-[#4B5563] mt-1 leading-relaxed">
              Krótkie lekcje po 5 pytań, 5 typów zadań i realne przepisy CKE. Kliknij pierwszą lekcję poniżej, aby zacząć.
            </p>
          </div>
        </div>
      )}

      {/* Units & Winding Lesson Path */}
      <div className="flex flex-col gap-10">
        {UNITS.map((unit) => {
          const completedInUnit = unit.lessons.filter(
            (l) => (state.lessonProgress[l.id]?.completions ?? 0) > 0
          ).length;
          const unitUnlocked = unit.lessons.some((l) => isLessonUnlocked(l.id));
          const allDone = completedInUnit === unit.lessons.length;

          return (
            <section key={unit.id} className="flex flex-col">
              {/* Chunky Duolingo Unit Banner */}
              <div
                className="rounded-3xl border-b-4 px-5 py-4 sm:px-6 sm:py-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                style={{
                  backgroundColor: unit.color.primary,
                  borderBottomColor: unit.color.dark,
                }}
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold opacity-90 tabular-nums">
                    Dział {unit.number} · {completedInUnit}/{unit.lessons.length} lekcji
                  </p>
                  <h2 className="font-display text-xl sm:text-[22px] font-extrabold leading-tight mt-0.5">
                    {unit.title}
                  </h2>
                  <p className="text-sm opacity-90 mt-1 leading-snug">
                    {unit.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenGuide(unit)}
                  className="btn-tactile self-start sm:self-center inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 border-b-4 border-white/30 bg-white/15 hover:bg-white/25 text-white text-sm font-bold whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-4 h-4" />
                  Przewodnik
                </button>
              </div>

              {/* Winding Path Nodes */}
              <div className="relative py-8 flex flex-col items-center gap-7">
                {/* Jump ahead pill-free button if entire unit is locked */}
                {!unitUnlocked && (
                  <button
                    type="button"
                    onClick={() => onJumpUnit(unit)}
                    className="btn-tactile mb-1 px-4 py-2 rounded-2xl bg-white border-2 border-b-4 border-[#E5E7EB] text-sm font-bold text-[#1899D6] hover:bg-[#F9FAFB] whitespace-nowrap"
                  >
                    Przeskocz tutaj (test działu)
                  </button>
                )}

                {unit.lessons.map((lesson, idxInUnit) => {
                  const nodeIdx = globalNodeIndex++;
                  const offsetX = PATH_OFFSETS[nodeIdx % PATH_OFFSETS.length];
                  const unlocked = isLessonUnlocked(lesson.id);
                  const record = state.lessonProgress[lesson.id];
                  const completed = Boolean(record && record.completions > 0);
                  const isActive = lesson.id === activeLessonId && !completed;
                  const isSelected = selectedLessonId === lesson.id;
                  const isShaking = shakingLessonId === lesson.id;
                  const Icon = LESSON_ICONS[lesson.icon] ?? Star;

                  // Place mascot next to the middle node of the active unit or unit 1/2
                  const showSideMascot =
                    idxInUnit === 1 &&
                    ((unit.id === 'u1' && !allDone) ||
                      (unit.id === 'u2' && completedInUnit < unit.lessons.length) ||
                      (unit.id === 'u4' && !allDone));

                  return (
                    <div
                      key={lesson.id}
                      className="relative flex flex-col items-center"
                      style={{ transform: `translateX(${offsetX}px)` }}
                    >
                      {/* Side Companion Mascot */}
                      {showSideMascot && (
                        <div
                          className={`hidden sm:block pointer-events-none absolute top-1/2 -translate-y-1/2 ${
                            offsetX >= 0 ? '-left-44' : '-right-44'
                          }`}
                        >
                          <MascotImage
                            mood={unit.id === 'u1' ? 'happy' : unit.id === 'u2' ? 'encourage' : 'exam'}
                            className="w-28 h-28 animate-duo-float"
                          />
                        </div>
                      )}

                      {/* Floating START indicator on active lesson */}
                      {isActive && !isSelected && (
                        <button
                          type="button"
                          onClick={() => onStartLesson(lesson, unit)}
                          className="animate-duo-float mb-2.5 px-4 py-1.5 rounded-xl bg-white border-2 border-[#E5E7EB] shadow-sm font-display font-extrabold text-xs tracking-wide whitespace-nowrap"
                          style={{ color: unit.color.text }}
                        >
                          START
                        </button>
                      )}

                      {/* Circular Tactile 3D Node */}
                      <div className="relative flex items-center justify-center">
                        {/* Subtle outer ring for active lesson */}
                        {isActive && (
                          <div
                            className="absolute -inset-2 rounded-full border-[5px] opacity-30"
                            style={{ borderColor: unit.color.primary }}
                            aria-hidden="true"
                          />
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            if (!unlocked) {
                              setShakingLessonId(lesson.id);
                              setSelectedLessonId(lesson.id);
                              setTimeout(() => setShakingLessonId(null), 350);
                              return;
                            }
                            setSelectedLessonId(isSelected ? null : lesson.id);
                          }}
                          aria-label={`${lesson.title}${completed ? ' (ukończona)' : unlocked ? ' (gotowa)' : ' (zablokowana)'}`}
                          className={`node-tactile w-[78px] h-[72px] rounded-full flex items-center justify-center border-b-[6px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1CB0F6] ${
                            isShaking ? 'animate-duo-shake' : ''
                          }`}
                          style={
                            completed
                              ? {
                                  backgroundColor: record?.legendary ? '#FFC800' : '#58CC02',
                                  borderBottomColor: record?.legendary ? '#D99B00' : '#46A302',
                                  color: record?.legendary ? '#5B3A00' : '#FFFFFF',
                                }
                              : unlocked
                              ? {
                                  backgroundColor: unit.color.primary,
                                  borderBottomColor: unit.color.dark,
                                  color: '#FFFFFF',
                                }
                              : {
                                  backgroundColor: '#E5E7EB',
                                  borderBottomColor: '#CBD5E1',
                                  color: '#9CA3AF',
                                }
                          }
                        >
                          {completed ? (
                            record?.legendary ? (
                              <Crown className="w-8 h-8" strokeWidth={2.5} />
                            ) : (
                              <Check className="w-8 h-8" strokeWidth={3} />
                            )
                          ) : unlocked ? (
                            <Icon className="w-8 h-8" strokeWidth={2.4} />
                          ) : (
                            <Lock className="w-7 h-7" strokeWidth={2.4} />
                          )}
                        </button>
                      </div>

                      {/* Quiet label below node */}
                      <span className="mt-2 text-xs font-bold text-[#4B5563] text-center max-w-[140px] leading-snug">
                        {lesson.title}
                      </span>

                      {/* Inline Popover Card when tapped */}
                      {isSelected && (
                        <div
                          className="mt-3 w-[264px] rounded-2xl border-2 border-[#E5E7EB] p-4 shadow-lg animate-duo-pop z-20"
                          style={{
                            backgroundColor: unlocked ? unit.color.primary : '#F3F4F6',
                            borderColor: unlocked ? unit.color.dark : '#D1D5DB',
                            color: unlocked ? '#FFFFFF' : '#374151',
                          }}
                        >
                          <p className="font-display font-extrabold text-[16px] leading-snug">
                            {lesson.title}
                          </p>
                          <p
                            className={`text-xs mt-1 leading-relaxed ${
                              unlocked ? 'opacity-95' : 'text-[#6B7280]'
                            }`}
                          >
                            {unlocked
                              ? lesson.subtitle
                              : 'Ukończ poprzednią lekcję, aby odblokować ten temat.'}
                          </p>

                          {unlocked ? (
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedLessonId(null);
                                onStartLesson(lesson, unit);
                              }}
                              className="btn-tactile mt-3.5 w-full py-2.5 rounded-xl bg-white border-b-4 border-black/15 font-display font-extrabold text-sm whitespace-nowrap"
                              style={{ color: unit.color.text }}
                            >
                              {completed
                                ? `Powtórz (+${lesson.xpReward} XP)`
                                : `Start (+${lesson.xpReward} XP)`}
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setSelectedLessonId(null)}
                              className="mt-3 w-full py-2 rounded-xl bg-[#E5E7EB] text-[#6B7280] font-bold text-xs"
                            >
                              Zablokowane
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
