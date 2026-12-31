import {call,rustle,splash,strike,renderFoley} from './eventFoley.js';
import {air,drop,grains,strike as ring,thump,voice,whistle,BAMBOO,CRYSTAL,TUBE,renderSound} from './foley.js';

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

// "oo" throat for ghosts and lanterns with a face: round, hollow and friendly.
const oo=[[[330,460,320],5,1],[[720,860,700],6,.45],[2300,7,.05]];
const pluck=[[1,1,.9],[2,.5,.6],[3,.32,.4],[4.02,.18,.28],[5.05,.1,.18]];
const outdoors={
  // wooOOoo: one long swoop up and down, then a shorter echoing answer.
  eventGhost:{duration:2.7,space:.7,sounds:[
    voice(.05,1.55,[[0,250],[.45,520],[.6,535],[1,235]],{throat:oo,breath:.16,rough:.02,warmth:900,vibrato:[5.6,.028],level:[[0,.35],[.45,1],[1,.3]],attack:.22,release:.35,gain:1.3}),
    whistle(.05,1.55,[[0,250],[.45,520],[.6,535],[1,235]],{overtone:.05,breath:.16,vibrato:[5.6,.028],level:[[0,.3],[.45,1],[1,.25]],attack:.22,release:.35,gain:.5}),
    voice(1.62,.85,[[0,300],[.4,430],[1,240]],{throat:oo,breath:.2,rough:.02,warmth:800,vibrato:[6,.03],attack:.16,release:.35,gain:.55}),
  ]},
  // A creeping minor tune on a wobbling, theremin-like voice over low night wind.
  eventSpooky:{duration:3,space:.75,sounds:[
    whistle(.08,2.5,[[0,220],[.2,220],[.28,261.6],[.45,261.6],[.53,311.1],[.72,311.1],[.82,207.7],[1,207.7]],{overtone:.22,breath:.08,vibrato:[6.2,.018],level:[[0,.6],[.6,1],[1,.5]],attack:.25,release:.6,gain:.8}),
    whistle(.2,2.3,[110,110,103.8],{overtone:.4,breath:.1,vibrato:[4,.01],attack:.5,release:.8,gain:.55}),
    air(.05,2.7,[[0,300],[.35,620],[.65,340],[1,520]],{q:2.4,level:[0,1,.6,0],attack:.4,release:.7,gain:.4}),
  ]},
  // The hat lifts on a sly run of notes, a bat peeps out, and it drops back with a soft plop.
  eventMagic:{duration:2.5,space:.45,sounds:[
    [220,277.2,311.1,370,440,554.4,622.3].map((note,index)=>ring(.05+index*.085,note,pluck,{gain:.55,click:.1,ring:.8})),
    whistle(.72,.15,[1500,2100,1700],{overtone:.15,gain:.22}),whistle(.95,.2,[1600,2300,1500],{overtone:.15,gain:.24}),
    [1.25,1.4,1.55].map((at,index)=>drop(at,430+index*110,{gain:.45,seconds:.05})),
    ring(2.02,110,pluck,{gain:.5,click:.1}),thump(2.02,85,{gain:.5,seconds:.07,dirt:.3}),
  ]},
  // Flower heads open one after another on a warm marimba.
  eventBloom:{duration:2.3,space:.3,sounds:[
    [[.1,261.6],[.25,329.6],[.4,392],[.62,523.3],[.92,392],[1.2,523.3]].map(([at,note],index)=>[ring(at,note,TUBE.map(([ratio,level,fade])=>[ratio===2.756?4:ratio,level*(ratio>5?.3:.8),fade*.5]),{gain:.7-index*.04,click:.12}),ring(at,note,BAMBOO,{gain:.14,click:.05})]),
    grains(.15,1.7,42,[2600,1500],{gain:.1,length:.02,level:[0,1,0]}),
  ]},
  // Hanging strings sway: soft plucked strings with tiny ankle bells.
  eventGarland:{duration:2.5,space:.35,sounds:[
    ring(.04,146.8,pluck,{gain:.5,ring:1.5,click:.08}),
    [[.12,440],[.36,493.9],[.6,587.3],[.86,740],[1.12,587.3],[1.4,440]].map(([at,note])=>ring(at,note,pluck,{gain:.48,click:.1,shimmer:.003})),
    [.14,.62,1.14,1.42].map(at=>[0,.045,.1].map((later,index)=>ring(at+later,3100+index*420,CRYSTAL,{gain:.07,click:.02,ring:.25}))),
  ]},
  // Three soft puffs of powder, nothing more.
  eventPowder:{duration:1.6,space:.12,sounds:[[.02,300,1],[.2,340,.7],[.38,280,.8]].map(([at,tone,gain])=>[
    air(at,.65,[tone*2.1,tone*1.3,tone],{q:.6,level:[[0,1],[.25,.5],[1,0]],attack:.03,release:.35,gain}),
  ])},
  // Sugar shaken through a sieve: two taps and a fine, dry sprinkle.
  eventSugar:{duration:1.9,space:.05,sounds:[
    [.06,.4,.74].map((at,index)=>[grains(at,.42,120,[6800,5200],{q:1.2,length:.004,level:[[0,.3],[.2,1],[1,0]],gain:.5}),thump(at,190,{gain:.07,seconds:.03,dirt:.2}),air(at,.4,6200,{q:.7,level:[[0,.4],[.2,1],[1,0]],gain:.05+index*.004})]),
    grains(1.1,.6,60,[6200,4600],{q:1.2,length:.004,level:[1,0],gain:.32}),
  ]},
};

// Cut from real recordings in scripts/scenery-recordings.mjs.
const recorded=['fireworkRocket','eventSleighBells','eventPaper','eventSquirt'];
export const EVENT_SOUNDS=[...Object.keys(foley),...Object.keys(outdoors),...recorded];
export function createEventSample(type,sampleRate=44100) {
  if(Object.hasOwn(outdoors,type))return renderSound(type,outdoors[type],sampleRate);
  if(!Object.hasOwn(foley,type))throw new Error(`Unknown event foley: ${type}`);
  return renderFoley(type,foley[type],sampleRate);
}
