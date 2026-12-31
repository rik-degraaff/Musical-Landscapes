// Small physical-style synthesiser for scenery sounds. Voices are a pulsed
// source through throat resonances, bells and wood are banks of decaying modes,
// and water, snow and leaves are clouds of tiny separate grains. Everything is
// rendered once to a WAV, so only determinism matters here, not speed.
const TAU=2*Math.PI;
const clamp=(value,low,high)=>Math.max(low,Math.min(high,value));

// A curve is a number, evenly spaced values, or [position, value] pairs over 0–1.
export function curve(spec) {
  if(typeof spec==='number')return ()=>spec;
  const points=Array.isArray(spec[0])?spec:spec.map((value,index)=>[index/(spec.length-1),value]);
  return position=>{
    if(position<=points[0][0])return points[0][1];
    for(let index=1;index<points.length;index++){
      const [end,to]=points[index];
      if(position<=end){
        const [start,from]=points[index-1];
        const amount=(position-start)/(end-start);
        return from+(to-from)*amount*amount*(3-2*amount);
      }
    }
    return points.at(-1)[1];
  };
}

const swell=(position,duration,attack,release)=>{
  const time=position*duration;
  return clamp(time/attack,0,1)*clamp((duration-time)/release,0,1);
};

// Zero-delay state-variable filter; safe while its frequency moves.
function resonator(rate) {
  let first=0,second=0;
  return (input,frequency,q)=>{
    const g=Math.tan(Math.PI*clamp(frequency,20,rate*.45)/rate),k=1/q;
    const a=1/(1+g*(g+k));
    const high=(input-second);
    const band=a*(first+g*high);
    const low=second+g*band;
    first=2*band-first;second=2*low-second;
    return {band:band*k,low};
  };
}

function each(context,at,duration,write) {
  const {rate,out}=context;
  const start=Math.round(at*rate),count=Math.round(duration*rate);
  for(let index=0;index<count&&start+index<out.length;index++)out[start+index]+=write(index/count,index/rate);
}

// An animal or human-like call. `throat` lists [frequency, sharpness, level]
// resonances; each frequency may move, which is what makes a mouth sound as if it opens.
export const voice=(at,duration,pitch,{throat,level=1,breath=.08,rough=0,growl=0,vibrato=[0,0],warmth=1600,attack=.03,release=.07,gain=1}={})=>context=>{
  const {rate,random}=context;
  const pitchAt=curve(pitch),levelAt=curve(level);
  const formants=throat.map(([frequency,q,amount])=>({frequency:curve(frequency),q,amount,filter:resonator(rate)}));
  const tilt=1-Math.exp(-TAU*warmth/rate);
  let phase=0,cycle=1,wobble=0,soft=0,half=0;
  each(context,at,duration,(position,time)=>{
    const step=pitchAt(position)*(1+wobble+vibrato[1]*Math.sin(TAU*vibrato[0]*time))/rate;
    phase+=step;
    if(phase>=1){phase-=1;half^=1;cycle=(1-rough*random()*.8)*(half?1-growl:1);wobble=rough*(random()-.5)*.12;}
    // Band-limited falling ramp: a rounded glottal pulse without aliasing.
    const edge=phase<step?(phase/step)*2-(phase/step)**2-1:phase>1-step?((phase-1)/step)**2+2*(phase-1)/step+1:0;
    const pulse=(1-2*phase+edge)*cycle;
    const air=(random()*2-1)*breath*(1+Math.max(0,pulse));
    soft+=tilt*(pulse-soft);
    let value=0;
    for(const {frequency,q,amount,filter} of formants)value+=filter(soft+air,frequency(position),q).band*amount;
    return value*levelAt(position)*swell(position,duration,attack,release)*gain;
  });
};

// Clean, nearly pure tones: hoots, whistles, chirps and whale song.
export const whistle=(at,duration,pitch,{level=1,overtone=.08,breath=.03,vibrato=[0,0],trill=[0,0],attack=.02,release=.05,gain=1}={})=>context=>{
  const {rate,random}=context;
  const pitchAt=curve(pitch),levelAt=curve(level),filter=resonator(rate);
  let phase=0;
  each(context,at,duration,(position,time)=>{
    const frequency=pitchAt(position)*(1+vibrato[1]*Math.sin(TAU*vibrato[0]*time));
    phase+=TAU*frequency/rate;
    const air=filter(random()*2-1,frequency,9).band*breath*6;
    const pulse=1-trill[1]*(.5-.5*Math.cos(TAU*trill[0]*time));
    return (Math.sin(phase)+overtone*Math.sin(phase*2+.4)+overtone*.4*Math.sin(phase*3)+air)*pulse*levelAt(position)*swell(position,duration,attack,release)*gain;
  });
};

