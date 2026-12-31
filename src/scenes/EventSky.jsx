import React,{useId} from 'react';
import {createPortal} from 'react-dom';
import {ART} from '../data/artStyle';
import {burstPoint} from '../utils/eventComposition';
import {PaperLantern,SPARKS} from './EventArt';

const COLORS=[['#ffd98f','#fff8e8'],['#ff9f8c','#ffe2a0'],['#9be6dc','#fff8e8'],['#c4bcff','#ffc9da'],['#bdeb9a','#ffe9ad'],['#ffb3cf','#fff8e8']];
const TAU=Math.PI*2;
const at=(delay,time,extra)=>({'--d':`${delay}s`,'--t':`${time}s`,...extra});

const Dot=({x,y,r,color,d,t=1.7,g})=><circle className="sky-dot" r={r} fill={color} style={at(d,t,{'--x':`${x}px`,'--y':`${y}px`,'--g':`${g}px`})}/>;
function Streaks({count,r,color,width,d,t=1.5,droop=.1,turn=0}) {
  return Array.from({length:count},(_,i)=>{
    const a=(i+turn)/count*TAU,reach=r*(.9+(i*7%5)*.04),x=Math.cos(a)*reach,y=Math.sin(a)*reach;
    return <path key={i} className="sky-streak" pathLength="100" d={`M${x*.06} ${y*.06}Q${x*.62} ${y*.62-r*droop*.4} ${x} ${y+r*droop}`} stroke={color} strokeWidth={width} style={at(d,t)}/>;
  });
}
const outline={
  heart:t=>{const a=t*TAU;return [Math.sin(a)**3,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16];},
  star:t=>{const p=t*10,i=Math.floor(p),f=p-i,v=k=>{const a=k*TAU/10-TAU/4,r=k%2?.44:1;return [Math.cos(a)*r,Math.sin(a)*r];},[a,b]=v(i),[c,e]=v(i+1);return [a+(c-a)*f,b+(e-b)*f];},
  ring:t=>{const a=t*TAU,x=Math.cos(a),y=Math.sin(a)*.42;return [x*.93-y*.36,x*.36+y*.93];},
};
export const SHELLS=['peony','willow','heart','ring','palm','star','crackle'];

function Burst({shell,r,colors,d}) {
  const glow=useId(),[main,accent]=colors,w=Math.max(1.8,r*.03),dot=Math.max(1.8,r*.036);
  const shape=outline[shell];
  return <>
    <radialGradient id={glow}><stop offset="0" stopColor={main} stopOpacity=".7"/><stop offset="1" stopColor={main} stopOpacity="0"/></radialGradient>
    <circle className="sky-glow" r={r*1.45} fill={`url(#${glow})`} style={at(d,1.5)}/>
    {shell==='peony'&&<><Streaks count={26} r={r} color={main} width={w} d={d}/><Streaks count={15} r={r*.58} color={accent} width={w} d={d+.04} turn={.5}/>
      {Array.from({length:26},(_,i)=>{const a=(i+.5)/26*TAU;return <Dot key={i} x={Math.cos(a)*r*.86} y={Math.sin(a)*r*.86} r={dot*.8} color={accent} d={d} g={r*.3}/>;})}</>}
    {shell==='willow'&&<>{Array.from({length:24},(_,i)=>{const a=(i+.5)/24*TAU,x=Math.cos(a)*r,y=Math.sin(a)*r*.62;return <path key={i} className="sky-streak" pathLength="100" d={`M0 0Q${x*.85} ${y-r*.34} ${x} ${y*.4+r*.95}`} stroke={i%3?'#ffd98f':'#fff3cf'} strokeWidth={w*.85} style={at(d,2.6,{strokeDasharray:'62 200'})}/>;})}</>}
    {shape&&<>{Array.from({length:34},(_,i)=>{const [x,y]=shape(i/34);return <Dot key={i} x={x*r*.86} y={y*r*.86} r={dot*1.15} color={i%2&&shell!=='heart'?accent:main} d={d} t={2.1} g={r*.24}/>;})}<Streaks count={12} r={r*(shell==='ring'?.42:.3)} color={accent} width={w*.8} d={d}/></>}
    {shell==='palm'&&<>{Array.from({length:9},(_,i)=>{const a=-TAU/2*(i+.5)/9,x=Math.cos(a)*r,y=Math.sin(a)*r;return <React.Fragment key={i}><path className="sky-streak" pathLength="100" d={`M0 0Q${x*.72} ${y*1.05} ${x*1.05} ${y*.35+r*.3}`} stroke={main} strokeWidth={w*1.9} style={at(d,2.2,{strokeDasharray:'56 200'})}/><g transform={`translate(${x*1.05} ${y*.35+r*.3})`}><circle className="sky-twinkle" r={dot*1.8} fill={accent} style={at(d+.75+i*.05,.6)}/></g></React.Fragment>;})}</>}
    {shell==='crackle'&&<><Streaks count={20} r={r*.8} color={main} width={w} d={d}/>{Array.from({length:30},(_,i)=>{const a=i*2.4,q=r*(.35+(i*.618%1)*.72);return <g key={i} transform={`translate(${Math.cos(a)*q} ${Math.sin(a)*q})`}><path className="sky-twinkle" d={`M0 ${-dot*3}L${dot*.7} ${-dot*.7} ${dot*3} 0 ${dot*.7} ${dot*.7} 0 ${dot*3} ${-dot*.7} ${dot*.7} ${-dot*3} 0 ${-dot*.7} ${-dot*.7}Z`} fill={i%2?accent:'#fff8e8'} style={at(d+.45+(i*.37%1)*1.1,.6)}/></g>;})}</>}
  </>;
}

