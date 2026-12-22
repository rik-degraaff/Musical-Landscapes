const TAU = 2 * Math.PI;

function envelope(elapsed, duration, attack, release, damping) {
  return Math.min(1, elapsed / attack, (duration - elapsed) / release) * Math.exp(-damping * elapsed);
}

export function call(start, duration, frequency, {
  glide = 0, vibrato = 0, flutter = 0, reed = 0.2, breath = 0.1, strength = 1, attack = 0.035,
} = {}) {
  return (time, low, air) => {
    const elapsed = time - start;
    if (elapsed < 0 || elapsed >= duration) return 0;
    const phase = TAU * elapsed * (frequency + glide * elapsed / (2 * duration)) + vibrato * Math.sin(TAU * 21 * elapsed);
    const voice = Math.sin(phase) * 0.65 + reed * (Math.sin(phase * 2) + Math.sin(phase * 3) * 0.46);
    const pulse = 0.68 + 0.32 * Math.cos(TAU * flutter * elapsed);
    return (voice + breath * (air + low * 0.7)) * pulse * strength * envelope(elapsed, duration, attack, 0.06, 2.4);
  };
}

export function rustle(start, duration, {weight = 0.35, flutter = 0, strength = 1, attack = 0.016, damping = 6} = {}) {
  return (time, low, air) => {
    const elapsed = time - start;
    if (elapsed < 0 || elapsed >= duration) return 0;
    const pulse = 0.22 + 0.78 * Math.cos(TAU * elapsed * (flutter + elapsed * flutter * 0.18)) ** 4;
    return (air + low * weight) * pulse * strength * envelope(elapsed, duration, attack, 0.036, damping);
  };
}

export function splash(start, duration, frequency, strength = 1) {
  return (time, low, air) => {
    const elapsed = time - start;
    if (elapsed < 0 || elapsed >= duration) return 0;
    const bubble = Math.sin(TAU * elapsed * (frequency + elapsed * frequency * 0.7));
    return (low * 1.6 + air * 0.85 + bubble * 0.27) * strength * envelope(elapsed, duration, 0.011, 0.045, 9);
  };
}

export function strike(start, duration, frequency, partials, strength = 1) {
  return (time, low, air) => {
    const elapsed = time - start;
    if (elapsed < 0 || elapsed >= duration) return 0;
    let ring = 0;
    for (const [ratio, level, damping] of partials) {
      ring += Math.sin(TAU * frequency * ratio * elapsed) * level * Math.exp(-damping * elapsed);
    }
    const click = (air + low * 0.25) * 0.25 * Math.exp(-elapsed * 96);
    return (ring + click) * strength * envelope(elapsed, duration, 0.004, 0.035, 0);
  };
}

const shimmer = [[1, 1, 6], [2.01, 0.18, 15], [2.84, 0.07, 31]];
const dryScales = [[1, 1, 32], [1.83, 0.3, 41], [2.72, 0.14, 53]];

// Original illustrative foley, with a distinct timbre and rhythm for each reaction.
const bamboo = [[1, 1, 9], [2.72, .21, 21], [4.1, .09, 32]];

