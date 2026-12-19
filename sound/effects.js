const audioFX = (() => {
  let context = null;
  let output = null;
  let muted = false;
  const active = new Set();

  const sounds = {
    throw: [[660, 0, 0.12, -180], [990, 0.025, 0.09, -240]],
    hit: [[440, 0, 0.13, -100], [880, 0.025, 0.10, -120]],
    note: [[1047, 0, 0.18, 30], [1568, 0.06, 0.16, 20]],
    full: [[784, 0, 0.15, 20], [988, 0.09, 0.15, 20], [1319, 0.18, 0.24, 30]],
    wave: [[392, 0, 0.3, 392], [784, 0.08, 0.28, 392], [1176, 0.16, 0.25, 196]],
    hurt: [[523, 0, 0.16, -100], [392, 0.10, 0.22, -80]],
    win: [[784, 0, 0.16, 10], [988, 0.12, 0.16, 10], [1175, 0.24, 0.16, 10], [1568, 0.36, 0.3, 20]]
  };

  function unlock() {
    try {
      if (!context) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        context = new AudioContext();
        output = context.createGain();
        output.gain.value = muted ? 0 : 0.12;
        output.connect(context.destination);
      }
      if (context.state === 'suspended') {
        const resumed = context.resume();
        if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
      }
    } catch (_) {
      context = null;
      output = null;
    }
  }

  function play(kind) {
    if (!context || !output || muted || context.state !== 'running' ||
        !Object.prototype.hasOwnProperty.call(sounds, kind)) return;
    try {
      const now = context.currentTime;
      for (const [frequency, delay, duration, glide] of sounds[kind]) {
        const start = now + delay;
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequency, start);
        oscillator.frequency.exponentialRampToValueAtTime(frequency + glide, start + duration);
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.18, start + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
        oscillator.connect(gain);
        gain.connect(output);
        active.add(oscillator);
        oscillator.onended = () => {
          active.delete(oscillator);
          oscillator.disconnect();
          gain.disconnect();
        };
        oscillator.start(start);
        oscillator.stop(start + duration);
      }
    } catch (_) {
      // Audio is optional; a browser audio failure must not interrupt the game.
    }
  }

  function mute(value) {
    muted = Boolean(value);
    if (!context || !output) return;
    try {
      output.gain.setValueAtTime(muted ? 0 : 0.12, context.currentTime);
      if (muted) {
        for (const oscillator of active) oscillator.stop();
        active.clear();
      }
    } catch (_) {
      // Keep audio failures from affecting gameplay.
    }
  }

  return { unlock, play, mute };
})();
