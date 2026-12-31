import React, { useId } from 'react';
import { ART, ART_STROKE } from '../data/artStyle';
import { Eye, Mouth, Part } from './ArtParts';

const snow = ART.paper;
const shadow = '#c5d8df';
const ice = '#aed0dc';
const dark = ART.ink;
const Detail = ({children,...props}) => <g strokeWidth={ART_STROKE.detail} {...props}>{children}</g>;
const Nose = ({x,y,r=5,...props}) => <ellipse {...props} cx={x} cy={y} rx={r} ry={r*.7} stroke="none" fill={dark}/>;

function PolarBear() {
  return <>
    <path d="M58 96L55 126H36L37 91M116 95L121 126H139L136 89" fill={shadow}/>
    <path data-part="tail" d="M132 54Q152 58 149 70Q145 76 137 71Z" fill={snow}/>
    <ellipse data-part="body" cx="91" cy="77" rx="55" ry="34" fill={snow}/>
    <Part name="legB"><path d="M136 94L137 126H114Q110 109 114 96" fill={snow}/><Detail stroke={ART.blueShade}><path d="M119 120v5m8-5v5"/></Detail></Part>
    <Part name="legF"><path d="M69 92L68 126H46Q43 106 48 93" fill={snow}/><Detail stroke={ART.blueShade}><path d="M51 120v5m8-5v5"/></Detail></Part>
    <g data-part="head">
      <Part name="ears"><circle cx="47" cy="46" r="13" fill={snow}/><circle cx="47" cy="44" r="6" fill={shadow} stroke="none"/></Part>
      <path d="M57 45Q31 34 20 57L10 74Q4 86 17 94Q40 105 62 86Q80 68 57 45Z" fill={snow}/>
      <path d="M13 72Q36 65 43 83Q37 99 19 94Q5 89 13 72Z" fill={shadow} stroke="none"/>
      <Nose x={13} y={77}/><Eye x={37} y={64} r={4.5}/><Detail><path d="M14 85q9 6 17 1"/></Detail><Mouth x={24} y={85} w={9} h={11}/>
    </g>
  </>;
}

function Sled() {
  return <>
    <path d="M35 93V113M119 93V114M27 112H126Q145 112 147 100M17 123H119Q143 123 147 108" stroke={ART.blueShade} strokeWidth="7"/>
    <Part name="body"><path d="M31 65L127 69L139 90L25 90Z" fill={ART.wood}/>
    <path d="M25 90H139V99H25Z" fill={ART.woodShade}/>
    <Detail stroke={ART.woodShade}><path d="M44 68l-9 22m34-21-4 21m26-20 1 20m23-19 8 19"/></Detail>
    <path d="M35 65V45H116V70M35 45Q75 34 116 45" stroke={ART.coralShade} strokeWidth="5"/>
    <Part name="bells"><Detail>{[63,78,93].map(x=><g key={x}><circle cx={x} cy={x===78?48:50} r="5.5" fill={ART.gold}/><circle cx={x} cy={x===78?51:53} r="1.3" fill={dark} stroke="none"/></g>)}</Detail></Part></Part>
    <path data-part="rope" d="M137 89Q152 87 155 69" stroke={ART.woodShade} strokeWidth="3"/>
  </>;
}

function Hare() {
  return <>
    <circle data-part="tail" cx="123" cy="97" r="16" fill={snow}/>
    <ellipse cx="88" cy="91" rx="44" ry="31" fill={snow}/>
    <ellipse cx="92" cy="103" rx="27" ry="20" fill={shadow} stroke="none"/>
    <path data-part="foot" d="M66 107Q35 109 40 125H85" fill={snow}/><path d="M106 110Q133 118 116 126H71" fill={snow}/>
    <g data-part="head">
      <Part name="ears"><path d="M54 63Q32 28 35 13Q38 4 48 12Q68 39 68 63Z" fill={shadow}/>
      <path d="M64 58Q63 18 76 9Q92 4 87 25L77 63Z" fill={snow}/>
      <path d="M70 51q-1-28 8-36q6-5 3 8Z" fill={ART.pink} stroke="none"/></Part>
      <path d="M49 53Q29 56 20 74Q14 86 33 96Q56 108 78 91Q91 75 74 59Z" fill={snow}/>
      <Eye x={52} y={75} r={5}/><Nose data-part="nose" x={22} y={83} r={4}/><Detail><path d="M22 88q9 6 16 0"/></Detail>
    </g>
  </>;
}

