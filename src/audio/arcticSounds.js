import { call, rustle, splash, strike, renderFoley } from './jungleSounds.js';

const crystal = [[1, 1, 6], [2.04, .21, 12], [3.11, .1, 24]];
const wood = [[1, 1, 20], [1.57, .23, 32], [2.14, .12, 40]];

// Original stylised foley, written around each object's visible reaction.
const arctic = {
  polarBear: {duration: 1.8, sounds: [
    call(.12,.75,105,{glide:-26,reed:.64,breath:.7,flutter:17,attack:.1}),
    call(1,.47,92,{glide:-14,reed:.4,breath:.6,flutter:12,strength:.7}),
  ]},
  sled: {duration:1.6,sounds:[
    rustle(.04,.72,{weight:.45,flutter:14,attack:.09,damping:2}),
    strike(.5,.24,180,wood,.37),
    rustle(.8,.65,{weight:.6,flutter:17,attack:.05,damping:3,strength:.75}),
  ]},
  arcticHare:{duration:1.5,sounds:[
    rustle(.07,.27,{weight:1.4,flutter:11,damping:9}),
    rustle(.57,.3,{weight:1.1,flutter:15,damping:8}),
    call(.94,.19,680,{glide:95,reed:.12,breath:.4,strength:.35}),
  ]},
  husky:{duration:1.8,sounds:[
    call(.07,.23,310,{glide:-126,reed:.7,breath:.85,attack:.022}),
    call(.47,.21,285,{glide:-98,reed:.55,breath:.8,attack:.02,strength:.85}),
    call(.9,.65,430,{glide:90,reed:.17,breath:.18,vibrato:.45,attack:.14,strength:.72}),
  ]},
  seal:{duration:1.7,sounds:[
    call(.16,.25,480,{glide:-105,reed:.5,breath:.9,flutter:22,attack:.022}),
    call(.56,.27,445,{glide:-93,reed:.55,breath:.85,flutter:19,strength:.85}),
    splash(.95,.43,190,.65),
  ]},
  walrus:{duration:1.85,sounds:[
    call(.11,.55,132,{glide:-30,reed:.76,breath:.9,flutter:15,attack:.12}),
    call(.81,.64,108,{glide:23,reed:.72,breath:.8,flutter:12,strength:.82}),
  ]},
  puffin:{duration:1.6,sounds:[
    call(.08,.49,165,{glide:40,reed:.44,breath:.53,flutter:31}),
    call(.66,.43,198,{glide:-35,reed:.4,breath:.47,flutter:36,strength:.85}),
  ]},
  snowGoose:{duration:1.7,sounds:[
    call(.07,.32,680,{glide:-180,reed:.65,breath:.45,flutter:7}),
    call(.53,.29,570,{glide:-138,reed:.6,breath:.5,strength:.76}),
    call(.98,.31,650,{glide:-140,reed:.55,breath:.47,strength:.65}),
  ]},
  reindeer:{duration:1.65,sounds:[
    call(.09,.61,176,{glide:-52,reed:.6,breath:.58,flutter:19,attack:.14}),
    rustle(.81,.3,{weight:1.2,flutter:18,damping:8}),
    strike(1.2,.21,185,wood,.23),
  ]},
  snowman:{duration:1.8,sounds:[
    rustle(.08,.4,{weight:.7,flutter:19,damping:3}),
    strike(.39,.53,523,crystal,.8), strike(.74,.76,659,crystal,.64),
    rustle(1.15,.47,{weight:.8,flutter:23,damping:4,strength:.6}),
  ]},
  muskOx:{duration:1.85,sounds:[
    call(.09,.6,87,{glide:-19,reed:.75,breath:.55,flutter:22,attack:.12}),
    call(.85,.66,99,{glide:-11,reed:.7,breath:.7,flutter:15,strength:.74}),
  ]},
  moose:{duration:1.8,sounds:[
    call(.1,.72,210,{glide:-115,reed:.65,breath:.5,flutter:9,attack:.14}),
    call(.98,.43,125,{glide:-22,reed:.45,breath:.8,flutter:13,strength:.7}),
  ]},
  arcticFox:{duration:1.65,sounds:[
    call(.09,.19,630,{glide:-250,reed:.45,breath:.58,attack:.023}),
    call(.43,.2,580,{glide:-220,reed:.4,breath:.6,attack:.026,strength:.8}),
    call(.86,.39,485,{glide:125,reed:.22,breath:.3,attack:.07,strength:.65}),
  ]},
  icicles:{duration:1.85,sounds:[
    strike(.08,.8,784,crystal),strike(.35,.77,987.8,crystal,.68),
    strike(.72,1.02,1318.5,crystal,.56),
  ]},
  arcticWolf:{duration:2.05,sounds:[
    call(.14,1.68,330,{glide:205,vibrato:.52,reed:.15,breath:.19,attack:.25}),
  ]},
  snowballs:{duration:1.55,sounds:[
    rustle(.08,.7,{weight:.75,flutter:11,attack:.12,damping:3}),
    strike(.71,.26,96,wood,.85),rustle(.82,.49,{weight:1.2,flutter:9,damping:6}),
  ]},
  snowyOwl:{duration:1.8,sounds:[
    call(.08,.48,355,{glide:-25,reed:.06,breath:.15,attack:.1}),
    call(.73,.64,290,{glide:-28,reed:.08,breath:.15,attack:.14,strength:.87}),
  ]},
  lantern:{duration:1.8,sounds:[
    strike(.09,1.14,659.3,crystal),strike(.6,.95,523.3,crystal,.56),
  ]},
  raven:{duration:1.75,sounds:[
    call(.08,.36,240,{glide:-50,reed:.85,breath:.9,flutter:35,attack:.04}),
    call(.56,.31,216,{glide:-45,reed:.82,breath:.8,flutter:30,strength:.87}),
    call(1.06,.3,230,{glide:-52,reed:.75,breath:.75,flutter:26,strength:.67}),
  ]},
  windsock:{duration:1.8,sounds:[
    rustle(.05,.91,{weight:.15,flutter:6,attack:.18,damping:2}),
    rustle(.8,.8,{weight:.25,flutter:12,attack:.12,damping:3,strength:.7}),
  ]},
  narwhal:{duration:1.8,sounds:[
    call(.11,.85,610,{glide:410,reed:.06,breath:.1,vibrato:1.8,attack:.18}),
    call(1,.52,980,{glide:-335,reed:.08,breath:.13,vibrato:1,strength:.73}),
    splash(1.38,.36,139,.4),
  ]},
  iceChimes:{duration:2.15,sounds:[
    strike(.06,1.2,587.3,crystal),strike(.32,1.2,880,crystal,.78),
    strike(.66,1.12,1174.7,crystal,.5),strike(1.18,.85,740,crystal,.49),
  ]},
  beluga:{duration:1.8,sounds:[
    call(.08,.28,790,{glide:240,reed:.08,breath:.13,vibrato:.9}),
    call(.4,.38,1100,{glide:-420,reed:.08,breath:.12,vibrato:1.2,strength:.82}),
    call(.92,.45,800,{glide:320,reed:.06,breath:.1,vibrato:.8,strength:.7}),
  ]},
  iceberg:{duration:1.8,sounds:[
    rustle(.08,.66,{weight:1.7,flutter:14,attack:.1,damping:2.5}),
    strike(.52,.6,150,wood,.55),splash(.9,.7,170,.8),
  ]},
  orca:{duration:1.8,sounds:[
    splash(.07,.73,170,.75),
    call(.45,.72,540,{glide:530,vibrato:1.7,reed:.12,breath:.14,attack:.1}),
    splash(1.13,.53,230,.64),
  ]},
  snowmobile:{duration:1.8,sounds:[
    call(.06,1.45,83,{glide:68,reed:.32,flutter:35,breath:.5,attack:.22}),
    rustle(.38,1.2,{weight:1.1,flutter:21,attack:.14,damping:2,strength:.52}),
  ]},
  seagull:{duration:1.7,sounds:[
    call(.07,.44,725,{glide:410,reed:.24,breath:.22,flutter:7,attack:.06}),
    call(.64,.72,980,{glide:-340,reed:.25,breath:.28,flutter:9,strength:.8}),
  ]},
  snowShelter:{duration:1.8,sounds:[
    strike(.1,.33,233,wood,.9),strike(.48,.31,233,wood,.74),
    rustle(.82,.76,{weight:.9,flutter:9,attack:.1,damping:4,strength:.75}),
  ]},
};

export const ARCTIC_SOUNDS = Object.keys(arctic);
export function createArcticSample(type, sampleRate=44100) {
  if (!Object.hasOwn(arctic,type)) throw new Error(`Unknown Arctic foley: ${type}`);
  return renderFoley(type, arctic[type], sampleRate);
}
