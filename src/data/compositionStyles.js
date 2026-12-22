const authoredMotif=(name,tier,energy,complexity,steps,dynamics=[])=>({name,tier,energy,complexity,steps,dynamics,instrumentSteps:{}});

const jazzPhrases={
  accompaniment:[
    authoredMotif('shellComp',0,.3,.2,[[0,[0,2],1],[2,[1,2],1]],[.02,-.04]),
    authoredMotif('swingComp',1,.62,.58,[[0,[0,2],.5],[1,[1],.5],[2,[0,2],.5],[3,[1,2],.5]],[.04,-.05,.02,-.06]),
    authoredMotif('stride',2,.78,.76,[[0,[0,2],1],[1,[2],.5],[2,[1,3],1],[3,[2],.5]],[.05,-.03,.04,-.05]),
    authoredMotif('latinComp',1,.7,.68,[[0,[0,2],.5],[.5,[1],.5],[1.5,[2],.5],[2.5,[1,2],.5],[3.5,[2],.5]],[.04,-.03,.03,-.04,.02]),
    authoredMotif('lockedHands',2,.82,.88,[[0,[0,2],.5],[.5,[1,2],.5],[1.5,[0,2],.5],[2,[1,2],.5],[3,[0,2],.5],[3.5,[1,2],.5]],[.05,-.04,.03,-.05,.04,-.06]),
  ],
  melody:[
    {...authoredMotif('brassCall',0,.48,.3,[[0,[0],1],[1,[0],1],[2,[0],1],[3,[2],1]],[.1,-.07,.08,-.06]),repeatContour:true,instrumentWeights:{melody:4,flute:.5,panflute:.5}},
    {...authoredMotif('brassRiff',1,.72,.64,[[0,[1],.5],[.5,[1],.5],[1.5,[1],.5],[2,[2],.5],[2.5,[2],.5],[3.5,[0],.5]],[.1,-.08,.08,.06,-.07,-.04]),repeatContour:true,instrumentWeights:{melody:5,flute:.5,panflute:.5}},
    authoredMotif('blueAnswer',0,.28,.22,[[0,[2],2],[2,[1],2]],[.02,-.04]),
    authoredMotif('blueQuestion',1,.58,.54,[[0,[0],1],[1,[2],.5],[1.5,[3],.5],[2,[2],1],[3,[0],1]],[.04,-.02,.03,-.04,.01]),
    authoredMotif('bluesTurn',1,.65,.64,[[0,[2],.5],[.5,[1],.5],[1,[0],1],[2,[2],.5],[2.5,[3],.5],[3,[1],1]],[.03,-.03,.04,-.04,.02,-.05]),
    authoredMotif('bebopRun',2,.86,.91,[[0,[0],.5],[.5,[1],.5],[1,[2],.5],[1.5,[3],.5],[2,[2],.5],[2.5,[1],.5],[3,[0],.5],[3.5,[2],.5]],[.05,-.02,.04,-.03,.05,-.01,.03,-.06]),
    authoredMotif('octaveEcho',1,.57,.51,[[0,[0],1],[1,[2],1],[2,[0],1],[3,[2],1]],[.04,-.03,.03,-.05]),
    authoredMotif('tagEnding',2,.77,.73,[[0,[2],1],[1,[1],.5],[1.5,[0],.5],[2,[1],1],[3,[0],1]],[.04,-.03,.03,-.04,.01]),
  ],
  rhythm:[
    authoredMotif('brushPulse',0,.32,.2,[[0,'kick',1],[2,'snare',1]],[.02,-.04]),
    authoredMotif('rideSwing',2,.58,.56,[[0,'kick',.5],[.5,'ride',.5],[1,'hat',.5],[1.5,'ride',.5],[2,'snare',.5],[2.5,'ride',.5],[3,'hat',.5],[3.5,'ride',.5]],[.03,-.04,.01,-.05,.04,-.04,.01,-.06]),
    authoredMotif('brushShuffle',1,.64,.66,[[0,'kick',.5],[.5,'shaker',.5],[1,'snare',.5],[1.5,'shaker',.5],[2,'kick',.5],[2.5,'shaker',.5],[3,'snare',.5],[3.5,'shaker',.5]],[.04,-.05,.02,-.05,.03,-.05,.04,-.06]),
    authoredMotif('jazzRide',2,.82,.84,[[0,'kick',.5],[.5,'ride',.5],[1,'snare',.5],[1.5,'ride',.5],[2,'kick',.5],[2.5,'ride',.5],[3,'tom',.25],[3.25,'snare',.25],[3.5,'ride',.5]],[.05,-.04,.04,-.05,.03,-.04,.02,.04,-.06]),
    authoredMotif('stopTime',2,.76,.78,[[0,'kick',1],[1.5,'snare',.5],[2.5,'ride',.5],[3.5,'kick',.5]],[.05,-.04,.03,-.06]),
  ],
};

