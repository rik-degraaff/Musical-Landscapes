import React,{useId} from 'react';
import {ART,ART_STROKE} from '../data/artStyle';
import './event-art.css';

// Celebration objects share the scenery's 160 × 140 canvas and stand on y=128.
// Resting drawings carry the silhouette. A tap adds .is-on, which runs the parts
// marked ev-*; every animation returns to rest, except lamps, which stay lit.
const RED='#c4604f',RED_SHADE='#9c463e',GLOW='#ffe2a0',FLAME='#f2a75c';
const CONFETTI=[ART.coral,ART.gold,ART.teal,ART.violet,ART.pink,ART.leaf];
export const SPARKS=[['#ffe2a0','#fff8e8'],['#ffb3a0','#ffe2a0'],['#a9e3dc','#fff8e8'],['#c9c2f4','#ffd0dc'],['#c3e6a4','#ffe2a0']];

const Detail=({children,...props})=><g strokeWidth={ART_STROKE.detail} {...props}>{children}</g>;
const Eye=({x,y,r=3})=><g stroke="none"><circle cx={x} cy={y} r={r} fill={ART.ink}/><circle cx={x+r*.3} cy={y-r*.35} r={r*.3} fill={ART.paper}/></g>;
const Shadow=({x=80,w=44})=><ellipse cx={x} cy="128" rx={w} ry="4.5" fill={ART.ink} opacity=".16" stroke="none"/>;
const at=(x,y)=>({transformOrigin:`${x}px ${y}px`});
const later=(delay,extra)=>({'--d':`${delay}s`,...extra});
/** Repeatable scatter in 0..1, so a drawing never changes between renders. */
const spread=(i,salt=0)=>{const n=Math.sin((i+1)*12.9898+salt*78.233)*43758.5453;return n-Math.floor(n);};

/** A particle thrown from (x,y): up by `up`, across by `dx`, then falling. */
function Fly({x,y,dx=0,up=50,fall=34,d=0,t=1.3,r=0,children}) {
  return <g transform={`translate(${x} ${y})`}><g className="ev-fly" style={{'--x':`${dx}px`,'--y':`${-up}px`,'--f':`${fall}px`,'--r':`${r}deg`,'--d':`${d}s`,'--t':`${t}s`}}>{children}</g></g>;
}
/** Something that rises from behind a box front, waits and slips back. */
function Rise({h=40,d=.2,t=2.4,floor=122,children}) {
  const inside=useId();
  // Nothing may show below the box it hides in.
  return <><clipPath id={inside}><path d={`M-60-120H220V${floor}H-60Z`}/></clipPath><g clipPath={`url(#${inside})`}><g className="ev-rise" style={{'--h':`${h}px`,'--d':`${d}s`,'--t':`${t}s`}}>{children}</g></g></>;
}
const Star=({x=0,y=0,r=6,fill=ART.gold,...props})=><path transform={`translate(${x} ${y}) scale(${r/10})`} d="M0-10L2.9-3.6 9.7-3 4.6 1.6 6.1 8.4 0 4.8-6.1 8.4-4.6 1.6-9.7-3-2.9-3.6Z" fill={fill} stroke="none" {...props}/>;
const Heart=({x=0,y=0,s=1,...props})=><path transform={`translate(${x} ${y}) scale(${s})`} d="M0 9C-15-2-11-13-4-12-1-11.5 0-8 0-7 0-8 1-11.5 4-12 11-13 15-2 0 9Z" {...props}/>;
const Sparkle=({x,y,r=5,d=0,fill=ART.paper})=><g transform={`translate(${x} ${y})`}><path className="ev-twinkle" style={later(d)} d={`M0 ${-r}Q${r*.15} ${-r*.15} ${r} 0Q${r*.15} ${r*.15} 0 ${r}Q${-r*.15} ${r*.15} ${-r} 0Q${-r*.15} ${-r*.15} 0 ${-r}Z`} fill={fill} stroke="none"/></g>;
function Halo({x,y,r=30,d=0,fill=GLOW,stay=false}) {
  const id=useId();
  return <g className={stay?'ev-light':'ev-glow'} style={later(d)} stroke="none">
    <radialGradient id={id}><stop offset="0" stopColor={fill} stopOpacity=".85"/><stop offset=".5" stopColor={fill} stopOpacity=".38"/><stop offset="1" stopColor={fill} stopOpacity="0"/></radialGradient>
    <circle cx={x} cy={y} r={r*1.25} fill={`url(#${id})`}/>
  </g>;
}
function Flame({x,y,s=1,d}) {
  const flame=<g transform={`translate(${x} ${y}) scale(${s})`} stroke="none"><g className="ev-flicker">
    <path d="M0 0C-8-2-8-10-3-15-2-11 1-13 0-21 8-14 9-3 0 0Z" fill={FLAME}/><path d="M0-1C-4-3-3-8 0-12 4-7 4-2 0-1Z" fill={GLOW}/>
  </g></g>;
  return d===undefined?flame:<g className="ev-light" style={later(d)}>{flame}</g>;
}
const Bow=({x,y,fill=ART.gold})=><g transform={`translate(${x} ${y})`} fill={fill}><path d="M-2 0Q-22-20-25-7-25 5-2 0Q22-20 25-7 25 5-2 0Z"/><circle r="5"/></g>;
const Post=({x,top=20})=><><path d={`M${x} 128V${top}`} stroke={ART.ink} strokeWidth="8"/><path d={`M${x} 128V${top}`} stroke={ART.wood} strokeWidth="4"/></>;

function Confetti({x,y,count=18,up=62,wide=70,d=0,colors=CONFETTI}) {
  return Array.from({length:count},(_,i)=><Fly key={i} x={x} y={y} dx={(spread(i)-.5)*2*wide} up={up*(.6+spread(i,1)*.7)} fall={up+18} d={d+spread(i,2)*.22} t={1.5+spread(i,3)*.6} r={360*(i%2?1:-1)}>
    {i%3?<rect x="-3" y="-2" width="6" height="4" rx="1" fill={colors[i%colors.length]} stroke="none"/>:<circle r="2.6" fill={colors[i%colors.length]} stroke="none"/>}
  </Fly>);
}
function Sparks({x,y,colors,count=46,up=70,wide=38,time=2.4}) {
  return Array.from({length:count},(_,i)=>{
    const dx=(spread(i)-.5)*2*wide,rise=up*(.62+spread(i,1)*.55);
    return <Fly key={i} x={x} y={y} dx={dx} up={rise} fall={rise*.55} d={i/count*time} t={.75+spread(i,2)*.35}>
      <path d="M0-3.5V3.5" transform={`rotate(${dx*.7})`} stroke={colors[i%2]} strokeWidth={i%3?2.2:3}/>
    </Fly>;
  });
}
const Petals=({x,y,count=12,colors=[ART.gold,FLAME],up=34,wide=60})=>Array.from({length:count},(_,i)=><Fly key={i} x={x+(spread(i,2)-.5)*24} y={y} dx={(spread(i)-.5)*2*wide} up={up*(.5+spread(i,1))} fall={62} d={.1+spread(i,3)*.5} t={1.9} r={(i%2?1:-1)*260}>
  <path d="M0-5Q6 0 0 5Q-6 0 0-5Z" fill={colors[i%colors.length]} stroke="none"/>
</Fly>);
function Marigold({x,y,s=1,color=ART.gold,shade=FLAME}) {
  const ring=(n,r,size,fill)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2;return <circle key={`${r}${i}`} cx={Math.cos(a)*r} cy={Math.sin(a)*r} r={size} fill={fill}/>;});
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={s<1?1.3:1.5}>{ring(8,8.5,4.8,shade)}{ring(6,4.4,4,color)}<circle r="3.5" fill={shade}/></g>;
}

function GiftBox({color,shade,ribbon,children}) {
  return <><Shadow/>
    <path d="M42 78H118V126H42Z" fill={shade}/>
    {children}
    <path d="M40 80H120V127H40Z" fill={color}/><path d="M72 80H88V127H72Z" fill={ribbon}/>
    <Detail stroke={shade}><path d="M50 118h14m32 0h14M50 90v18"/></Detail>
    <g className="ev-lid" style={{...at(118,72),'--lx':'22px','--ly':'-12px','--lr':'66deg'}}>
      <path d="M34 63H126V81H34Z" fill={color}/><path d="M72 63H88V81H72Z" fill={ribbon}/><Bow x={81} y={61} fill={ribbon}/>
    </g></>;
}
function Rocket({x,color,shade,tilt=0,y=0}) {
  return <g transform={`translate(${x} ${y}) rotate(${tilt} 0 110)`}>
    <path d="M0 60V112" stroke={ART.woodShade} strokeWidth="4"/>
    <path d="M-9 44H9V80H-9Z" fill={color}/><path d="M-12 45Q-5 25 0 21 5 25 12 45Z" fill={shade}/>
    <Detail stroke={ART.cream} strokeWidth="3"><path d="M-7 56L7 50M-7 67L7 61M-7 77L6 72"/></Detail><path d="M-9 44H9V80H-9Z"/>
    <Detail><path d="M4 80q7 4 3 10"/></Detail>
  </g>;
}
function LanternPost({reach=84,fixed,children}) {
  return <><Shadow x={72} w={34}/><path d={`M34 128V24Q34 12 48 12H${reach}`} stroke={ART.ink} strokeWidth="8.5"/><path d={`M34 128V24Q34 12 48 12H${reach}`} stroke={ART.wood} strokeWidth="4.5"/><path d="M24 128H46" stroke={ART.ink} strokeWidth="5"/>
    <g className="ev-swing" style={at(82,14)}>{children}</g>{fixed}</>;
}
function Bunny({body=ART.paper,inner=ART.pink}) {
  return <>
    <g className="ev-ears" style={at(80,62)}><path d="M70 62Q56 24 66 14 78 14 78 60ZM90 62Q104 24 94 14 82 14 82 60Z" fill={body}/><path d="M71 50Q64 28 68 22M89 50Q96 28 92 22" stroke={inner} strokeWidth="5"/></g>
    <ellipse cx="80" cy="74" rx="24" ry="21" fill={body}/><Eye x={71} y={71}/><Eye x={89} y={71}/><path d="M76 78h8l-4 4Z" fill={inner} strokeWidth="1.5"/><Detail><path d="M80 82q-4 6-8 2m8-2q4 6 8 2"/></Detail>
  </>;
}
function DiyaLamp({x,y,s=1,d}) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}><Halo x={0} y={-20} r={25} d={d} stay/>
    <path d="M-25-8Q0 2 25-8 24 14 0 15-24 14-25-8Z" fill={ART.coral}/><path d="M-25-8Q0-17 25-8 0 2-25-8Z" fill={ART.coralShade}/>
    <Detail stroke={ART.gold}><path d="M-17 4q5 6 9 0t9 0 9 0"/></Detail><path d="M0-7V-13" stroke={ART.paper} strokeWidth="3"/><Flame x={0} y={-11} s={1.05} d={d}/>
  </g>;
}