function Shot({from,to,d,climb,color,size=3}) {
  const bend=(to.x-from.x)*.2;
  return <><path className="sky-trail" pathLength="100" d={`M${from.x} ${from.y}Q${from.x+bend} ${(from.y+to.y)/2} ${to.x} ${to.y}`} stroke={color} strokeWidth={size} style={at(d,climb)}/>
    <circle className="sky-climb" r={size*1.1} fill="#fff8e8" style={at(d,climb,{'--x0':`${from.x}px`,'--y0':`${from.y}px`,'--x1':`${to.x}px`,'--y1':`${to.y}px`})}/></>;
}

const flight=(d,t,x0,y0,x1,y1)=>({'--d':`${d}s`,'--t':`${t}s`,'--x0':`${x0}px`,'--y0':`${y0}px`,'--x1':`${x1}px`,'--y1':`${y1}px`});
// Four small lanterns slip out from behind the big one while it lifts off.
function NearLanterns({from,size}) {
  return [[2.4,-31,.27,.12],[3.1,-41,.7,.17],[3.8,-53,.44,.07],[4.5,-68,.84,.1]].map(([d,rise,x,y],i)=><g key={i} className="sky-lantern" style={flight(d,14+i,from.x,from.y+rise*from.unit,size.width*x,size.height*y)}>
    <g style={{animationDelay:`${-i*.7}s`}}><g transform={`scale(${from.unit*(.44-i*.03)}) translate(-80 -72)`} stroke={ART.ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="80" cy="76" r="54" fill="#ffe2a0" opacity=".2" stroke="none"/><PaperLantern/></g></g>
  </g>);
}
// Everyone else's lanterns: plain little lights rising from behind the hills, all across the sky.
const FAR_LANTERNS=36;
export function FarLanterns({turn,size}) {
  const pick=(i,salt)=>((i+1)*.618034+salt*.377+turn*.271+i*i*.013*salt)%1;
  return Array.from({length:FAR_LANTERNS},(_,i)=>{
    const x=size.width*(.02+.96*((i*.618034+turn*.37)%1)),near=pick(i,3);
    const scale=Math.max(.32,Math.min(.8,size.height/1100))*(.24+near*.38);
    return <g key={i} className="sky-lantern" style={flight(.6+i*.2+pick(i,1)*.8,13+(1-near)*5,x+(pick(i,2)-.5)*size.width*.14,size.height*.57,x,size.height*(.04+pick(i,5)*.34))}>
      <g style={{animationDelay:`${-pick(i,4)*5}s`}}><g transform={`scale(${scale}) translate(-80 -72)`} opacity={.7+near*.3}><circle cx="80" cy="76" r="60" fill="#ffe2a0" opacity=".22"/><path d="M52 40Q52 24 80 24T108 40L102 112Q80 122 58 112Z" fill="#f3cf96" stroke="#a9825a" strokeWidth="4"/><ellipse cx="80" cy="96" rx="15" ry="20" fill="#fff0b8"/></g></g>
    </g>;
  });
}

function Show({kind,turn,from,size}) {
  const aim=burstPoint(size,turn),colors=COLORS[turn%COLORS.length],wide=Math.min(size.width*.075,aim.radius*.9);
  if(kind==='rocket')return <><Shot from={from} to={aim} d={0} climb={.94} color={colors[0]} size={Math.max(2.5,aim.radius*.035)}/><g transform={`translate(${aim.x} ${aim.y})`}><Burst shell={SHELLS[turn%SHELLS.length]} r={aim.radius} colors={colors} d={.92}/></g></>;
  if(kind==='lantern')return <NearLanterns from={from} size={size}/>;
  if(kind!=='candles'&&kind!=='box')return null;
  const candles=kind==='candles',count=candles?5:7,step=candles?.45:.3,climb=candles?.72:.68;
  return Array.from({length:count},(_,i)=>{
    const fan=candles?[0,-.7,.7,-.25,.35][i]:[-1,-.6,-.2,.2,.6,1,0][i];
    const to={x:size.width*.5+fan*wide*3.1,y:size.height*(candles?.24:.3)-(1-Math.abs(fan))*size.height*.1};
    const tint=COLORS[(turn+i)%COLORS.length],finale=!candles&&i===count-1,r=aim.radius*(finale?.95:candles?.5:.52);
    return <React.Fragment key={i}><Shot from={from} to={to} d={i*step} climb={climb} color={tint[0]} size={Math.max(2.2,aim.radius*(candles?.045:.026))}/>
      <g transform={`translate(${to.x} ${to.y})`}><Burst shell={finale?'willow':candles?['ring','crackle','star','heart','peony'][i]:i%2?'peony':'crackle'} r={r} colors={tint} d={i*step+climb-.02}/></g></React.Fragment>;
  });
}

// How a show lights up the land around it.
export function EventLight({kind,turn,from,size}) {
  if(kind==='lantern')return null;
  const rocket=kind==='rocket',ground=kind==='fountain'||kind==='wheel';
  const {x,y}=rocket?burstPoint(size,turn):ground?from:{x:size.width*.5,y:size.height*.24};
  const color=rocket?COLORS[turn%COLORS.length][0]:kind==='fountain'?SPARKS[turn%SPARKS.length][0]:kind==='wheel'?SPARKS[(turn+2)%SPARKS.length][0]:'#ffd9a8';
  const [d,t,light]=rocket?[.9,2,.25]:ground?[.05,3,.18]:[.55,3.7,.23];
  return <div className={`event-light${rocket?'':' is-volley'}`} aria-hidden="true" style={{'--d':`${d}s`,'--t':`${t}s`,'--light':light,background:`radial-gradient(circle farthest-corner at ${x}px ${y}px,${color},${color}8c 30%,${color}38)`}}/>;
}

/** `behind` is the place in the landscape drawing between its sky and its hills. */
export function EventSky({shows,size,behind}) {
  return <><svg className="event-sky" viewBox={`0 0 ${size.width} ${size.height}`} preserveAspectRatio="none" aria-hidden="true" fill="none" strokeLinecap="round">
    {shows.map(({key,...show})=><g key={key} data-sky-show={show.kind}><Show {...show} size={size}/></g>)}
  </svg>
    {shows.map(({key,...show})=><EventLight key={key} {...show} size={size}/>)}
    {behind&&createPortal(shows.map(({key,kind,turn})=>kind==='lantern'&&<g key={key}><FarLanterns turn={turn} size={size}/></g>),behind)}
  </>;
}