function Canine({kind}) {
  const fox=kind==='arcticFox', husky=kind==='husky';
  const wolf=kind==='arcticWolf';
  const coat=fox?snow:husky?ART.blueShade:ART.violet;
  const underside=fox?shadow:snow;
  return <>
    <g data-part="tail"><path d={fox?'M107 78Q117 48 144 35Q157 57 152 87Q148 121 112 120L96 99Z':wolf?'M124 60Q142 72 147 91Q154 107 152 121Q141 117 136 103L115 83Z':'M111 70Q148 69 142 42Q138 29 125 34Q151 23 154 45Q158 80 119 93Z'} fill={coat}/>
    {fox&&<path d="M136 42L143 37Q154 57 152 78Q146 86 137 82Q141 60 128 48Z" fill={shadow} stroke="none"/>}</g>
    <path d={`${wolf?'M58 96L57 126H34L41 92':'M56 91L53 126H36L39 86'}M116 90L125 126H140L133 83`} fill={fox?shadow:ART.violetShade}/>
    <Part name={wolf?'chest':'body'}><path d={wolf?'M40 53Q62 42 84 51L130 60Q143 74 129 95Q110 96 95 93Q84 108 62 108Q42 106 39 84Z':'M45 57Q89 46 131 60Q144 71 127 94Q98 112 55 97Z'} fill={coat}/>
    <path d={wolf?'M45 76Q68 92 96 85L127 80L126 92Q110 93 94 90Q82 104 62 104Q47 102 44 88Z':'M62 78Q87 94 124 76L127 91Q94 107 60 95Z'} fill={underside} stroke="none"/></Part>
    <path data-part="legB" d="M119 92L121 126H104L102 92" fill={coat}/>{wolf?<path data-part="legF" d="M45 92Q41 98 44 108L45 126H63L65 108Q68 100 66 94" fill={coat}/>:<path data-part="legF" d="M61 91L62 126H45L43 88" fill={coat}/>}
    <g data-part="head">
      <Part name="ears"><path d={wolf?'M27 66L24 26Q38 27 49 50ZM52 50L58 34L73 20L79 64Z':'M22 64L20 31Q31 28 46 50ZM50 50L57 34L73 20L79 64Z'} fill={coat}/>
      <path d="M27 36L31 53L42 48M67 32L59 50L73 54" fill={ART.pink} stroke="none"/></Part>
      <path d={wolf?'M28 59Q36 43 51 42Q68 42 78 60Q83 86 57 98Q37 94 28 87L6 81L4 72Z':'M23 59Q33 43 50 42Q68 42 78 60Q87 90 56 98Q30 95 10 82L7 74Z'} fill={coat}/>
      <path d={wolf?'M6 73Q29 72 39 62Q44 76 59 59Q68 81 74 77Q69 97 55 96L28 85L7 80Z':'M9 74Q29 71 37 62Q44 76 59 59Q68 81 75 77Q70 100 52 96L11 83Z'} fill={underside} stroke="none"/>
      <Nose x={wolf?7:10} y={77}/><Eye x={42} y={60} r={4.5}/><Detail><path d={wolf?'M10 81q13 4 24 3':'M13 84q14 9 24 1'}/></Detail><Mouth x={24} y={85} w={9} h={11}/>
      {husky&&<path d="M58 96L72 87L75 97L61 106Z" fill={ART.coral}/>}
    </g>
  </>;
}

function Pinniped({walrus=false}) {
  const coat=walrus?ART.brown:ART.blue;
  return <>
    <path data-part="tail" d="M111 95Q133 83 152 100L144 115L126 115L144 126Q127 130 109 118Z" fill={walrus?ART.brownShade:ART.blueShade}/>
    <path data-part="body" d="M24 96Q48 64 95 76Q123 79 137 114Q109 128 49 125Q18 122 24 96Z" fill={coat}/>
    <path d="M52 101Q83 94 114 121Q80 130 45 121Z" fill={walrus?ART.wood:shadow} stroke="none"/>
    <path data-part="flipper" d="M64 105Q47 97 34 113Q24 124 50 124Q67 121 74 117Z" fill={walrus?ART.brownShade:ART.blueShade}/>
    <g data-part="head">
      <path d="M24 49Q48 35 69 59Q90 81 68 106Q48 122 22 102Q8 95 10 72Q11 55 24 49Z" fill={coat}/>
      <path d="M12 84Q27 74 42 84Q57 75 67 91Q68 105 42 111Q13 109 12 84Z" fill={walrus?ART.cream:shadow} stroke="none"/>
      {walrus&&<g><path d="M25 99Q19 126 26 135Q35 121 37 101Z" fill={snow}/><path d="M46 101Q48 124 56 132Q61 120 58 99Z" fill={snow}/></g>}
      <Eye x={27} y={68}/><Eye x={58} y={70}/><Nose x={42} y={88} r={6}/>
      <Detail><path d="M42 94q-7 8-16 4m16-4q7 7 16 4"/><path data-part="whiskers" d="M22 87l-14-4m14 9-16 1m51-5 15-3m-15 9 15 2"/></Detail><Mouth x={42} y={97} w={10} h={11}/>
    </g>
  </>;
}