// Coloured air. `beat` [rate, depth] pulses it for wings and purrs.
export const air=(at,duration,band,{q=.8,level=1,beat=[0,0],sharp=1,attack=.03,release=.08,gain=1}={})=>context=>{
  const {rate,random}=context;
  const bandAt=curve(band),levelAt=curve(level),filter=resonator(rate);
  each(context,at,duration,(position,time)=>{
    const pulse=1-beat[1]*(1-(.5+.5*Math.cos(TAU*beat[0]*time))**sharp);
    return filter(random()*2-1,bandAt(position),q).band*pulse*levelAt(position)*swell(position,duration,attack,release)*gain*2;
  });
};

// One soft wing stroke: a breath of air that opens and closes, with no thump below it.
export const wingbeat=(at,duration,frequency,{gain=1}={})=>context=>{
  air(at,duration,[frequency*.75,frequency,frequency*.6],{q:1.1,level:[[0,0],[.45,1],[1,0]],attack:duration*.45,release:duration*.55,gain:gain*.6})(context);
  air(at+duration*.1,duration*.8,[frequency*2,frequency*2.8,frequency*1.8],{q:.8,level:[0,1,0],attack:duration*.35,release:duration*.45,gain:gain*.4})(context);
};

// Struck wood, glass, metal: [ratio, level, seconds to fade]. Each mode is a
// slightly mistuned pair, so ringing objects shimmer instead of beeping.
export const TUBE=[[1,1,1.1],[2.756,.42,.55],[5.404,.18,.25],[8.93,.07,.12]];
export const BELL=[[.5,.35,1.9],[1,.8,1.5],[1.19,.55,1.1],[1.5,.3,.8],[2,.7,.9],[2.74,.25,.5],[3.01,.22,.4],[4.1,.12,.25]];
export const CRYSTAL=[[1,1,.9],[2.32,.3,.5],[4.25,.2,.28],[6.63,.1,.16]];
export const BAMBOO=[[1,1,.16],[2.02,.28,.09],[3.93,.3,.05],[6.2,.12,.03]];
export const WOOD=[[1,1,.07],[1.72,.6,.05],[2.61,.4,.035],[4.2,.2,.02]];
export const strike=(at,frequency,modes,{gain=1,click=.2,shimmer=.0014,ring=1}={})=>context=>{
  const {rate,random,out}=context;
  const longest=Math.max(...modes.map(mode=>mode[2]))*ring;
  const duration=Math.min(longest*6,out.length/rate-at);
  const filter=resonator(rate);
  each(context,at,duration,(_,time)=>{
    let value=0;
    for(const [ratio,amount,seconds] of modes){
      const partial=frequency*ratio;
      if(partial>rate*.42)continue;
      const fade=Math.exp(-time/(seconds*ring));
      if(fade>.0004)value+=amount*fade*(Math.sin(TAU*partial*time)+.6*Math.sin(TAU*partial*(1+shimmer)*time));
    }
    if(time<.03)value+=filter(random()*2-1,Math.min(6000,frequency*3.2),1.2).band*click*4*Math.exp(-time*260);
    return value*Math.min(1,time/.0015)*gain*.5;
  });
};

// Soft footfall, chest beat or landing.
export const thump=(at,frequency,{gain=1,seconds=.09,dirt=.5}={})=>context=>{
  const {rate,random}=context;const filter=resonator(rate);
  let phase=0;
  each(context,at,seconds*5,(_,time)=>{
    phase+=TAU*frequency*(1+.8*Math.exp(-time*55))/rate;
    return (Math.sin(phase)*Math.exp(-time/seconds)+filter(random()*2-1,frequency*4,.8).band*dirt*3*Math.exp(-time*48))*Math.min(1,time/.003)*gain;
  });
};

// Many separate grains: dry leaves, snow, chips and pebbles.
export const grains=(at,duration,count,band,{gain=1,q=1.6,length=.012,level=1}={})=>context=>{
  const {rate,random}=context;const bandAt=curve(band),levelAt=curve(level);
  for(let index=0;index<count;index++){
    const position=(index+random())/count;
    const frequency=bandAt(position)*(.65+random()*.8),strength=levelAt(position)*(.25+random()*.75)**2;
    const filter=resonator(rate),seconds=length*(.5+random());
    each(context,at+position*duration,seconds*5,(_,time)=>filter(random()*2-1,frequency,q).band*Math.min(1,time/.0008)*Math.exp(-time/seconds)*strength*gain*2.4);
  }
};

