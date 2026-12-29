import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Flag,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { ALL_QUESTIONS, UNITS, shuffleArray } from '../data/eka01Data';
import { ExamHistoryItem, MultipleChoiceQuestion, UserState } from '../types';
import { playSound } from '../utils/sound';
import { MascotImage } from './MascotImage';

interface ExamSimulatorProps {
  state: UserState;
  onFinishExam: (result: ExamHistoryItem, wrongQuestionIds: string[]) => void;
}

type ExamModeConfig = {
  id: 'quick' | 'half' | 'full' | 'cke';
  title: string;
  count: number;
  minutes: number;
  description: string;
  onlyCke?: boolean;
};

const EXAM_MODES: ExamModeConfig[] = [
  {
    id: 'cke',
    title: 'Arkusze CKE (A.68 / AU.68 / EKA.01)',
    count: 25,
    minutes: 35,
    description: 'Pytania z oficjalnych sesji pisemnych i praktycznych',
    onlyCke: true,
  },
  {
    id: 'quick',
    title: 'Szybki sprawdzian',
    count: 10,
    minutes: 15,
    description: 'Idealny na krótką przerwę w nauce',
  },
  {
    id: 'half',
    title: 'Półegzamin CKE',
    count: 20,
    minutes: 30,
    description: 'Przekrój ze wszystkich 7 działów',
  },
  {
    id: 'full',
    title: 'Pełny arkusz EKA.01',
    count: 40,
    minutes: 60,
    description: 'Format 1:1 egzaminu pisemnego CKE',
  },
];

// Convert compatible questions (MCQ + True/False + FillBlank) into authentic 4-option / 2-option exam items
interface ExamQuestionItem {
  id: string;
  unitId: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  legalRef?: string;
  source?: string;
}