const folkPhrases={
  accompaniment:[
    authoredMotif('drone',0,.16,.08,[[0,[0,2],2],[2,[0,2],2]],[.02,-.03]),
    authoredMotif('strum',1,.48,.42,[[0,[0,2],.5],[1,[1],.5],[2,[0,2],.5],[3,[1,2],.5]],[.04,-.05,.02,-.06]),
    authoredMotif('turnaround',2,.72,.78,[[0,[0,2],1],[1,[1],.5],[1.5,[2],.5],[2,[0,2],1],[3,[1,2],1]],[.05,-.03,.04,-.05,.01]),
  ],
  melody:[
    authoredMotif('refrain',0,.3,.22,[[0,[0],2],[2,[2],2]],[.03,-.04]),
    authoredMotif('skip',1,.58,.54,[[0,[1],1],[1,[2],.5],[1.5,[1],.5],[2,[3],1],[3,[2],1]],[.04,-.03,.02,-.04,.01]),
    authoredMotif('longArc',2,.78,.88,[[0,[0],1],[.75,[1],.25],[1,[2],1],[2,[3],.5],[2.5,[2],.5],[3,[1],1]],[.04,-.03,.05,-.04,.02,-.06]),
  ],
  rhythm:[
    authoredMotif('stomp',0,.28,.16,[[0,'kick',1],[2,'snare',1]],[.04,-.05]),
    authoredMotif('clog',1,.62,.55,[[0,'kick',.5],[.5,'hat',.5],[1,'snare',1],[2,'kick',.5],[2.5,'shaker',.5],[3,'snare',1]],[.04,-.04,.03,-.05,.02,-.06]),
    authoredMotif('rattle',2,.8,.86,[[0,'kick',.5],[.5,'shaker',.25],[.75,'hat',.25],[1,'snare',.5],[1.5,'shaker',.5],[2,'kick',.5],[2.5,'hat',.25],[3,'snare',.5],[3.5,'hat',.5]],[.05,-.04,.03,-.05,.04,-.04,.02,.03,-.06]),
  ],
};

// Acoustic, straight-ahead rock: clear backbeats and little hooks.
const rockPhrases={
  accompaniment:[
    authoredMotif('rockStrum',0,.48,.28,[[0,[0,2],1],[1,[0,2],1],[2,[0,2],1],[3,[0,2],1]],[.04,-.03,.03,-.03]),
    authoredMotif('rockBounce',1,.62,.52,[[0,[0,2],.5],[1,[0,2],.5],[1.5,[1,2],.5],[2,[0,2],.5],[3,[0,2],.5],[3.5,[1,2],.5]],[.04,-.03,-.04,.03,-.03,-.04]),
    authoredMotif('rockLift',2,.72,.72,[[0,[0,2],.5],[.5,[1],.5],[1,[0,2],.5],[1.5,[2],.5],[2,[0,2],.5],[2.5,[1],.5],[3,[0,2],1]],[.04,-.04,-.02,-.04,.03,-.04,-.02]),
  ],
  melody:[
    {...authoredMotif('rockHook',0,.46,.24,[[0,[0],1],[1,[0],1],[2,[2],1],[3,[0],1]],[.04,-.03,.03,-.04]),repeatContour:true},
    {...authoredMotif('rockEcho',1,.6,.5,[[0,[0],.5],[.5,[0],.5],[1,[2],1],[2,[1],.5],[2.5,[1],.5],[3,[0],1]],[.04,-.04,.02,.03,-.04,-.03]),repeatContour:true},
    authoredMotif('rockClimb',2,.7,.7,[[0,[0],.5],[.5,[1],.5],[1,[2],1],[2,[2],.5],[2.5,[1],.5],[3,[0],1]],[.03,-.03,.04,-.03,-.04,-.03]),
  ],
  rhythm:[
    authoredMotif('rockBackbeat',0,.48,.25,[[0,'kick',1],[1,'snare',1],[2,'kick',1],[3,'snare',1]],[.03,.01,.02,.01]),
    authoredMotif('rockHat',1,.6,.5,[[0,'kick',.5],[.5,'hat',.5],[1,'snare',.5],[1.5,'hat',.5],[2,'kick',.5],[2.5,'hat',.5],[3,'snare',.5],[3.5,'hat',.5]],[.03,-.07,.01,-.07,.02,-.07,.01,-.07]),
    authoredMotif('rockTomTurn',2,.68,.72,[[0,'kick',.5],[.5,'hat',.5],[1,'snare',.5],[1.5,'hat',.5],[2,'kick',.5],[2.5,'tom',.5],[3,'snare',.5],[3.5,'tom',.5]],[.03,-.07,.01,-.07,.02,-.04,.01,-.05]),
  ],
};

const rockIdeas={
  littleVerse:{accompaniment:['rockStrum','pulse'],melody:['rockHook','answer'],rhythm:['rockBackbeat','heartbeat']},
  bigChorus:{accompaniment:['rockStrum','rockBounce'],melody:['rockHook','rockEcho'],rhythm:['rockBackbeat','rockHat']},
  playfulBridge:{accompaniment:['rockBounce','rockLift','broken'],melody:['rockEcho','rockClimb','arch'],rhythm:['rockHat','rockTomTurn']},
};

const rockProgressions=[
  {name:'rockHome',degrees:[0,4,3,0],modes:['major','minor'],tension:.35,transitions:{rockHome:4,rockSingalong:3,rockReturn:3}},
  {name:'rockSingalong',degrees:[0,4,5,3],modes:['major','minor'],tension:.5,transitions:{rockHome:4,rockSingalong:3,rockReturn:2}},
  {name:'rockReturn',degrees:[0,0,3,3,0,4,3,0],modes:['major','minor'],tension:.42,transitions:{rockHome:4,rockSingalong:3,rockReturn:2}},
];

const folkIdeas={
  openAir:{accompaniment:['held','pulse','drone'],melody:['answer','refrain'],rhythm:['heartbeat','stomp']},
  walking:{accompaniment:['broken','strum'],melody:['arch','skip'],rhythm:['walking','clog']},
  dance:{accompaniment:['pulse','offbeat','strum'],melody:['question','turn','skip'],rhythm:['backbeat','shuffle','clog']},
  flourish:{accompaniment:['rolling','lift','turnaround'],melody:['cascade','ornament','longArc'],rhythm:['fill','celebrate','rattle']},
};