const foley = {
  elephant: {
    duration: 1.65,
    sounds: [call(.06, .77, 245, {glide: 310, reed: .75, vibrato: .8, flutter: 9, breath: .35, attack: .12}),
      call(.86, .61, 510, {glide: -280, reed: .64, vibrato: .5, breath: .34, attack: .035, strength: .75})],
  },
  hippo: {
    duration: 1.55,
    sounds: [call(.07, .35, 116, {glide: -34, reed: .65, flutter: 20, breath: .8, attack: .06}),
      call(.49, .26, 142, {glide: -48, reed: .6, flutter: 25, breath: .65, strength: .85}),
      call(.89, .49, 98, {glide: -26, reed: .65, flutter: 14, breath: .71, strength: .72})],
  },
  dragonfly: {
    duration: 1.4,
    sounds: [rustle(.04, .59, {weight: .2, flutter: 39, attack: .08, damping: 2}),
      call(.17, .93, 78, {glide: 27, reed: .29, flutter: 44, breath: .5, attack: .15, strength: .62}),
      rustle(.8, .53, {weight: .2, flutter: 34, attack: .12, damping: 2, strength: .7})],
  },
  tiger: {
    duration: 1.65,
    sounds: [call(.08, .93, 122, {glide: -44, reed: .78, flutter: 16, breath: 1.3, vibrato: .9, attack: .16}),
      call(1.08, .44, 96, {glide: -28, reed: .6, flutter: 21, breath: .77, strength: .55})],
  },
  leopard: {
    duration: 1.5,
    sounds: [call(.06, .32, 142, {glide: 48, reed: .53, flutter: 22, breath: .7, attack: .06}),
      call(.46, .44, 180, {glide: -78, reed: .52, flutter: 17, breath: .81, attack: .11}),
      call(1.02, .37, 126, {glide: -37, reed: .39, flutter: 12, breath: .6, strength: .68})],
  },
  gorilla: {
    duration: 1.48,
    sounds: [rustle(.04, .2, {weight: 2.5, damping: 13}),
      strike(.24, .21, 137, dryScales), strike(.48, .22, 120, dryScales, .85),
      call(.75, .57, 168, {glide: -65, reed: .42, flutter: 18, breath: .7, attack: .13, strength: .8})],
  },
  orangutan: {
    duration: 1.58,
    sounds: [call(.07, .45, 216, {glide: 108, reed: .38, vibrato: .5, breath: .46, attack: .11}),
      call(.55, .32, 321, {glide: -132, reed: .3, breath: .55, attack: .08}),
      rustle(1.03, .44, {weight: 1.6, flutter: 11, strength: .72})],
  },
  jungleOwl: {
    duration: 1.6,
    sounds: [call(.08, .49, 325, {glide: -45, reed: .09, attack: .12, vibrato: .16}),
      call(.68, .27, 390, {glide: -70, reed: .07, attack: .07, strength: .84}),
      call(1.02, .5, 312, {glide: -63, reed: .08, attack: .1, strength: .85})],
  },
  fruitBat: {
    duration: 1.45,
    sounds: [rustle(.07, .77, {weight: .9, flutter: 9, attack: .1, damping: 2}),
      call(.43, .18, 1050, {glide: -250, reed: .15, breath: .1, attack: .015}),
      call(.73, .17, 1220, {glide: -300, reed: .15, attack: .015, strength: .75}),
      rustle(.92, .43, {weight: .7, flutter: 7, attack: .08, damping: 2.8})],
  },
  chameleon: {
    duration: 1.6,
    sounds: [rustle(.06, .53, {weight: .6, flutter: 14, attack: .06, damping: 3.2}),
      strike(.27, .55, 659.25, shimmer, .7), strike(.57, .6, 880, shimmer, .65),
      rustle(.95, .57, {weight: .4, flutter: 12, attack: .08, damping: 3.5, strength: .55})],
  },
  snake: {
    duration: 1.48,
    sounds: [rustle(.05, .88, {weight: .12, flutter: 4, attack: .15, damping: 2.2}),
      rustle(.72, .66, {weight: .08, flutter: 3, attack: .08, damping: 3, strength: .82})],
  },
  cockatoo: {
    duration: 1.55,
    sounds: [call(.07, .25, 930, {glide: 240, reed: .39, vibrato: .7, attack: .025}),
      call(.39, .31, 1170, {glide: -410, reed: .44, flutter: 13, breath: .4, attack: .025}),
      call(.88, .4, 870, {glide: -280, reed: .35, breath: .24, strength: .7})],
  },
  peacock: {
    duration: 1.65,
    sounds: [call(.07, .55, 680, {glide: 490, reed: .38, vibrato: .5, breath: .2, attack: .07}),
      call(.73, .47, 1080, {glide: -460, reed: .41, vibrato: .52, breath: .29, attack: .05}),
      rustle(1.22, .35, {flutter: 6, strength: .6})],
  },
  waterwheel: {
    duration: 1.7,
    sounds: [.08,.37,.67,.97,1.27].flatMap((start,index)=>[
      strike(start, .22, 200 + index%2*37, bamboo, .85-index*.09),
      splash(start+.08, .25, 260+index*15, .65-index*.07),
    ]),
  },
  vineSwing: {
    duration: 1.6,
    sounds: [rustle(.07, .59, {weight: 1.5, flutter: 3, attack: .14, damping: 2.9}),
      call(.16, .35, 145, {glide: 88, reed: .57, flutter: 15, breath: .7, attack: .11, strength: .5}),
      rustle(.76, .72, {weight: 1.3, flutter: 3, attack: .15, damping: 3.1}),
      call(.95, .3, 205, {glide: -82, reed: .42, breath: .6, attack: .09, strength: .45})],
  },
  bambooChimes: {
    duration: 1.8,
    sounds: [strike(.06, .62, 392, bamboo), strike(.27, .67, 523.25, bamboo, .8),
      strike(.58, .58, 440, bamboo, .8), strike(.88, .55, 349.23, bamboo, .6),
      strike(1.2, .54, 523.25, bamboo, .47)],
  },
  macaw: {
    duration: 1.38,
    sounds: [
      call(0.045, 0.36, 720, {glide: -330, vibrato: 0.8, flutter: 18, reed: 0.52, breath: 0.45}),
      call(0.54, 0.29, 860, {glide: -360, vibrato: 0.72, flutter: 19, reed: 0.46, breath: 0.38, strength: 0.85}),
      rustle(0.93, 0.36, {flutter: 10, strength: 0.46}),
    ],
  },
  toucan: {
    duration: 1.25,
    sounds: [
      call(0.065, 0.22, 575, {glide: -172, reed: 0.1, breath: 0.2, attack: 0.018}),
      call(0.34, 0.24, 550, {glide: -148, reed: 0.12, breath: 0.15, attack: 0.018, strength: 0.86}),
      call(0.8, 0.32, 510, {glide: -151, reed: 0.11, breath: 0.2, attack: 0.018, strength: 0.77}),
    ],
  },
  morpho: {
    duration: 1.42,
    sounds: [
      rustle(0.045, 0.61, {flutter: 6, attack: 0.105, damping: 2.1}),
      rustle(0.64, 0.68, {flutter: 8, attack: 0.07, damping: 2.9, strength: 0.7}),
    ],
  },
  riverTurtle: {
    duration: 1.29,
    sounds: [
      splash(0.06, 0.29, 518),
      splash(0.39, 0.26, 715, 0.64),
      splash(0.72, 0.31, 855, 0.48),
      rustle(0.43, 0.69, {weight: 1.15, attack: 0.1, damping: 3, strength: 0.26}),
    ],
  },
  crocodile: {
    duration: 1.57,
    sounds: [
      call(0.08, 0.67, 115, {glide: -47, vibrato: 0.66, flutter: 21, reed: 0.4, breath: 0.95, attack: 0.16}),
      splash(0.68, 0.4, 178, 0.76),
      rustle(0.88, 0.53, {weight: 2.8, attack: 0.08, damping: 4.4, strength: 0.52}),
    ],
  },
  capybara: {
    duration: 1.35,
    sounds: [
      call(0.045, 0.14, 486, {glide: 120, reed: 0.1, breath: 0.08, attack: 0.021}),
      call(0.24, 0.17, 590, {glide: 100, reed: 0.09, breath: 0.09, attack: 0.022, strength: 0.78}),
      call(0.51, 0.3, 593, {glide: -123, vibrato: 0.42, reed: 0.1, breath: 0.11, strength: 0.72}),
      rustle(0.96, 0.28, {weight: 1.1, flutter: 13, strength: 0.42}),
    ],
  },
  sloth: {
    duration: 1.62,
    sounds: [
      rustle(0.04, 0.57, {flutter: 3, attack: 0.11, damping: 3.5}),
      call(0.53, 0.62, 950, {glide: -250, vibrato: 0.3, reed: 0.055, breath: 0.3, attack: 0.16, strength: 0.5}),
      rustle(0.97, 0.54, {flutter: 6, attack: 0.09, damping: 2.7, strength: 0.64}),
    ],
  },
  monkey: {
    duration: 1.4,
    sounds: [
      call(0.04, 0.17, 386, {glide: 285, vibrato: 0.38, reed: 0.24, attack: 0.02}),
      call(0.28, 0.21, 481, {glide: 325, vibrato: 0.4, reed: 0.26, attack: 0.022, strength: 0.86}),
      call(0.65, 0.32, 625, {glide: -280, vibrato: 0.56, flutter: 15, reed: 0.31, strength: 0.84}),
      call(1.04, 0.2, 420, {glide: -135, reed: 0.16, breath: 0.52, strength: 0.48}),
    ],
  },
  treeFrog: {
    duration: 1.35,
    sounds: [
      call(0.055, 0.22, 1030, {glide: -420, vibrato: 0.32, flutter: 43, reed: 0.17, attack: 0.015}),
      call(0.36, 0.19, 1160, {glide: -510, vibrato: 0.29, flutter: 47, reed: 0.16, attack: 0.017, strength: 0.85}),
      call(0.89, 0.28, 1010, {glide: -410, vibrato: 0.32, flutter: 44, reed: 0.17, attack: 0.016, strength: 0.79}),
    ],
  },
  firefly: {
    duration: 1.35,
    sounds: [
      strike(0.07, 0.51, 1046.5, shimmer),
      strike(0.31, 0.5, 1318.51, shimmer, 0.7),
      strike(0.65, 0.55, 1567.98, shimmer, 0.48),
    ],
  },
  iguana: {
    duration: 1.39,
    sounds: [
      rustle(0.07, 0.21, {weight: 1.2, flutter: 31, attack: 0.029, damping: 11}),
      rustle(0.32, 0.22, {weight: 0.84, flutter: 25, attack: 0.022, damping: 10, strength: 0.78}),
      rustle(0.64, 0.59, {weight: 0.21, flutter: 2, attack: 0.085, damping: 4, strength: 0.77}),
    ],
  },
  hummingbird: {
    duration: 1.42,
    sounds: [
      call(0.05, 0.7, 52, {glide: 11, flutter: 48, reed: 0.74, breath: 0.45, attack: 0.13}),
      call(0.42, 0.13, 1500, {glide: 690, reed: 0.05, attack: 0.016, strength: 0.38}),
      call(0.76, 0.57, 64, {glide: -16, flutter: 47, reed: 0.64, breath: 0.54, attack: 0.065, strength: 0.65}),
    ],
  },
};

