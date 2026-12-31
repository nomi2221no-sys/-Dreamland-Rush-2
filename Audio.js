const ctx = new (window.AudioContext || window.webkitAudioContext)();


export function playTone(freq, duration = 0.1, type = 'sine') {

  if (ctx.state === 'suspended') ctx.resume();

  const osc = ctx.createOscillator();

  const gain = ctx.createGain();

  osc.type = type;

  osc.frequency.setValueAtTime(freq, ctx.currentTime);

  gain.gain.setValueAtTime(0.12, ctx.currentTime);

  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  osc.connect(gain);

  gain.connect(ctx.destination);

  osc.start();

  osc.stop(ctx.currentTime + duration);

}


export const SFX = {

  shoot: () => playTone(620, 0.08, 'triangle'),

  hit: () => playTone(220, 0.14, 'sawtooth'),

  damage: () => playTone(110, 0.25, 'square'),

  levelUp: () => {

    playTone(523, 0.1, 'sine');

    setTimeout(() => playTone(659, 0.1, 'sine'), 100);

    setTimeout(() => playTone(784, 0.2, 'sine'), 200);

  }

};