const jazzIdeas={
  blueNote:{accompaniment:['held','shellComp'],melody:['answer','blueAnswer','blueQuestion','octaveEcho','question','brassCall'],rhythm:['heartbeat','brushPulse','rideSwing']},
  comp:{accompaniment:['pulse','shellComp','swingComp','latinComp'],melody:['arch','blueAnswer','octaveEcho','question','brassCall','brassRiff'],rhythm:['walking','brushPulse','rideSwing']},
  turnaround:{accompaniment:['offbeat','swingComp','latinComp'],melody:['turn','bluesTurn','tagEnding','ornament','brassRiff'],rhythm:['shuffle','brushShuffle','stopTime']},
  bebop:{accompaniment:['broken','rolling','lift','stride','lockedHands'],melody:['cascade','ornament','bebopRun','tagEnding'],rhythm:['backbeat','fill','celebrate','jazzRide','stopTime']},
};

const folkProgressions=[
  {name:'home',degrees:[0,3,4,0],modes:['major','minor'],tension:.25,transitions:{home:4,journey:4,song:2,minorWalk:2,majorTurn:2}},
  {name:'journey',degrees:[0,0,3,3,0,4,3,0],modes:['major','minor'],tension:.42,transitions:{home:5,journey:2,song:3,minorWalk:3,majorTurn:3}},
  {name:'song',degrees:[0,4,5,3],modes:['major','minor'],tension:.5,transitions:{home:4,journey:3,song:3,minorWalk:2,majorTurn:2}},
  {name:'minorWalk',degrees:[0,5,2,6,3,0,4,0],modes:['minor'],tension:.67,transitions:{home:5,journey:3,song:2,minorWalk:2}},
  {name:'majorTurn',degrees:[0,5,1,4,0,3,4,0],modes:['major'],tension:.58,transitions:{home:4,journey:3,song:3,majorTurn:2}},
];

const jazzProgressions=[
  {name:'jazzBlueCycle',degrees:[0,3,4,3,0,4,3,0],modes:['major','minor'],tension:.52,transitions:{jazzBlueCycle:2,jazzTwoFive:4,jazzTurnaround:3,home:2}},
  {name:'jazzTwoFive',degrees:[1,4,0,0],modes:['major','minor'],tension:.62,transitions:{jazzBlueCycle:3,jazzTwoFive:3,jazzTurnaround:4,home:2}},
  {name:'jazzTurnaround',degrees:[0,5,1,4],modes:['major'],tension:.72,transitions:{jazzBlueCycle:2,jazzTwoFive:4,jazzTurnaround:3,home:2}},
];

// The low drum answers on the second beat of each two-beat pulse. Short
// guitar strokes, shaker and rim hits place the syncopation around that pulse.
const sambaPhrases={
  accompaniment:[
    authoredMotif('sambaPulse',0,.36,.24,[[0,[0],1],[1,[1,2],.5],[2,[0],1],[3,[1,2],.5]],[-.03,.05,-.04,.06]),
    authoredMotif('sambaOffbeats',1,.58,.54,[[0,[0],.5],[.5,[1,2],.5],[1.5,[0,2],.5],[2.5,[1,2],.5],[3,[0],.5],[3.5,[1,2],.5]],[-.04,.05,.02,.06,-.05,.02]),
    authoredMotif('sambaAnticipation',2,.73,.74,[[0,[0],.5],[.75,[1,2],.25],[1.5,[0,2],.5],[2,[0],.5],[2.75,[1,2],.25],[3.5,[0,2],.25],[3.75,[1,2],.25]],[-.04,.06,.02,-.04,.06,.02,-.03]),
  ],
  melody:[
    authoredMotif('sambaCall',0,.42,.26,[[0,[0],1],[1,[2],1],[3,[1],.5]],[-.03,.08,.03]),
    {...authoredMotif('sambaReply',1,.57,.52,[[.5,[2],.5],[1,[2],.5],[1.5,[1],1],[3,[0],.5],[3.5,[0],.5]],[.08,-.04,.04,.03,-.05]),repeatContour:true},
    authoredMotif('sambaTurn',2,.73,.72,[[0,[0],.5],[.75,[1],.25],[1,[2],.5],[1.5,[1],.5],[2.5,[2],.5],[3.25,[1],.25],[3.5,[0],.5]],[-.03,.06,.03,-.03,.06,.03,-.04]),
  ],
  rhythm:[
    authoredMotif('sambaTwoBeat',0,.42,.26,[[0,'hat',.5],[1,'kick',.5],[2,'hat',.5],[3,'kick',.5]],[-.07,.06,-.08,.07]),
    authoredMotif('sambaShaker',1,.59,.56,[[0,'shaker',.5],[.5,'rim',.5],[1,'kick',.5],[1.5,'shaker',.5],[2,'shaker',.5],[2.5,'rim',.5],[3,'kick',.5],[3.5,'shaker',.5]],[-.07,.02,.07,-.04,-.06,.02,.07,-.05]),
    authoredMotif('sambaDrumTurn',2,.75,.76,[[0,'shaker',.5],[.5,'rim',.25],[.75,'shaker',.25],[1,'floorTom',.5],[1.5,'shaker',.5],[2,'shaker',.5],[2.75,'rim',.25],[3,'kick',.5],[3.5,'shaker',.5]],[-.07,.02,-.05,.05,-.06,-.07,.02,.06,-.06]),
  ],
};

