import {voice,whistle,air,strike,grains,drop,splash,CRYSTAL,renderSound,wingbeat} from './foley.js';

// Throat resonances: [frequency, sharpness, level]. Bigger animals sit lower.

// Times match the movements in src/scenes/reactions.js.
const foley={
  riverTurtle:{duration:1.9,sounds:[
    splash(.08,{size:.8}),splash(.62,{size:.65,gain:.7}),splash(1.14,{size:.75,gain:.65}),
    [.4,.49,.92,1.02,1.5,1.6].map((at,index)=>drop(at,480+index*70,{gain:.42,seconds:.04})),
  ]},
  capybara:{duration:1.75,sounds:[
    whistle(.05,.13,[900,1350],{overtone:.2,gain:.8}),whistle(.25,.13,[1000,1480],{overtone:.2,gain:.8}),whistle(.45,.2,[1150,1620,1300],{overtone:.2,gain:.8}),
    voice(.82,.78,[82,96,74],{throat:[[360,4,1],[820,5,.4]],rough:.25,breath:.25,warmth:1100,attack:.1,release:.2,gain:2.04}),
    air(.82,.78,900,{beat:[24,.8],gain:.18}),
  ]},
  morpho:{duration:1.8,space:.12,sounds:[
    // Broad, slow wings: a lower breath, further apart than the moth.
    [.06,.27,.48,.69,.95,1.21,1.45].map((at,index)=>wingbeat(at,.23,1150,{gain:.8+index%2*.2})),
  ]},
  sloth:{duration:2.2,sounds:[
    // A long, sleepy yawn that starts as a drowsy, breathy rasp.
    air(.08,.75,[[0,520],[.5,1000],[1,800]],{q:1.1,level:[[0,0],[.35,1],[1,0]],attack:.18,release:.3,gain:1.1}),
    voice(.1,.6,[96,128,190],{throat:[[430,3,1],[1050,4,.6],[2200,5,.2]],rough:.85,growl:.35,breath:.7,warmth:1500,attack:.18,release:.3,level:[.4,1,0],gain:1.1}),
    voice(.18,1.35,[[0,330],[.35,520],[1,250]],{throat:[[[420,900,430],5,1],[[1500,1250,900],7,.5]],breath:.55,rough:.3,warmth:1300,vibrato:[5,.012],attack:.5,release:.4,level:[.5,1,.35]}),
    air(1.52,.5,[900,420],{level:[0,1,0],gain:.45}),grains(.1,.3,9,1500,{gain:.25}),grains(1.6,.4,10,1300,{gain:.22}),
  ]},
  firefly:{duration:1.9,space:.4,sounds:[
    [[.06,1046.5],[.26,1318.5],[.46,1568],[.72,2093],[1.02,1568],[1.28,2093]].map(([at,note],index)=>strike(at,note,CRYSTAL,{gain:.6-index*.05,click:.04,ring:.8})),
    air(.05,1.5,[2300,3100,2200],{q:3,beat:[31,.85],level:[0,1,.6,0],gain:.13}),
  ]},
};

export const JUNGLE_SOUNDS=['macaw', 'toucan', 'morpho', 'riverTurtle', 'crocodile', 'capybara', 'sloth', 'monkey', 'treeFrog', 'firefly', 'iguana', 'hummingbird', 'elephant', 'hippo', 'dragonfly', 'tiger', 'leopard', 'gorilla', 'orangutan', 'jungleOwl', 'fruitBat', 'chameleon', 'snake', 'cockatoo', 'peacock', 'waterwheel', 'vineSwing', 'bambooChimes'];

export const isJungleFoley=type=>Object.hasOwn(foley,type);
export function createJungleSample(type,sampleRate=44100) {
  if(!Object.hasOwn(foley,type))throw new Error(`Unknown Jungle foley: ${type}`);
  if(!Number.isFinite(sampleRate)||sampleRate<8000)throw new Error('Invalid scenery sample rate');
  return renderSound(type,foley[type],sampleRate);
}