const PUMPKIN_FACE="M51 77L68 83 57 90ZM109 77L92 83 103 90ZM76 91L80 83 84 91ZM50 98Q59 104 66 103L69 109 75 105Q80 106 85 105L91 109 94 103Q101 104 110 98 105 119 80 119T50 98Z";
function PumpkinGlow() {
  const light=useId();
  return <g className="ev-light" stroke="none"><radialGradient id={light} gradientUnits="userSpaceOnUse" cx="80" cy="110" r="52"><stop offset="0" stopColor="#fffce8"/><stop offset=".35" stopColor="#ffec9e"/><stop offset=".75" stopColor="#ffd05e"/><stop offset="1" stopColor="#f7a83c"/></radialGradient>
    <g className="ev-candle"><path d={PUMPKIN_FACE} fill={`url(#${light})`}/></g></g>;
}
// One side of the four-sided top. Seen from the front, a side turned by `angle`
// moves sideways and narrows, and its point still meets the others at the tip.
function DreidelFace({letter,side,angle}) {
  const turned=angle===undefined?undefined:angle*Math.PI/180,wide=turned&&Math.cos(turned),across=turned&&Math.sin(turned)*28;
  const spin=side===undefined?undefined:{'--d':`${-.42*side/4}s`};
  const fill=letter%2?ART.blueShade:ART.blue;
  return <>
    <g className={spin&&'ev-side-point'} style={spin} transform={turned&&`matrix(${wide} 0 ${-across/42} 1 ${80-80*wide+across*3} 0)`}><path d="M52 84H108L80 126Z" fill={fill}/></g>
    <g className={spin&&'ev-side'} style={spin} transform={turned&&`matrix(${wide} 0 0 1 ${80-80*wide+across} 0)`}><path d="M52 36H108V84H52Z" fill={fill}/><path d="M57 42H103V79H57Z" stroke={ART.cream} strokeWidth="2"/>
      <text x="80" y="71" textAnchor="middle" fontSize="32" fontWeight="800" fill={ART.paper} stroke="none">{LETTERS[letter%4]}</text></g>
  </>;
}
const LETTERS=['נ','ג','ה','ש'];