const sambaIdeas={
  sambaOpening:{accompaniment:['sambaPulse','pulse'],melody:['sambaCall','answer'],rhythm:['sambaTwoBeat']},
  sambaExchange:{accompaniment:['sambaPulse','sambaOffbeats'],melody:['sambaCall','sambaReply'],rhythm:['sambaTwoBeat','sambaShaker']},
  sambaBreak:{accompaniment:['sambaPulse','sambaOffbeats','sambaAnticipation'],melody:['sambaCall','sambaReply','sambaTurn'],rhythm:['sambaTwoBeat','sambaShaker','sambaDrumTurn']},
};

const sambaProgressions=[
  {name:'sambaCircle',degrees:[0,3,0,4],modes:['major','minor'],tension:.35,transitions:{sambaCircle:4,sambaCadence:4,sambaRefrain:3}},
  {name:'sambaCadence',degrees:[0,0,1,4,0,3,4,0],modes:['major','minor'],tension:.48,transitions:{sambaCircle:3,sambaCadence:3,sambaRefrain:4}},
  {name:'sambaRefrain',degrees:[0,5,1,4],modes:['major','minor'],tension:.59,transitions:{sambaCircle:5,sambaCadence:3,sambaRefrain:2}},
];

// A small chamber ensemble: broken triads under long melodic arches, with
// sparse, soft percussion. Each family keeps an audible four-quarter pulse.
const classicalPhrases={
  accompaniment:[
    authoredMotif('classicalArpeggio',0,.24,.22,[[0,[0],1],[1,[1],1],[2,[2],1],[3,[1],1]],[.025,-.025,.015,-.045]),
    authoredMotif('classicalAlberti',1,.46,.48,[[0,[0],.5],[.5,[2],.5],[1,[1],.5],[1.5,[2],.5],[2,[0],.5],[2.5,[2],.5],[3,[1],.5],[3.5,[2],.5]],[.025,-.025,-.035,-.03,.02,-.025,-.035,-.045]),
    authoredMotif('classicalCascade',2,.67,.78,[[0,[0],.5],[.5,[1],.5],[1,[2],.5],[1.5,[3],.5],[2,[2],.5],[2.5,[1],.5],[3,[0,2],1]],[.02,-.025,-.02,.035,-.025,-.045,-.03]),
  ],
  melody:[
    authoredMotif('classicalSong',0,.28,.22,[[0,[0],2],[2,[1],1],[3,[2],1]],[.025,.01,-.035]),
    authoredMotif('classicalAnswer',1,.49,.48,[[0,[2],1],[1,[1],.5],[1.5,[2],.5],[2,[3],1],[3,[2],1]],[.015,-.025,-.015,.035,-.04]),
    authoredMotif('classicalGarland',2,.66,.76,[[0,[0],1],[1,[1],.5],[1.5,[2],.5],[2,[3],.5],[2.5,[2],.25],[2.75,[1],.25],[3,[0],1]],[.025,-.02,-.01,.03,-.03,-.04,-.035]),
  ],
  rhythm:[
    authoredMotif('classicalPulse',0,.2,.2,[[0,'kick',1],[2,'hat',.5]],[-.035,-.1]),
    authoredMotif('classicalBrush',1,.36,.46,[[0,'kick',1],[1,'shaker',.5],[2,'rim',.5],[3,'shaker',.5]],[-.035,-.075,-.07,-.085]),
    authoredMotif('classicalTimpani',2,.52,.68,[[0,'floorTom',.5],[1,'shaker',.5],[1.5,'shaker',.5],[2,'rim',.5],[3,'tom',.5],[3.5,'shaker',.5]],[-.035,-.075,-.085,-.06,-.045,-.1]),
  ],
};

const classicalIdeas={
  classicalAndante:{accompaniment:['classicalArpeggio','held'],melody:['classicalSong','classicalAnswer'],rhythm:['classicalPulse']},
  classicalScherzo:{accompaniment:['classicalArpeggio','classicalAlberti'],melody:['classicalSong','classicalAnswer'],rhythm:['classicalPulse','classicalBrush']},
  classicalFinale:{accompaniment:['classicalAlberti','classicalCascade'],melody:['classicalAnswer','classicalGarland'],rhythm:['classicalBrush','classicalTimpani']},
};

const classicalProgressions=[
  {name:'classicalCadence',degrees:[0,3,4,0],modes:['major','minor'],tension:.22,transitions:{classicalCadence:3,classicalPeriod:5,classicalSequence:2}},
  {name:'classicalPeriod',degrees:[0,3,0,4,0,3,4,0],modes:['major','minor'],tension:.36,transitions:{classicalCadence:4,classicalPeriod:2,classicalSequence:3}},
  {name:'classicalSequence',degrees:[0,5,1,4,0,3,4,0],modes:['major','minor'],tension:.52,transitions:{classicalCadence:4,classicalPeriod:4,classicalSequence:2}},
];

