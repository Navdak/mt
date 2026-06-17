/** Tiny Web-Audio SFX engine (no asset downloads needed for the demo). */
let ctx: AudioContext | null = null;
const ensure = () => (ctx ??= new (window.AudioContext || (window as any).webkitAudioContext)());

function blip(freq: number, dur = 0.12, type: OscillatorType = "sine", gain = 0.06) {
  try {
    const ac = ensure();
    const o = ac.createOscillator(); const g = ac.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.value = gain; o.connect(g); g.connect(ac.destination);
    o.start(); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
    o.stop(ac.currentTime + dur);
  } catch { /* audio blocked until user gesture */ }
}

export const sfx = {
  select: () => blip(440, 0.08, "triangle"),
  lock:   () => blip(220, 0.18, "sawtooth"),
  correct:() => { blip(660, 0.12); setTimeout(() => blip(880, 0.16), 90); },
  wrong:  () => blip(120, 0.3, "square"),
  win:    () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => blip(f, 0.2, "triangle", 0.08), i * 120)),
};