function buildExamPool(): ExamQuestionItem[] {
  const items: ExamQuestionItem[] = [];
  for (const q of ALL_QUESTIONS) {
    if (q.type === 'multiple_choice') {
      const m = q as MultipleChoiceQuestion;
      items.push({
        id: m.id,
        unitId: m.unitId,
        prompt: m.prompt,
        options: m.options,
        correctIndex: m.correctIndex,
        explanation: m.explanation,
        legalRef: m.legalRef,
        source: m.source,
      });
    } else if (q.type === 'fill_blank') {
      items.push({
        id: q.id,
        unitId: q.unitId,
        prompt: `${q.before} [ ... ] ${q.after}`,
        options: q.options,
        correctIndex: q.options.indexOf(q.correctOption),
        explanation: q.explanation,
        legalRef: q.legalRef,
        source: q.source,
      });
    } else if (q.type === 'true_false') {
      items.push({
        id: q.id,
        unitId: q.unitId,
        prompt: `Oceń prawdziwość zdania: „${q.prompt}”`,
        options: ['Prawda', 'Fałsz'],
        correctIndex: q.correct ? 0 : 1,
        explanation: q.explanation,
        legalRef: q.legalRef,
        source: q.source,
      });
    }
  }
  return items;
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ExamSimulator({ state, onFinishExam }: ExamSimulatorProps) {
  const pool = useMemo(() => buildExamPool(), []);
  const [stage, setStage] = useState<'setup' | 'running' | 'results'>('setup');
  const [examQuestions, setExamQuestions] = useState<ExamQuestionItem[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [remainingSec, setRemainingSec] = useState(0);
  const [totalDurationSec, setTotalDurationSec] = useState(0);
  const [lastResult, setLastResult] = useState<ExamHistoryItem | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('wrong');

  const submitExam = useCallback(() => {
    const correctCount = examQuestions.reduce(
      (acc, q, idx) => acc + (answers[idx] === q.correctIndex ? 1 : 0),
      0
    );
    const wrongIds = examQuestions
      .filter((q, idx) => answers[idx] !== q.correctIndex)
      .map((q) => q.id);

    const percentage = Math.round((correctCount / Math.max(1, examQuestions.length)) * 100);
    const passed = percentage >= 50;
    const durationSec = Math.max(1, totalDurationSec - remainingSec);

    const item: ExamHistoryItem = {
      id: `exam-${Date.now()}`,
      date: new Date().toLocaleDateString('pl-PL'),
      totalQuestions: examQuestions.length,
      correctCount,
      percentage,
      passed,
      durationSec,
    };

    setLastResult(item);
    setStage('results');
    setReviewFilter(wrongIds.length > 0 ? 'wrong' : 'all');
    playSound(passed ? 'complete' : 'wrong', state.soundEnabled);
    onFinishExam(item, wrongIds);
  }, [examQuestions, answers, totalDurationSec, remainingSec, onFinishExam, state.soundEnabled]);

  useEffect(() => {
    if (stage !== 'running') return;
    if (remainingSec <= 0) {
      submitExam();
      return;
    }
    const timer = window.setInterval(() => {
      setRemainingSec((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage, remainingSec, submitExam]);

  const startExam = (config: ExamModeConfig) => {
    const sourcePool = config.onlyCke ? pool.filter((q) => Boolean(q.source)) : pool;
    const chosen = shuffleArray(sourcePool).slice(0, Math.min(config.count, sourcePool.length));
    setExamQuestions(chosen);
    setAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setRemainingSec(config.minutes * 60);
    setTotalDurationSec(config.minutes * 60);
    setStage('running');
    playSound('click', state.soundEnabled);
  };

  if (stage === 'setup') {
    const ckeCount = pool.filter((q) => Boolean(q.source)).length;
    return (
      <div className="w-full max-w-[740px] mx-auto px-4 py-6 pb-28 lg:pb-16">
        <div className="rounded-3xl border-2 border-[#E5E7EB] bg-[#F9FAFB] p-6 flex flex-col sm:flex-row items-center gap-5 mb-7">
          <MascotImage mood="exam" className="w-28 h-28 shrink-0" />
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1F2937] leading-tight">
              Symulator egzaminu CKE EKA.01
            </h1>
            <p className="text-sm text-[#4B5563] mt-1.5 leading-relaxed">
              Prawdziwy test pisemny to 40 pytań w 60 minut (próg zdania: 50%). Możesz wybrać też dedykowany tryb z pytaniami z oficjalnych arkuszy CKE (A.68 / AU.68 / EKA.01).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {EXAM_MODES.map((mode) => {
            const availableCount = mode.onlyCke ? Math.min(mode.count, ckeCount) : mode.count;
            const btnClass =
              mode.id === 'cke'
                ? 'bg-[#4F46E5] border-[#3730A3] hover:bg-[#4338CA]'
                : mode.id === 'full'
                ? 'bg-[#58CC02] border-[#46A302] hover:bg-[#4FBB00]'
                : 'bg-[#1CB0F6] border-[#1899D6] hover:bg-[#14A3E8]';
            return (
              <div
                key={mode.id}
                className="rounded-2xl border-2 border-[#E5E7EB] bg-white p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#1F2937]">
                    {mode.title}
                  </h2>
                  <p className="text-xs font-semibold text-[#6B7280] mt-1 tabular-nums">
                    {availableCount} pytań · {mode.minutes} min
                  </p>
                  <p className="text-sm text-[#4B5563] mt-3 leading-snug">
                    {mode.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startExam(mode)}
                  className={`btn-tactile w-full py-2.5 rounded-2xl border-b-4 text-white font-display font-bold text-sm ${btnClass}`}
                >
                  Rozpocznij
                </button>
              </div>
            );
          })}
        </div>

        {state.examHistory.length > 0 && (
          <section className="rounded-2xl border-2 border-[#E5E7EB] bg-white p-5">
            <h3 className="font-display text-lg font-bold text-[#1F2937] mb-3">
              Ostatnie podejścia
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="text-xs text-[#6B7280] border-b border-[#E5E7EB]">
                    <th className="py-2 pr-3 font-semibold">Data</th>
                    <th className="py-2 pr-3 font-semibold">Arkusz</th>
                    <th className="py-2 pr-3 font-semibold">Wynik</th>
                    <th className="py-2 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {state.examHistory.slice(0, 6).map((item) => (
                    <tr key={item.id} className="border-b border-[#F3F4F6] last:border-0">
                      <td className="py-2.5 pr-3 text-[#4B5563] tabular-nums">{item.date}</td>
                      <td className="py-2.5 pr-3 text-[#1F2937] font-semibold tabular-nums">
                        {item.correctCount}/{item.totalQuestions}
                      </td>
                      <td className="py-2.5 pr-3 font-bold tabular-nums text-[#1F2937]">
                        {item.percentage}%
                      </td>
                      <td
                        className={`py-2.5 font-bold ${
                          item.passed ? 'text-[#3B7D00]' : 'text-[#B91C1C]'
                        }`}
                      >
                        {item.passed ? 'Zdany' : 'Niezdany'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    );
  }

  if (stage === 'running') {
    const q = examQuestions[currentIdx];
    const answeredCount = Object.keys(answers).length;
    const isLowTime = remainingSec < 120;

    return (
      <div className="w-full max-w-[820px] mx-auto px-4 py-5 pb-28 lg:pb-16">
        {/* Exam Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b-2 border-[#E5E7EB] mb-5">
          <div>
            <p className="text-xs font-bold text-[#6B7280] tabular-nums">
              Pytanie {currentIdx + 1} z {examQuestions.length} · Udzielono {answeredCount} odpowiedzi
            </p>
            <h2 className="font-display text-lg font-extrabold text-[#1F2937]">
              Arkusz próbny EKA.01
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 font-mono text-base font-bold tabular-nums px-3 py-1.5 rounded-xl border-2 ${
                isLowTime
                  ? 'border-[#FF4B4B] bg-[#FFF0F0] text-[#B91C1C]'
                  : 'border-[#E5E7EB] bg-[#F9FAFB] text-[#1F2937]'
              }`}
            >
              <Clock className="w-4 h-4" />
              {formatTimer(remainingSec)}
            </span>

            <button
              type="button"
              onClick={submitExam}
              className="btn-tactile px-4 py-2 rounded-xl bg-[#58CC02] border-b-[3px] border-[#46A302] text-white font-display font-bold text-sm whitespace-nowrap"
            >
              Zakończ i sprawdź
            </button>
          </div>
        </div>

        {/* Question Card */}
        {q && (
          <div className="rounded-3xl border-2 border-[#E5E7EB] bg-white p-5 sm:p-6 mb-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-bold">
                <span className="text-[#1899D6]">
                  {UNITS.find((u) => u.id === q.unitId)?.title ?? 'EKA.01'}
                </span>
                {q.source ? (
                  <span className="text-[#4F46E5] font-semibold">· {q.source}</span>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() =>
                  setFlagged((prev) => ({ ...prev, [currentIdx]: !prev[currentIdx] }))
                }
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg transition-colors ${
                  flagged[currentIdx]
                    ? 'bg-[#FFF7E0] text-[#B45309]'
                    : 'text-[#6B7280] hover:bg-[#F3F4F6]'
                }`}
              >
                <Flag className="w-3.5 h-3.5" fill={flagged[currentIdx] ? '#F59E0B' : 'none'} />
                {flagged[currentIdx] ? 'Oznaczone' : 'Oznacz do sprawdzenia'}
              </button>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#1F2937] leading-snug mb-5">
              {q.prompt}
            </h3>

            <div className="flex flex-col gap-3">
              {q.options.map((opt, oIdx) => {
                const selected = answers[currentIdx] === oIdx;
                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => {
                      playSound('select', state.soundEnabled);
                      setAnswers((prev) => ({ ...prev, [currentIdx]: oIdx }));
                    }}
                    className={`btn-tactile w-full text-left px-4 py-3.5 rounded-2xl border-2 border-b-4 flex items-center gap-3.5 text-[15px] font-semibold transition-colors ${
                      selected
                        ? 'bg-[#DDF4FF] border-[#1CB0F6] text-[#1174A5]'
                        : 'bg-white border-[#E5E7EB] text-[#1F2937] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center text-xs font-extrabold shrink-0 ${
                        selected
                          ? 'border-[#1CB0F6] text-[#1899D6] bg-white'
                          : 'border-[#E5E7EB] text-[#9CA3AF]'
                      }`}
                    >
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-[#F3F4F6]">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="btn-tactile px-5 py-2.5 rounded-2xl border-2 border-b-4 border-[#E5E7EB] bg-white text-[#4B5563] font-bold text-sm disabled:opacity-40"
              >
                Poprzednie
              </button>

              {currentIdx < examQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1))}
                  className="btn-tactile px-6 py-2.5 rounded-2xl bg-[#1CB0F6] border-b-4 border-[#1899D6] text-white font-display font-bold text-sm"
                >
                  Następne
                </button>
              ) : (
                <button
                  type="button"
                  onClick={submitExam}
                  className="btn-tactile px-6 py-2.5 rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] text-white font-display font-bold text-sm"
                >
                  Oddaj arkusz
                </button>
              )}
            </div>
          </div>
        )}

        {/* Question Navigator Grid */}
        <div className="rounded-2xl border-2 border-[#E5E7EB] bg-white p-4">
          <p className="text-xs font-bold text-[#6B7280] mb-3">Nawigator pytań</p>
          <div className="flex flex-wrap gap-1.5">
            {examQuestions.map((_, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered = answers[idx] !== undefined;
              const isFlag = Boolean(flagged[idx]);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-9 h-9 rounded-xl border-2 text-xs font-extrabold tabular-nums transition-colors ${
                    isCurrent
                      ? 'bg-[#1CB0F6] border-[#1899D6] text-white'
                      : isFlag
                      ? 'bg-[#FFF7E0] border-[#F59E0B] text-[#B45309]'
                      : isAnswered
                      ? 'bg-[#EEFAD9] border-[#58CC02] text-[#3B7D00]'
                      : 'bg-white border-[#E5E7EB] text-[#6B7280] hover:bg-[#F3F4F6]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Results Screen
  if (!lastResult) return null;

  const unitStats = UNITS.map((unit) => {
    const qs = examQuestions
      .map((q, idx) => ({ q, idx }))
      .filter((x) => x.q.unitId === unit.id);
    const correct = qs.filter((x) => answers[x.idx] === x.q.correctIndex).length;
    return {
      unit,
      total: qs.length,
      correct,
      pct: qs.length > 0 ? Math.round((correct / qs.length) * 100) : null,
    };
  }).filter((s) => s.total > 0);

  const visibleReview = examQuestions
    .map((q, idx) => ({ q, idx, userAns: answers[idx], isCorrect: answers[idx] === q.correctIndex }))
    .filter((item) => (reviewFilter === 'wrong' ? !item.isCorrect : true));

  return (
    <div className="w-full max-w-[780px] mx-auto px-4 py-6 pb-28 lg:pb-16">
      <div
        className={`rounded-3xl border-2 p-6 flex flex-col sm:flex-row items-center gap-5 mb-6 ${
          lastResult.passed
            ? 'border-[#58CC02] bg-[#F3FDE8]'
            : 'border-[#FF4B4B] bg-[#FFF0F0]'
        }`}
      >
        <MascotImage
          mood={lastResult.passed ? 'celebrate' : 'encourage'}
          className="w-28 h-28 shrink-0"
        />
        <div className="text-center sm:text-left">
          <p
            className={`text-sm font-extrabold ${
              lastResult.passed ? 'text-[#3B7D00]' : 'text-[#B91C1C]'
            }`}
          >
            {lastResult.passed
              ? 'Wynik pozytywny (próg CKE: 50%)'
              : 'Do zdania zabrakło kilku punktów (próg: 50%)'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1F2937] tabular-nums mt-1">
            {lastResult.percentage}% ({lastResult.correctCount}/{lastResult.totalQuestions})
          </h2>
          <p className="text-xs font-semibold text-[#4B5563] mt-1 tabular-nums">
            Czas rozwiązania: {formatTimer(lastResult.durationSec)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setStage('setup')}
          className="btn-tactile sm:ml-auto inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white border-2 border-b-4 border-[#E5E7EB] text-[#1F2937] font-display font-bold text-sm shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          Nowy egzamin
        </button>
      </div>

      {/* Per-unit Breakdown */}
      <section className="rounded-2xl border-2 border-[#E5E7EB] bg-white p-5 mb-6">
        <h3 className="font-display text-lg font-bold text-[#1F2937] mb-4">
          Wyniki według działów
        </h3>
        <div className="flex flex-col gap-3">
          {unitStats.map(({ unit, total, correct, pct }) => (
            <div key={unit.id} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-bold text-[#1F2937]">{unit.title}</span>
                <span className="font-bold text-[#4B5563] tabular-nums">
                  {correct}/{total} ({pct}%)
                </span>
              </div>
              <div className="h-2.5 bg-[#E5E7EB] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${pct ?? 0}%`,
                    backgroundColor: (pct ?? 0) >= 50 ? unit.color.primary : '#FF4B4B',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Answer Review */}
      <section>
        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 className="font-display text-lg font-bold text-[#1F2937]">
            Omówienie pytań
          </h3>
          <div className="flex items-center gap-1 p-1 bg-[#F3F4F6] rounded-xl">
            <button
              type="button"
              onClick={() => setReviewFilter('wrong')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                reviewFilter === 'wrong' ? 'bg-white text-[#1F2937] shadow-sm' : 'text-[#6B7280]'
              }`}
            >
              Błędne
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                reviewFilter === 'all' ? 'bg-white text-[#1F2937] shadow-sm' : 'text-[#6B7280]'
              }`}
            >
              Wszystkie
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {visibleReview.map(({ q, idx, userAns, isCorrect }) => (
            <div
              key={q.id}
              className={`rounded-2xl border-2 p-4 ${
                isCorrect ? 'border-[#B6E88D] bg-[#F7FEF1]' : 'border-[#FFB3B5] bg-[#FFF5F5]'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-[#58CC02] shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-[#FF4B4B] shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <p className="font-bold text-[#1F2937] text-sm sm:text-base leading-snug">
                    {idx + 1}. {q.prompt}
                  </p>
                  {!isCorrect && (
                    <p className="text-xs font-bold text-[#B91C1C] mt-1.5">
                      Twoja odpowiedź: {userAns !== undefined ? q.options[userAns] : 'brak odpowiedzi'}
                    </p>
                  )}
                  <p className="text-xs font-bold text-[#3B7D00] mt-0.5">
                    Poprawna: {q.options[q.correctIndex]}
                  </p>
                  <p className="text-xs text-[#4B5563] mt-1.5 leading-relaxed">
                    {q.explanation}
                    {q.legalRef ? ` (${q.legalRef})` : ''}
                    {q.source ? ` · ${q.source}` : ''}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
