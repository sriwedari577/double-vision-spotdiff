// audio.js — tiny WebAudio synth for find / miss / hint / win sounds.
// No audio files; every note is an oscillator started on a user gesture.

let ctx = null;
let muted = false;
let unlocked = false; // set on the first real user gesture

export function unlockAudio() {
  unlocked = true;
}

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type, gain) {
  if (!unlocked || muted) return;
  const ac = ensureContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playFind(combo) {
  const base = 660 + Math.min(combo, 8) * 45;
  tone(base, 0, 0.16, 'sine', 0.16);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.14);
}

export function playMiss() {
  tone(160, 0, 0.22, 'sawtooth', 0.07);
  tone(118, 0.05, 0.26, 'sawtooth', 0.06);
}

export function playHint() {
  tone(880, 0, 0.14, 'triangle', 0.12);
  tone(1174, 0.1, 0.2, 'triangle', 0.1);
}

export function playClick() {
  tone(520, 0, 0.07, 'triangle', 0.08);
}

export function playWin() {
  [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.3, 'triangle', 0.15));
}

export function playLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.32, 'triangle', 0.12));
}