function Puffin() {
  return <>
    <path data-part="footL" d="M50 112L40 126H64L70 114" fill={ART.coral}/><path data-part="footR" d="M88 112L81 126H107L111 118" fill={ART.coral}/>
    <path d="M101 81L130 115L108 114L91 98" fill={dark}/>
    <ellipse cx="77" cy="88" rx="36" ry="34" fill={dark}/>
    <ellipse cx="69" cy="92" rx="27" ry="28" fill={snow} stroke="none"/>
    <path data-part="wing" d="M86 73Q118 81 108 109Q92 118 81 96Z" fill={ART.violetShade}/>
    <g data-part="head">
      <circle cx="63" cy="47" r="31" fill={dark}/>
      <path d="M40 30Q64 18 81 41Q87 62 67 74Q42 70 34 55Z" fill={snow} stroke="none"/>
      <path data-part="jaw" d="M7 63L38 60L39 72Z" fill={ART.coralShade}/><path d="M36 46Q8 46 5 65L38 65Z" fill={ART.coral}/>
      <path d="M27 48L22 64H37" fill={ART.gold} strokeWidth="1.5"/>
      <Eye x={52} y={48} r={5}/>
    </g>
  </>;
}

function SnowGoose() {
  return <>
    <path data-part="feet" d="M65 106V126H54M94 107V126H108" stroke={ART.goldShade} strokeWidth="5"/>
    <path data-part="tail" d="M103 80L151 101L110 113L83 99Z" fill={ART.blueShade}/>
    <ellipse data-part="body" cx="89" cy="86" rx="48" ry="29" fill={snow}/>
    <Part name="wing"><path d="M60 72Q94 54 127 86Q117 113 79 108Q65 96 60 72Z" fill={ART.blueShade}/>
    <Detail stroke={ART.blueShade}><path d="M80 84q13 12 33 7m-26 5q11 9 23 8"/></Detail></Part>
    <g data-part="head">
      <path d="M47 86Q26 82 24 64V38Q20 15 41 12Q60 10 67 29Q70 44 52 49L53 77Z" fill={snow}/>
      <path data-part="jaw" d="M9 37L27 36L25 46Z" fill={ART.goldShade}/><path d="M26 28L6 38L27 40Z" fill={ART.gold}/>
      <Eye x={40} y={30} r={4.5}/>
    </g>
  </>;
}

// Heavy hooked bill, shaggy throat and long wedge tail: a raven, not a dark pigeon.
function Raven() {
  const sheen=ART.violetShade;
  return <>
    <path data-part="feet" d="M74 104V123M74 124L59 126M74 124L66 128M74 124L84 127M95 104V123M95 124L80 126M95 124L88 128M95 124L105 127" stroke={ART.softInk} strokeWidth="4.5"/>
    <path data-part="tail" d="M100 80L150 100L157 110L148 111L146 119L135 115L128 120L92 102Z" fill={dark}/>
    <path data-part="body" d="M41 62Q58 48 86 58Q118 70 120 90Q112 111 82 111Q54 110 45 88Z" fill={dark}/>
    <Part name="wing"><path d="M60 68Q90 58 112 80L143 104Q124 108 108 105Q80 108 67 94Q58 84 60 68Z" fill={sheen}/>
      <path d="M96 88L143 104Q124 108 108 105Q94 106 84 102Z" fill={dark} stroke="none"/>
      <Detail stroke={dark}><path d="M66 78Q74 88 86 82Q92 92 104 86M72 91Q82 99 94 93"/></Detail>
      <Detail stroke={ART.violet}><path d="M68 71Q88 66 104 80M106 96L130 103"/></Detail></Part>
    <g data-part="head">
      <Part name="throat"><path d="M25 60L29 78L35 74L38 89L46 82L52 95L59 83L67 86L70 62Z" fill={dark}/><Detail stroke={sheen}><path d="M36 68L39 78M45 70L48 83M55 70L58 78"/></Detail></Part>
      <path d="M60 36Q46 25 32 33Q21 41 23 56Q27 70 44 74L68 72Q74 50 60 36Z" fill={dark}/>
      <Detail stroke={sheen} strokeWidth="3.5"><path d="M37 35Q50 32 58 43"/></Detail>
      <path data-part="jaw" d="M8 58L27 55L30 63Q17 66 8 58Z" fill={ART.softInk}/>
      <path d="M30 42Q14 41 3 52Q-1 57 2 62Q6 58 11 58L30 58Q32 50 30 42Z" fill={ART.softInk}/>
      <Detail stroke={dark}><path d="M29 47L19 48"/></Detail>
      <circle cx="42" cy="47" r="5.6" fill={ART.wood} stroke="none"/><Eye x={42} y={47} r={3.6}/>
    </g>
  </>;
}

