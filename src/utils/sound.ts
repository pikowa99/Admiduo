let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  delay = 0
) {
  const ctx = getCtx();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

  gain.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + delay + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + duration + 0.02);
}

export function playSound(
  effect: 'click' | 'select' | 'correct' | 'wrong' | 'complete' | 'claim' | 'match',
  enabled: boolean
) {
  if (!enabled) return;
  try {
    switch (effect) {
      case 'click':
        playTone(520, 0.045, 'triangle', 0.035);
        break;
      case 'select':
        playTone(620, 0.055, 'sine', 0.04);
        break;
      case 'match':
        playTone(587.33, 0.09, 'sine', 0.06, 0);
        playTone(880, 0.14, 'sine', 0.06, 0.06);
        break;
      case 'correct':
        playTone(523.25, 0.12, 'triangle', 0.07, 0);
        playTone(659.25, 0.14, 'triangle', 0.075, 0.07);
        playTone(783.99, 0.22, 'sine', 0.07, 0.14);
        break;
      case 'wrong':
        playTone(270, 0.14, 'sawtooth', 0.04, 0);
        playTone(210, 0.22, 'sawtooth', 0.035, 0.09);
        break;
      case 'claim':
        playTone(659.25, 0.1, 'triangle', 0.065, 0);
        playTone(987.77, 0.16, 'sine', 0.07, 0.07);
        playTone(1318.5, 0.22, 'sine', 0.06, 0.13);
        break;
      case 'complete':
        playTone(523.25, 0.14, 'triangle', 0.075, 0);
        playTone(659.25, 0.14, 'triangle', 0.075, 0.09);
        playTone(783.99, 0.14, 'triangle', 0.075, 0.18);
        playTone(1046.5, 0.36, 'sine', 0.085, 0.27);
        break;
    }
  } catch {
    // Ignored when audio context cannot start
  }
}