// `turn` counts taps, so repeat taps can change a colour, face or letter.
const DRAW={
  // ── New Year ─────────────────────────────────────────────────────────
  // `flights` holds the seconds since each rocket left: 0 for the one leaving now.
  rockets:({turn,flights=turn?[undefined,0]:[]})=><><Shadow w={50}/>
    {[[0,48,ART.teal,ART.tealShade,-9,0],[2,112,ART.violet,ART.violetShade,9,0],[1,80,ART.coral,ART.coralShade,0,-8]].map(([i,x,color,shade,tilt,y])=><g key={i} className={flights[i]<3.6?'ev-launched':undefined} style={flights[i]<3.6?{animationDelay:`${-flights[i]}s`}:undefined}><Rocket x={x} color={color} shade={shade} tilt={tilt} y={y}/></g>)}
    {[0,1,2,3,4,5,6].map(i=><Fly key={i} x={48+Math.max(0,flights.indexOf(0))*32} y={98} dx={(i-3)*13} up={10+i%3*7} fall={-8} t={1.4} d={i*.04}><circle r={7-i%3} fill={ART.cream} stroke="none" opacity=".75"/></Fly>)}
    <path d="M32 96H128V126H32Z" fill={ART.wood}/><Detail stroke={ART.woodShade}><path d="M34 111H126M58 98v11m44-11v11M80 113v11"/></Detail>
    <Star x={80} y={111} r={9} fill={ART.gold}/><path d="M28 96H132" strokeWidth="6"/><path d="M29 96H131" stroke={ART.wood} strokeWidth="2.5"/>
  </>,
  fountain:({turn})=>{const colors=SPARKS[(turn+SPARKS.length-1)%SPARKS.length];return <><Shadow w={38}/>
    <Halo x={80} y={-16} r={98} fill={colors[0]}/><g className="ev-jet">{[-30,-20,-10,-3,4,11,21,31].map((dx,i)=><path key={dx} className="ev-stream" pathLength="100" d={`M80 60Q${80+dx*.5} ${-212+Math.abs(dx)*1.5} ${80+dx*2.4} ${-92+Math.abs(dx)*2.2}`} stroke={colors[i%2]} strokeWidth="3" opacity=".9"/>)}</g>
    <Sparks x={80} y={60} colors={colors} up={205} wide={80} count={124} time={2.7}/>
    <path d="M70 60H90L108 118H52Z" fill={ART.teal}/><path d="M66.5 73L95 79 98 90 63 82ZM60 94L101.5 101 105 111 57 103Z" fill={ART.gold} strokeWidth="1.5"/>
    <path d="M46 117H114V127H46Z" fill={ART.coral}/><path d="M70 60Q80 54 90 60 80 66 70 60Z" fill={ART.tealShade}/><Detail><path d="M82 59q8-3 6-11"/></Detail>
    <Star x={80} y={90} r={8} fill={ART.paper}/>
  </>;},
  wheel:({turn})=>{const colors=SPARKS[(turn+1)%SPARKS.length];return <><Shadow w={26}/>
    <Post x={80} top={54}/><path d="M64 128H96" strokeWidth="6"/><Halo x={80} y={54} r={54} fill={colors[0]}/>
    <g className="ev-whirl" style={at(80,54)}>
      {[0,60,120,180,240,300].map(a=><g key={a} transform={`rotate(${a} 80 54)`}>
        <g className="ev-jet" stroke="none">{[0,1,2,3,4,5].map(i=><circle key={i} cx={99+i*9-i*i*.5} cy={27+i*i*2.1} r={4-i*.5} fill={colors[i%2]} opacity={1-i*.13}/>)}</g>
        <path d="M80 54V29" stroke={ART.woodShade} strokeWidth="5"/><path d="M66 23L95 27 94 37 65 33Z" fill={a%120?ART.coral:ART.violet}/><path d="M95 27L99 32 94 37Z" fill={ART.gold}/>
      </g>)}
      <circle cx="80" cy="54" r="11" fill={ART.gold}/><circle cx="80" cy="54" r="4" fill={ART.coral}/>
    </g>
  </>;},
  candles:()=><><Shadow w={42}/>
    {[[58,ART.violet,-9],[102,ART.leaf,9],[80,ART.coral,0]].map(([x,color,tilt])=><g key={x} transform={`rotate(${tilt} ${x} 118)`}>
      <path d={`M${x-8} 52H${x+8}V116H${x-8}Z`} fill={color}/><path d={`M${x-8} 62L${x+8} 70M${x-8} 77L${x+8} 85M${x-8} 92L${x+8} 100`} stroke={ART.cream} strokeWidth="4"/><path d={`M${x-8} 52H${x+8}V116H${x-8}Z`}/>
      <ellipse cx={x} cy="52" rx="8" ry="3.5" fill={ART.ink}/></g>)}
    {[0,.45,.9,1.35,1.8].map((d,i)=><g key={d} className="ev-flash" style={later(d)} stroke="none"><circle cx={[80,58,102,80,102][i]} cy="47" r="10" fill={GLOW}/></g>)}
    <path d="M42 98H118L110 126H50Z" fill={ART.gold}/><path d="M39 91H121V101H39Z" fill={ART.goldShade}/><Detail stroke={ART.goldShade}><path d="M66 107l3 14m25-14l-3 14"/></Detail>
  </>,
  fireworkBox:()=><><Shadow w={54}/>
    <path d="M34 82L48 68H112L126 82Z" fill={ART.softInk}/>{[0,1,2,3,4].map(i=><ellipse key={i} cx={52+i*14} cy={i%2?73:77} rx="5.5" ry="3" fill={ART.cream} strokeWidth="1.5"/>)}
    {[0,.3,.6,.9,1.2,1.5,1.8].map((d,i)=><circle key={d} className="ev-flash" style={later(d)} cx={52+i*3%5*14} cy="71" r="9" fill={GLOW} stroke="none"/>)}
    <path d="M34 82H126V126H34Z" fill={ART.violetShade}/><path d="M34 82H126V92H34ZM34 117H126V126H34Z" fill={ART.coral}/>
    <g stroke={GLOW} strokeWidth="2.5">{Array.from({length:8},(_,i)=><path key={i} d="M80 100V95" transform={`rotate(${i*45} 80 105)`}/>)}</g><circle cx="80" cy="105" r="2.5" fill={GLOW} stroke="none"/>
    <Star x={52} y={105} r={6}/><Star x={108} y={105} r={6}/><Detail><path d="M126 86q12 0 10 14"/></Detail>
  </>,
  skyLantern:({turn})=><><Shadow w={34}/><g className="ev-liftoff" key={turn} style={at(80,112)}><Halo x={80} y={82} r={52} stay/><PaperLantern/></g></>,
  popper:()=><><Shadow w={40}/>
    <Confetti x={104} y={42} count={26} up={52} wide={62}/>
    {[[ART.coral,'M100 44Q112 18 96 4T112-26'],[ART.teal,'M104 46Q130 34 128 12T156-6'],[ART.gold,'M108 50Q132 58 146 40T172 44']].map(([color,d],i)=><path key={color} className="ev-draw" pathLength="100" style={later(i*.06)} d={d} stroke={color} strokeWidth="4"/>)}
    <g className="ev-kick" style={at(56,124)}><path d="M42 122L88 34Q112 38 116 62Z" fill={ART.violet}/><path d="M59 90L81 101M70 68L100 81" stroke={ART.gold} strokeWidth="7"/><path d="M42 122L88 34Q112 38 116 62Z"/>
      <path d="M88 34Q96 25 110 38 124 52 116 62 101 62 88 34Z" fill={ART.cream}/><path d="M42 122q-10 8-16 1" stroke={ART.coral} strokeWidth="3"/></g>
  </>,
  snowGlobe:()=><><Shadow w={42}/><g className="ev-shake" style={at(80,126)}>
    <circle cx="80" cy="62" r="43" fill="#cfe3e6"/><path d="M39 75Q58 62 80 72T121 75Q112 105 80 105T39 75Z" fill={ART.paper} stroke="none"/>
    <path d="M65 78V58L81 45 97 58V78Z" fill={ART.coral}/><path d="M60 60L81 42 102 60" stroke={ART.ink} strokeWidth="6"/><path d="M61 59L81 42 101 59" stroke={ART.paper} strokeWidth="3"/><path d="M76 78V66H86V78" fill={ART.woodShade}/>
    <path d="M52 80V74M44 75L52 53 60 75Z" fill={ART.leafShade}/>
    <g fill={ART.paper} stroke="none">{[[54,36],[70,28],[95,32],[110,50],[108,72],[46,56]].map(([x,y])=><circle key={x} cx={x} cy={y} r="2.3"/>)}</g>
    <g className="ev-swirl" style={at(80,62)} fill={ART.paper} stroke="none">{Array.from({length:22},(_,i)=>{const a=i*2.4,r=9+i*1.35;return <circle key={i} cx={80+Math.cos(a)*r} cy={62+Math.sin(a)*r} r={1.5+i%3*.7}/>;})}</g>
    <circle cx="80" cy="62" r="43"/><path d="M50 48Q56 32 70 27" stroke={ART.paper} strokeWidth="4" opacity=".85"/>
    <path d="M50 100H110L118 126H42Z" fill={ART.wood}/><path d="M46 113H114" stroke={ART.woodShade} strokeWidth="3"/><Star x={80} y={114} r={7}/>
  </g></>,
  // ── Christmas ────────────────────────────────────────────────────────
  present:()=><GiftBox color={ART.coral} shade={ART.coralShade} ribbon={ART.gold}><Confetti x={80} y={74} count={16}/><Rise h={46}>
    <circle cx="62" cy="38" r="8" fill={ART.wood}/><circle cx="98" cy="38" r="8" fill={ART.wood}/><path d="M60 78Q58 62 80 62T100 78V112H60Z" fill={ART.wood}/><circle cx="80" cy="50" r="21" fill={ART.wood}/>
    <ellipse cx="80" cy="57" rx="10" ry="8" fill={ART.cream}/><Eye x={72} y={46}/><Eye x={88} y={46}/><path d="M76 53h8l-4 4Z" fill={ART.ink} stroke="none"/><path d="M58 76L48 64m54 12l10-12" strokeWidth="11"/><path d="M58 76L49 65m53 11l9-11" stroke={ART.wood} strokeWidth="6.5"/>
  </Rise></GiftBox>,
  tree:()=><><Shadow w={40}/><path d="M73 110H87V127H73Z" fill={ART.woodShade}/>
    <Halo x={80} y={14} r={26} d={1.3} stay/>
    <path d="M80 62L118 112Q99 119 80 113 61 119 42 112Z" fill={ART.leafShade}/><path d="M80 40L110 84Q95 90 80 86 65 90 50 84Z" fill={ART.leafShade}/><path d="M80 18L102 56Q91 62 80 58 69 62 58 56Z" fill={ART.leaf}/>
    <Detail stroke={ART.gold} strokeWidth="2.5"><path d="M63 53Q80 62 98 50M55 80Q80 92 106 78M48 106Q80 119 113 105"/></Detail>
    {[[70,46],[90,47],[64,74],[82,78],[98,72],[56,100],[74,102],[92,101],[107,104]].map(([x,y],i)=><g key={x}><circle cx={x} cy={y} r="4" fill={CONFETTI[i%5]} strokeWidth="1.5"/><g className="ev-light" style={later(i*.13)}><circle className="ev-blink" style={later(i*.31)} cx={x} cy={y} r="8" fill={GLOW} opacity=".75" stroke="none"/><circle cx={x} cy={y} r="3" fill={ART.paper} stroke="none"/></g></g>)}
    <Star x={80} y={15} r={13} stroke={ART.ink} strokeWidth="2"/>
  </>,
  lights:()=><><Shadow x={22} w={12}/><Shadow x={138} w={12}/><Post x={22} top={26}/><Post x={138} top={26}/>
    <g className="ev-swing" style={{...at(80,24),'--a':'3deg'}}><path d="M22 30Q80 86 138 30" stroke={ART.leafShade} strokeWidth="3"/>
      {Array.from({length:8},(_,i)=>{const t=(i+.5)/8,x=22+116*t,y=30+112*t*(1-t),color=[ART.coral,ART.gold,ART.teal,ART.violet][i%4];return <g key={i}>
        <circle className="ev-chase" style={later(i*.11)} cx={x} cy={y+15} r="15" fill={['#ffb3a0',GLOW,'#a9e3dc','#c9c2f4'][i%4]} stroke="none"/><path d={`M${x-3.5} ${y+2}h7v6h-7Z`} fill={ART.leafShade} strokeWidth="1.5"/><path d={`M${x} ${y+7}Q${x+9} ${y+12} ${x} ${y+25}Q${x-9} ${y+12} ${x} ${y+7}Z`} fill={color} strokeWidth="2"/></g>;})}
    </g></>,
  star:()=><><Shadow w={18}/><Post x={80} top={80}/><Halo x={80} y={52} r={50}/>
    <g className="ev-pulse" style={at(80,52)}><path d="M80 4L91 36 124 28 101 53 124 78 91 69 80 104 69 69 36 78 59 53 36 28 69 36Z" fill={ART.gold}/><path d="M80 4L80 53 91 36ZM124 28L80 53 101 53ZM124 78L80 53 91 69ZM80 104V53L69 69ZM36 78L80 53 59 53ZM36 28L80 53 69 36Z" fill={ART.cream} strokeWidth="1.2"/></g>
    {Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2;return <Fly key={i} x={80} y={52} dx={Math.cos(a)*72} up={-Math.sin(a)*48} fall={14} t={1.5} d={.1+i%3*.12}><Star r={5} fill={i%2?GLOW:ART.paper}/></Fly>;})}
  </>,
  sleighBells:()=><LanternPost><path d="M82 14V24" strokeWidth="3"/><path d="M58 24H106Q110 60 100 100H64Q54 60 58 24Z" fill={ART.coralShade}/><Detail stroke={ART.gold}><path d="M64 31h36M69 94h26" strokeDasharray="4 4"/></Detail>
    {[[70,46],[94,46],[82,66],[70,86],[94,86]].map(([x,y],i)=><g key={i} className="ev-jingle" style={{...at(x,y-9),...later(i*.05)}}><circle cx={x} cy={y} r="11" fill={ART.gold}/><Detail><path d={`M${x-7} ${y+3}h14M${x} ${y+3}v5`}/></Detail><path d={`M${x-5} ${y-4}q2-3 5-3`} stroke={ART.paper} strokeWidth="2"/></g>)}
    <Bow x={83} y={22} fill={ART.leaf}/></LanternPost>,
  // ── Halloween ────────────────────────────────────────────────────────
  pumpkin:()=><><Shadow w={50}/><g className="ev-candle"><Halo x={80} y={100} r={62} fill="#ffc46b" stay/></g>
    <path d="M76 58Q74 40 90 34L96 40Q86 46 88 58Z" fill={ART.leafShade}/><path d="M92 44q18-10 22 2-10 8-22-2" fill={ART.leaf}/>
    <ellipse cx="50" cy="92" rx="26" ry="33" fill={ART.goldShade}/><ellipse cx="110" cy="92" rx="26" ry="33" fill={ART.goldShade}/><ellipse cx="64" cy="92" rx="26" ry="35" fill={FLAME}/><ellipse cx="96" cy="92" rx="26" ry="35" fill={FLAME}/><ellipse cx="80" cy="92" rx="25" ry="36" fill="#f0b56d"/>
    <path d={PUMPKIN_FACE} fill={ART.ink} strokeWidth="2"/><PumpkinGlow/><path d={PUMPKIN_FACE} stroke={ART.woodShade} strokeWidth="2.2"/>
  </>,
  candy:()=><><Shadow w={38}/>{Array.from({length:9},(_,i)=><Fly key={i} x={80} y={66} dx={(i-4)*17} up={48+i%3*16} fall={66} d={.05+i%4*.09} t={1.6} r={(i%2?1:-1)*220}><Sweet color={CONFETTI[i%5]}/></Fly>)}
    <path d="M48 66Q52 20 80 20T112 66" strokeWidth="6"/><path d="M48 66Q52 20 80 20T112 66" stroke={ART.softInk} strokeWidth="2.5"/>
    <g transform="translate(62 62) rotate(-20)"><Sweet color={ART.coral}/></g><g transform="translate(98 61) rotate(25)"><Sweet color={ART.teal}/></g><g transform="translate(80 58)"><Sweet color={ART.violet}/></g>
    <path d="M42 66H118L108 126H52Z" fill={FLAME}/><path d="M42 66H118L116.5 75H43.5Z" fill={ART.goldShade}/><g fill={ART.ink} stroke="none"><path d="M60 86L72 84 66 94ZM100 86L88 84 94 94Z"/><path d="M60 103L68 100 72 105 80 101 88 105 92 100 100 103Q94 116 80 116T60 103Z"/></g>
  </>,
  ghost:()=><><g className="ev-shadow-pulse" style={at(80,128)}><Shadow w={30}/></g><g className="ev-hover"><g className="ev-swoop" style={at(80,70)}>
    <path d="M46 108V58Q46 20 80 20T114 58V108Q106 98 97 108 89 118 80 108 71 118 63 108 54 98 46 108Z" fill={ART.paper}/><path d="M46 76Q30 74 26 60 40 58 47 64M114 76Q130 74 134 60 120 58 113 64" fill={ART.paper}/>
    <ellipse cx="68" cy="54" rx="5" ry="7" fill={ART.ink} stroke="none"/><ellipse cx="92" cy="54" rx="5" ry="7" fill={ART.ink} stroke="none"/><g fill={ART.pink} stroke="none"><circle cx="59" cy="66" r="4.5"/><circle cx="101" cy="66" r="4.5"/></g>
    <path className="ev-boo" style={at(80,72)} d="M73 71Q80 66 87 71 87 80 80 80T73 71Z" fill={ART.ink}/><Detail stroke="#cfd6d2"><path d="M58 94V82m44 12V80"/></Detail>
  </g></g></>,
  witchHat:()=><><Shadow w={52}/><g className="ev-rise-stay"><g className="bat-peek"><path d="M56 112Q38 90 22 98 30 108 28 118 46 108 60 122ZM104 112Q122 90 138 98 130 108 132 118 114 108 100 122Z" fill={ART.violet}/><path d="M66 92L64 76 76 86M94 92L96 76 84 86" fill={ART.violet}/><circle cx="80" cy="106" r="20" fill={ART.violet}/><Eye x={72} y={103} r={3.5}/><Eye x={88} y={103} r={3.5}/><Detail><path d="M74 113q6 5 12 0"/></Detail></g></g>
    <g className="ev-hathop" style={at(80,122)}><path d="M52 114Q64 66 72 38 76 22 100 14 92 30 98 52 104 88 110 114Z" fill={ART.violetShade}/><path d="M56 101Q80 111 107 101L110 114Q80 124 52 114Z" fill={ART.coral}/><path d="M73 104h15v14H73Z" fill={ART.gold}/><path d="M77 108h7v6h-7Z" fill={ART.violetShade} strokeWidth="1.5"/><path d="M24 116Q80 102 136 116 126 129 80 129T24 116Z" fill={ART.violetShade}/><path d="M53 113Q80 123 109 113" stroke={ART.coral} strokeWidth="6"/><Detail stroke={ART.violet}><path d="M80 48l4 8m-11 12l5 10"/></Detail></g>
    {[[40,70],[124,64],[60,36],[116,30],[138,92]].map(([x,y],i)=><Sparkle key={x} x={x} y={y} r={8} d={.2+i*.16} fill={GLOW}/>)}</>,
  // ── Easter ───────────────────────────────────────────────────────────
  basket:()=><><Shadow w={46}/><path d="M40 82Q44 20 80 20T120 82" strokeWidth="9"/><path d="M40 82Q44 20 80 20T120 82" stroke={ART.wood} strokeWidth="5"/>
    <Rise h={46} d={.05}><g transform="translate(0 -20)"><Bunny/></g></Rise>
    <EasterEgg x={56} y={78} color={ART.teal} r={-14}/><EasterEgg x={104} y={78} color={ART.violet} r={14}/><EasterEgg x={80} y={81} color={ART.pink} r={0}/>
    <path d="M36 84H124L112 126H48Z" fill={ART.wood}/><Detail stroke={ART.woodShade} strokeWidth="2.5"><path d="M42 98H118M46 112H114M58 86l5 38m17-38v38m22-38l-5 38"/></Detail><path d="M32 82H128" strokeWidth="9"/><path d="M33 82H127" stroke={ART.gold} strokeWidth="4.5"/><Bow x={81} y={92} fill={ART.coral}/>
  </>,
  egg:()=><><Shadow w={34}/>
    <g className="ev-hatch"><path d="M56 104Q52 66 80 64T104 104Z" fill={ART.gold}/><Eye x={71} y={80}/><Eye x={89} y={80}/><path d="M74 87L80 95 86 87Z" fill={FLAME}/><path d="M77 65q-4-11 3-13m2 13q6-8 2-14" strokeWidth="3"/></g>
    <g className="ev-crack-bottom" style={at(80,124)}><path d="M44 88L56 96 66 86 78 97 90 86 102 96 116 88Q118 126 80 126T44 88Z" fill={ART.pink}/><path d="M49 108Q56 116 64 108T80 108 96 108 111 108" stroke={ART.paper} strokeWidth="4"/></g>
    <g className="ev-crack-top" style={at(114,86)}><path d="M44 88Q46 34 80 26 114 34 116 88L102 96 90 86 78 97 66 86 56 96Z" fill={ART.pink}/><path d="M50 66Q58 58 65 66T80 66 95 66 110 66" stroke={ART.teal} strokeWidth="5"/><g fill={ART.gold} stroke="none"><circle cx="66" cy="50" r="4"/><circle cx="80" cy="44" r="4"/><circle cx="94" cy="50" r="4"/></g><Detail stroke={ART.coralShade}><path d="M44 88L56 96 66 86 78 97 90 86 102 96 116 88"/></Detail></g>
  </>,
  snowBunny:()=><><Shadow w={46}/><g className="ev-bunnyhop" style={at(80,126)}>
    <circle cx="117" cy="110" r="10" fill={ART.paper}/><path d="M80 82Q115 84 116 110Q116 127 97 127H63Q44 127 44 110Q45 84 80 82Z" fill="#eef3f1"/><path d="M56 116Q80 128 104 116Q102 124 94 124H66Q58 124 56 116Z" fill="#c9dadd" stroke="none"/>
    <ellipse cx="62" cy="122" rx="14" ry="6.5" fill={ART.paper}/><ellipse cx="98" cy="122" rx="14" ry="6.5" fill={ART.paper}/><g fill={ART.ink} stroke="none"><circle cx="80" cy="102" r="2.6"/><circle cx="80" cy="112" r="2.6"/></g>
    <path d="M60 97Q56 108 64 110 71 109 69 99ZM100 97Q104 108 96 110 89 109 91 99Z" fill={ART.paper}/>
    <path d="M90 90L98 112 108 108 99 87Z" fill={ART.coral}/><Detail stroke={ART.cream}><path d="M97 105l8-3"/></Detail><path d="M57 84Q80 98 103 84L105 92Q80 107 55 92Z" fill={ART.coral}/>
    <g transform="translate(0 -6)"><Bunny body="#eef3f1" inner={ART.teal}/></g></g>
    {Array.from({length:10},(_,i)=><Fly key={i} x={44+i*8} y={122} dx={(i-4.5)*9} up={18+i%3*10} fall={24} d={.35+i%2*.5} t={.9}><circle r={3+i%2} fill={ART.paper} stroke="none"/></Fly>)}</>,
  // ── Lunar New Year ───────────────────────────────────────────────────
  redEnvelope:()=><><Shadow w={36}/>
    <path d="M48 40H112V72H48Z" fill={RED_SHADE}/>{Array.from({length:11},(_,i)=><Fly key={i} x={80} y={48} dx={(i-5)*14} up={44+i%3*17} fall={74} d={.32+i%4*.1} t={1.6} r={i%2?540:-540}><Coin/></Fly>)}
    <g className="ev-rise" style={{'--h':'26px','--d':'.2s','--t':'2.2s'}}><g transform="translate(80 34)"><Coin s={2}/></g></g>
    <path d="M46 42H114V127H46Z" fill={RED}/><Detail stroke={ART.gold}><path d="M52 60V121H108V60"/></Detail>
    <circle cx="80" cy="92" r="17" fill={ART.gold}/><path d="M80 80Q92 80 90 91 80 95 80 80ZM92 92Q92 104 81 102 77 92 92 92ZM80 104Q68 104 70 93 80 89 80 104ZM68 92Q68 80 79 82 83 92 68 92Z" fill={RED} strokeWidth="1"/>
    <g className="ev-flap" style={at(80,42)}><path d="M46 42H114Q108 70 80 72T46 42Z" fill={RED_SHADE}/><circle cx="80" cy="64" r="5" fill={ART.gold}/></g>
  </>,
  firecrackers:()=><LanternPost><path d="M82 14V112" stroke={ART.goldShade} strokeWidth="3"/><path d="M70 18H94L90 30H74Z" fill={ART.gold}/>
    {Array.from({length:12},(_,i)=>{const row=Math.floor(i/2),left=i%2===0,d=(11-i)*.115;return <g key={i}><g transform={`translate(82 ${34+row*13}) rotate(${left?28:-28})`}><g className="ev-cracker" style={{...at(0,0),...later(d)}}><path d={left?'M-22-5H-3V6H-22Z':'M3-5H22V6H3Z'} fill={RED}/><path d={left?'M-22-5h5V6h-5Z':'M17-5h5V6h-5Z'} fill={ART.gold} strokeWidth="1.5"/></g></g>
      <g transform={`translate(${left?64:100} ${42+row*13})`}><path className="ev-flash" style={later(d)} d="M0-15L4-5 14-9 7 0 14 9 4 5 0 15-4 5-14 9-7 0-14-9-4-5Z" fill={GLOW} stroke="none"/></g></g>;})}
    {Array.from({length:14},(_,i)=><Fly key={i} x={82} y={108-i*6} dx={(spread(i)-.5)*110} up={14} fall={40+i*6} d={i*.115} t={1.2} r={300}><rect x="-3" y="-2" width="6" height="4" fill={i%3?RED:ART.gold} stroke="none"/></Fly>)}</LanternPost>,
  redLantern:()=><LanternPost><Halo x={82} y={56} r={52} stay/><path d="M82 14V26" strokeWidth="3"/><path d="M70 25H94V34H70ZM70 78H94V87H70Z" fill={ART.gold}/><ellipse cx="82" cy="56" rx="36" ry="25" fill={RED}/><g className="ev-light"><ellipse cx="82" cy="56" rx="22" ry="19" fill={FLAME} opacity=".75" stroke="none"/></g>
    <Detail stroke={RED_SHADE} strokeWidth="2"><path d="M82 31V81M68 33Q52 56 68 79M96 33Q112 56 96 79"/></Detail><path d="M74 48h16v16H74Z" transform="rotate(45 82 56)" fill={ART.gold} strokeWidth="1.5"/><ellipse cx="82" cy="56" rx="36" ry="25"/>
    <g className="ev-swing" style={{...at(82,87),'--a':'16deg'}}><path d="M82 87V94" strokeWidth="2.5"/><circle cx="82" cy="96" r="4" fill={ART.gold}/><path d="M76 100H88L90 120H74Z" fill={RED}/><Detail stroke={RED_SHADE}><path d="M79 103l-1 16m4-16v16m3-16l1 16"/></Detail></g></LanternPost>,
  drum:()=><><Shadow w={48}/><path d="M48 104L38 127M112 104L122 127M80 110V127" strokeWidth="8"/><path d="M48 104L38 127M112 104L122 127M80 110V127" stroke={ART.wood} strokeWidth="4"/>
    <path d="M38 62Q30 88 44 108 80 122 116 108 130 88 122 62Z" fill={RED}/><g className="ev-drumskin" style={at(80,60)}><ellipse cx="80" cy="61" rx="43" ry="15" fill={ART.cream}/><ellipse cx="80" cy="61" rx="24" ry="8" stroke={ART.gold} strokeWidth="2.5"/></g>
    <g fill={ART.gold} strokeWidth="1.5">{[46,60,75,91,106].map(x=><circle key={x} cx={x} cy={79+Math.abs(Math.cos((x-80)/28))*4} r="3.5"/>)}</g><path d="M66 90H94V104H66Z" fill={ART.gold} strokeWidth="1.5"/><Detail stroke={RED_SHADE} strokeWidth="2.5"><path d="M73 97l7-4 7 4-7 4Z"/></Detail>
    {[0,.28,.56,.84,1.12,1.4].map(d=><ellipse key={d} className="ev-ring" style={{...later(d),...at(80,56)}} cx="80" cy="56" rx="30" ry="11" stroke={ART.cream} strokeWidth="2.5"/>)}
    <g className="ev-stick-l" style={at(36,20)}><path d="M30 14L70 53" strokeWidth="7"/><path d="M30 14L70 53" stroke={ART.wood} strokeWidth="3.5"/><path d="M28 13q-14 2-16 14 10-2 16-14" fill={RED}/></g><g className="ev-stick-r" style={at(124,20)}><path d="M130 14L90 53" strokeWidth="7"/><path d="M130 14L90 53" stroke={ART.wood} strokeWidth="3.5"/><path d="M132 13q14 2 16 14-10-2-16-14" fill={RED}/></g>
  </>,
  // ── Diwali ───────────────────────────────────────────────────────────
  garland:()=><><Shadow x={24} w={13}/><Shadow x={136} w={13}/><Post x={24} top={18}/><Post x={136} top={18}/><g className="ev-swing" style={{...at(80,20),'--a':'4deg'}}>
    <path d="M24 24Q80 92 136 24" stroke={ART.leafShade} strokeWidth="3"/>{Array.from({length:9},(_,i)=>{const t=i/8;return <Marigold key={i} x={24+112*t} y={24+136*t*(1-t)} s={.78} color={i%2?ART.gold:FLAME} shade={i%2?FLAME:ART.goldShade}/>;})}
    {[52,80,108].map((x,i)=><g key={x} className="ev-swing" style={at(x,[50,58,50][i])}><path d={`M${x} ${[50,58,50][i]}v30`} stroke={ART.leafShade} strokeWidth="2.5"/><path d={`M${x-6} ${[66,74,66][i]}q-8 6 0 10m12-10q8 6 0 10`} fill={ART.leaf} strokeWidth="1.5"/><Marigold x={x} y={[84,92,84][i]} s={.65}/></g>)}</g>
    <Petals x={80} y={62} count={16} up={12} wide={64}/></>,
  rangoli:({turn})=><g transform="translate(80 98) scale(1 .52)"><ellipse rx="66" ry="66" fill={ART.cream} opacity=".6" stroke="none"/><g className="ev-turn" key={turn} style={at(0,0)}>
    {[[12,52,15,[ART.violet,ART.teal]],[12,37,13,[ART.coral,ART.pink]],[8,21,12,[ART.gold,FLAME]]].map(([n,r,size,colors],ring)=><g key={r} className="ev-bloom" style={{...at(0,0),...later((2-ring)*.28)}}>{Array.from({length:n},(_,i)=><path key={i} transform={`rotate(${i*360/n}) translate(0 ${-r})`} d={`M0 ${size*.9}Q${-size*.85} 0 0 ${-size*.9}Q${size*.85} 0 0 ${size*.9}Z`} fill={colors[(i+turn)%2]} strokeWidth="2"/>)}</g>)}
    <circle r="11" fill={RED}/><circle r="5" fill={GLOW} strokeWidth="1.5"/></g>{Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return <Sparkle key={i} x={Math.cos(a)*62} y={Math.sin(a)*62} r={11} d={.7+i*.08} fill={GLOW}/>;})}</g>,
  diyas:()=><><Shadow w={66}/>{[[38,104,.74,.25],[122,104,.74,.5],[80,96,.8,.75]].map(([x,y,s,d])=><DiyaLamp key={x} x={x} y={y} s={s} d={d}/>)}<DiyaLamp x={58} y={113} s={.92} d={0}/><DiyaLamp x={102} y={113} s={.92} d={1}/></>,
  starLantern:()=><LanternPost><Halo x={82} y={58} r={54} stay/><path d="M82 14V24" strokeWidth="3"/><g className="ev-turnabout" style={at(82,58)}><path d="M82 22L94 42 117 40 106 60 117 79 94 77 82 97 70 77 47 79 58 60 47 40 70 42Z" fill={ART.coral}/><path d="M82 34L98 48 98 70 82 84 66 70 66 48Z" fill={ART.gold}/><g className="ev-light"><path d="M82 40L94 50 94 68 82 78 70 68 70 50Z" fill={GLOW} stroke="none"/></g><Detail><path d="M82 34V84M66 48L98 70M98 48L66 70"/></Detail>
    {[70,82,94].map((x,i)=><g key={x} className="ev-swing" style={{...at(x,i===1?97:80),'--a':'10deg'}}><path d={`M${x} ${i===1?97:80}V${i===1?122:112}`} stroke={i===1?ART.gold:ART.teal} strokeWidth="4" strokeDasharray="7 2"/></g>)}</g></LanternPost>,
  // ── Hanukkah ─────────────────────────────────────────────────────────
  doughnut:()=><><Shadow w={56}/><path d="M28 116H132Q124 128 80 128T28 116Z" fill={ART.blue}/><path d="M24 112H136V118H24Z" fill={ART.paper}/>
    {[[54,96],[106,96],[80,68]].map(([x,y],i)=><g key={i} className="ev-squish" style={{...at(x,y+18),...later(.35+i*.12)}}><path d={`M${x-27} ${y}Q${x-27} ${y-18} ${x} ${y-19}T${x+27} ${y}Q${x+26} ${y+17} ${x} ${y+17}T${x-27} ${y}Z`} fill={ART.wood}/><path d={`M${x-25} ${y+1}Q${x} ${y+8} ${x+25} ${y+1}`} stroke={ART.cream} strokeWidth="5"/><path d={`M${x-10} ${y-15}Q${x-9} ${y-23} ${x} ${y-22}T${x+10} ${y-15}Q${x+7} ${y-5} ${x+2} ${y-11}Q${x-5} ${y-2} ${x-10} ${y-15}Z`} fill={RED} strokeWidth="2"/>
      <g fill={ART.paper} stroke="none">{[[-18,-8],[-13,-3],[15,-9],[19,-3],[14,-1]].map(([a,b])=><circle key={a} cx={x+a} cy={y+b} r="1.5"/>)}</g></g>)}
    {Array.from({length:30},(_,i)=><g key={i} transform={`translate(${30+spread(i)*100} 14)`}><circle className="ev-snow" style={later(spread(i,1)*.9)} r={1.6+i%3*.6} fill={ART.paper} stroke="none"/></g>)}</>,
  menorah:()=><><Shadow w={42}/><Halo x={80} y={40} r={66} d={.6} stay/><path d="M80 34V116M20 48Q20 98 80 98T140 48M35 48Q35 84 80 84T125 48M50 48Q50 70 80 70T110 48M65 48Q65 57 80 57T95 48" strokeWidth="8"/><path d="M80 34V116M20 48Q20 98 80 98T140 48M35 48Q35 84 80 84T125 48M50 48Q50 70 80 70T110 48M65 48Q65 57 80 57T95 48" stroke={ART.gold} strokeWidth="4"/><path d="M52 126Q56 112 80 112T108 126Z" fill={ART.gold}/>
    {[80,140,125,110,95,65,50,35,20].map((x,i)=>{const y=x===80?32:46;return <g key={x}><path d={`M${x-3.5} ${y-15}h7V${y}h-7Z`} fill={i?ART.blue:ART.paper} strokeWidth="1.7"/><path d={`M${x-5} ${y}h10`} strokeWidth="4"/><Flame x={x} y={y-16} s={.62} d={i?0.35+i*.15:0}/></g>;})}</>,
  gelt:()=><><Shadow w={52}/>
    {[[50,112],[110,112],[80,112],[64,100],[96,100],[80,88]].map(([x,y],i)=><g key={i} className="ev-coinflip" style={{...at(x,y),...later(i*.09),'--h':`${34+i*9}px`}}><path d={`M${x-20} ${y}V${y+7}Q${x} ${y+19} ${x+20} ${y+7}V${y}`} fill={ART.goldShade}/><ellipse cx={x} cy={y} rx="20" ry="9.5" fill={ART.gold}/><ellipse cx={x} cy={y} rx="14" ry="6" stroke={ART.goldShade} strokeWidth="1.5"/></g>)}
    <g className="ev-swing" style={{...at(80,82),'--a':'7deg'}}><circle cx="80" cy="50" r="30" fill={ART.gold}/><circle cx="80" cy="50" r="23" stroke={ART.goldShade} strokeWidth="2"/><path d="M80 35L93 58H67ZM80 65L67 42H93Z" stroke={ART.goldShade} strokeWidth="3"/><path d="M60 38Q65 29 75 26" stroke={ART.paper} strokeWidth="3"/></g>
    <Sparkle x={106} y={28} r={9} d={.1} fill={ART.paper}/><Sparkle x={46} y={60} r={7} d={.35} fill={ART.paper}/><Sparkle x={122} y={90} r={8} d={.55} fill={ART.paper}/></>,
  dreidel:({turn})=><><Shadow w={26}/><g className="ev-top" style={at(80,126)}><path d="M75 12H85V38H75Z" fill={ART.wood}/><ellipse cx="80" cy="12" rx="5" ry="2.2" fill={ART.gold} strokeWidth="2"/>
      <g className="ev-top-rest"><DreidelFace letter={turn} angle={-28}/><DreidelFace letter={turn+1} angle={62}/></g>
      <g className="ev-top-spin" key={turn}>{[0,1,2,3].map(side=><DreidelFace key={side} letter={turn+side} side={side}/>)}</g></g>
    <g className="ev-spinlines" stroke={ART.paper} strokeWidth="3"><path d="M30 58Q38 72 60 74M130 58Q122 72 100 74M38 92Q48 102 62 104M122 92Q112 102 98 104"/></g></>,
  // ── Eid ──────────────────────────────────────────────────────────────
  sweets:()=><><Shadow w={50}/><path d="M36 84Q80 70 124 84V108H36Z" fill={ART.tealShade}/><Rise h={34} d={.12} floor={112}>
      {[[54,72],[80,62],[106,72]].map(([x,y],i)=><g key={x}><path d={`M${x-17} ${y+34}V${y+4}Q${x-17} ${y-12} ${x} ${y-12}T${x+17} ${y+4}V${y+34}Z`} fill={[ART.wood,ART.cream,ART.wood][i]}/><Detail stroke={ART.woodShade} strokeWidth="2">{[0,45,90,135].map(a=><path key={a} d={`M${x-9} ${y+3}h18`} transform={`rotate(${a} ${x} ${y+3})`}/>)}</Detail><circle cx={x} cy={y+3} r="3.5" fill={ART.leaf} strokeWidth="1.5"/></g>)}</Rise>
    <path d="M34 86Q80 98 126 86V118Q80 132 34 118Z" fill={ART.teal}/><g fill={ART.gold} strokeWidth="1.5">{[48,69,91,112].map((x,i)=><path key={x} d="M0-9L3-3 9 0 3 3 0 9-3 3-9 0-3-3Z" transform={`translate(${x} ${i%3?109:106})`}/>)}</g>
    <g className="ev-lid" style={{...at(124,78),'--lx':'7px','--ly':'-34px','--lr':'24deg'}}><path d="M31 74V86Q80 100 129 86V74Z" fill={ART.tealShade}/><ellipse cx="80" cy="73" rx="49" ry="14" fill={ART.teal}/><path d="M88 65Q76 63 72 72 76 80 89 79 80 75 88 65Z" fill={ART.gold} strokeWidth="1.5"/><Star x={92} y={72} r={5} fill={GLOW}/></g></>,
  fanous:()=><><Shadow w={34}/><Halo x={80} y={78} r={58} stay/>{[0,1,2,3,4,5].map(i=><path key={i} className="ev-ray" style={later(i*.12)} transform={`rotate(${i*60+30} 80 78)`} d="M80 40L70 4H90Z" fill={['#ffb3a0',GLOW,'#a9e3dc'][i%3]} stroke="none"/>)}
    <circle cx="80" cy="12" r="8" strokeWidth="4"/><path d="M62 42Q64 22 80 20 96 22 98 42Z" fill={ART.gold}/><path d="M50 42H110V50H50Z" fill={ART.goldShade}/><path d="M54 50H106L112 104H48Z" fill={ART.cream}/>
    <path d="M57 54L70 54 67 100 53 100Z" fill={ART.coral}/><path d="M75 54H86L89 100H72Z" fill={ART.teal}/><path d="M91 54H103L107 100H94Z" fill={ART.violet}/><g className="ev-light" fill={GLOW} opacity=".7" stroke="none"><path d="M57 54H103L107 100H53Z" opacity=".55"/></g><path d="M54 66Q80 82 106 66M50 88Q80 72 110 88" stroke={ART.gold} strokeWidth="3"/><path d="M54 50H106L112 104H48Z"/><path d="M42 104H118L110 126H50Z" fill={ART.gold}/><Detail stroke={ART.goldShade} strokeWidth="2.5"><path d="M56 115q8-8 16 0t16 0 16 0"/></Detail></>,
  crescent:()=><><LanternPost reach={128} fixed={[[98,46,ART.teal],[111,66,GLOW],[123,44,ART.coral]].map(([x,end,fill],i)=><g key={x} className="ev-swing" style={{...at(x,14),'--a':'13deg',...later(i*.08)}}><path d={`M${x} 14V${end}`} strokeWidth="1.8"/><Star x={x} y={end+7} r={9} fill={fill} stroke={ART.ink} strokeWidth="2"/></g>)}><path d="M82 14V20" strokeWidth="3"/><Halo x={80} y={58} r={48} stay/><path d="M96 22A38 38 0 1 0 116 78 31 31 0 1 1 96 22Z" fill={ART.gold}/><Detail stroke={GLOW} strokeWidth="2.5"><path d="M62 38Q49 58 62 82" strokeDasharray="1 8"/></Detail></LanternPost>
    {[[36,44],[132,74],[60,108],[124,18]].map(([x,y],i)=><Sparkle key={x} x={x} y={y} r={8} d={.3+i*.2} fill={GLOW}/>)}</>,
  eidGift:()=><GiftBox color={ART.teal} shade={ART.tealShade} ribbon={ART.cream}><Rise h={42}><path d="M94 24A25 25 0 1 0 104 62 21 21 0 1 1 94 24Z" fill={ART.gold}/><Star x={98} y={44} r={10} fill={GLOW} stroke={ART.ink} strokeWidth="2"/></Rise>
    {Array.from({length:10},(_,i)=><Fly key={i} x={80} y={70} dx={(i-4.5)*15} up={50+i%3*16} fall={10} d={.3+i%4*.12} t={1.9}><Star r={6} fill={[GLOW,ART.gold,ART.paper][i%3]}/></Fly>)}</GiftBox>,
  // ── Holi ─────────────────────────────────────────────────────────────
  squirter:()=><><Shadow w={56}/>{[ART.coral,FLAME,ART.gold,ART.leaf,ART.blue,ART.violet].map((color,i)=><path key={color} className="ev-spray" pathLength="100" style={later(.06+i*.05)} d={`M116 57Q${142+i*3} ${-24+i*9} ${190-i*2} ${62+i*7}`} stroke={color} strokeWidth="6"/>)}
    {CONFETTI.map((color,i)=><Fly key={color} x={176} y={70+i*5} dx={(i-2.5)*12} up={16} fall={30} d={.6+i*.12} t={.9}><circle r="4" fill={color} stroke="none"/></Fly>)}
    <path d="M38 94H70L66 126H42Z" fill={ART.pink}/><path d="M38 94Q54 86 70 94 54 102 38 94Z" fill={ART.coral}/><path d="M90 98H122L118 126H94Z" fill={ART.leaf}/><path d="M90 98Q106 90 122 98 106 106 90 98Z" fill={ART.gold}/>
    <g transform="rotate(-24 80 74)"><g className="ev-plunge"><path d="M12 74H46" strokeWidth="7"/><path d="M12 74H46" stroke={ART.cream} strokeWidth="3.5"/><path d="M12 62V86" strokeWidth="9"/><path d="M12 63V85" stroke={ART.coral} strokeWidth="4.5"/></g><path d="M40 62H104V86H40Z" fill={ART.teal}/><path d="M50 62h8v24h-8ZM68 62h8v24h-8ZM86 62h8v24h-8Z" fill={ART.gold} strokeWidth="1.5"/><path d="M104 66L118 71V77L104 82Z" fill={ART.coral}/></g></>,
  powder:()=><><Shadow w={62}/>{[[44,ART.coral],[80,ART.gold],[116,ART.violet]].map(([x,color],i)=><g key={x}>{Array.from({length:4},(_,j)=><Fly key={j} x={x} y={90} dx={(j-1.5)*13} up={34+spread(j,i+1)*20} fall={-8} d={i*.18+j*.04} t={2.4}><circle r={10+j%2*4} fill={color} opacity=".5" stroke="none"/></Fly>)}</g>)}
    {[[44,ART.coral,ART.coralShade],[116,ART.violet,ART.violetShade],[80,ART.gold,ART.goldShade]].map(([x,color,shade],i)=><g key={x} transform={`translate(${x} ${i===2?6:0})`}><path d="M-21 100Q-9 74 0 72 9 74 21 100Z" fill={color}/><Detail stroke={shade} strokeWidth="2"><path d="M-7 90q4-9 8-10m2 13q3-6 3-9"/></Detail><path d="M-26 98H26Q22 121 0 121T-26 98Z" fill={i===2?ART.teal:ART.wood}/><path d="M-18 108H18" stroke={i===2?ART.cream:ART.gold} strokeWidth="2.5" strokeDasharray="5 4"/></g>)}</>,
  colorSnowball:()=><><Shadow w={42}/>{Array.from({length:22},(_,i)=>{const a=-Math.PI*(.04+.92*spread(i));return <Fly key={i} x={80} y={84} dx={Math.cos(a)*92} up={-Math.sin(a)*66} fall={56} d={.3+i%4*.03} t={1.5}><circle r={4+i%4*2} fill={CONFETTI[i%6]} stroke="none"/></Fly>;})}
    <g className="ev-splat" style={at(80,92)}>{Array.from({length:15},(_,i)=>{const a=i*2.4,q=i?12+i*2.3:0;return <circle key={i} cx={80+Math.cos(a)*q} cy={86+Math.sin(a)*q*.8} r={11+spread(i)*9} fill={CONFETTI[i%6]} stroke="none" opacity=".85"/>;})}</g>
    <g className="ev-burstball" style={at(80,90)}><circle cx="80" cy="90" r="36" fill={ART.paper}/><g stroke="none"><path d="M50 72Q62 56 80 56 76 74 62 78 54 84 50 72Z" fill={ART.pink}/><path d="M92 58Q112 66 115 84 100 90 93 78Z" fill={ART.teal}/><path d="M56 106Q68 92 84 104 86 122 76 125 62 122 56 106Z" fill={ART.gold}/><path d="M98 102Q108 94 114 98 110 114 98 120 90 112 98 102Z" fill={ART.violet}/></g><circle cx="80" cy="90" r="36"/></g></>,
  // ── Mid-Autumn ───────────────────────────────────────────────────────
  rabbitLantern:()=><><Shadow w={56}/><g className="ev-roll"><Halo x={84} y={80} r={56} stay/><path d="M112 78Q128 66 124 82 122 92 112 90" fill={ART.paper}/><path d="M46 48Q26 10 40 8 54 14 58 46ZM60 46Q58 6 72 10 80 20 70 48Z" fill={ART.paper}/><path d="M47 38Q38 20 41 16M64 38Q64 20 69 17" stroke={ART.pink} strokeWidth="5"/>
    <ellipse cx="88" cy="84" rx="37" ry="28" fill={ART.paper}/><circle cx="56" cy="66" r="25" fill={ART.paper}/><g className="ev-light" stroke="none"><ellipse cx="90" cy="86" rx="26" ry="19" fill={GLOW}/><circle cx="58" cy="68" r="14" fill={GLOW} opacity=".7"/></g><Detail stroke={ART.goldShade}><path d="M78 60Q64 84 78 109M96 57Q108 84 98 111M56 41Q42 66 54 91"/></Detail><Eye x={45} y={63} r={3.5}/><circle cx="51" cy="75" r="4" fill={ART.pink} stroke="none"/><path d="M31 68l5 4-3 3" strokeWidth="2"/>
    {[62,110].map(x=><g key={x} className="ev-wheelroll" style={at(x,116)}><circle cx={x} cy="116" r="11" fill={RED}/><path d={`M${x-7} 116h14m-7-7v14`} stroke={ART.gold} strokeWidth="2.5"/></g>)}<path d="M30 74Q14 80 8 104" stroke={RED} strokeWidth="2.5"/></g></>,
  mooncake:()=><><Shadow w={58}/>{/* Seen from the same height as the cake: a round plate with a rim. */}
    <path d="M6 103V107Q12 128 80 128T154 107V103Z" fill={ART.tealShade}/><ellipse cx="80" cy="103" rx="74" ry="21" fill={ART.teal}/><ellipse cx="80" cy="102" rx="63" ry="16.5" fill={ART.cream} strokeWidth="1.5"/><Halo x={80} y={90} r={40}/>
    {/* Both cut faces lie behind both halves, so the closed cake shows neither. */}
    {[[-1,'l'],[1,'r']].map(([side,name])=><g key={name} className={`ev-part-${name}`} style={at(80+side*24,113)}><ellipse cx="80" cy="91" rx="7" ry="19" fill={ART.woodShade}/></g>)}
    {[[-1,'l'],[1,'r']].map(([side,name])=><g key={name} className={`ev-part-${name}`} style={at(80+side*24,113)}><g transform={side>0?'translate(160 0) scale(-1 1)':undefined}>
      <path d="M32 72V96Q36 113 80 113V72Z" fill={ART.wood}/><path d="M80 55Q32 56 32 72T80 89Z" fill={ART.gold}/>
      <Detail stroke={ART.woodShade} strokeWidth="2.5"><path d="M40 86v15m12-10v17m14-15v17"/></Detail><Detail stroke={ART.goldShade} strokeWidth="2.5"><path d="M80 60Q42 61 42 72T80 84M80 72H58M80 72Q66 63 62 65M80 72Q66 81 62 79"/></Detail>
    </g></g>)}
    <g className="ev-yolk" style={at(80,104)}><circle cx="80" cy="95" r="12" fill={GLOW}/><g fill={ART.gold} stroke="none" opacity=".7"><circle cx="76" cy="92" r="2.4"/><circle cx="84" cy="98" r="3"/><circle cx="85" cy="90" r="1.6"/></g></g></>,
  moonRabbit:()=><><Shadow w={56}/><Halo x={62} y={66} r={58} fill={GLOW}/><g transform="translate(-28 0)"><path d="M58 126Q52 92 80 88T104 126Z" fill={ART.paper}/><Bunny/><ellipse cx="68" cy="125" rx="13" ry="5" fill={ART.paper}/><ellipse cx="94" cy="125" rx="13" ry="5" fill={ART.paper}/></g>
    <path d="M89 100H139L132 126H96Z" fill={ART.woodShade}/><path d="M89 100Q114 90 139 100 114 110 89 100Z" fill={ART.wood}/><g className="ev-dough" style={at(114,102)}><ellipse cx="114" cy="98" rx="18" ry="7.5" fill={ART.paper}/></g>
    {/* A long-headed rice mallet, drawn as it lands: level handle, head upright on the dough. The raised pose is in the CSS. */}
    <g className="ev-arm" style={at(64,107)}><g className="ev-pound" style={at(84,90)}><path d="M74 89H112" strokeWidth="8.5"/><path d="M74 89H112" stroke={ART.gold} strokeWidth="4.5"/>
      <path d="M104 72Q114 68 124 72V98Q114 102 104 98Z" fill={ART.wood}/><path d="M104 72Q114 76 124 72" strokeWidth="1.5"/><Detail stroke={ART.woodShade} strokeWidth="2.5"><path d="M105 80Q114 84 123 80M105 93Q114 97 123 93"/></Detail></g>
      <path d="M64 107Q75 104 84 91" strokeWidth="12.5"/><path d="M64 107Q75 104 84 91" stroke={ART.paper} strokeWidth="8"/></g>{[[132,68],[90,74],[142,84]].map(([x,y],i)=><Sparkle key={x} x={x} y={y} r={8} d={.3+i*.42} fill={GLOW}/>)}</>,
  // ── Día de los Muertos ───────────────────────────────────────────────
  papel:()=><><Shadow x={14} w={11}/><Shadow x={146} w={11}/><Post x={14} top={16}/><Post x={146} top={16}/><path d="M14 24Q80 42 146 24" strokeWidth="3"/>
    {[ART.coral,ART.gold,ART.teal,ART.violet].map((color,i)=>{const x=21+i*30,y=[28,33,33,28][i];return <g key={color} className="ev-ripple" style={{...at(x+14,y),...later(i*.12)}}><path d={`M${x} ${y}H${x+28}V${y+44}l-4.67 6-4.67-6-4.66 6-4.67-6-4.66 6-4.67-6Z`} fill={color} strokeWidth="2"/>
      <g fill={ART.paper} stroke="none">{i%2?<><Heart x={x+14} y={y+23} s={.8}/><circle cx={x+5} cy={y+8} r="2"/><circle cx={x+23} cy={y+8} r="2"/></>:<g transform={`translate(${x+14} ${y+22})`}>{[0,60,120,180,240,300].map(a=><ellipse key={a} cy="-7" rx="3" ry="5" transform={`rotate(${a})`}/>)}<circle r="2.5"/></g>}<path d={`M${x+5} ${y+37}l3-4 3 4-3 4ZM${x+17} ${y+37}l3-4 3 4-3 4Z`}/></g></g>;})}</>,
  marigolds:()=><><Shadow w={42}/><g stroke={ART.leafShade} strokeWidth="5"><path d="M80 98Q78 70 80 40M72 98Q58 82 48 60M88 98Q102 82 112 60"/></g><path d="M66 84Q48 90 44 78 58 72 66 84ZM94 84Q112 90 116 78 102 72 94 84Z" fill={ART.leaf}/>
    {[[80,38,1.42,.1],[46,58,1.15,.25],[114,58,1.15,.4]].map(([x,y,s,d],i)=><g key={x} className="ev-bloom" style={{...at(x,y),...later(d)}}><Marigold x={x} y={y} s={s} color={i?FLAME:ART.gold} shade={i?ART.goldShade:FLAME}/></g>)}<Petals x={80} y={48} count={18} up={30} wide={66}/>
    <path d="M52 94H108L102 126H58Z" fill={ART.coral}/><path d="M48 90H112V100H48Z" fill={ART.coralShade}/><path d="M60 112l7-6 7 6 6-6 6 6 7-6 7 6" stroke={ART.gold} strokeWidth="3"/></>,
  memoryCandle:()=><><Shadow w={40}/><Halo x={80} y={44} r={52} stay/><path d="M60 60H100V118H60Z" fill={ART.cream}/><ellipse cx="80" cy="60" rx="20" ry="7" fill={ART.paper}/><path d="M80 60V51" strokeWidth="3"/><path d="M64 63v14q4 6 7-1v-9" fill={ART.paper} strokeWidth="1.5"/><g className="ev-pulse" style={at(80,52)}><Flame x={80} y={53} s={1.5}/></g><Heart x={80} y={93} s={1.15} fill={ART.coral}/><path d="M42 116H118L110 127H50Z" fill={ART.teal}/>
    <Marigold x={46} y={114} s={.72}/><Marigold x={114} y={114} s={.72} color={FLAME} shade={ART.goldShade}/>{[[36,82,-1,0],[124,70,1,.25],[108,28,1,.5]].map(([x,y,dir,d])=><g key={x} transform={`translate(${x} ${y})`}><g className="ev-butterfly" style={later(d,{'--dir':dir})}><g className="ev-flutter"><path d="M0 0Q-16-16-15-1-14 6 0 2ZM0 2Q-12 6-9 13-3 14 0 4Z" fill={FLAME} strokeWidth="1.7"/><path d="M0 0Q16-16 15-1 14 6 0 2ZM0 2Q12 6 9 13 3 14 0 4Z" fill={FLAME} strokeWidth="1.7"/></g><path d="M0-4V8" strokeWidth="3"/></g></g>)}</>,
  // ── Valentine’s Day ──────────────────────────────────────────────────
  card:()=><><Shadow w={56}/><path d="M28 66H132V127H28Z" fill={ART.coralShade}/><g className="ev-flap" style={{...at(80,66),'--open':'1'}}><path d="M28 66H132L80 104Z" fill={ART.pink}/></g>
    <Rise h={54} d={.3}><path d="M44 30H116V104H44Z" fill={ART.paper}/><Heart x={80} y={62} s={1.7} fill={RED}/><Detail stroke={ART.pink} strokeWidth="2"><path d="M50 36H110V98H50Z" strokeDasharray="4 4"/></Detail></Rise>
    <path d="M28 66L80 104 132 66V127H28Z" fill={ART.pink}/><path d="M28 127L68 95M132 127L92 95" strokeWidth="2"/><g className="ev-seal"><Heart x={80} y={98} s={1.15} fill={RED}/></g>
    {Array.from({length:9},(_,i)=><Fly key={i} x={80} y={58} dx={(i-4)*16} up={50+i%3*18} fall={-8} d={.6+i%4*.13} t={1.7}><Heart s={.55} fill={[RED,ART.pink,ART.coral][i%3]} stroke="none"/></Fly>)}</>,
  heartBalloon:()=><><Shadow w={22}/><g className="ev-balloon"><g className="ev-hover"><path d="M80 82Q70 94 80 104T80 122" strokeWidth="2"/><path d="M80 80C38 52 42 14 62 14 74 14 80 24 80 30 80 24 86 14 98 14 118 14 122 52 80 80Z" fill={ART.coral}/><path d="M76 78h8l3 7H73Z" fill={ART.coralShade}/><path d="M56 40Q54 26 64 23" stroke={ART.paper} strokeWidth="5" opacity=".8"/></g></g><path d="M66 114H94L98 127H62Z" fill={ART.gold}/><Bow x={81} y={114} fill={ART.teal}/>
    {[[50,70],[112,66],[62,96],[100,98]].map(([x,y],i)=><Fly key={x} x={x} y={y} dx={(i%2?1:-1)*18} up={52} fall={-20} d={.2+i*.16} t={1.7}><Heart s={.65} fill={i%2?ART.pink:RED} stroke="none"/></Fly>)}</>,
  snowHeart:()=><><Shadow w={48}/><g className="ev-pulse" style={at(80,124)}><path d="M80 124C22 86 24 34 54 34 72 34 80 48 80 56 80 48 88 34 106 34 136 34 138 86 80 124Z" fill="#eef3f1"/><path d="M80 106C44 80 44 52 58 52 72 52 80 64 80 70 80 64 88 52 102 52 116 52 116 80 80 106Z" fill={ART.pink}/><path d="M42 64Q42 46 54 43" stroke={ART.paper} strokeWidth="5"/><Detail stroke="#a9c3c8" strokeWidth="2.5"><path d="M112 88q8-10 9-20"/></Detail></g><path d="M34 127Q48 114 66 121 84 112 98 120 116 113 128 127Z" fill={ART.paper}/>
    {Array.from({length:9},(_,i)=><Fly key={i} x={80} y={66} dx={(i-4)*17} up={46+i%3*15} fall={-10} d={.1+i%4*.15} t={1.9}><Heart s={.7} fill={[ART.coral,ART.pink,ART.paper][i%3]} stroke={i%3===2?ART.pink:'none'}/></Fly>)}</>,
};