// Slim white body, pale grey wings with black tips, and a yellow bill with its red spot.
function Seagull() {
  const grey='#b4c4c8';
  return <>
    <g data-part="feet"><path d="M76 102V121M95 102V121" stroke={ART.ink} strokeWidth="6.5"/><path d="M76 102V122M95 102V122" stroke={ART.gold} strokeWidth="3.5"/><path d="M77 119L60 125L65 128H81ZM96 119L79 125L84 128H100Z" fill={ART.gold} strokeWidth="2"/></g>
    <path data-part="tail" d="M106 80L144 92L147 100L138 104L100 100Z" fill={snow}/>
    <path data-part="body" d="M41 64Q58 56 86 61Q118 68 128 88Q114 107 84 107Q54 106 43 86Z" fill={snow}/>
    <path d="M52 95Q78 105 112 97Q100 106 84 105Q64 104 52 95Z" fill={shadow} stroke="none"/>
    <Part name="wing"><path d="M60 68Q88 55 118 76L158 97Q138 103 118 99Q88 104 70 93Q58 84 60 68Z" fill={grey}/>
      <path d="M121 78L158 97Q138 103 117 99Q123 90 121 78Z" fill={dark}/><g fill={snow} stroke="none"><circle cx="131" cy="93" r="2.4"/><circle cx="143" cy="95.5" r="2"/></g>
      <Detail stroke={ART.softInk}><path d="M72 82Q86 92 104 86M80 93Q92 97 108 94"/></Detail><path d="M67 91Q90 101 117 96" stroke={snow} strokeWidth="3"/></Part>
    <g data-part="head">
      <path d="M58 35Q43 25 30 35Q21 45 27 58Q36 66 37 76Q43 90 60 88Q75 82 72 64Q70 45 58 35Z" fill={snow}/>
      <path d="M50 82Q64 82 68 66Q73 82 60 86Z" fill={shadow} stroke="none"/>
      <path data-part="jaw" d="M7 56L27 54L29 61Q17 64 7 56Z" fill={ART.gold}/><circle cx="16" cy="58.5" r="2.2" fill={ART.coralShade} stroke="none"/>
      <path d="M28 43Q14 43 3 49Q-1 53 2 60Q6 55 12 56L29 56Z" fill={ART.gold}/><Detail><path d="M23 47L17 48"/></Detail>
      <Eye x={41} y={45} r={4.4}/><Detail stroke={ART.coral} strokeWidth="1.5"><circle cx="41" cy="45" r="6"/></Detail>
    </g>
  </>;
}

