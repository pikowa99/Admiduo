import { useCallback, useEffect, useState } from 'react';
import {
  ALL_LESSONS,
  ALL_QUESTIONS,
  QUESTION_BY_ID,
  UNITS,
  shuffleArray,
} from './data/eka01Data';
import {
  ActiveLessonSession,
  ExamHistoryItem,
  LessonMeta,
  MascotFrame,
  NavTab,
  Unit,
  UserState,
} from './types';
import { playSound } from './utils/sound';
import {
  createDefaultUserState,
  getTodayKey,
  loadUserState,
  registerActivity,
  saveUserState,
} from './utils/storage';
import { CheatSheetView } from './components/CheatSheetView';
import { ExamSimulator } from './components/ExamSimulator';
import { GuidebookModal } from './components/GuidebookModal';
import { LearnPath } from './components/LearnPath';
import { LessonPlayer } from './components/LessonPlayer';
import { FRAME_STYLES } from './components/MascotImage';
import { PracticeView } from './components/PracticeView';
import { OfflineIndicator } from './components/PWAInstallButton';
import { RightRail } from './components/RightRail';
import { ProfileView, ShopView } from './components/ShopAndProfile';
import { Sidebar } from './components/Sidebar';

export default function App() {
  const [state, setState] = useState<UserState>(() => loadUserState());
  const [activeTab, setActiveTab] = useState<NavTab>('learn');
  const [guideUnit, setGuideUnit] = useState<Unit | null>(null);
  const [session, setSession] = useState<ActiveLessonSession | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [, setTick] = useState(0);

  // Persist user progress in localStorage
  useEffect(() => {
    saveUserState(state);
  }, [state]);

  // Periodic lightweight refresh for 2x XP countdown
  useEffect(() => {
    const interval = window.setInterval(() => {
      setTick((t) => t + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2400);
  }, []);

  const handleStartLesson = useCallback(
    (lesson: LessonMeta, unit: Unit) => {
      playSound('click', state.soundEnabled);
      const questions = lesson.questionIds
        .map((id) => QUESTION_BY_ID[id])
        .filter(Boolean);
      setSession({
        mode: 'lesson',
        lessonId: lesson.id,
        unitId: unit.id,
        title: `${unit.shortTitle} · ${lesson.title}`,
        accentColor: unit.color.primary,
        accentDark: unit.color.dark,
        questions,
        xpReward: lesson.xpReward,
      });
    },
    [state.soundEnabled]
  );

  const handleJumpUnit = useCallback(
    (unit: Unit) => {
      playSound('click', state.soundEnabled);
      const unitQuestions = ALL_QUESTIONS.filter((q) => q.unitId === unit.id);
      const chosen = shuffleArray(unitQuestions).slice(0, 6);
      setSession({
        mode: 'unit_jump',
        unitId: unit.id,
        title: `Test działu: ${unit.shortTitle}`,
        accentColor: unit.color.primary,
        accentDark: unit.color.dark,
        questions: chosen,
        xpReward: 40,
      });
    },
    [state.soundEnabled]
  );

  const handleStartMistakeReview = useCallback(() => {
    const qs = state.mistakeIds
      .map((id) => QUESTION_BY_ID[id])
      .filter(Boolean)
      .slice(0, 8);
    if (qs.length === 0) return;
    playSound('click', state.soundEnabled);
    setSession({
      mode: 'review',
      title: 'Powtórka błędów',
      accentColor: '#FF4B4B',
      accentDark: '#EA2B2B',
      questions: shuffleArray(qs),
      xpReward: 20,
    });
  }, [state.mistakeIds, state.soundEnabled]);

  const handleStartMixedPractice = useCallback(() => {
    playSound('click', state.soundEnabled);
    const chosen = shuffleArray(ALL_QUESTIONS).slice(0, 8);
    setSession({
      mode: 'endless_practice',
      title: 'Trening mieszany EKA.01',
      accentColor: '#58CC02',
      accentDark: '#46A302',
      questions: chosen,
      xpReward: 20,
    });
  }, [state.soundEnabled]);

  const handleAnswerResult = useCallback((questionId: string, isCorrect: boolean) => {
    setState((prev) => {
      const nextMistakes = isCorrect
        ? prev.mistakeIds.filter((id) => id !== questionId)
        : prev.mistakeIds.includes(questionId)
        ? prev.mistakeIds
        : [...prev.mistakeIds, questionId];
      return {
        ...prev,
        mistakeIds: nextMistakes,
      };
    });
  }, []);



  const handleCompleteSession = useCallback(
    (summary: {
      xpEarned: number;
      gemsEarned: number;
      accuracy: number;
      perfect: boolean;
      correctCount: number;
    }) => {
      if (!session) return;
      setState((prev) => {
        const { nextState } = registerActivity(prev, {
          xpDelta: summary.xpEarned,
          lessonsDelta: 1,
          perfectLessonsDelta: summary.perfect ? 1 : 0,
          correctAnswersDelta: summary.correctCount,
        });

        let updatedProgress = { ...nextState.lessonProgress };
        if (session.mode === 'lesson' && session.lessonId) {
          const existing = updatedProgress[session.lessonId];
          updatedProgress[session.lessonId] = {
            completions: (existing?.completions ?? 0) + 1,
            bestAccuracy: Math.max(existing?.bestAccuracy ?? 0, summary.accuracy),
            legendary: Boolean(existing?.legendary || (existing && existing.completions >= 1 && summary.perfect)),
            lastCompletedAt: new Date().toISOString(),
          };
        } else if (session.mode === 'unit_jump' && session.unitId) {
          // Unlock all lessons prior to this unit by marking them completed
          const unitIdx = UNITS.findIndex((u) => u.id === session.unitId);
          for (let i = 0; i < unitIdx; i++) {
            for (const l of UNITS[i].lessons) {
              if (!updatedProgress[l.id]) {
                updatedProgress[l.id] = {
                  completions: 1,
                  bestAccuracy: summary.accuracy,
                  legendary: false,
                  lastCompletedAt: new Date().toISOString(),
                };
              }
            }
          }
          // Ensure first lesson in jumped unit is unlocked automatically because prior unit is done
          void ALL_LESSONS;
        }

        return {
          ...nextState,
          gems: nextState.gems + summary.gemsEarned,
          lessonProgress: updatedProgress,
        };
      });
    },
    [session]
  );

  const handleFinishExam = useCallback(
    (result: ExamHistoryItem, wrongQuestionIds: string[]) => {
      setState((prev) => {
        const xpBonus = result.passed ? 50 : 20;
        const gemsBonus = result.passed ? 30 : 10;
        const { nextState } = registerActivity(prev, {
          xpDelta: xpBonus,
          correctAnswersDelta: result.correctCount,
        });
        const mergedMistakes = Array.from(
          new Set([...nextState.mistakeIds, ...wrongQuestionIds])
        );
        return {
          ...nextState,
          gems: nextState.gems + gemsBonus,
          mistakeIds: mergedMistakes,
          examHistory: [result, ...nextState.examHistory].slice(0, 15),
        };
      });
      showToast(
        result.passed
          ? 'Brawo! Egzamin zaliczony (+50 XP, +30 klejnotów)'
          : 'Błędy dodane do zakładki Powtórki'
      );
    },
    [showToast]
  );

  const handleClaimQuest = useCallback(
    (questId: string, rewardGems: number) => {
      const today = getTodayKey(0);
      setState((prev) => {
        const claimed = prev.claimedQuestsByDate[today] ?? [];
        if (claimed.includes(questId)) return prev;
        return {
          ...prev,
          gems: prev.gems + rewardGems,
          claimedQuestsByDate: {
            ...prev.claimedQuestsByDate,
            [today]: [...claimed, questId],
          },
        };
      });
      playSound('claim', state.soundEnabled);
      showToast(`Odebrano +${rewardGems} klejnotów!`);
    },
    [state.soundEnabled, showToast]
  );

  const handleBuyFreeze = useCallback(() => {
    if (state.gems < 50 || state.streakFreezes >= 2) return;
    playSound('claim', state.soundEnabled);
    setState((prev) => ({
      ...prev,
      gems: prev.gems - 50,
      streakFreezes: Math.min(2, prev.streakFreezes + 1),
    }));
    showToast('Kupiono Zamrożenie serii!');
  }, [state.gems, state.streakFreezes, state.soundEnabled, showToast]);

  const handleBuyDoubleXp = useCallback(() => {
    if (state.gems < 40) return;
    playSound('claim', state.soundEnabled);
    setState((prev) => {
      const base =
        prev.doubleXpUntil && prev.doubleXpUntil > Date.now()
          ? prev.doubleXpUntil
          : Date.now();
      return {
        ...prev,
        gems: prev.gems - 40,
        doubleXpUntil: base + 15 * 60 * 1000,
      };
    });
    showToast('Aktywowano Podwójne XP na 15 min!');
  }, [state.gems, state.soundEnabled, showToast]);

  const handleSelectOrBuyFrame = useCallback(
    (frame: MascotFrame) => {
      const owned = state.unlockedFrames.includes(frame);
      if (owned) {
        playSound('select', state.soundEnabled);
        setState((prev) => ({ ...prev, mascotFrame: frame }));
        return;
      }
      const price = FRAME_STYLES[frame].price;
      if (state.gems < price) return;
      playSound('claim', state.soundEnabled);
      setState((prev) => ({
        ...prev,
        gems: prev.gems - price,
        unlockedFrames: [...prev.unlockedFrames, frame],
        mascotFrame: frame,
      }));
      showToast(`Odblokowano ramkę: ${FRAME_STYLES[frame].label}!`);
    },
    [state.unlockedFrames, state.gems, state.soundEnabled, showToast]
  );

  const hasDoubleXp = Boolean(state.doubleXpUntil && state.doubleXpUntil > Date.now());

  return (
    <div className="min-h-screen bg-white text-[#1F2937] flex">
      {/* Left Navigation Sidebar / Mobile Bottom Tabs */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          playSound('click', state.soundEnabled);
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        mistakeCount={state.mistakeIds.length}
      />

      {/* Main Content Stage */}
      <main className="flex-1 min-w-0 bg-white">
        {activeTab === 'learn' && (
          <LearnPath
            state={state}
            onStartLesson={handleStartLesson}
            onOpenGuide={(unit) => {
              playSound('click', state.soundEnabled);
              setGuideUnit(unit);
            }}
            onJumpUnit={handleJumpUnit}
            onOpenShop={() => setActiveTab('shop')}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeView
            state={state}
            onStartMistakeReview={handleStartMistakeReview}
            onStartMixedPractice={handleStartMixedPractice}
            onClearMistakes={() => {
              setState((prev) => ({ ...prev, mistakeIds: [] }));
              showToast('Wyczyszczono bank błędów');
            }}
          />
        )}

        {activeTab === 'exam' && (
          <ExamSimulator state={state} onFinishExam={handleFinishExam} />
        )}

        {activeTab === 'guide' && <CheatSheetView />}

        {activeTab === 'shop' && (
          <ShopView
            state={state}
            onBuyFreeze={handleBuyFreeze}
            onBuyDoubleXp={handleBuyDoubleXp}
            onSelectOrBuyFrame={handleSelectOrBuyFrame}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            state={state}
            onToggleSound={() =>
              setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
            }
            onChangeDailyGoal={(goal) => {
              playSound('select', state.soundEnabled);
              setState((prev) => ({ ...prev, dailyGoalXp: goal }));
            }}
            onResetProgress={() => {
              setState(createDefaultUserState());
              showToast('Wyzerowano cały postęp nauki');
            }}
          />
        )}
      </main>

      {/* Right Rail (Desktop xl+) */}
      <RightRail
        state={state}
        onClaimQuest={handleClaimQuest}
        onStartExam={() => {
          playSound('click', state.soundEnabled);
          setActiveTab('exam');
        }}
        onChangeDailyGoal={(goal) => {
          playSound('select', state.soundEnabled);
          setState((prev) => ({ ...prev, dailyGoalXp: goal }));
        }}
        onOpenShop={() => setActiveTab('shop')}
      />

      {/* Full-Screen Interactive Lesson Overlay */}
      {session && (
        <LessonPlayer
          key={`${session.mode}-${session.lessonId ?? session.unitId ?? 'drill'}`}
          session={session}
          soundEnabled={state.soundEnabled}
          doubleXpActive={hasDoubleXp}
          onToggleSound={() =>
            setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
          }
          onAnswerResult={handleAnswerResult}
          onComplete={handleCompleteSession}
          onExit={() => setSession(null)}
        />
      )}

      {/* Unit Guidebook Modal */}
      {guideUnit && (
        <GuidebookModal unit={guideUnit} onClose={() => setGuideUnit(null)} />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[70] px-5 py-3 rounded-2xl bg-[#1F2937] text-white font-display font-bold text-sm shadow-lg animate-duo-pop whitespace-nowrap">
          {toast}
        </div>
      )}

      {/* Offline Connectivity Banner */}
      <OfflineIndicator />
    </div>
  );
}
