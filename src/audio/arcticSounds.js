import {voice,whistle,air,strike,thump,grains,splash,WOOD,CRYSTAL,renderSound} from './foley.js';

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
  snowShelter:{duration:2.6,space:.6,sounds:[
    // Not a real noise but the feeling: a warm glow swells inside the snow, and someone looks out.
    [[196,.5],[293.7,.42],[392,.3],[587.3,.16]].map(([note,gain],index)=>whistle(.05+index*.1,2.3-index*.1,[note*.995,note,note*1.003],{overtone:.12,breath:.12,vibrato:[4.2+index*.3,.004],attack:.55,release:.9,gain:gain*.7})),
    [[.7,783.99],[.88,1174.7],[1.04,1568],[1.5,1174.7]].map(([at,note],index)=>strike(at,note,CRYSTAL,{gain:.4-index*.04,click:.03,ring:1.4})),
    air(.05,1.9,[500,1300,600],{q:1.2,level:[0,1,0],attack:.4,release:.6,gain:.2}),
  ]},
};

export const ARCTIC_SOUNDS=['polarBear', 'sled', 'arcticHare', 'husky', 'seal', 'walrus', 'puffin', 'snowGoose', 'reindeer', 'snowman', 'muskOx', 'moose', 'arcticFox', 'icicles', 'arcticWolf', 'snowballs', 'snowyOwl', 'lantern', 'raven', 'windsock', 'narwhal', 'iceChimes', 'beluga', 'iceberg', 'orca', 'snowmobile', 'seagull', 'snowShelter'];
export const isArcticFoley=type=>Object.hasOwn(arctic,type);
export function createArcticSample(type,sampleRate=44100) {
  if(!Object.hasOwn(arctic,type))throw new Error(`Unknown Arctic foley: ${type}`);
  if(!Number.isFinite(sampleRate)||sampleRate<8000)throw new Error('Invalid scenery sample rate');
  return renderSound(type,arctic[type],sampleRate);
}
