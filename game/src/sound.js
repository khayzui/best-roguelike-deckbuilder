// WebAudio-synthesised sound effects. No audio files.
let ctx = null;
let muted = false;

function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx?.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur = 0.12, type = 'sine', gain = 0.15, slide = 0, delay = 0) {
  const a = ac();
  if (!a || muted) return;
  const t = a.currentTime + delay;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}

export const sfx = {
  card() { tone(520, 0.08, 'triangle', 0.12, 240); },
  hit() { tone(160, 0.14, 'sawtooth', 0.18, -90); },
  block() { tone(240, 0.1, 'square', 0.08, 60); },
  coin() { tone(880, 0.09, 'sine', 0.12); tone(1320, 0.14, 'sine', 0.1, 0, 0.07); },
  hurt() { tone(110, 0.18, 'sawtooth', 0.16, -50); },
  power() { tone(330, 0.2, 'sine', 0.12, 330); tone(495, 0.24, 'sine', 0.08, 0, 0.06); },
  victory() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'triangle', 0.13, 0, i * 0.11)); },
  defeat() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.26, 'triangle', 0.12, 0, i * 0.13)); },
  click() { tone(660, 0.05, 'triangle', 0.07); },
};

export function toggleMute() { muted = !muted; return muted; }
export function isMuted() { return muted; }