export const JUNGLE_SOUNDS = Object.keys(foley);

export function createJungleSample(type, sampleRate = 44100) {
  const specification = foley[type];
  if (!Object.hasOwn(foley, type)) throw new Error(`Unknown Jungle foley: ${type}`);
  return renderFoley(type, specification, sampleRate);
}

export function renderFoley(type, specification, sampleRate) {
  if (!Number.isFinite(sampleRate) || sampleRate < 8000) throw new Error('Invalid scenery sample rate');
  const {duration, sounds} = specification;
  const samples = new Float32Array(Math.ceil(sampleRate * duration));
  let seed = [...type].reduce((hash, character) => Math.imul(hash, 31) + character.charCodeAt(0), 2166136261) >>> 0;
  let low = 0;
  let mid = 0;
  let peak = 0;
  const lowCoefficient = 1 - Math.exp(-TAU * 300 / sampleRate);
  const midCoefficient = 1 - Math.exp(-TAU * 2450 / sampleRate);
  for (let index = 0; index < samples.length; index++) {
    const time = index / sampleRate;
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const noise = seed / 2147483648 - 1;
    low += lowCoefficient * (noise - low);
    mid += midCoefficient * (noise - mid);
    let value = 0;
    for (const sound of sounds) value += sound(time, low, mid - low);
    samples[index] = value;
    peak = Math.max(peak, Math.abs(value));
  }
  const gain = 0.8 / Math.max(peak, 0.001);
  for (let index = 0; index < samples.length; index++) samples[index] *= gain;
  return samples;
}
