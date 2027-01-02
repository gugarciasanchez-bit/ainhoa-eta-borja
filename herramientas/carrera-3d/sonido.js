// Motor, viento, golpes y avisos, hechos con Web Audio (sin archivos).
export function createSound() {
  let ctx, master, engine, second, filter, gain, wind, windGain, noise, muted = false;
  const tone = (f, t, len, type = 'sine', vol = .2, to = f) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(master); o.start(t); o.stop(t + len); };
  const burst = (len, vol, f, type = 'lowpass') => { const s = ctx.createBufferSource(), g = ctx.createGain(), q = ctx.createBiquadFilter(), t = ctx.currentTime; s.buffer = noise; q.type = type; q.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); s.connect(q).connect(g).connect(master); s.start(t, Math.random()); s.stop(t + len); };
  return {
    unlock() {
      if (!ctx) {
        const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ctx = new A(); master = ctx.createGain(); master.gain.value = muted ? 0 : .5; master.connect(ctx.destination);
        noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 500; gain = ctx.createGain(); gain.gain.value = 0; engine = ctx.createOscillator(); engine.type = 'sawtooth'; second = ctx.createOscillator(); second.type = 'square'; const half = ctx.createGain(); half.gain.value = .4; engine.connect(filter); second.connect(half).connect(filter); filter.connect(gain).connect(master); engine.start(); second.start();
        wind = ctx.createBufferSource(); wind.buffer = noise; wind.loop = true; const q = ctx.createBiquadFilter(); q.type = 'bandpass'; q.frequency.value = 700; q.Q.value = .4; windGain = ctx.createGain(); windGain.gain.value = 0; wind.connect(q).connect(windGain).connect(master); wind.start();
      }
      if (ctx.state === 'suspended') ctx.resume();
    },
    set(v, boost, running) { if (!ctx) return; const t = ctx.currentTime, gears = [0, 11, 19, 28, 38, 50, 99]; let g = 0; while (v > gears[g + 1]) g++; const f = 46 + (v - gears[g]) / (gears[g + 1] - gears[g]) * 62 + g * 7 + (boost ? 16 : 0); engine.frequency.setTargetAtTime(f, t, .05); second.frequency.setTargetAtTime(f / 2, t, .05); filter.frequency.setTargetAtTime(320 + v * 17 + (boost ? 700 : 0), t, .08); gain.gain.setTargetAtTime(running ? .13 : 0, t, .1); windGain.gain.setTargetAtTime(running ? Math.min(.2, v * v / 16000 + (boost ? .08 : 0)) : 0, t, .15); },
    play(name) { if (!ctx || muted) return; const t = ctx.currentTime; if (name === 'cuenta') tone(440, t, .22, 'triangle', .3); if (name === 'ya') tone(880, t, .6, 'triangle', .35); if (name === 'corazon') [784, 988, 1319, 1568].forEach((f, i) => tone(f, t + i * .06, .3, 'sine', .13)); if (name === 'recoge') { tone(1320, t, .12, 'sine', .13); tone(1980, t + .05, .22, 'sine', .11); } if (name === 'golpe') { burst(.22, .7, 380); tone(95, t, .2, 'sine', .5, 42); } if (name === 'turbo') burst(.6, .28, 1600, 'bandpass'); if (name === 'roce') tone(620, t, .16, 'triangle', .14, 940); if (name === 'meta') { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, t + i * .15, .42, 'triangle', .24)); burst(2.6, .28, 1900, 'bandpass'); } },
    mute(v) { muted = v; if (ctx) master.gain.setTargetAtTime(v ? 0 : .5, ctx.currentTime, .03); },
    close() { ctx?.close(); ctx = null; },
  };
}
