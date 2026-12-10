import { InstrumentVoice, PENTATONIC_NOTES } from '../data/exhibitionData';

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

export function playSongLang(atTime?: number): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = atTime ?? ctx.currentTime;

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc1.type = 'triangle';
  osc2.type = 'sine';
  osc1.frequency.setValueAtTime(1080, now);
  osc1.frequency.exponentialRampToValueAtTime(760, now + 0.045);
  osc2.frequency.setValueAtTime(1780, now);
  osc2.frequency.exponentialRampToValueAtTime(1240, now + 0.04);

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1250, now);
  filter.Q.setValueAtTime(3.2, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.45, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + 0.13);
  osc2.stop(now + 0.13);
}

export function playInstrumentNote(
  voice: InstrumentVoice,
  hz: number,
  durationSec = 1.25
): void {
  if (voice === 'songlang') {
    playSongLang();
    return;
  }

  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const masterGain = ctx.createGain();
  masterGain.connect(ctx.destination);

  if (voice === 'kim') {
    // Warm hollow moon-lute pluck with woody body resonance
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'triangle';
    osc2.type = 'sawtooth';
    osc1.frequency.setValueAtTime(hz, now);
    osc2.frequency.setValueAtTime(hz * 2, now);

    // Subtle Southern ornament bend at attack
    osc1.frequency.setValueAtTime(hz * 0.97, now);
    osc1.frequency.exponentialRampToValueAtTime(hz, now + 0.07);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(550, now + durationSec);

    const g1 = ctx.createGain();
    const g2 = ctx.createGain();
    g1.gain.setValueAtTime(0.32, now);
    g2.gain.setValueAtTime(0.08, now);

    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.linearRampToValueAtTime(0.95, now + 0.012);
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    osc1.connect(g1);
    osc2.connect(g2);
    g1.connect(filter);
    g2.connect(filter);
    filter.connect(masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + durationSec + 0.05);
    osc2.stop(now + durationSec + 0.05);
    return;
  }

  if (voice === 'tranh') {
    // Bright crisp zither pluck with metallic harmonic shimmer
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(hz, now);
    osc2.frequency.setValueAtTime(hz * 3, now);

    // Gentle vibrato on decay
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(5.2, now);
    lfoGain.gain.setValueAtTime(2.5, now);
    lfo.connect(lfoGain);
    lfoGain.connect(osc1.frequency);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(4800, now);
    filter.frequency.exponentialRampToValueAtTime(950, now + durationSec);

    const g1 = ctx.createGain();
    const g2 = ctx.createGain();
    g1.gain.setValueAtTime(0.24, now);
    g2.gain.setValueAtTime(0.07, now);

    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.linearRampToValueAtTime(0.9, now + 0.008);
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + durationSec * 1.15);

    osc1.connect(g1);
    osc2.connect(g2);
    g1.connect(filter);
    g2.connect(filter);
    filter.connect(masterGain);

    lfo.start(now);
    osc1.start(now);
    osc2.start(now);
    lfo.stop(now + durationSec * 1.15 + 0.05);
    osc1.stop(now + durationSec * 1.15 + 0.05);
    osc2.stop(now + durationSec * 1.15 + 0.05);
    return;
  }

  if (voice === 'bau') {
    // Expressive monochord harmonic sine with bamboo-rod pitch bend
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();

    osc.type = 'sine';
    overtone.type = 'sine';

    osc.frequency.setValueAtTime(hz * 0.92, now);
    osc.frequency.exponentialRampToValueAtTime(hz, now + 0.16);
    osc.frequency.setValueAtTime(hz, now + 0.45);
    osc.frequency.exponentialRampToValueAtTime(hz * 1.03, now + 0.72);
    osc.frequency.exponentialRampToValueAtTime(hz, now + 0.98);

    overtone.frequency.setValueAtTime(hz * 2, now);

    lfo.frequency.setValueAtTime(4.8, now);
    lfoGain.gain.setValueAtTime(3.2, now);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.06, now);

    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.linearRampToValueAtTime(0.38, now + 0.06);
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + durationSec * 1.25);

    osc.connect(masterGain);
    overtone.connect(overGain);
    overGain.connect(masterGain);

    lfo.start(now);
    osc.start(now);
    overtone.start(now);
    lfo.stop(now + durationSec * 1.25 + 0.05);
    osc.stop(now + durationSec * 1.25 + 0.05);
    overtone.stop(now + durationSec * 1.25 + 0.05);
    return;
  }

  if (voice === 'guitar') {
    // Scalloped-fret warm guitar with deep Southern pitch bend ("nhấn phím lõm")
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'triangle';
    osc2.type = 'sawtooth';

    osc1.frequency.setValueAtTime(hz * 0.95, now);
    osc1.frequency.exponentialRampToValueAtTime(hz, now + 0.11);
    osc2.frequency.setValueAtTime(hz * 0.95, now);
    osc2.frequency.exponentialRampToValueAtTime(hz, now + 0.11);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2600, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + durationSec);

    const g1 = ctx.createGain();
    const g2 = ctx.createGain();
    g1.gain.setValueAtTime(0.3, now);
    g2.gain.setValueAtTime(0.11, now);

    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.linearRampToValueAtTime(0.9, now + 0.014);
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + durationSec * 1.1);

    osc1.connect(g1);
    osc2.connect(g2);
    g1.connect(filter);
    g2.connect(filter);
    filter.connect(masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + durationSec * 1.1 + 0.05);
    osc2.stop(now + durationSec * 1.1 + 0.05);
    return;
  }

  // Bowed Dan Co (nhị)
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(hz * 0.97, now);
  osc.frequency.linearRampToValueAtTime(hz, now + 0.14);

  lfo.frequency.setValueAtTime(5.6, now);
  lfoGain.gain.setValueAtTime(3.6, now);
  lfo.connect(lfoGain);
  lfoGain.connect(osc.frequency);

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(Math.min(1800, hz * 2.4), now);
  filter.Q.setValueAtTime(1.6, now);

  masterGain.gain.setValueAtTime(0.001, now);
  masterGain.gain.linearRampToValueAtTime(0.28, now + 0.18);
  masterGain.gain.setValueAtTime(0.24, now + durationSec * 0.7);
  masterGain.gain.exponentialRampToValueAtTime(0.001, now + durationSec * 1.2);

  osc.connect(filter);
  filter.connect(masterGain);

  lfo.start(now);
  osc.start(now);
  lfo.stop(now + durationSec * 1.2 + 0.05);
  osc.stop(now + durationSec * 1.2 + 0.05);
}

