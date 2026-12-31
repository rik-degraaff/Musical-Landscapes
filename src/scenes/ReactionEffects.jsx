import React from 'react';
import {ART} from '../data/artStyle';
import {REACTIONS,parseEffect} from './reactions';
import './reactions.css';

const snow='#c5d8df';
const Fly=({at,x=0,y=0,to,drop=0,turn=0,time=.8,children})=><g transform={`translate(${x} ${y})`}><g className="fx-fly" style={{'--x':`${to[0]}px`,'--y':`${to[1]}px`,'--drop':`${drop}px`,'--turn':`${turn}deg`,animationDelay:`${at}s`,animationDuration:`${time}s`}}>{children}</g></g>;
const puff=(points,fill,stroke,at,time=.9)=>points.map(([x,y,r],index)=><Fly key={index} at={at+index*.03} to={[x,y]} time={time}><circle r={r} fill={fill} stroke={stroke} strokeWidth="1.5"/></Fly>);
const AIM={right:0,down:90,left:180,up:-90};

// Every effect is drawn around its own origin and starts at `at` seconds.
const EFFECTS={
  call:({at,direction})=><g transform={`rotate(${AIM[direction]})`} fill="none" stroke={ART.paper} strokeWidth="3.4">
    {[0,1,2].map(index=><path key={index} className="fx-call" d={`M${4+index*7} ${-6-index*5}q${6+index*3} ${6+index*5} 0 ${12+index*10}`} style={{animationDelay:`${at+index*.06}s`}}/>)}
  </g>,
  smoke:({at})=>puff([[-7,-30,8],[5,-38,6]],ART.cream,'none',at,1.1),
  breath:({at,direction})=><g transform={`rotate(${AIM[direction]})`}>{puff([[22,-4,6],[30,3,8],[20,6,5]],ART.paper,'none',at,.8)}</g>,
  dust:({at})=>puff([[-20,-5,6],[-9,-11,7],[12,-9,6],[22,-3,5]],'#d9c49a','none',at,.7),
  snow:({at})=><>{puff([[-19,-5,7],[17,-6,7]],ART.paper,snow,at,.65)}
    {[[-26,-22],[-9,-31],[11,-28],[27,-17]].map(([x,y],index)=><Fly key={index} at={at} to={[x,y]} drop={26} time={.75}><circle r={3-index%2} fill={ART.paper} stroke={snow} strokeWidth="1.2"/></Fly>)}</>,
  fluff:({at})=>puff([[-20,-20,7],[4,-30,8],[24,-16,6]],ART.paper,ART.wood,at,1),
  snowfall:({at})=>[[-54,0],[-22,-12],[8,-3],[38,-14],[62,2]].map(([x,y],index)=><Fly key={index} at={at+index*.09} x={x} y={y} to={[index%2?-9:9,52]} drop={22} time={1.4}><circle r={3.2-index%2} fill={ART.paper} stroke={snow} strokeWidth="1.2"/></Fly>),
  leaf:({at})=>[[-25,-23,-130],[-8,-37,90],[14,-33,-80],[29,-19,150]].map(([x,y,turn],index)=><Fly key={index} at={at} to={[x,y]} drop={30} turn={turn} time={1}><path d="M-6 0Q0-7 7 0Q0 7-6 0Z" fill={[ART.leaf,ART.gold,ART.leafShade,ART.wood][index]} stroke={ART.ink} strokeWidth="1.5"/></Fly>),
  feather:({at})=><g className="fx-feather" style={{animationDelay:`${at}s`}}><path d="M-9 4Q-2-8 11-6Q7 6-9 4Zm0 0L6-3" fill={ART.paper} stroke={ART.ink} strokeWidth="1.5"/></g>,
  splash:({at})=><><ellipse className="fx-ripple" rx="26" ry="6" fill="none" stroke={ART.paper} strokeWidth="2.5" style={{animationDelay:`${at}s`}}/>
    {[[-27,-24],[-14,-40],[2,-48],[17,-37],[29,-22]].map(([x,y],index)=><Fly key={index} at={at+index%2*.03} to={[x,y]} drop={44} turn={x} time={.8}><path d="M0-7Q7 3 0 5Q-7 3 0-7Z" fill={ART.teal} stroke={ART.tealShade} strokeWidth="1.5"/></Fly>)}</>,
  ripple:({at})=>[0,1].map(index=><ellipse key={index} className="fx-ripple" rx="42" ry="8" fill="none" stroke={ART.paper} strokeWidth="2.5" style={{animationDelay:`${at+index*.16}s`}}/>),
  bubble:({at})=>[[-6,-30,4],[5,-40,5.5],[11,-24,3]].map(([x,y,r],index)=><Fly key={index} at={at+index*.07} to={[x,y]} time={.9}><circle r={r} fill="#d8eff2aa" stroke={ART.tealShade} strokeWidth="1.5"/></Fly>),
  drops:({at})=><Fly at={at} to={[0,9]} drop={24} time={.6}><path d="M0-7Q7 3 0 5Q-7 3 0-7Z" fill={ART.teal} stroke={ART.tealShade} strokeWidth="1.5"/></Fly>,
  spout:({at})=><>{[[-24,-34],[-11,-50],[0,-56],[12,-49],[25,-33]].map(([x,y],index)=><Fly key={index} at={at+Math.abs(index-2)*.03} to={[x,y]} drop={30} time={.85}><path d="M0-7Q7 3 0 5Q-7 3 0-7Z" fill={ART.paper} stroke={ART.tealShade} strokeWidth="1.5"/></Fly>)}</>,
  spark:({at})=><g className="fx-spark" style={{animationDelay:`${at}s`}}><path d="M0-13L3-3L13 0L3 3L0 13L-3 3L-13 0L-3-3Z" fill={ART.cream} stroke={ART.goldShade} strokeWidth="1.5"/></g>,
  ring:({at})=>[0,1].map(index=><circle key={index} className="fx-ring" r="34" fill="none" stroke={ART.cream} strokeWidth="3" style={{animationDelay:`${at+index*.1}s`}}/>),
  wind:({at})=><path className="fx-wind" pathLength="100" d="M0 0Q22-9 42 0T72-5Q80-14 71-17Q62-17 65-9" fill="none" stroke={ART.paper} strokeWidth="3" style={{animationDelay:`${at}s`}}/>,
  chips:({at})=>[[17,-19,120],[24,-5,-90],[15,13,160],[4,-24,-140]].map(([x,y,turn],index)=><Fly key={index} at={at} to={[x,y]} drop={24} turn={turn} time={.6}><path d="M-4-1L3-3L4 2L-3 3Z" fill={ART.wood} stroke={ART.ink} strokeWidth="1.2"/></Fly>),
  pollen:({at})=>[[-22,12],[-7,24],[9,21],[21,9],[2,-16]].map(([x,y],index)=><Fly key={index} at={at+index*.04} to={[x,y]} drop={8} time={1}><circle r={2.6} fill={ART.gold} stroke={ART.goldShade} strokeWidth="1"/></Fly>),
  heart:({at})=><Fly at={at} to={[7,-30]} turn={8} time={1.1}><path d="M0 8Q-13-2-7-8Q-2-11 0-4Q2-11 7-8Q13-2 0 8Z" fill={ART.coral} stroke={ART.coralShade} strokeWidth="1.5"/></Fly>,
  pop:({at})=>[0,45,90,135,180,225,270,315].map(angle=><g key={angle} transform={`rotate(${angle})`}><path className="fx-call" d="M11 0h7" stroke={ART.paper} strokeWidth="3" style={{animationDelay:`${at}s`}}/></g>),
};

export function ReactionEffects({type}) {
  const effects=REACTIONS[type]?.fx;
  if(!effects?.length)return null;
  return <svg className="object-effect" viewBox="0 0 160 140" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
    {effects.flatMap(effect=>{
      const {kind,x,y,direction,times}=parseEffect(effect);
      const Effect=EFFECTS[kind];
      return times.map(at=><g key={`${effect}-${at}`} transform={`translate(${x} ${y})`}><Effect at={at} direction={direction}/></g>);
    })}
  </svg>;
}