function Hoofed({moose=false}) {
  const coat=moose?ART.brownShade:ART.wood, ear=moose?ART.brown:ART.cream;
  return <>
    <path d="M68 90L70 126H83L84 88M111 88L117 126H130L129 84" fill={ART.brownShade}/>
    <path d="M43 61Q66 42 122 55Q145 69 130 98Q88 113 52 93Z" fill={coat}/>
    <path data-part="tail" d="M130 64Q150 53 149 74L135 84Z" fill={coat}/>
    <path d="M119 95L126 126H109L102 95" fill={coat}/><path d="M108 118H124L126 126H109Z" fill={dark}/>
    <Part name="legF"><path d="M74 88Q74 98 69 106L68 126H52L52 108Q48 98 50 86" fill={coat}/><path d="M52 118H68.3V126H52Z" fill={dark}/></Part>
    <g data-part="head"><g transform={moose?undefined:'translate(-5 -17)'}>
      {moose?<path d="M52 56Q37 53 25 36L22 63L30 86Q50 101 66 78Z" fill={coat}/>:<>
        <path d="M34 60L61 52Q70 68 98 74L92 104Q70 112 56 106Q47 96 44 82Z" fill={coat} stroke="none"/>
        <path d="M40 82Q46 86 49 97Q54 107 66 108Q58 98 55 84Z" fill={ART.cream} stroke="none"/><path d="M60 56Q68 68 86 73M39 82Q46 88 49 98Q52 106 58 109"/>
      </>}
      {moose?
        [undefined,'translate(92 0) scale(-1 1)'].map(side=><path key={side??'far'} transform={side} d="M35 56L32 43Q13 41 4 27L0 11L9 19L12 5L20 16L27 3L31 18Q40 27 42 41L44 56Z" fill={ART.wood}/>):
        [[ART.ink,8.5],[ART.woodShade,4.5]].map(([stroke,width])=><path key={width} stroke={stroke} strokeWidth={width} d="M42 57L29 24L27 7M29 24L15 15M29 18L40 7M49 57L59 25L58 7M59 25L73 16M59 17L69 5"/>)}
      <path data-part="ears" d="M43 43L24 38L22 50L39 61M53 43L70 38L71 49L57 58" fill={ear}/>
      <path d={moose?'M25 52Q47 42 64 57L60 85Q44 102 18 94Q7 83 12 66Z':'M25 52Q43 44 62 56L60 78Q50 92 20 87Q8 78 12 67Z'} fill={coat}/>
      <path d={moose?'M12 69Q36 64 40 86Q32 100 18 94Q8 88 12 69Z':'M12 69Q33 64 38 78Q32 90 20 87Q8 81 12 69Z'} fill={ART.cream} stroke="none"/>
      <Eye x={38} y={62}/><Nose x={13} y={77}/><Detail><path d="M16 85q8 4 15-1"/></Detail><Mouth x={22} y={85} w={8} h={11}/>
    </g></g>
  </>;
}

function MuskOx() {
  return <>
    <path data-part="legF" d="M50 102V126H33V100" fill={ART.brownShade}/><path d="M121 103L125 126H140L137 99" fill={ART.brownShade}/>
    <Part name="coat"><path d="M27 67Q39 42 81 41Q139 39 147 82L144 116L132 110L121 119L108 111L94 120L81 112L66 121L57 114L46 121L27 113Z" fill={ART.brownShade}/>
    <path d="M63 65Q94 54 127 68L136 104L125 99L113 110L100 103L86 110L74 103Z" fill={ART.brown} stroke="none"/></Part>
    <g data-part="head">
      <path d="M30 53Q54 42 74 65L66 107L55 103L45 114L33 107L19 113L16 87Z" fill={ART.brown}/>
      <path d="M39 56Q15 42 9 63Q2 79 19 85Q15 72 24 66L46 68L65 66Q74 72 70 85Q88 79 79 63Q70 42 48 55Z" fill={ART.cream}/>
      <ellipse cx="44" cy="88" rx="22" ry="18" fill={ART.brownShade}/>
      <Eye x={32} y={75}/><Eye x={57} y={75}/><Nose x={44} y={91} r={7}/><Detail stroke={ART.cream}><path d="M35 99q9 5 18 0"/></Detail><Mouth x={44} y={97} w={11} h={11}/>
    </g>
  </>;
}

function Snowman() {
  return <>
    <path data-part="armL" d="M54 82L25 62L14 45M28 65L9 67" stroke={ART.woodShade} strokeWidth="5"/><path data-part="armR" d="M106 81L136 54L148 57M136 54L139 38" stroke={ART.woodShade} strokeWidth="5"/>
    <ellipse cx="80" cy="99" rx="36" ry="27" fill={snow}/>
    <ellipse cx="80" cy="65" rx="27" ry="25" fill={snow}/>
    {[97,110].map(y=><circle key={y} cx="80" cy={y} r="3.7" fill={dark} stroke="none"/>)}
    <Part name="head">
      <ellipse cx="80" cy="31" rx="23" ry="23" fill={snow}/>
      <Eye x={71} y={32} r={3.4}/><Eye x={87} y={32} r={3.4}/>
      <Detail><path d="M69 41q5 7 13 6"/></Detail><Mouth x={77} y={42} w={6} h={8}/>
      <path d="M79 36L107 42L79 44Z" fill={ART.gold}/>
      <Part name="hat"><path d="M59 18V8H101V18" fill={ART.blueShade}/><path d="M59 13H101V19H59Z" fill={ART.coral} strokeWidth="1.5"/><path d="M48 19H111V25H48Z" fill={ART.blueShade}/></Part>
    </Part>
    <Part name="scarf"><path d="M68 56L84 57L95 87L82 88Z" fill={ART.coralShade}/><path d="M58 46Q80 52 103 46L104 55Q80 62 56 55Z" fill={ART.coral}/></Part>
  </>;
}

