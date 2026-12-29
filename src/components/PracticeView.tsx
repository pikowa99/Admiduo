import { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Infinity as InfinityIcon,
  Layers,
  RotateCcw,
} from 'lucide-react';
import { FLASHCARDS, QUESTION_BY_ID, UNITS } from '../data/eka01Data';
import { UserState } from '../types';
import { MascotImage } from './MascotImage';

interface PracticeViewProps {
  state: UserState;
  onStartMistakeReview: () => void;
  onStartMixedPractice: () => void;
  onClearMistakes: () => void;
}

export function PracticeView({
  state,
  onStartMistakeReview,
  onStartMixedPractice,
  onClearMistakes,
}: PracticeViewProps) {
  const [unitFilter, setUnitFilter] = useState<string>('all');
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const mistakeQuestions = useMemo(
    () => state.mistakeIds.map((id) => QUESTION_BY_ID[id]).filter(Boolean),
    [state.mistakeIds]
  );

  const filteredCards = useMemo(() => {
    if (unitFilter === 'all') return FLASHCARDS;
    return FLASHCARDS.filter((c) => c.unitId === unitFilter);
  }, [unitFilter]);

  const activeCard = filteredCards[cardIdx % Math.max(1, filteredCards.length)];

  return (
    <div className="w-full max-w-[740px] mx-auto px-4 py-6 pb-28 lg:pb-16 flex flex-col gap-7">
      <header>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1F2937]">
          Powtórki i fiszki
        </h1>
        <p className="text-sm text-[#6B7280] mt-1">
          Utrwal najtrudniejsze przepisy i ćwicz bez żadnych ograniczeń.
        </p>
      </header>

      {/* Top Practice Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Mistake Bank */}
        <section className="rounded-3xl border-2 border-[#E5E7EB] bg-white p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF0F0] flex items-center justify-center shrink-0">
              <RotateCcw className="w-6 h-6 text-[#FF4B4B]" strokeWidth={2.5} />
            </div>
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#1F2937]">
                Bank błędów
              </h2>
              <p className="text-sm text-[#4B5563] mt-0.5 leading-snug">
                {mistakeQuestions.length > 0
                  ? `Masz ${mistakeQuestions.length} ${mistakeQuestions.length === 1 ? 'pytanie' : 'pytań'} do ponownego przećwiczenia.`
                  : 'Czyste konto! Brak zapisanych błędów z lekcji.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={mistakeQuestions.length === 0}
              onClick={onStartMistakeReview}
              className={`btn-tactile flex-1 py-2.5 rounded-2xl border-b-4 font-display font-bold text-sm ${
                mistakeQuestions.length > 0
                  ? 'bg-[#FF4B4B] border-[#EA2B2B] text-white'
                  : 'bg-[#E5E7EB] border-[#D1D5DB] text-[#9CA3AF]'
              }`}
            >
              Powtórz błędy
            </button>
            {mistakeQuestions.length > 0 && (
              <button
                type="button"
                onClick={onClearMistakes}
                className="px-3 py-2.5 rounded-2xl text-xs font-bold text-[#6B7280] hover:bg-[#F3F4F6]"
              >
                Wyczyść
              </button>
            )}
          </div>
        </section>

        {/* Mixed Endless Practice */}
        <section className="rounded-3xl border-2 border-[#E5E7EB] bg-white p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#EEFAD9] flex items-center justify-center shrink-0">
              <InfinityIcon className="w-6 h-6 text-[#58CC02]" strokeWidth={2.6} />
            </div>
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#1F2937]">
                Trening mieszany
              </h2>
              <p className="text-sm text-[#4B5563] mt-0.5 leading-snug">
                Rozwiąż 8 losowych pytań ze wszystkich działów i zgarnij +20 XP.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onStartMixedPractice}
            className="btn-tactile w-full py-2.5 rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] text-white font-display font-bold text-sm"
          >
            Rozpocznij trening
          </button>
        </section>
      </div>

      {/* Interactive Flashcards */}
      <section className="rounded-3xl border-2 border-[#E5E7EB] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#1899D6]" strokeWidth={2.5} />
            <h2 className="font-display text-xl font-extrabold text-[#1F2937]">
              Fiszki egzaminacyjne
            </h2>
          </div>
          <span className="text-xs font-bold text-[#6B7280] tabular-nums">
            {filteredCards.length > 0 ? (cardIdx % filteredCards.length) + 1 : 0} / {filteredCards.length}
          </span>
        </div>

        {/* Unit Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-4">
          <button
            type="button"
            onClick={() => {
              setUnitFilter('all');
              setCardIdx(0);
              setFlipped(false);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
              unitFilter === 'all'
                ? 'bg-[#1CB0F6] text-white'
                : 'bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB]'
            }`}
          >
            Wszystkie
          </button>
          {UNITS.map((unit) => (
            <button
              key={unit.id}
              type="button"
              onClick={() => {
                setUnitFilter(unit.id);
                setCardIdx(0);
                setFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                unitFilter === unit.id
                  ? 'text-white'
                  : 'bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB]'
              }`}
              style={unitFilter === unit.id ? { backgroundColor: unit.color.primary } : undefined}
            >
              {unit.shortTitle}
            </button>
          ))}
        </div>

        {activeCard && (
          <>
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className={`btn-tactile w-full min-h-[210px] rounded-3xl border-2 border-b-[6px] p-6 sm:p-8 flex flex-col items-center justify-center text-center transition-colors ${
                flipped
                  ? 'bg-[#EAF8FF] border-[#1CB0F6] text-[#1174A5]'
                  : 'bg-[#F9FAFB] border-[#E5E7EB] text-[#1F2937] hover:bg-[#F3F4F6]'
              }`}
            >
              <span className="text-xs font-bold opacity-75 mb-2">
                {flipped
                  ? 'Odpowiedź (kliknij, aby obrócić)'
                  : `${UNITS.find((u) => u.id === activeCard.unitId)?.shortTitle ?? 'EKA.01'} · Kliknij, aby odsłonić`}
              </span>
              <p className="font-display text-xl sm:text-2xl font-extrabold leading-snug max-w-lg">
                {flipped ? activeCard.back : activeCard.front}
              </p>
              {flipped && activeCard.legalRef && (
                <span className="font-mono text-xs mt-3 opacity-80">
                  {activeCard.legalRef}
                </span>
              )}
            </button>

            <div className="flex items-center justify-between gap-3 mt-4">
              <button
                type="button"
                onClick={() => {
                  setCardIdx((i) => (i - 1 + filteredCards.length) % filteredCards.length);
                  setFlipped(false);
                }}
                className="btn-tactile inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border-2 border-b-4 border-[#E5E7EB] bg-white text-[#4B5563] font-bold text-sm"
              >
                <ChevronLeft className="w-4 h-4" />
                Poprzednia
              </button>

              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="px-4 py-2 text-sm font-bold text-[#1899D6] hover:underline"
              >
                {flipped ? 'Pokaż pytanie' : 'Pokaż odpowiedź'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setCardIdx((i) => (i + 1) % filteredCards.length);
                  setFlipped(false);
                }}
                className="btn-tactile inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[#1CB0F6] border-b-4 border-[#1899D6] text-white font-display font-bold text-sm"
              >
                Następna
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </section>

      {/* Friendly companion hint */}
      {mistakeQuestions.length === 0 && (
        <div className="flex items-center gap-4 px-2">
          <MascotImage mood="happy" className="w-16 h-16 shrink-0" />
          <p className="text-sm text-[#6B7280] leading-relaxed">
            Każda błędna odpowiedź w lekcjach lub egzaminie próbnym trafi automatycznie do Banku błędów powyżej, żebyś mógł do niej wrócić przed egzaminem.
          </p>
        </div>
      )}
    </div>
  );
}
