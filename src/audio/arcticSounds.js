import {voice,whistle,air,strike,thump,grains,splash,WOOD,renderSound} from './foley.js';

const barrel=(first,second)=>[[first,3.5,1],[second,5,.5],[1500,6,.14]];
const snowstep=(at,gain=1)=>[grains(at,.17,22,[2300,1200],{gain,length:.011}),thump(at,74,{gain:.3*gain,seconds:.05,dirt:.2})];

// Times match the movements in src/scenes/reactions.js.
const arctic={
  polarBear:{duration:2.15,sounds:[
    voice(.07,.95,[[0,78],[.35,112],[1,66]],{throat:barrel([260,520,300],980),rough:.4,growl:.3,breath:.3,warmth:1200,attack:.14,release:.25,gain:1.5}),
    snowstep(1.22,.8),snowstep(1.6,.7),air(1.3,.4,[700,380],{level:[0,1,0],gain:.3}),
  ]},
  narwhal:{duration:2.3,space:.55,sounds:[
    whistle(.06,.8,[[0,520],[.5,900],[1,760]],{overtone:.05,vibrato:[7,.02],attack:.12,release:.2,gain:.75}),
    whistle(.98,.62,[980,1220,620],{overtone:.05,vibrato:[8,.025],attack:.08,release:.2,gain:.65}),
    Array.from({length:9},(_,index)=>strike(.72+index*.028,1500+index*90,WOOD,{gain:.16})),splash(1.6,{size:.9,gain:.5}),
  ]},
};

export const ARCTIC_SOUNDS=['polarBear', 'sled', 'arcticHare', 'husky', 'seal', 'walrus', 'puffin', 'snowGoose', 'reindeer', 'snowman', 'muskOx', 'moose', 'arcticFox', 'icicles', 'arcticWolf', 'snowballs', 'snowyOwl', 'lantern', 'raven', 'windsock', 'narwhal', 'iceChimes', 'beluga', 'iceberg', 'orca', 'snowmobile', 'seagull', 'snowShelter'];
export const isArcticFoley=type=>Object.hasOwn(arctic,type);
export function createArcticSample(type,sampleRate=44100) {
  if(!Object.hasOwn(arctic,type))throw new Error(`Unknown Arctic foley: ${type}`);
  if(!Number.isFinite(sampleRate)||sampleRate<8000)throw new Error('Invalid scenery sample rate');
  return renderSound(type,arctic[type],sampleRate);
}