const ICICLES=['M21 30L48 30L38 76Q34 86 31 76Z','M43 30L69 30L60 90Q56 102 52 90Z','M65 30L95 30L84 117Q80 129 76 117Z','M91 30L117 30L108 93Q104 105 100 93Z','M113 30L139 30L130 66Q126 76 122 66Z'];
function Icicles() {
  return <>
    {ICICLES.map((shape,index)=><Part key={index} name={`ice${index}`}><path d={shape} fill={index%2?ART.blue:ice}/><Detail stroke={snow}><path d={`M${28+index*23} 38l3 ${[22,34,58,36,14][index]}`}/></Detail></Part>)}
    <path d="M19 16Q80 8 141 16L140 32Q129 41 120 33Q110 43 99 34Q90 44 79 34Q68 44 57 34Q46 43 37 33Q27 40 19 32Z" fill={snow}/>
    <path data-part="shine" opacity="0" d="M80 13l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill={ART.cream} stroke={ART.blueShade} strokeWidth="1.5"/>
  </>;
}

function Snowballs() {
  const Ball=({name,x,y,r,mark})=><Part name={name}><circle cx={x} cy={y} r={r} fill={snow}/><path d={mark} fill={shadow} stroke="none"/></Part>;
  return <>
    <Ball name="left" x={47} y={105} r={21} mark="M29 109Q45 121 65 110Q58 124 46 124Q34 123 29 109Z"/>
    <Ball name="right" x={111} y={106} r={20} mark="M94 111Q110 121 129 109Q123 124 111 124Q99 123 94 111Z"/>
    <Ball name="mid" x={80} y={91} r={26} mark="M57 97Q80 111 104 95Q99 115 80 115Q63 114 57 97Z"/>
    <Ball name="top" x={78} y={54} r={22} mark="M58 58Q78 71 98 57Q95 74 78 74Q62 73 58 58Z"/>
    <Part name="roll"><circle cx="78" cy="106" r="20" fill={shadow}/><Detail stroke={ART.blueShade}><path d="M66 101q5-9 14-9m-9 26q9 4 17-5m-6-10q-5 1-6 6"/></Detail></Part>
  </>;
}

function SnowyOwl() {
  return <>
    <path d="M64 112V126H53M96 112V126H107" stroke={ART.goldShade} strokeWidth="5"/>
    <ellipse cx="80" cy="82" rx="43" ry="41" fill={snow}/>
    <g><path data-part="wingL" d="M43 59Q12 70 32 108Q44 118 59 89Z" fill={shadow}/><path data-part="wingR" d="M117 59Q148 70 128 108Q116 118 101 89Z" fill={shadow}/></g>
    <g data-part="head">
      <path d="M38 44Q38 18 80 14Q122 18 122 44Q122 78 80 82Q38 78 38 44Z" fill={snow}/>
      <circle cx="62" cy="46" r="19" fill={shadow} stroke="none"/><circle cx="98" cy="46" r="19" fill={shadow} stroke="none"/>
      <Part name="eyes"><circle cx="62" cy="46" r="13" fill={ART.gold}/><circle cx="98" cy="46" r="13" fill={ART.gold}/>
      <Eye x={62} y={46} r={7}/><Eye x={98} y={46} r={7}/></Part>
      <path data-part="beak" d="M73 63H87L80 75Z" fill={ART.goldShade}/>
    </g>
    <Detail stroke={ART.blueShade}><path d="M62 89l7 5m12-5 7 5m9 4 7 5m-25 6 7 5m-25-6 7 5"/></Detail>
  </>;
}

function Lantern() {
  return <>
    <Part name="glow" opacity="0" stroke="none"><circle cx="80" cy="80" r="70" fill={ART.gold} opacity=".22"/><circle cx="80" cy="80" r="52" fill={ART.cream} opacity=".38"/></Part>
    <path d="M56 44V27Q80 1 104 27V44" stroke={ART.woodShade} strokeWidth="5"/>
    <path d="M44 48L56 26H104L116 48Z" fill={ART.woodShade}/>
    <path d="M46 48H114L105 113H55Z" fill={ART.gold}/>
    <path d="M56 53H104L97 104H63Z" fill={ART.cream} stroke="none"/>
    <Part name="flame"><path d="M74 101Q65 87 80 70Q96 91 85 101Z" fill={ART.coral} stroke="none"/><path d="M77 101Q73 93 80 85Q87 94 83 101Z" fill={ART.gold} stroke="none"/></Part>
    <path d="M46 46H114V53H46ZM49 109H111L120 124H40Z" fill={ART.woodShade}/>
    <path d="M80 53V109M55 54L65 108M105 54L95 108" stroke={ART.woodShade} strokeWidth="3"/>
  </>;
}