export const COMPOSITION_STYLES={
  folk:{
    id:'folk',label:'Folk',phrases:folkPhrases,ideas:folkIdeas,progressions:folkProgressions,
    progressionWeights:{home:1.2,journey:1.1,song:1,minorWalk:.8,majorTurn:.9},harmonyTensionBias:1.1,
    movementShapes:[
      {name:'strophic',length:16,points:[.2,.3,.24,.38,.28],ideaCount:2,sections:['opening','refrain','response','cadence']},
      {name:'arc',length:24,points:[.18,.32,.58,.82,.94,.7,.38,.2],ideaCount:3,sections:['opening','gathering','lift','peak','release']},
      {name:'doubleHill',length:32,points:[.2,.48,.72,.46,.28,.56,.82,.62,.3,.18],ideaCount:4,sections:['opening','first-rise','breather','second-rise','release']},
    ],
    movementNoise:.08,noiseScale:5.5,familyWeights:{openAir:1.2,walking:1,dance:.95,flourish:.8},
    motifTransitions:{
      drone:{drone:5,held:4,pulse:2},strum:{strum:3,pulse:4,offbeat:2,turnaround:1},turnaround:{strum:3,pulse:3,turnaround:2,rolling:2},
      refrain:{refrain:4,answer:4,arch:2,skip:1},skip:{refrain:4,arch:3,skip:3,question:2,longArc:1},longArc:{refrain:5,arch:3,skip:2,longArc:1},
      stomp:{stomp:4,heartbeat:4,walking:2},clog:{stomp:3,walking:3,clog:3,shuffle:2,rattle:1},rattle:{stomp:4,clog:3,rattle:1,fill:2},
    },roleTension:{melody:1.12,accompaniment:.94,rhythm:.94},
    coordination:{sharedIdeaBias:.28,callResponseBias:.18,responseMotifs:['answer']},
    movementControls:{shapeVariation:.09,lengthVariation:2,ideaCountVariation:1,melodicSimilarity:[.36,.58,.82],transitionBars:2,ideaOverlap:.16,ideaPhaseVariation:.035,ideaStickiness:2.7,ideaContinuity:3.6,ideaHoldWeight:.12,anchorStickiness:5},accompanimentStickiness:7,
    swing:0,variation:{maxToneStep:.18,registerSemitones:2},
    performance:{
      accordion:{cutoff:10000,gate:1,accent:1,gainDb:1},harp:{cutoff:12000,gate:1,accent:1,gainDb:.5},
      piano:{cutoff:12000,gate:1,accent:1,gainDb:0},guitar:{cutoff:12000,gate:1,accent:1,gainDb:0},ukulele:{cutoff:12000,gate:1,accent:1,gainDb:0},
      melody:{cutoff:6200,gate:1,accent:1,gainDb:0},marimba:{cutoff:12000,gate:1,accent:1,gainDb:0},flute:{cutoff:12000,gate:1,accent:1,gainDb:0},panflute:{cutoff:12000,gate:1,accent:1,gainDb:0},
    },
  },
  jazz:{
    id:'jazz',label:'Jazz',phrases:jazzPhrases,ideas:jazzIdeas,progressions:jazzProgressions,
    progressionWeights:{jazzBlueCycle:1.1,jazzTwoFive:1.3,jazzTurnaround:1.2,home:.55,journey:.7,song:.8,minorWalk:.7,majorTurn:.8},harmonyTensionBias:1.8,
    movementShapes:[
      {name:'head-solos-head',length:32,points:[.22,.3,.44,.56,.72,.88,.72,.58,.78,.9,.48,.26,.18],ideaCount:4,sections:['head','first-solo','trading','last-solo','head-out']},
      {name:'late-night',length:24,points:[.24,.38,.54,.68,.82,.62,.44,.7,.86,.5,.24],ideaCount:3,sections:['intro','smoke','lift','answer','fade']},
      {name:'small-combo-wave',length:16,points:[.28,.48,.7,.52,.34,.62,.76,.36,.22],ideaCount:2,sections:['head','open','break','head-out']},
    ],
    movementNoise:.055,noiseScale:7.5,familyWeights:{blueNote:1.15,comp:1.2,turnaround:1,bebop:.8},
    motifTransitions:{
      brassCall:{brassCall:5,brassRiff:4,blueAnswer:4,blueQuestion:2},brassRiff:{brassRiff:4,brassCall:3,blueAnswer:4,bluesTurn:3},
      shellComp:{shellComp:5,swingComp:4,stride:1},swingComp:{shellComp:3,swingComp:4,stride:2},stride:{shellComp:5,swingComp:3,stride:1},
      blueAnswer:{blueAnswer:4,blueQuestion:4,bluesTurn:2,bebopRun:1,octaveEcho:3,tagEnding:1},blueQuestion:{blueAnswer:5,blueQuestion:2,bluesTurn:4,bebopRun:2,octaveEcho:2,tagEnding:1},bluesTurn:{blueAnswer:4,blueQuestion:3,bluesTurn:2,bebopRun:3,octaveEcho:1,tagEnding:3},bebopRun:{blueAnswer:5,blueQuestion:2,bluesTurn:3,bebopRun:1,octaveEcho:2,tagEnding:2},
      rideSwing:{rideSwing:5,brushShuffle:3,jazzRide:2},brushShuffle:{rideSwing:4,brushShuffle:4,jazzRide:2},jazzRide:{rideSwing:5,brushShuffle:3,jazzRide:1},
    },
    roleTension:{melody:1.2,accompaniment:.82,rhythm:1.05},
    coordination:{sharedIdeaBias:.42,callResponseBias:.56,responseMotifs:['answer','blueAnswer','blueQuestion']},
    movementControls:{shapeVariation:.15,lengthVariation:2,ideaCountVariation:1,melodicSimilarity:[.12,.38,.66],transitionBars:2,ideaOverlap:.24,ideaPhaseVariation:.07,ideaStickiness:1.8,ideaContinuity:2.4,ideaHoldWeight:.1,anchorStickiness:3},accompanimentStickiness:4.8,
    swing:.16,variation:{maxToneStep:.42,registerSemitones:4},
    performance:{
      accordion:{cutoff:7800,gate:.8,accent:1.15,gainDb:0},harp:{cutoff:9000,gate:.85,accent:1.15,gainDb:0},
      piano:{cutoff:6800,gate:.72,accent:1.3,gainDb:1},guitar:{cutoff:7200,gate:.8,accent:1.2,gainDb:0},ukulele:{cutoff:7600,gate:.8,accent:1.2,gainDb:0},
      melody:{cutoff:9500,gate:.7,accent:1.25,gainDb:1.5},marimba:{cutoff:8500,gate:.8,accent:1.2,gainDb:0},flute:{cutoff:8000,gate:.82,accent:1.15,gainDb:0},panflute:{cutoff:8500,gate:.82,accent:1.15,gainDb:0},
    },
  },
  rock:{
    id:'rock',label:'Rock',phrases:rockPhrases,ideas:rockIdeas,progressions:rockProgressions,
    progressionWeights:{rockHome:1.4,rockSingalong:1.2,rockReturn:1.1,home:.5,journey:.5,song:.6},harmonyTensionBias:1.15,
    movementShapes:[
      {name:'verse-chorus',length:16,points:[.3,.38,.62,.72,.4,.48,.76,.38],ideaCount:2,sections:['verse','chorus','verse','chorus-out']},
      {name:'singalong',length:24,points:[.26,.38,.58,.72,.42,.54,.76,.64,.32],ideaCount:3,sections:['intro','verse','chorus','bridge','chorus-out']},
    ],
    movementNoise:.04,noiseScale:7,familyWeights:{littleVerse:1.1,bigChorus:1.3,playfulBridge:.75},
    motifTransitions:{
      rockStrum:{rockStrum:5,rockBounce:3,pulse:1},rockBounce:{rockStrum:4,rockBounce:4,rockLift:2},rockLift:{rockStrum:5,rockBounce:3,rockLift:1},
      rockHook:{rockHook:5,rockEcho:3,answer:1},rockEcho:{rockHook:5,rockEcho:3,rockClimb:2},rockClimb:{rockHook:5,rockEcho:3,rockClimb:1},
      rockBackbeat:{rockBackbeat:5,rockHat:3},rockHat:{rockBackbeat:4,rockHat:5,rockTomTurn:1},rockTomTurn:{rockBackbeat:5,rockHat:4,rockTomTurn:1},
    },
    roleTension:{melody:1,accompaniment:1,rhythm:1.05},
    coordination:{sharedIdeaBias:.65,callResponseBias:.25,responseMotifs:['answer','rockEcho']},
    movementControls:{shapeVariation:.07,lengthVariation:2,ideaCountVariation:1,melodicSimilarity:[.6,.76,.9],transitionBars:2,ideaOverlap:.18,ideaPhaseVariation:.03,ideaStickiness:3.2,ideaContinuity:4,ideaHoldWeight:.15,anchorStickiness:6},accompanimentStickiness:8,
    swing:0,variation:{maxToneStep:.12,registerSemitones:1.5},
    performance:{
      accordion:{cutoff:9000,gate:.88,accent:1.1,gainDb:0},harp:{cutoff:10000,gate:.9,accent:1.08,gainDb:0},
      piano:{cutoff:10000,gate:.88,accent:1.12,gainDb:0},guitar:{cutoff:10000,gate:.88,accent:1.12,gainDb:1.5},ukulele:{cutoff:10000,gate:.88,accent:1.12,gainDb:1.5},
      melody:{cutoff:7600,gate:.88,accent:1.12,gainDb:0},marimba:{cutoff:10000,gate:.9,accent:1.1,gainDb:0},flute:{cutoff:10000,gate:.9,accent:1.08,gainDb:0},panflute:{cutoff:10000,gate:.9,accent:1.08,gainDb:0},
    },
  },
  samba:{
    id:'samba',label:'Samba',phrases:sambaPhrases,ideas:sambaIdeas,progressions:sambaProgressions,
    progressionWeights:{sambaCircle:1.6,sambaCadence:1.5,sambaRefrain:1.3,home:.45,journey:.4,song:.4,minorWalk:.2,majorTurn:.3},harmonyTensionBias:1.25,
    movementShapes:[
      {name:'samba-call-and-response',length:16,points:[.32,.44,.56,.42,.66,.54,.7,.36],ideaCount:2,sections:['call','answer','break','return']},
      {name:'samba-refrain',length:24,points:[.32,.52,.61,.45,.62,.74,.57,.68,.36],ideaCount:3,sections:['opening','refrain','response','break','return']},
    ],
    movementNoise:.045,noiseScale:6.5,familyWeights:{sambaOpening:1.05,sambaExchange:1.35,sambaBreak:1.1},
    motifTransitions:{
      sambaPulse:{sambaPulse:4,sambaOffbeats:4,pulse:1},sambaOffbeats:{sambaPulse:3,sambaOffbeats:5,sambaAnticipation:3},sambaAnticipation:{sambaPulse:4,sambaOffbeats:4,sambaAnticipation:2},
      sambaCall:{sambaCall:3,sambaReply:5,answer:2},sambaReply:{sambaCall:5,sambaReply:3,sambaTurn:3},sambaTurn:{sambaCall:4,sambaReply:5,sambaTurn:1},
      sambaTwoBeat:{sambaTwoBeat:4,sambaShaker:5},sambaShaker:{sambaTwoBeat:3,sambaShaker:5,sambaDrumTurn:2},sambaDrumTurn:{sambaTwoBeat:4,sambaShaker:5,sambaDrumTurn:1},
    },
    roleTension:{melody:1.06,accompaniment:1.04,rhythm:1.12},
    coordination:{sharedIdeaBias:.5,callResponseBias:.62,responseMotifs:['sambaReply','answer']},
    movementControls:{shapeVariation:.08,lengthVariation:2,ideaCountVariation:1,melodicSimilarity:[.32,.55,.76],transitionBars:2,ideaOverlap:.22,ideaPhaseVariation:.05,ideaStickiness:2.6,ideaContinuity:3.5,ideaHoldWeight:.13,anchorStickiness:4.5},accompanimentStickiness:6.5,
    swing:0,variation:{maxToneStep:.18,registerSemitones:2},
    performance:{
      accordion:{cutoff:8400,gate:.73,accent:1.18,gainDb:-.5},harp:{cutoff:9200,gate:.78,accent:1.12,gainDb:0},
      piano:{cutoff:8900,gate:.75,accent:1.17,gainDb:0},guitar:{cutoff:10500,gate:.72,accent:1.25,gainDb:.8},ukulele:{cutoff:10800,gate:.74,accent:1.25,gainDb:1},
      melody:{cutoff:7100,gate:.78,accent:1.14,gainDb:-.5},marimba:{cutoff:11000,gate:.73,accent:1.23,gainDb:1.2},flute:{cutoff:9200,gate:.8,accent:1.13,gainDb:0},panflute:{cutoff:9600,gate:.81,accent:1.13,gainDb:.5},
    },
  },
  classical:{
    id:'classical',label:'Classical',phrases:classicalPhrases,ideas:classicalIdeas,progressions:classicalProgressions,
    progressionWeights:{classicalCadence:1.35,classicalPeriod:1.6,classicalSequence:1.2,home:.25,journey:.3,song:.15,minorWalk:.1,majorTurn:.15},harmonyTensionBias:.98,
    movementShapes:[
      {name:'classical-andante',length:16,points:[.23,.3,.43,.56,.42,.3,.22],ideaCount:2,sections:['opening','question','answer','return']},
      {name:'classical-rondo',length:24,points:[.28,.42,.58,.35,.53,.65,.48,.23],ideaCount:3,sections:['theme','episode','theme','flourish','cadence']},
    ],
    movementNoise:.035,noiseScale:6,familyWeights:{classicalAndante:1.3,classicalScherzo:1.2,classicalFinale:1},
    motifTransitions:{
      classicalArpeggio:{classicalArpeggio:4,classicalAlberti:3,held:1},classicalAlberti:{classicalArpeggio:3,classicalAlberti:4,classicalCascade:3},classicalCascade:{classicalArpeggio:3,classicalAlberti:5,classicalCascade:1},
      classicalSong:{classicalSong:4,classicalAnswer:5,answer:1},classicalAnswer:{classicalSong:4,classicalAnswer:3,classicalGarland:3},classicalGarland:{classicalAnswer:5,classicalSong:4,classicalGarland:1},
      classicalPulse:{classicalPulse:5,classicalBrush:3},classicalBrush:{classicalPulse:4,classicalBrush:3,classicalTimpani:2},classicalTimpani:{classicalPulse:4,classicalBrush:5,classicalTimpani:1},
    },
    roleTension:{melody:1.08,accompaniment:.96,rhythm:.82},
    coordination:{sharedIdeaBias:.62,callResponseBias:.44,responseMotifs:['classicalAnswer','answer']},
    movementControls:{shapeVariation:.1,lengthVariation:2,ideaCountVariation:1,melodicSimilarity:[.4,.66,.82],transitionBars:2,ideaOverlap:.24,ideaPhaseVariation:.05,ideaStickiness:3,ideaContinuity:4,ideaHoldWeight:.15,anchorStickiness:5},accompanimentStickiness:7,
    swing:0,variation:{maxToneStep:.12,registerSemitones:1.5},
    performance:{
      accordion:{cutoff:9200,gate:.96,accent:.9,gainDb:-.5},harp:{cutoff:12000,gate:.99,accent:.95,gainDb:1.2},
      piano:{cutoff:11500,gate:.98,accent:.9,gainDb:1},guitar:{cutoff:10900,gate:.96,accent:.9,gainDb:-.5},ukulele:{cutoff:10800,gate:.96,accent:.9,gainDb:-.5},
      melody:{cutoff:5600,gate:.94,accent:.85,gainDb:-1.2},marimba:{cutoff:10500,gate:.96,accent:.9,gainDb:.5},flute:{cutoff:11000,gate:.98,accent:.9,gainDb:.5},panflute:{cutoff:10200,gate:.96,accent:.9,gainDb:.5},
    },
  },
};

