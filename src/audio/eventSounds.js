import {call,rustle,splash,strike,renderFoley} from './jungleSounds.js';

const glass=[[1,1,5],[2.01,.2,11],[3.02,.08,22]];
const sleigh=[[1,1,13],[1.51,.5,17],[2.27,.3,25]];
const skin=[[1,1,11],[1.59,.4,18],[2.3,.18,30]];
const boom=[[1,1,7],[1.42,.5,12]];
// A soft, low bloom of air rather than a sharp crack: these play beside small children.
const bang=(at,strength=1)=>[
  strike(at,.55,62,boom,1.25*strength),
  rustle(at,.7,{weight:1.7,flutter:0,attack:.014,damping:6,strength:1.1*strength}),
];
const crackle=(from,to,count,strength=.5)=>Array.from({length:count},(_,i)=>{
  const at=from+(to-from)*((i*.618034)%1);
  return rustle(at,.045,{weight:.1,attack:.002,damping:46,strength:strength*(.55+(i*7%5)/10)});
});
const chime=(at,notes,step=.13,strength=.6)=>notes.map((note,i)=>strike(at+i*step,.95,note,glass,strength));

const foley={
  fireworkRocket:{duration:2.9,sounds:[
    call(.03,.88,720,{glide:1500,reed:.05,breath:.6,flutter:27,attack:.09,strength:.42}),
    ...bang(.94),...crackle(1.25,2.7,34),
  ]},
  fireworkFountain:{duration:3.4,sounds:[
    rustle(.04,3.25,{weight:.12,flutter:0,attack:.35,damping:.55,strength:.5}),...crackle(.25,3.2,64,.62),
  ]},
  fireworkWheel:{duration:3.4,sounds:[
    rustle(.04,3.2,{weight:.35,flutter:4.2,attack:.3,damping:.6,strength:.62}),
    call(.05,3.1,330,{glide:210,reed:.05,breath:.4,flutter:8,attack:.35,strength:.18}),...crackle(.3,3,34,.4),
  ]},
  fireworkCandle:{duration:3.6,sounds:[0,.45,.9,1.35,1.8].flatMap((at,i)=>[
    strike(at+.03,.2,150+i*9,skin,.7),rustle(at+.03,.3,{weight:.9,attack:.006,damping:13,strength:.6}),
    ...bang(at+.72,.42),...crackle(at+.85,at+1.35,6,.4),
  ])},
  fireworkBox:{duration:3.7,sounds:[0,.3,.6,.9,1.2,1.5,1.8].flatMap((at,i)=>[
    rustle(at+.03,.22,{weight:1,attack:.006,damping:15,strength:.55}),...bang(at+.68,.36+(i===6?.4:0)),
  ]).concat(crackle(.9,3.5,42,.42))},
  partyPopper:{duration:1.7,sounds:[
    strike(.03,.22,205,skin,1),rustle(.03,.16,{weight:.9,attack:.003,damping:20,strength:1}),
    rustle(.2,1.3,{weight:.12,flutter:16,attack:.06,damping:2.6,strength:.36}),...chime(.16,[784,988,1175,1568],.08,.3),
  ]},
  eventSparkle:{duration:2.2,sounds:chime(.04,[1047,1319,1568,1976,2093,2637],.16,.55)},
  eventJingle:{duration:1.8,sounds:Array.from({length:9},(_,i)=>strike(.03+i*.17,.32,i%2?2350:2090,sleigh,i%3?.45:.75))},
  eventGiggle:{duration:1.8,sounds:[
    call(.05,.72,330,{glide:150,vibrato:1.1,reed:.08,breath:.3,attack:.16,strength:.8}),
    ...[0,.15,.3,.45].map((at,i)=>call(.95+at,.13,560-i*34,{glide:-150,reed:.15,breath:.22,attack:.02,strength:.6})),
  ]},
  eventPeep:{duration:1.7,sounds:[
    strike(.04,.12,900,[[1,1,40],[1.7,.5,52]],.5),strike(.3,.12,820,[[1,1,40],[1.7,.5,52]],.6),
    ...[.72,.95,1.25].map(at=>call(at,.16,2350,{glide:1900,reed:.04,breath:.06,attack:.02,strength:.55})),
  ]},
  eventUnwrap:{duration:1.9,sounds:[
    rustle(.03,.5,{weight:.25,flutter:13,attack:.02,damping:3.6,strength:.75}),...chime(.5,[523,659,784,1047],.12,.6),
  ]},
  eventFirecrackers:{duration:2,sounds:Array.from({length:13},(_,i)=>[
    strike(.03+i*.115,.09,250+i%4*38,skin,.7),rustle(.03+i*.115,.09,{weight:.6,attack:.002,damping:34,strength:.85}),
  ]).flat().concat(crackle(.1,1.8,20,.3))},
  eventDrum:{duration:2,sounds:[0,.28,.42,.56,.84,1.12,1.26,1.4].map((at,i)=>strike(.03+at,.45,i%3?128:92,skin,i%3?.72:1))},
  eventFlutter:{duration:1.6,sounds:[
    rustle(.04,.85,{weight:.3,flutter:9,attack:.08,damping:2.2,strength:.8}),rustle(.75,.75,{weight:.2,flutter:12,attack:.1,damping:3,strength:.55}),
  ]},
  eventFlame:{duration:2,sounds:[
    rustle(.03,.5,{weight:.7,flutter:0,attack:.06,damping:7,strength:.8}),...chime(.38,[659,784,988,1319],.2,.42),
  ]},
  eventSpray:{duration:1.6,sounds:[
    rustle(.03,.8,{weight:.4,flutter:5,attack:.05,damping:2.4,strength:.75}),splash(.55,.4,430,.8),splash(.85,.4,560,.65),splash(1.12,.35,690,.5),
  ]},
  eventSpin:{duration:2.2,sounds:[
    call(.04,1.55,250,{glide:-120,reed:.12,breath:.35,flutter:17,attack:.09,strength:.5}),
    strike(1.55,.16,520,[[1,1,30],[1.6,.4,38]],.7),strike(1.74,.16,470,[[1,1,30],[1.6,.4,38]],.55),strike(1.9,.2,430,[[1,1,28],[1.6,.4,36]],.6),
  ]},
};

export const EVENT_SOUNDS=Object.keys(foley);
export function createEventSample(type,sampleRate=44100) {
  if(!Object.hasOwn(foley,type))throw new Error(`Unknown event foley: ${type}`);
  return renderFoley(type,foley[type],sampleRate);
}