function Windsock() {
  return <>
    <path d="M43 16V126M26 126H60" stroke={ART.woodShade} strokeWidth="7"/>
    <Part name="sock">
      <path d="M45 25L63 21L63 62L45 45Z" stroke={ART.ink} strokeWidth="2"/>
      <Part name="mid">
        <Part name="tip"><path d="M100 27Q126 33 150 42L149 56Q124 57 100 58Z" fill={ART.coral}/><path d="M122 34L135 38L135 56L121 56.5Z" fill={snow} stroke="none"/></Part>
        <path d="M81 22.5Q94 25 104 28V57.5L81 60Z" fill={snow}/>
      </Part>
      <path d="M63 21Q75 21 84 23V60L63 62Z" fill={ART.coral}/>
      <ellipse cx="63" cy="42" rx="7" ry="20" fill={ART.coralShade}/>
      <ellipse cx="63" cy="42" rx="4" ry="14" fill={ART.woodShade} stroke="none"/>
    </Part>
  </>;
}

function Cetacean({kind}) {
  const orca=kind==='orca', narwhal=kind==='narwhal';
  const coat=orca?dark:narwhal?ART.blueShade:snow;
  return <>
    <path data-part="tail" d="M112 77Q128 48 151 54Q149 66 137 75Q155 76 155 97Q139 102 124 87Z" fill={coat}/>
    {orca&&<path d="M68 51L78 12Q97 27 103 59Z" fill={coat}/>}
    <path d="M28 52Q52 34 93 46Q124 58 133 77Q119 106 58 104Q15 105 8 84Q0 68 28 52Z" fill={coat}/>
    <path d="M11 79Q39 91 61 79Q82 93 125 84Q104 112 58 104Q17 104 11 79Z" fill={orca?snow:shadow} stroke="none"/>
    {kind==='beluga'&&<Part name="melon"><path d="M9 74Q9 45 33 43Q47 42 60 43L56 70L20 75Z" fill={coat} stroke="none"/><path d="M9 74Q9 45 33 43Q47 42 60 43"/></Part>}
    {orca&&<path d="M29 59Q45 51 53 63Q45 75 29 71Z" fill={snow} stroke="none"/>}
    {narwhal&&<Part name="tusk"><path d="M18 64L2 30L29 60Z" fill={ART.cream}/><Detail stroke={ART.woodShade}><path d="M8 41l5-3m-1 11 7-4m-4 11 9-5"/></Detail></Part>}
    <g data-part="flipper"><path d="M70 87Q93 92 94 112Q93 123 66 104Z" fill={coat}/></g>
    <Eye x={30} y={71} r={4.5}/>
    {orca&&<circle cx="29" cy="70" r="2.5" fill={snow} stroke="none"/>}
    <Detail stroke={orca?snow:dark}><path d="M11 82q10 5 21 1"/></Detail><Mouth x={21} y={83} w={8} h={9}/>
    {narwhal&&<Detail stroke={ice}><path d="M58 59l5 3m17-4 5 3m15 7 5 3"/></Detail>}
  </>;
}

function IceChimes() {
  return <Part name="bar">
    <path d="M80 15V35M44 35H116" stroke={ART.woodShade} strokeWidth="5"/>
    {[{x:43,h:42},{x:67,h:65},{x:93,h:78},{x:117,h:48}].map(({x,h},i)=><Part key={x} name={`tube${i}`}><path d={`M${x} 35v20`} stroke={ART.woodShade} strokeWidth="2"/><path d={`M${x-7} 55h14l-2 ${h-10}l-5 10l-5 -10Z`} fill={i%2?ice:ART.teal}/><Detail stroke={snow}><path d={`M${x-3} 59v${h-18}`}/></Detail></Part>)}
  </Part>;
}

function Iceberg() {
  return <>
    <path d="M10 107L23 83L40 82L61 28L86 52L104 13L127 62L145 83L153 110Q80 122 10 107Z" fill={ice}/>
    <path d="M40 82L61 28L86 52L104 13L105 82L74 99Z" fill={snow} stroke="none"/>
    <path d="M104 13L127 62L145 83L153 110L112 114L105 82Z" fill={ART.blue} stroke="none"/>
    <Detail stroke={ART.blueShade}><path d="M40 82L74 99L80 111M104 13L105 82L112 114"/></Detail>
    <path data-part="crack" opacity="0" d="M96 27l8 8-5 9 9 6-3 9 10 2" stroke={ART.ink} strokeWidth="2.5"/>
    <path data-part="chunk" opacity="0" d="M104 13L122 51L110 47L98 26Z" fill={ice}/>
  </>;
}