function Sweet({color}) {return <g><path d="M-9 0L-17-6V6ZM9 0L17-6V6Z" fill={ART.cream} strokeWidth="1.7"/><circle r="9" fill={color} strokeWidth="2"/><path d="M-5-4Q2-1 1 7" stroke={ART.paper} strokeWidth="2"/></g>;}
function Coin({s=1}) {return <g transform={`scale(${s})`}><circle r="7" fill={ART.gold} strokeWidth="1.5"/><path d="M-2-2H2V2H-2Z" fill={RED_SHADE} strokeWidth="1"/></g>;}
function EasterEgg({x,y,color,r}) {return <g transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx="16" ry="20" fill={color}/><path d="M-14-5q4.7-6 9.4 0t9.4 0 9.2 0" stroke={ART.paper} strokeWidth="3.5"/></g>;}
export function PaperLantern() {
  return <g><path d="M52 40Q52 24 80 24T108 40L102 112Q80 122 58 112Z" fill="#f3cf96"/><Flame x={80} y={113} s={1.5}/>
    {/* The flame burns inside, so the front paper glows in front of it. */}
    <path d="M53.3 41Q54 25.5 80 25.5T106.7 41L101 111Q80 120.5 59 111Z" fill="#f6d59f" opacity=".3" stroke="none"/><path d="M52 40Q52 24 80 24T108 40L102 112Q80 122 58 112Z"/><path d="M58 112Q80 122 102 112" stroke={ART.goldShade} strokeWidth="4"/><Detail stroke={ART.goldShade}><path d="M68 28L71 115M92 28L89 115"/></Detail></g>;
}

export const EVENT_ART=Object.keys(DRAW);
export function EventArt({type,turn=0,flights,floe=false}) {
  const Drawing=DRAW[type];
  return <svg viewBox="0 0 160 140" className={`event-art${turn?' is-on':''}`} data-event-art={type} aria-hidden="true" fill="none" stroke={ART.ink} strokeWidth={ART_STROKE.outline} strokeLinecap="round" strokeLinejoin="round">
    {floe&&<g stroke="none"><path d="M-8 124L14 111H146L170 125 146 140H10Z" fill="#a9cdd3"/><path d="M-8 122L14 110H146L170 123 146 133H12Z" fill={ART.paper}/></g>}
    <g key={turn}><Drawing turn={turn} flights={flights}/></g>
  </svg>;
}
