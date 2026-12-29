import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Flame,
  Gem,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { getQuestionDisplayAnswer, shuffleArray } from '../data/eka01Data';
import { ActiveLessonSession, Question } from '../types';
import { playSound } from '../utils/sound';
import { MascotImage } from './MascotImage';

const PRAISE_WORDS = [
  'Świetnie!',
  'Brawo!',
  'Dokładnie tak!',
  'Perfekcyjnie!',
  'Znakomita robota!',
];

interface LessonPlayerProps {
  session: ActiveLessonSession;
  soundEnabled: boolean;
  doubleXpActive: boolean;
  onToggleSound: () => void;
  onAnswerResult: (questionId: string, isCorrect: boolean) => void;
  onComplete: (summary: {
    xpEarned: number;
    gemsEarned: number;
    accuracy: number;
    perfect: boolean;
    correctCount: number;
  }) => void;
  onExit: () => void;
}

export function LessonPlayer({
  session,
  soundEnabled,
  doubleXpActive,
  onToggleSound,
  onAnswerResult,
  onComplete,
  onExit,
}: LessonPlayerProps) {
  const [queue, setQueue] = useState<Array<{ question: Question; isRetry: boolean }>>(() =>
    session.questions.map((q) => ({ question: q, isRetry: false }))
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(0);
  const [totalOriginal] = useState(session.questions.length);

  // Per-question interaction states
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [selectedBool, setSelectedBool] = useState<boolean | null>(null);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [orderedIndices, setOrderedIndices] = useState<number[]>([]);

  // Match pairs state (tracked by unique pair index)
  const [matchedIndices, setMatchedIndices] = useState<number[]>([]);
  const [activeLeftIdx, setActiveLeftIdx] = useState<number | null>(null);
  const [wrongPairKey, setWrongPairKey] = useState<string | null>(null);
  const [pairMistakes, setPairMistakes] = useState(0);

  // Check/feedback status
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [praiseText, setPraiseText] = useState(PRAISE_WORDS[0]);

  // Stats for summary
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [totalWrongAttempts, setTotalWrongAttempts] = useState(0);
  const [combo, setCombo] = useState(0);
  const [finished, setFinished] = useState(false);
  const [summaryData, setSummaryData] = useState<{
    xpEarned: number;
    gemsEarned: number;
    accuracy: number;
    perfect: boolean;
  } | null>(null);

  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const currentEntry = queue[currentIdx];
  const currentQ = currentEntry?.question;

  // Shuffled options for match_pairs & order_steps keyed to current question index
  const shuffledRightPairs = useMemo(() => {
    if (!currentQ || currentQ.type !== 'match_pairs') return [];
    return shuffleArray(
      currentQ.pairs.map((p, pairIdx) => ({ text: p.right, pairIdx }))
    );
  }, [currentQ, currentIdx]);

  const shuffledSteps = useMemo(() => {
    if (!currentQ || currentQ.type !== 'order_steps') return [];
    return shuffleArray(currentQ.steps.map((text, originalIdx) => ({ text, originalIdx })));
  }, [currentQ, currentIdx]);

  // Reset per-question controls whenever we move to a new question
  useEffect(() => {
    setSelectedChoice(null);
    setSelectedBool(null);
    setSelectedWord(null);
    setOrderedIndices([]);
    setMatchedIndices([]);
    setActiveLeftIdx(null);
    setWrongPairKey(null);
    setPairMistakes(0);
    setStatus('idle');
  }, [currentIdx]);



  const canCheck = useMemo(() => {
    if (!currentQ) return false;
    switch (currentQ.type) {
      case 'multiple_choice':
        return selectedChoice !== null;
      case 'true_false':
        return selectedBool !== null;
      case 'fill_blank':
        return selectedWord !== null;
      case 'order_steps':
        return orderedIndices.length === currentQ.steps.length;
      case 'match_pairs':
        return matchedIndices.length === currentQ.pairs.length;
    }
  }, [currentQ, selectedChoice, selectedBool, selectedWord, orderedIndices, matchedIndices]);

  const evaluateCurrent = useCallback(() => {
    if (!currentQ || status !== 'idle' || !canCheck) return;

    let isCorrect = false;
    switch (currentQ.type) {
      case 'multiple_choice':
        isCorrect = selectedChoice === currentQ.correctIndex;
        break;
      case 'true_false':
        isCorrect = selectedBool === currentQ.correct;
        break;
      case 'fill_blank':
        isCorrect = selectedWord === currentQ.correctOption;
        break;
      case 'order_steps':
        isCorrect = orderedIndices.every(
          (shuffledPos, seqPos) => shuffledSteps[shuffledPos]?.originalIdx === seqPos
        );
        break;
      case 'match_pairs':
        isCorrect = pairMistakes === 0;
        break;
    }

    onAnswerResult(currentQ.id, isCorrect);

    if (isCorrect) {
      setStatus('correct');
      setPraiseText(PRAISE_WORDS[Math.floor(Math.random() * PRAISE_WORDS.length)]);
      setCombo((c) => c + 1);
      if (!currentEntry.isRetry) {
        setFirstTryCorrect((c) => c + 1);
      }
      playSound('correct', soundEnabled);
    } else {
      setStatus('wrong');
      setCombo(0);
      setTotalWrongAttempts((w) => w + 1);
      playSound('wrong', soundEnabled);
      // Re-queue wrong answer at the end of the lesson so learner masters it
      setQueue((prev) => [...prev, { question: currentQ, isRetry: true }]);
    }
  }, [
    currentQ,
    currentEntry,
    status,
    canCheck,
    selectedChoice,
    selectedBool,
    selectedWord,
    orderedIndices,
    shuffledSteps,
    pairMistakes,
    onAnswerResult,
    soundEnabled,
  ]);

  const handleContinue = useCallback(() => {
    if (!currentQ) return;

    if (status === 'correct') {
      setCompletedSteps((s) => Math.min(totalOriginal, s + (currentEntry.isRetry ? 0 : 1)));
    }

    const nextIdx = currentIdx + 1;
    if (nextIdx >= queue.length) {
      const accuracy = Math.round((firstTryCorrect / Math.max(1, totalOriginal)) * 100);
      const perfect = totalWrongAttempts === 0;
      const baseXp = session.xpReward + (perfect ? 5 : 0);
      const xpEarned = doubleXpActive ? baseXp * 2 : baseXp;
      const gemsEarned = perfect ? 15 : 10;

      setSummaryData({ xpEarned, gemsEarned, accuracy, perfect });
      setFinished(true);
      playSound('complete', soundEnabled);
      onComplete({
        xpEarned: baseXp, // parent applies 2x if active
        gemsEarned,
        accuracy,
        perfect,
        correctCount: firstTryCorrect,
      });
    } else {
      setCurrentIdx(nextIdx);
    }
  }, [
    currentQ,
    currentEntry,
    status,
    currentIdx,
    queue.length,
    totalOriginal,
    firstTryCorrect,
    totalWrongAttempts,
    session,
    doubleXpActive,
    soundEnabled,
    onComplete,
  ]);

  const handleSkip = () => {
    if (!currentQ || status !== 'idle') return;
    playSound('wrong', soundEnabled);
    setStatus('wrong');
    setCombo(0);
    setTotalWrongAttempts((w) => w + 1);
    onAnswerResult(currentQ.id, false);
    setQueue((prev) => [...prev, { question: currentQ, isRetry: true }]);
  };

  // Match pair tap logic (uses unique pair indices so matching never breaks)
  const handleSelectLeft = (pairIdx: number) => {
    if (status !== 'idle' || matchedIndices.includes(pairIdx)) return;
    playSound('select', soundEnabled);
    setActiveLeftIdx(activeLeftIdx === pairIdx ? null : pairIdx);
  };

  const handleSelectRight = (rightPairIdx: number) => {
    if (status !== 'idle' || !currentQ || currentQ.type !== 'match_pairs') return;
    if (matchedIndices.includes(rightPairIdx)) return;
    if (activeLeftIdx === null) return;

    if (rightPairIdx === activeLeftIdx) {
      const nextMatched = [...matchedIndices, activeLeftIdx];
      setMatchedIndices(nextMatched);
      setActiveLeftIdx(null);
      playSound('match', soundEnabled);

      // Auto-resolve when all pairs matched!
      if (nextMatched.length === currentQ.pairs.length) {
        setTimeout(() => {
          const isClean = pairMistakes === 0;
          onAnswerResult(currentQ.id, isClean);
          if (isClean) {
            setStatus('correct');
            setPraiseText(PRAISE_WORDS[Math.floor(Math.random() * PRAISE_WORDS.length)]);
            setCombo((c) => c + 1);
            if (!currentEntry.isRetry) setFirstTryCorrect((c) => c + 1);
            playSound('correct', soundEnabled);
          } else {
            setStatus('correct');
            setPraiseText('Udało się dopasować!');
            if (!currentEntry.isRetry) setFirstTryCorrect((c) => c + 1);
            playSound('correct', soundEnabled);
          }
        }, 200);
      }
    } else {
      setPairMistakes((m) => m + 1);
      setWrongPairKey(`${activeLeftIdx}|${rightPairIdx}`);
      playSound('wrong', soundEnabled);
      setTimeout(() => {
        setWrongPairKey(null);
        setActiveLeftIdx(null);
      }, 420);
    }
  };

  // Keyboard shortcuts (1-4 for options, Enter to check / continue)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (finished || showExitConfirm) return;

      if (e.key === 'Enter') {
        e.preventDefault();
        if (status === 'idle' && canCheck) {
          evaluateCurrent();
        } else if (status !== 'idle') {
          handleContinue();
        }
        return;
      }

      if (status !== 'idle' || !currentQ) return;
      const num = parseInt(e.key, 10);
      if (Number.isNaN(num)) return;

      if (currentQ.type === 'multiple_choice' && num >= 1 && num <= currentQ.options.length) {
        playSound('select', soundEnabled);
        setSelectedChoice(num - 1);
      } else if (currentQ.type === 'true_false') {
        if (num === 1) {
          playSound('select', soundEnabled);
          setSelectedBool(true);
        } else if (num === 2) {
          playSound('select', soundEnabled);
          setSelectedBool(false);
        }
      } else if (currentQ.type === 'fill_blank' && num >= 1 && num <= currentQ.options.length) {
        playSound('select', soundEnabled);
        setSelectedWord(currentQ.options[num - 1]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, showExitConfirm, status, canCheck, currentQ, evaluateCurrent, handleContinue, soundEnabled]);

  // Celebration Screen
  if (finished && summaryData) {
    return (
      <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center p-6 animate-duo-pop">
        <div className="w-full max-w-md flex flex-col items-center text-center">
          <MascotImage
            mood="celebrate"
            className="w-44 h-44 sm:w-52 sm:h-52 animate-duo-bounce-soft"
          />

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#FFC800] mt-2">
            {summaryData.perfect ? 'Lekcja perfekcyjna!' : 'Lekcja ukończona!'}
          </h1>
          <p className="text-sm sm:text-base font-semibold text-[#4B5563] mt-1.5">
            {session.mode === 'unit_jump'
              ? 'Brawo! Odblokowałeś cały dział!'
              : session.mode === 'endless_practice'
              ? 'Świetny trening przekrojowy ze wszystkich działów!'
              : 'Kolejny krok bliżej zdanego egzaminu EKA.01.'}
          </p>

          <div className="grid grid-cols-3 gap-3 w-full mt-8">
            <div className="rounded-2xl border-2 border-[#FFC800] bg-[#FFFBEB] overflow-hidden">
              <div className="bg-[#FFC800] text-[#5B3A00] text-[11px] font-extrabold py-1 uppercase tracking-wide">
                XP
              </div>
              <div className="py-3 font-display text-xl font-extrabold text-[#B45309] tabular-nums flex items-center justify-center gap-1">
                <Zap className="w-4 h-4 fill-[#FFC800] text-[#FFC800]" />+{summaryData.xpEarned}
              </div>
            </div>

            <div className="rounded-2xl border-2 border-[#58CC02] bg-[#F3FDE8] overflow-hidden">
              <div className="bg-[#58CC02] text-white text-[11px] font-extrabold py-1 uppercase tracking-wide">
                Celność
              </div>
              <div className="py-3 font-display text-xl font-extrabold text-[#3B7D00] tabular-nums">
                {summaryData.accuracy}%
              </div>
            </div>

            <div className="rounded-2xl border-2 border-[#1CB0F6] bg-[#EAF8FF] overflow-hidden">
              <div className="bg-[#1CB0F6] text-white text-[11px] font-extrabold py-1 uppercase tracking-wide">
                Klejnoty
              </div>
              <div className="py-3 font-display text-xl font-extrabold text-[#1174A5] tabular-nums flex items-center justify-center gap-1">
                <Gem className="w-4 h-4 text-[#1CB0F6] fill-[#DDF4FF]" />+{summaryData.gemsEarned}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="btn-tactile mt-8 w-full py-3.5 rounded-2xl bg-[#58CC02] hover:bg-[#4FBB00] border-b-4 border-[#46A302] text-white font-display font-extrabold text-[16px] tracking-wide"
          >
            Kontynuuj
          </button>
        </div>
      </div>
    );
  }

  const progressPct = Math.max(
    4,
    Math.min(100, Math.round(((completedSteps + (status === 'correct' && !currentEntry?.isRetry ? 1 : 0)) / Math.max(1, totalOriginal)) * 100))
  );

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col">
      {/* Top Progress Header */}
      <header className="w-full max-w-4xl mx-auto px-4 sm:px-6 pt-5 pb-3 flex items-center gap-4">
        <button
          type="button"
          onClick={() => setShowExitConfirm(true)}
          aria-label="Wyjdź z lekcji"
          className="p-2 -ml-2 rounded-xl text-[#9CA3AF] hover:bg-[#F3F4F6] hover:text-[#4B5563] transition-colors"
        >
          <X className="w-6 h-6" strokeWidth={2.6} />
        </button>

        {/* Chunky Duolingo Progress Bar */}
        <div className="flex-1 h-4 bg-[#E5E7EB] rounded-full overflow-hidden p-0">
          <div
            className="relative h-full rounded-full transition-all duration-300 ease-out"
            style={{
              width: `${progressPct}%`,
              backgroundColor: session.accentColor || '#58CC02',
            }}
          >
            <div className="absolute top-1 left-2 right-2 h-1 rounded-full bg-white/30" />
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Wycisz dźwięki' : 'Włącz dźwięki'}
          className="p-2 rounded-xl text-[#9CA3AF] hover:bg-[#F3F4F6] hover:text-[#4B5563] transition-colors"
        >
          {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </button>


      </header>

      {/* Main Question Area */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-6 pb-8">
        {currentQ && (
          <div
            key={`${currentIdx}-${currentQ.id}`}
            className="w-full max-w-2xl mx-auto pt-4 sm:pt-8 animate-duo-slide-up"
          >
            {/* Subtle mode/combo + source line */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-bold mb-2 min-h-[18px]">
              {currentEntry.isRetry ? (
                <span className="inline-flex items-center gap-1 text-[#D97706]">
                  <RotateCcw className="w-3.5 h-3.5" />
                  Poprzedni błąd — spróbuj ponownie
                </span>
              ) : combo >= 2 ? (
                <span className="inline-flex items-center gap-1 text-[#E07A00]">
                  <Flame className="w-3.5 h-3.5 fill-[#FF9600] text-[#FF9600]" />
                  {combo} z rzędu!
                </span>
              ) : (
                <span className="text-[#6B7280]">{session.title}</span>
              )}
              {currentQ.source ? (
                <span className="text-[#4F46E5] font-semibold">
                  · {currentQ.source}
                </span>
              ) : null}
            </div>

            <h2 className="font-display text-2xl sm:text-[26px] font-extrabold text-[#1F2937] leading-snug mb-6">
              {currentQ.prompt}
            </h2>

            {/* Question Type 1: Multiple Choice */}
            {currentQ.type === 'multiple_choice' && (
              <div className="flex flex-col gap-3">
                {currentQ.options.map((opt, idx) => {
                  const selected = selectedChoice === idx;
                  const isCorrectOpt = idx === currentQ.correctIndex;
                  let cardClass =
                    'bg-white border-[#E5E7EB] text-[#1F2937] hover:bg-[#F9FAFB]';
                  if (status === 'idle' && selected) {
                    cardClass =
                      'bg-[#DDF4FF] border-[#1CB0F6] text-[#1174A5]';
                  } else if (status !== 'idle') {
                    if (isCorrectOpt) {
                      cardClass = 'bg-[#D7FFB8] border-[#58CC02] text-[#2F6A00]';
                    } else if (selected && !isCorrectOpt) {
                      cardClass = 'bg-[#FFDFE0] border-[#FF4B4B] text-[#B91C1C]';
                    } else {
                      cardClass = 'bg-white border-[#E5E7EB] text-[#9CA3AF] opacity-75';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={status !== 'idle'}
                      onClick={() => {
                        playSound('select', soundEnabled);
                        setSelectedChoice(idx);
                      }}
                      className={`btn-tactile w-full text-left px-4 py-3.5 sm:py-4 rounded-2xl border-2 border-b-4 flex items-center gap-3.5 font-semibold text-[15px] sm:text-base transition-colors ${cardClass}`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center text-xs font-extrabold tabular-nums shrink-0 ${
                          selected && status === 'idle'
                            ? 'border-[#1CB0F6] text-[#1899D6] bg-white'
                            : status !== 'idle' && isCorrectOpt
                            ? 'border-[#58CC02] text-[#46A302] bg-white'
                            : 'border-[#E5E7EB] text-[#9CA3AF]'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="leading-snug">{opt}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Question Type 2: True / False */}
            {currentQ.type === 'true_false' && (
              <div className="flex flex-col gap-5">
                <div className="rounded-3xl border-2 border-[#E5E7EB] bg-[#F9FAFB] p-5 flex items-center gap-4">
                  <MascotImage mood="encourage" className="w-20 h-20 shrink-0 hidden sm:block" />
                  <p className="text-sm sm:text-base font-medium text-[#374151] leading-relaxed">
                    Oceń, czy powyższe stwierdzenie jest zgodne z przepisami obowiązującymi na egzaminie EKA.01.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    { value: true, label: 'Prawda', shortcut: '1' },
                    { value: false, label: 'Fałsz', shortcut: '2' },
                  ].map((item) => {
                    const selected = selectedBool === item.value;
                    const isRight = item.value === currentQ.correct;
                    let cls = 'bg-white border-[#E5E7EB] text-[#1F2937] hover:bg-[#F9FAFB]';
                    if (status === 'idle' && selected) {
                      cls = 'bg-[#DDF4FF] border-[#1CB0F6] text-[#1174A5]';
                    } else if (status !== 'idle') {
                      if (isRight) cls = 'bg-[#D7FFB8] border-[#58CC02] text-[#2F6A00]';
                      else if (selected) cls = 'bg-[#FFDFE0] border-[#FF4B4B] text-[#B91C1C]';
                      else cls = 'bg-white border-[#E5E7EB] text-[#9CA3AF] opacity-70';
                    }

                    return (
                      <button
                        key={item.label}
                        type="button"
                        disabled={status !== 'idle'}
                        onClick={() => {
                          playSound('select', soundEnabled);
                          setSelectedBool(item.value);
                        }}
                        className={`btn-tactile px-5 py-6 rounded-2xl border-2 border-b-4 font-display font-extrabold text-xl flex items-center justify-center gap-3 ${cls}`}
                      >
                        <span className="w-7 h-7 rounded-lg border-2 border-current/25 text-xs font-extrabold flex items-center justify-center">
                          {item.shortcut}
                        </span>
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Question Type 3: Fill in the Blank */}
            {currentQ.type === 'fill_blank' && (
              <div className="flex flex-col gap-7">
                <div className="rounded-3xl border-2 border-[#E5E7EB] bg-[#F9FAFB] p-6 text-lg sm:text-xl font-semibold text-[#1F2937] leading-relaxed">
                  <span>{currentQ.before}</span>
                  <button
                    type="button"
                    onClick={() => status === 'idle' && setSelectedWord(null)}
                    className={`inline-flex items-center justify-center min-w-[120px] px-3 py-1 mx-1.5 rounded-xl border-2 border-b-[3px] font-display font-extrabold transition-colors align-baseline ${
                      selectedWord
                        ? status === 'idle'
                          ? 'bg-[#DDF4FF] border-[#1CB0F6] text-[#1174A5]'
                          : status === 'correct'
                          ? 'bg-[#D7FFB8] border-[#58CC02] text-[#2F6A00]'
                          : 'bg-[#FFDFE0] border-[#FF4B4B] text-[#B91C1C]'
                        : 'bg-white border-dashed border-[#9CA3AF] text-transparent select-none'
                    }`}
                  >
                    {selectedWord || '_____'}
                  </button>
                  <span>{currentQ.after}</span>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  {currentQ.options.map((word) => {
                    const chosen = selectedWord === word;
                    return (
                      <button
                        key={word}
                        type="button"
                        disabled={status !== 'idle'}
                        onClick={() => {
                          playSound('select', soundEnabled);
                          setSelectedWord(word);
                        }}
                        className={`btn-tactile px-5 py-3 rounded-2xl border-2 border-b-4 font-bold text-[15px] transition-colors ${
                          chosen
                            ? 'bg-[#E5E7EB] border-[#D1D5DB] text-[#9CA3AF]'
                            : 'bg-white border-[#E5E7EB] text-[#1F2937] hover:bg-[#F9FAFB]'
                        }`}
                      >
                        {word}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Question Type 4: Match Pairs */}
            {currentQ.type === 'match_pairs' && (
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="flex flex-col gap-3">
                  {currentQ.pairs.map((pair, pairIdx) => {
                    const matched = matchedIndices.includes(pairIdx);
                    const selected = activeLeftIdx === pairIdx;
                    const wrong = wrongPairKey?.startsWith(`${pairIdx}|`);

                    return (
                      <button
                        key={pairIdx}
                        type="button"
                        disabled={matched || status !== 'idle'}
                        onClick={() => handleSelectLeft(pairIdx)}
                        className={`btn-tactile min-h-[64px] px-3.5 py-3 rounded-2xl border-2 border-b-4 text-sm sm:text-[15px] font-bold leading-snug text-center transition-colors ${
                          matched
                            ? 'bg-[#F0FCE6] border-[#B6E88D] text-[#58A700] opacity-75'
                            : wrong
                            ? 'bg-[#FFDFE0] border-[#FF4B4B] text-[#B91C1C] animate-duo-shake'
                            : selected
                            ? 'bg-[#DDF4FF] border-[#1CB0F6] text-[#1174A5]'
                            : 'bg-white border-[#E5E7EB] text-[#1F2937] hover:bg-[#F9FAFB]'
                        }`}
                      >
                        {pair.left}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col gap-3">
                  {shuffledRightPairs.map((item) => {
                    const matched = matchedIndices.includes(item.pairIdx);
                    const wrong = wrongPairKey?.endsWith(`|${item.pairIdx}`);

                    return (
                      <button
                        key={item.pairIdx}
                        type="button"
                        disabled={matched || status !== 'idle'}
                        onClick={() => handleSelectRight(item.pairIdx)}
                        className={`btn-tactile min-h-[64px] px-3.5 py-3 rounded-2xl border-2 border-b-4 text-sm sm:text-[15px] font-semibold leading-snug text-center transition-colors ${
                          matched
                            ? 'bg-[#F0FCE6] border-[#B6E88D] text-[#58A700] opacity-75'
                            : wrong
                            ? 'bg-[#FFDFE0] border-[#FF4B4B] text-[#B91C1C] animate-duo-shake'
                            : 'bg-white border-[#E5E7EB] text-[#374151] hover:bg-[#F9FAFB]'
                        }`}
                      >
                        {item.text}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Question Type 5: Order Steps */}
            {currentQ.type === 'order_steps' && (
              <div className="flex flex-col gap-5">
                {/* Selected Order Slots */}
                <div className="rounded-3xl border-2 border-dashed border-[#CBD5E1] bg-[#F9FAFB] p-4 min-h-[150px] flex flex-col gap-2">
                  {orderedIndices.length === 0 ? (
                    <p className="text-sm text-[#9CA3AF] font-semibold text-center my-auto py-8">
                      Klikaj etapy poniżej, aby ułożyć je we właściwej kolejności
                    </p>
                  ) : (
                    orderedIndices.map((shuffledIdx, seqIdx) => {
                      const step = shuffledSteps[shuffledIdx];
                      return (
                        <button
                          key={shuffledIdx}
                          type="button"
                          disabled={status !== 'idle'}
                          onClick={() =>
                            setOrderedIndices((prev) =>
                              prev.filter((item) => item !== shuffledIdx)
                            )
                          }
                          className="btn-tactile w-full text-left px-4 py-2.5 rounded-xl bg-[#DDF4FF] border-2 border-b-[3px] border-[#1CB0F6] text-[#1174A5] font-semibold text-sm flex items-center gap-3"
                        >
                          <span className="w-6 h-6 rounded-full bg-white text-[#1899D6] text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums">
                            {seqIdx + 1}
                          </span>
                          <span>{step?.text}</span>
                        </button>
                      );
                    })
                  )}
                </div>

                {/* Available Steps Pool */}
                <div className="flex flex-col gap-2.5">
                  {shuffledSteps.map((step, shuffledIdx) => {
                    const used = orderedIndices.includes(shuffledIdx);
                    if (used) return null;
                    return (
                      <button
                        key={shuffledIdx}
                        type="button"
                        disabled={status !== 'idle'}
                        onClick={() => {
                          playSound('select', soundEnabled);
                          setOrderedIndices((prev) => [...prev, shuffledIdx]);
                        }}
                        className="btn-tactile w-full text-left px-4 py-3 rounded-2xl bg-white border-2 border-b-4 border-[#E5E7EB] hover:bg-[#F9FAFB] text-[#1F2937] font-semibold text-sm"
                      >
                        {step.text}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Bottom Check / Feedback Drawer */}
      <footer
        className={`border-t-2 transition-colors duration-200 ${
          status === 'correct'
            ? 'bg-[#D7FFB8] border-[#B6E88D]'
            : status === 'wrong'
            ? 'bg-[#FFDFE0] border-[#FFB3B5]'
            : 'bg-white border-[#E5E7EB]'
        }`}
      >
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {status === 'idle' ? (
            <>
              <button
                type="button"
                onClick={handleSkip}
                className="btn-tactile hidden sm:inline-flex px-6 py-3 rounded-2xl border-2 border-b-4 border-[#E5E7EB] bg-white text-[#6B7280] font-display font-bold text-[15px] hover:bg-[#F9FAFB]"
              >
                Pomiń
              </button>

              <button
                type="button"
                disabled={!canCheck}
                onClick={evaluateCurrent}
                className={`btn-tactile w-full sm:w-auto sm:min-w-[180px] px-8 py-3.5 rounded-2xl font-display font-extrabold text-[15px] tracking-wide border-b-4 ${
                  canCheck
                    ? 'bg-[#58CC02] hover:bg-[#4FBB00] border-[#46A302] text-white'
                    : 'bg-[#E5E7EB] border-[#D1D5DB] text-[#9CA3AF] cursor-not-allowed'
                }`}
              >
                Sprawdź
              </button>
            </>
          ) : (
            <>
              <div className="flex items-start gap-3.5 min-w-0">
                <div
                  className={`w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 ${
                    status === 'correct' ? 'text-[#58CC02]' : 'text-[#FF4B4B]'
                  }`}
                >
                  {status === 'correct' ? (
                    <CheckCircle2 className="w-8 h-8" strokeWidth={2.5} />
                  ) : (
                    <XCircle className="w-8 h-8" strokeWidth={2.5} />
                  )}
                </div>

                <div className="min-w-0">
                  <p
                    className={`font-display text-xl font-extrabold ${
                      status === 'correct' ? 'text-[#3B7D00]' : 'text-[#B91C1C]'
                    }`}
                  >
                    {status === 'correct' ? praiseText : 'Sprawdź poprawną odpowiedź:'}
                  </p>
                  {status === 'wrong' && currentQ && (
                    <p className="text-sm font-bold text-[#991B1B] mt-0.5 leading-snug">
                      {getQuestionDisplayAnswer(currentQ)}
                    </p>
                  )}
                  {currentQ && (
                    <p
                      className={`text-sm mt-1 leading-snug ${
                        status === 'correct' ? 'text-[#2F6A00]' : 'text-[#7F1D1D]'
                      }`}
                    >
                      {currentQ.explanation}
                      {currentQ.legalRef ? (
                        <span className="font-mono text-xs opacity-85 ml-1.5">
                          ({currentQ.legalRef})
                        </span>
                      ) : null}
                      {currentQ.source ? (
                        <span className="text-xs font-semibold opacity-80 ml-1.5">
                          · {currentQ.source}
                        </span>
                      ) : null}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleContinue}
                className={`btn-tactile w-full sm:w-auto sm:min-w-[170px] px-8 py-3.5 rounded-2xl border-b-4 text-white font-display font-extrabold text-[15px] tracking-wide shrink-0 ${
                  status === 'correct'
                    ? 'bg-[#58CC02] hover:bg-[#4FBB00] border-[#46A302]'
                    : 'bg-[#FF4B4B] hover:bg-[#E83B3B] border-[#EA2B2B]'
                }`}
              >
                {status === 'correct' ? 'Dalej' : 'Rozumiem'}
              </button>
            </>
          )}
        </div>
      </footer>

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-60 bg-black/45 flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white border-2 border-[#E5E7EB] p-6 text-center animate-duo-pop">
            <MascotImage mood="encourage" className="w-28 h-28 mx-auto" />
            <h3 className="font-display text-2xl font-extrabold text-[#1F2937] mt-2">
              Zakończyć lekcję?
            </h3>
            <p className="text-sm text-[#6B7280] mt-1.5 leading-relaxed">
              Postęp z bieżącej sesji nie zostanie zapisany, ale ukończone wcześniej lekcje są bezpieczne.
            </p>
            <div className="flex flex-col gap-2.5 mt-6">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="btn-tactile w-full py-3 rounded-2xl bg-[#1CB0F6] border-b-4 border-[#1899D6] text-white font-display font-extrabold text-[15px]"
              >
                Zostaję i uczę się dalej
              </button>
              <button
                type="button"
                onClick={onExit}
                className="w-full py-2.5 rounded-2xl text-[#EA2B2B] font-display font-bold text-sm hover:bg-[#FFF0F0] transition-colors"
              >
                Wyjdź
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