function Snowmobile() {
  return <>
    <path d="M25 101H86Q103 106 95 121Q91 126 74 126H24Q8 125 8 115Q8 103 25 101Z" fill={dark}/>
    <Part name="track">{[25,42,59,77].map(x=><circle key={x} cx={x} cy="115" r="6.6" fill={ART.violet}/>)}<Detail stroke={ART.violet}><path d="M22 104h8m9 0h8m9 0h8m9 0h8"/></Detail></Part>
    <path data-part="ski" d="M112 101L120 119M104 124H142Q154 124 154 114" stroke={ART.blueShade} strokeWidth="6"/>
    <Part name="body"><path d="M80 70L107 57L137 75L147 103H23L38 79Z" fill={ART.coral}/>
    <path d="M32 79Q46 63 76 67L87 82H30Z" fill={dark}/>
    <path d="M107 57L99 34L129 43L135 71Z" fill={ice}/>
    <path d="M97 51L89 41H79" stroke={dark} strokeWidth="4"/>
    <g data-part="lamp" opacity="0" stroke="none"><path d="M142 86L182 68V106Z" fill={ART.cream} opacity=".6"/></g><circle cx="139" cy="86" r="7" fill={ART.gold}/>
    <Detail stroke={ART.coralShade}><path d="M111 83l4 13m10-13 4 13"/></Detail></Part>
  </>;
}

function SnowShelter() {
  const door=useId();
  return <>
    <path d="M8 126Q0 74 31 41Q63 7 101 32Q140 51 152 126Z" fill={ice}/>
    <path d="M8 126Q0 74 31 41Q63 7 101 32L91 44Q42 35 28 82Q20 100 27 126Z" fill={snow} stroke="none"/>
    <Detail stroke={ART.blueShade}><path d="M20 64Q77 42 121 63M10 92Q83 69 144 92M47 53l-7 27m51-30 4 31m-42 1-7 29m70-29 8 27M17 112Q80 95 146 112"/></Detail>
    <path d="M52 126V100Q52 74 80 74Q108 74 108 100V126Z" fill={ART.blueShade}/>
    <path d="M57 126V103Q57 84 80 84Q103 84 103 103V126Z" fill={ART.goldShade} stroke="none"/><path data-part="glow" d="M57 126V103Q57 84 80 84Q103 84 103 103V126Z" fill="#ffe3a3" stroke="none" opacity=".65"/>
    <clipPath id={door}><path d="M59 126V103Q59 90 80 90Q101 90 101 103V126Z"/></clipPath>
    <g clipPath={`url(#${door})`}><Part name="friend" opacity="0"><Part name="friendEars"><path d="M66 112L64 93L77 103M83 103L96 93L94 112" fill={snow}/></Part><path d="M62 118Q63 102 80 102Q97 102 98 118Q95 132 80 135Q65 132 62 118Z" fill={snow}/><Eye x={73} y={115} r={3}/><Eye x={87} y={115} r={3}/><Nose x={80} y={121} r={3.5}/></Part></g>
    <path d="M47 126V104Q47 79 80 79Q112 79 112 104V126H99V104Q99 92 80 92Q61 92 61 104V126Z" fill={snow}/>
  </>;
}

export function ArcticObjectArt({type}) {
  const art = {
    polarBear:<PolarBear/>, sled:<Sled/>, arcticHare:<Hare/>, husky:<Canine kind="husky"/>,
    seal:<Pinniped/>, walrus:<Pinniped walrus/>, puffin:<Puffin/>, snowGoose:<SnowGoose/>,
    reindeer:<Hoofed/>, snowman:<Snowman/>, muskOx:<MuskOx/>, moose:<Hoofed moose/>,
    arcticFox:<Canine kind="arcticFox"/>, icicles:<Icicles/>, arcticWolf:<Canine kind="arcticWolf"/>, snowballs:<Snowballs/>,
    snowyOwl:<SnowyOwl/>, lantern:<Lantern/>, raven:<Raven/>, windsock:<Windsock/>,
    narwhal:<Cetacean kind="narwhal"/>, iceChimes:<IceChimes/>, beluga:<Cetacean kind="beluga"/>, iceberg:<Iceberg/>,
    orca:<Cetacean kind="orca"/>, snowmobile:<Snowmobile/>, seagull:<Seagull/>, snowShelter:<SnowShelter/>,
  }[type];
  return art?<g className="arctic-object-art">{art}</g>:null;
}