export const GENRE_OPTIONS=Object.values(COMPOSITION_STYLES).map(({id,label})=>({id,label}));

export function compositionStyle(genre='folk') {
  const style=COMPOSITION_STYLES[genre];
  if(!style)throw new Error(`Unknown composition genre: ${genre}`);
  return style;
}

const lerp=(from,to,mix)=>from+(to-from)*mix;
const blendMap=(from={},to={},mix)=>Object.fromEntries(Array.from(new Set([...Object.keys(from),...Object.keys(to)]),key=>[key,lerp(from[key]??0,to[key]??0,mix)]));

export function blendCompositionStyles(fromGenre,toGenre,mix,fromPerformance) {
  const from=compositionStyle(fromGenre),to=compositionStyle(toGenre);
  const amount=Math.max(0,Math.min(1,mix));
  if(fromGenre===toGenre)return from;
  if(amount===1)return to;
  const phrases=Object.fromEntries(['accompaniment','melody','rhythm'].map(role=>[role,[...(from.phrases[role]??[]),...(to.phrases[role]??[]).filter(phrase=>!(from.phrases[role]??[]).some(existing=>existing.name===phrase.name))]]));
  const ideas={};
  for(const [family,idea] of Object.entries({...from.ideas,...to.ideas})){
    const first=from.ideas[family]??{},second=to.ideas[family]??{};
    ideas[family]=Object.fromEntries(['accompaniment','melody','rhythm'].map(role=>[role,[...new Set([...(first[role]??[]),...(second[role]??[])])]]));
  }
  const shapes=[...from.movementShapes.map(shape=>({...shape,name:`${fromGenre}:${shape.name}`,sourceGenre:fromGenre})),...to.movementShapes.map(shape=>({...shape,name:`${toGenre}:${shape.name}`,sourceGenre:toGenre}))];
  const progressionMap=new Map([...from.progressions,...to.progressions].map(value=>[value.name,value]));
  const transitionNames=new Set([...Object.keys(from.motifTransitions),...Object.keys(to.motifTransitions)]);
  const motifTransitions=Object.fromEntries([...transitionNames].map(name=>[name,blendMap(from.motifTransitions[name],to.motifTransitions[name],amount)]));
  const style={
    id:`${fromGenre}-${toGenre}-${amount}`,label:to.label,phrases,ideas,progressions:[...progressionMap.values()],movementShapes:shapes,
    movementShapeWeights:Object.fromEntries(shapes.map(shape=>[shape.name,shape.sourceGenre===fromGenre?1-amount:amount])),
    progressionWeights:blendMap(from.progressionWeights,to.progressionWeights,amount),harmonyTensionBias:lerp(from.harmonyTensionBias,to.harmonyTensionBias,amount),
    movementNoise:lerp(from.movementNoise,to.movementNoise,amount),noiseScale:lerp(from.noiseScale,to.noiseScale,amount),
    familyWeights:Object.fromEntries(Array.from(new Set([...Object.keys(from.familyWeights),...Object.keys(to.familyWeights)]),name=>[name,Math.max(lerp(from.familyWeights[name]??0,to.familyWeights[name]??0,amount),(to.familyWeights[name]??0)*.35*(1-amount))])),motifTransitions,
    motifWeights:Object.fromEntries(Object.entries(phrases).flatMap(([role,pool])=>pool.map(phrase=>[phrase.name,(from.phrases[role]??[]).some(value=>value.name===phrase.name)?1-amount:amount]))),
    roleTension:Object.fromEntries(['melody','accompaniment','rhythm'].map(role=>[role,lerp(from.roleTension[role]??1,to.roleTension[role]??1,amount)])),
    coordination:{sharedIdeaBias:lerp(from.coordination.sharedIdeaBias,to.coordination.sharedIdeaBias,amount),callResponseBias:lerp(from.coordination.callResponseBias,to.coordination.callResponseBias,amount),responseMotifs:[...new Set([...from.coordination.responseMotifs,...to.coordination.responseMotifs])]},
    movementControls:{shapeVariation:lerp(from.movementControls.shapeVariation,to.movementControls.shapeVariation,amount),lengthVariation:Math.round(lerp(from.movementControls.lengthVariation,to.movementControls.lengthVariation,amount)),ideaCountVariation:Math.round(lerp(from.movementControls.ideaCountVariation,to.movementControls.ideaCountVariation,amount)),melodicSimilarity:from.movementControls.melodicSimilarity.map((value,index)=>lerp(value,to.movementControls.melodicSimilarity[index],amount)),transitionBars:Math.max(1,Math.round(lerp(from.movementControls.transitionBars,to.movementControls.transitionBars,amount))),ideaOverlap:lerp(from.movementControls.ideaOverlap,to.movementControls.ideaOverlap,amount),ideaPhaseVariation:lerp(from.movementControls.ideaPhaseVariation,to.movementControls.ideaPhaseVariation,amount),ideaStickiness:lerp(from.movementControls.ideaStickiness,to.movementControls.ideaStickiness,amount),anchorStickiness:lerp(from.movementControls.anchorStickiness,to.movementControls.anchorStickiness,amount)},
    accompanimentStickiness:lerp(from.accompanimentStickiness,to.accompanimentStickiness,amount),
    swing:lerp(from.swing,to.swing,amount),variation:{maxToneStep:lerp(from.variation.maxToneStep,to.variation.maxToneStep,amount),registerSemitones:lerp(from.variation.registerSemitones,to.variation.registerSemitones,amount)},
    performance:Object.fromEntries(Object.keys(from.performance).map(name=>[name,blendMap((fromPerformance??from.performance)[name],to.performance[name],amount)])),
  };
  style.movementControls.ideaContinuity=lerp(from.movementControls.ideaContinuity,to.movementControls.ideaContinuity,amount);
  style.movementControls.ideaHoldWeight=lerp(from.movementControls.ideaHoldWeight,to.movementControls.ideaHoldWeight,amount);
  style.movementControls.anchorStickiness=lerp(from.movementControls.anchorStickiness,to.movementControls.anchorStickiness,amount);
  return style;
}
