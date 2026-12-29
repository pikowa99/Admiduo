import { useState } from 'react';
import { Award } from 'lucide-react';
import { MascotFrame } from '../types';
import mascotHappy from '../assets/images/mascot_happy_1798567348798.jpg';
import mascotCelebrate from '../assets/images/mascot_celebrate_1798567348626.jpg';
import mascotEncourage from '../assets/images/mascot_encourage_1798567350530.jpg';
import mascotExam from '../assets/images/mascot_exam_1798567350534.jpg';

export type MascotMood = 'happy' | 'celebrate' | 'encourage' | 'exam';

const MASCOT_URLS: Record<MascotMood, string> = {
  happy: mascotHappy,
  celebrate: mascotCelebrate,
  encourage: mascotEncourage,
  exam: mascotExam,
};

const MASCOT_ALTS: Record<MascotMood, string> = {
  happy: 'Maskotka Lisek Edek z tabliczką i zielonym ptaszkiem',
  celebrate: 'Maskotka Lisek Edek świętująca ukończoną lekcję',
  encourage: 'Maskotka Lisek Edek z notatnikiem zachęcająca do nauki',
  exam: 'Maskotka Lisek Edek z dyplomem i pieczęcią urzędową',
};

export const FRAME_STYLES: Record<
  MascotFrame,
  { border: string; bg: string; label: string; price: number }
> = {
  emerald: {
    border: 'border-[#58CC02]',
    bg: 'bg-[#F0FCE6]',
    label: 'Szmaragdowa',
    price: 0,
  },
  azure: {
    border: 'border-[#1CB0F6]',
    bg: 'bg-[#EAF8FF]',
    label: 'Błękitna',
    price: 60,
  },
  gold: {
    border: 'border-[#FFC800]',
    bg: 'bg-[#FFF9E2]',
    label: 'Złota',
    price: 120,
  },
  ruby: {
    border: 'border-[#FF4B4B]',
    bg: 'bg-[#FFF0F0]',
    label: 'Rubinowa',
    price: 180,
  },
};

interface MascotImageProps {
  mood: MascotMood;
  className?: string;
  framed?: boolean;
  frame?: MascotFrame;
  blend?: boolean;
}

export function MascotImage({
  mood,
  className = 'w-28 h-28',
  framed = false,
  frame = 'emerald',
  blend = true,
}: MascotImageProps) {
  const [failed, setFailed] = useState(false);
  const frameStyle = FRAME_STYLES[frame];

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center rounded-2xl border-2 ${frameStyle.border} ${frameStyle.bg} text-[#1F2937] ${className}`}
        aria-label={MASCOT_ALTS[mood]}
      >
        <Award className="w-1/2 h-1/2 text-[#58CC02]" />
      </div>
    );
  }

  if (framed) {
    return (
      <div
        className={`rounded-3xl border-2 border-b-4 overflow-hidden p-1.5 ${frameStyle.border} ${frameStyle.bg} ${className}`}
      >
        <img
          src={MASCOT_URLS[mood]}
          alt={MASCOT_ALTS[mood]}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-contain rounded-2xl mix-blend-multiply"
        />
      </div>
    );
  }

  return (
    <img
      src={MASCOT_URLS[mood]}
      alt={MASCOT_ALTS[mood]}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-contain select-none ${blend ? 'mix-blend-multiply' : ''} ${className}`}
    />
  );
}