// One drop: the pitch rises as the trapped air bubble closes.
export const drop=(at,frequency,{gain=1,seconds=.03}={})=>context=>{
  const {rate}=context;let phase=0;
  each(context,at,seconds*6,(_,time)=>{
    phase+=TAU*frequency*(1+time*5.5)/rate;
    return Math.sin(phase)*Math.min(1,time/.002)*Math.exp(-time/seconds)*gain;
  });
};

export const splash=(at,{size=1,gain=1,bubbles=14}={})=>context=>{
  const {random}=context;
  air(at,.5*size,[[0,1900/size],[.25,1100/size],[1,480/size]],{q:.55,level:[[0,1],[.2,.65],[1,0]],attack:.008,release:.2,gain:gain*.75})(context);
  for(let index=0;index<bubbles;index++){
    const position=random()**1.4;
    drop(at+.03+position*.62*size,(420+random()*900)/size,{gain:gain*(.42-position*.3)*(.4+random()*.6),seconds:.018+random()*.024})(context);
  }
};

// Separate engine strokes through a metal body; `speed` is strokes per second.
export const engine=(at,duration,speed,{body=[[92,3,1],[240,4,.6],[820,3,.25]],level=1,rattle=.2,attack=.08,release=.25,gain=1}={})=>context=>{
  const {rate,random}=context;const speedAt=curve(speed),levelAt=curve(level);
  const parts=body.map(([frequency,q,amount])=>({frequency,q,amount,filter:resonator(rate)}));
  let phase=1,since=1,power=1;
  each(context,at,duration,position=>{
    phase+=speedAt(position)/rate;since+=1/rate;
    if(phase>=1){phase-=1;since=0;power=.75+random()*.5;}
    const push=power*Math.exp(-since*150)*(1+(random()*2-1)*rattle*2.4);
    let value=0;for(const {frequency,q,amount,filter} of parts)value+=filter(push,frequency,q).band*amount;
    return value*levelAt(position)*swell(position,duration,attack,release)*gain*4;
  });
};

// Stick-slip creak of rope, wood or old snow.
export const creak=(at,duration,pitch,{gain=1,body=[[420,6,1],[980,8,.7],[1730,9,.35]]}={})=>voice(at,duration,pitch,{throat:body,rough:.55,breath:.03,warmth:3800,level:[[0,.2],[.35,1],[.7,.6],[1,0]],attack:.05,release:.1,gain});

// A short outdoor echo, so sounds sit in the landscape rather than in the speaker.
export function addSpace(samples,rate,amount) {
  const delays=[.0297,.0371,.0411,.0437].map(seconds=>({line:new Float32Array(Math.round(seconds*rate)),index:0,soft:0}));
  for(let index=0;index<samples.length;index++){
    const dry=samples[index];let wet=0;
    for(const delay of delays){
      const value=delay.line[delay.index];
      delay.soft+=.34*(value-delay.soft);
      delay.line[delay.index]=dry*.5+delay.soft*.8;
      delay.index=(delay.index+1)%delay.line.length;wet+=value;
    }
    samples[index]=dry+wet*amount*.5;
  }
}

export function renderSound(type,{duration,space=.16,sounds},rate) {
  const out=new Float32Array(Math.ceil(rate*duration));
  let seed=[...type].reduce((hash,character)=>Math.imul(hash,31)+character.charCodeAt(0),2166136261)>>>0;
  const random=()=>{
    seed=(seed+0x6d2b79f5)>>>0;
    let value=Math.imul(seed^seed>>>15,seed|1);value^=value+Math.imul(value^value>>>7,value|61);
    return ((value^value>>>14)>>>0)/4294967296;
  };
  for(const sound of sounds.flat(Infinity))sound({rate,out,random});
  if(space)addSpace(out,rate,space);
  let peak=.001;
  for(const value of out)peak=Math.max(peak,Math.abs(value));
  // Rounding the loudest moments keeps the body audible without harsh peaks.
  const drive=1.5/peak,limit=.8/Math.tanh(1.5),fade=Math.min(.09,duration*.06)*rate;
  for(let index=0;index<out.length;index++){
    out[index]=Math.tanh(out[index]*drive)*limit*Math.min(1,index/(rate*.004),(out.length-1-index)/fade);
  }
  return out;
}
