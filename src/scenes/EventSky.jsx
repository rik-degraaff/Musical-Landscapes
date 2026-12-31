import React,{useId} from 'react';
import {ART} from '../data/artStyle';
import {burstPoint} from '../utils/eventComposition';
import {PaperLantern} from './EventArt';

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

function Show({kind,turn,from,size}) {
  const aim=burstPoint(size,turn),colors=COLORS[turn%COLORS.length],wide=Math.min(size.width*.075,aim.radius*.9);
  if(kind==='rocket')return <><Shot from={from} to={aim} d={0} climb={.94} color={colors[0]} size={Math.max(2.5,aim.radius*.035)}/><g transform={`translate(${aim.x} ${aim.y})`}><Burst shell={SHELLS[turn%SHELLS.length]} r={aim.radius} colors={colors} d={.92}/></g></>;
  if(kind==='lantern')return [0,1,2].map(i=>{
    const scale=Math.max(.32,Math.min(.8,size.height/1100))*(1-i*.16);
    return <g key={i} className="sky-lantern" style={{'--d':`${4.4+i*1.3}s`,'--x0':`${from.x}px`,'--y0':`${from.y-size.height*.13}px`,'--x1':`${size.width*[.36,.58,.47][(i+turn)%3]}px`,'--y1':`${size.height*[.13,.2,.08][i]}px`}}>
      <g><g transform={`scale(${scale}) translate(-80 -72)`} stroke={ART.ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="80" cy="76" r="62" fill="#ffe2a0" opacity=".2" stroke="none"/><PaperLantern/></g></g>
    </g>;
  });
  const candles=kind==='candles',count=candles?5:7,step=candles?.45:.3,climb=candles?.72:.68;
  return Array.from({length:count},(_,i)=>{
    const fan=candles?[0,-.7,.7,-.25,.35][i]:[-1,-.6,-.2,.2,.6,1,0][i];
    const to={x:size.width*.5+fan*wide*3.1,y:size.height*(candles?.24:.3)-(1-Math.abs(fan))*size.height*.1};
    const tint=COLORS[(turn+i)%COLORS.length],finale=!candles&&i===count-1,r=aim.radius*(finale?.95:candles?.5:.52);
    return <React.Fragment key={i}><Shot from={from} to={to} d={i*step} climb={climb} color={tint[0]} size={Math.max(2.2,aim.radius*(candles?.045:.026))}/>
      <g transform={`translate(${to.x} ${to.y})`}><Burst shell={finale?'willow':candles?['ring','crackle','star','heart','peony'][i]:i%2?'peony':'crackle'} r={r} colors={tint} d={i*step+climb-.02}/></g></React.Fragment>;
  });
}

export function EventSky({shows,size}) {
  return <svg className="event-sky" viewBox={`0 0 ${size.width} ${size.height}`} preserveAspectRatio="none" aria-hidden="true" fill="none" strokeLinecap="round">
    {shows.map(({key,...show})=><g key={key} data-sky-show={show.kind}><Show {...show} size={size}/></g>)}
  </svg>;
}
