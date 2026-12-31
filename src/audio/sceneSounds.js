import { VISITOR_SOUNDS, VISITOR_RECORDINGS, VISITOR_FOLEY, createVisitorSample } from './visitorSounds.js';
import { JUNGLE_SOUNDS, isJungleFoley, createJungleSample } from './jungleSounds.js';
import { renderSound } from './foley.js';
import { ARCTIC_SOUNDS, isArcticFoley, createArcticSample } from './arcticSounds.js';

export const SCENE_SOUNDS = ['moo', 'tractor', 'water', 'bird', 'frog', 'windmill', 'bell', 'owl', 'rooster', 'chimes', 'cricket', 'airplane', 'bat', 'hedgehog', ...JUNGLE_SOUNDS, ...ARCTIC_SOUNDS, 'bikeBell', ...VISITOR_SOUNDS];
export const FIELD_RECORDINGS = {
  cricket: { file: 'cricket.mp3', url: 'https://cdn.freesound.org/previews/822/822935_14007850-hq.mp3', source: 'https://freesound.org/people/_sinny_/sounds/822935/', license: 'CC0-1.0', duration: 2.4, fadeIn: 0.015, fadeOut: 0.06 },
  bikeBell: { file: 'bicycle-bell.wav', url: 'https://upload.wikimedia.org/wikipedia/commons/d/d2/Bsumusictech_bike-bell.wav', source: 'https://commons.wikimedia.org/wiki/File:Bsumusictech_bike-bell.wav', license: 'CC0-1.0', offset: 0.25, duration: 1.24, fadeIn: 0.012, fadeOut: 0.12 },
  ...VISITOR_RECORDINGS,
};
export const WATER_DROP_TIMES = [0.28, 0.93, 1.58];
export const WATER_DROP_FALL = 0.28;
export const WATER_DURATION = 2;

// A small, bright hand bell: a few clear partials that fade at their own pace.
const littleBell = ({ rate, out }) => {
  for (let index = 0; index < out.length; index++) {
    const time = index / rate;
    out[index] += [1, 2.76, 5.4, 8.93].reduce((sum, ratio, partial) => sum + Math.sin(time * 2 * Math.PI * 660 * ratio) * Math.exp(-time * (2 + partial)) / (partial + 2), 0) * Math.min(1, time / .018);
  }
};

// Only sounds without a usable real recording are synthesised. The recorded ones
// are cut in scripts/scenery-recordings.mjs.
export function createSceneSample(type, sampleRate = 44100) {
  if (Object.hasOwn(VISITOR_FOLEY, type)) return createVisitorSample(type, sampleRate);
  if (isJungleFoley(type)) return createJungleSample(type, sampleRate);
  if (isArcticFoley(type)) return createArcticSample(type, sampleRate);
  if (type === 'bell') return renderSound(type, { duration: 2.4, space: .1, sounds: [littleBell] }, sampleRate);
  throw new Error(`Unknown landscape sound: ${type}`);
}