export function playPentatonicPhrase(
  voice: InstrumentVoice,
  onNoteActive: (noteId: string | null) => void
): () => void {
  const sequence = [
    { note: PENTATONIC_NOTES[0], delayMs: 0 },
    { note: PENTATONIC_NOTES[1], delayMs: 280 },
    { note: PENTATONIC_NOTES[2], delayMs: 560 },
    { note: PENTATONIC_NOTES[3], delayMs: 840 },
    { note: PENTATONIC_NOTES[4], delayMs: 1120 },
    { note: PENTATONIC_NOTES[5], delayMs: 1400 },
    { note: PENTATONIC_NOTES[2], delayMs: 1740 },
    { note: PENTATONIC_NOTES[0], delayMs: 2080 },
  ];

  const timers: number[] = [];

  sequence.forEach(({ note, delayMs }, idx) => {
    const t = window.setTimeout(() => {
      onNoteActive(note.id);
      playInstrumentNote(voice === 'songlang' ? 'kim' : voice, note.hz, 0.85);
      if (idx === 0 || idx === 4 || idx === sequence.length - 1) {
        playSongLang();
      }
    }, delayMs);
    timers.push(t);
  });

  const endTimer = window.setTimeout(() => {
    onNoteActive(null);
  }, 2650);
  timers.push(endTimer);

  return () => {
    timers.forEach((id) => window.clearTimeout(id));
    onNoteActive(null);
  };
}

export function playFeedbackChime(isCorrect: boolean): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const notes = isCorrect ? [392.0, 523.25] : [261.63, 220.0];
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + i * 0.11);
    gain.gain.setValueAtTime(0.001, now + i * 0.11);
    gain.gain.linearRampToValueAtTime(0.16, now + i * 0.11 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.11 + 0.32);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.11);
    osc.stop(now + i * 0.11 + 0.35);
  });
}
