import {whistle, strike, drop, splash, air, WOOD, CRYSTAL, renderSound} from './foley.js';

export const VISITOR_SOUNDS = ['sheep', 'horse', 'bee', 'woodpecker', 'duck', 'otter', 'cicada', 'balloon', 'fox', 'badger', 'moth', 'shootingStar', 'dove', 'deer'];

export const VISITOR_RECORDINGS = {
  sheep: { file: 'visitor-sheep.mp3', url: 'https://cdn.freesound.org/previews/710/710300_201532-hq.mp3', source: 'https://freesound.org/people/michaelperfect/sounds/710300/', license: 'CC0-1.0', verified: '2026-10-11', duration: 1.825, gain: 0.85, fadeIn: 0.015, fadeOut: 0.08 },
  horse: { file: 'visitor-horse.mp3', url: 'https://cdn.freesound.org/previews/656/656661_14434814-hq.mp3', source: 'https://freesound.org/people/dontwanttobehere/sounds/656661/', license: 'CC0-1.0', verified: '2026-10-11', offset: 0.5, duration: 5.4, fadeIn: 0.025, fadeOut: 0.12 },
  duck: { file: 'visitor-duck.mp3', url: 'https://cdn.freesound.org/previews/719/719115_11244040-hq.mp3', source: 'https://freesound.org/people/OwennewO/sounds/719115/', license: 'CC0-1.0', verified: '2026-10-11', duration: 1.254, fadeIn: 0.015, fadeOut: 0.06 },
  fox: { file: 'visitor-fox.mp3', url: 'https://cdn.freesound.org/previews/537/537587_11971718-hq.mp3', source: 'https://freesound.org/people/craigsays/sounds/537587/', license: 'CC0-1.0', verified: '2026-10-11', offset: 6.3, duration: 2.8, fadeIn: 0.03, fadeOut: 0.12 },
  dove: { file: 'visitor-dove.mp3', url: 'https://cdn.freesound.org/previews/607/607243_887696-hq.mp3', source: 'https://freesound.org/people/D4XX/sounds/607243/', license: 'CC0-1.0', verified: '2026-10-11', duration: 1.598, fadeIn: 0.025, fadeOut: 0.1 },
};

// Times match the movements in src/scenes/reactions.js.
export const VISITOR_FOLEY = {
  otter: { duration: 2.4, description: 'Shell taps between two happy squeaks, then a paddling splash.', sounds: [
    whistle(.04, .13, [1250,1900], { overtone: .22, gain: .5 }), whistle(.22, .17, [1500,2100,1500], { overtone: .22, gain: .5 }),
    [.5,.68,.86,1.04].map((at,index) => [strike(at, 830 + index % 2 * 60, WOOD, { gain: .85, click: .4 }), drop(at + .03, 700, { gain: .2 })]),
    splash(.4, { size: .6, gain: .5 }), splash(1.3, { size: .9, gain: .85 }), [1.74,1.82].map(at => drop(at, 620, { gain: .3 })),
  ] },
  shootingStar: { duration: 2.6, space: .55, description: 'A breath of wind, a falling whistle and a trail of glass notes.', sounds: [
    whistle(.04, 1.05, [[0,2300],[.5,1350],[1,620]], { overtone: .06, breath: .25, vibrato: [8,.012], level: [0,1,.7,0], attack: .1, release: .3, gain: .4 }),
    air(.04, 1.1, [3200,900], { level: [0,1,0], gain: .28 }),
    [[.2,2093],[.36,1760],[.52,1568],[.68,1318.5],[.86,1046.5],[1.1,1568],[1.3,2093]].map(([at,note],index) => strike(at, note, CRYSTAL, { gain: .5 - index * .035, click: .05, ring: 1.2 })),
  ] },
};

export function createVisitorSample(type, sampleRate = 44100) {
  if (!Object.hasOwn(VISITOR_FOLEY, type)) throw new Error(`Unknown visitor foley: ${type}`);
  if (!Number.isFinite(sampleRate) || sampleRate < 8000) throw new Error('Invalid visitor sample rate');
  return renderSound(type, VISITOR_FOLEY[type], sampleRate);
}
