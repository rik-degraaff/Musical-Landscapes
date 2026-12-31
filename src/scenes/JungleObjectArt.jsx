import React from 'react';
import { ART, ART_STROKE } from '../data/artStyle';
import { Eye, Mouth, Part } from './ArtParts';

const Detail = ({ children, ...props }) => <g strokeWidth={ART_STROKE.detail} {...props}>{children}</g>;

function Elephant() {
  return <>
    <path d="M72 98v27H57l-3-31m58 2 5 29h15l-2-36" fill={ART.violetShade} />
    <Part name="tail"><path d="M131 69q15 7 13 28" stroke={ART.violetShade} strokeWidth="4" />
    <path d="M142 94q8 7 0 15q-5-7 0-15Z" fill={ART.violetShade} /></Part>
    <path d="M50 70Q58 37 96 39Q139 41 139 81Q138 112 102 111H62Q47 103 50 70Z" fill={ART.violet} />
    <Part name="legF"><path d="M72 103v23H53l-3-26" fill={ART.violet} /><Detail stroke={ART.violetShade}><path d="M57 119v6m7-6v6" /></Detail></Part>
    <path d="M116 102v24H97l-3-23" fill={ART.violet} /><Detail stroke={ART.violetShade}><path d="M101 119v6m7-6v6" /></Detail>
    <g data-part="head">
      <Mouth x={49} y={80} w={9} h={12} />
      <path d="M43 79q1 14 10 15q4-4-1-13" fill={ART.cream} />
      <path d="M46 43Q22 40 22 64L22 76Q32 86 45 81Q72 85 77 62Q79 43 46 43Z" fill={ART.violet} />
      <Part name="trunk"><path d="M21 76L22 86Q24 98 13 92L10 83Q2 81 4 98Q7 111 23 111Q44 111 44 94L45 76A12 12 0 0 0 21 76Z" fill={ART.violet} /><Detail stroke={ART.violetShade}><path d="M27 92l9 1m-10 6l9 1" /></Detail></Part>
      {/* Covers the round trunk root, so it stays joined to the face at any angle. */}
      <circle cx="34" cy="75" r="10.6" fill={ART.violet} stroke="none" />
      <Part name="ear"><path d="M63 44Q90 29 95 53Q103 79 81 94Q67 101 59 82Q46 68 51 55Z" fill={ART.violetShade} />
      <path d="M65 48Q83 40 87 56Q93 77 77 87Q65 87 61 70Q56 57 65 48Z" fill={ART.pink} stroke="none" /></Part>
      <Eye x={36} y={64} r={5} />
    </g>
  </>;
}

function Hippo() {
  return <>
    <path d="M75 97l-3 28H57l-3-28m59 0l7 28h14l-3-30" fill={ART.violetShade} />
    <path d="M64 56Q79 35 113 44Q143 51 146 81Q149 109 115 114H63Q42 106 46 83Z" fill={ART.violet} />
    <path data-part="tail" d="M142 69q11 4 9 15" strokeWidth="4" stroke={ART.violetShade} />
    <path d="M79 106l-1 20H59l-4-23m69 0l4 23h-18l-6-20" fill={ART.violet} />
    <g data-part="head">
      <Part name="ears">
      <circle cx="35" cy="44" r="12" fill={ART.violet} />
      <circle cx="67" cy="43" r="12" fill={ART.violet} />
      <circle cx="35" cy="44" r="5" fill={ART.pink} stroke="none" />
      <circle cx="67" cy="43" r="5" fill={ART.pink} stroke="none" /></Part>
      <path d="M26 54Q40 41 61 48Q84 55 83 81Q83 111 47 114Q14 117 7 96Q0 78 15 70Z" fill={ART.violet} />
      <path d="M10 78Q20 68 39 75Q55 67 69 81Q81 97 65 109Q37 120 15 106Q4 96 10 78Z" fill={ART.pink} />
      <Eye x={35} y={60} /><Eye x={61} y={62} />
      <ellipse cx="22" cy="83" rx="4" ry="3" fill={ART.ink} stroke="none" />
      <ellipse cx="42" cy="81" rx="4" ry="3" fill={ART.ink} stroke="none" />
      <path d="M17 98q22 12 43-1" fill="none" strokeWidth={ART_STROKE.detail} /><Mouth x={39} y={95} w={26} h={23} />
      <path d="M24 102v7h7v-5m13 0v5h7v-7" fill={ART.cream} strokeWidth={ART_STROKE.detail} />
    </g>
  </>;
}

// The two cats share a side-facing, grounded silhouette with distinct markings.
function BigCat({ leopard = false }) {
  return <>
    <g data-part="tail">
      <path d="M125 76Q148 69 148 49Q149 39 141 39" stroke={ART.goldShade} strokeWidth="11" />
      {leopard ? <g fill={ART.brownShade} stroke="none"><circle cx="144" cy="61" r="3" /><circle cx="148" cy="48" r="3" /></g> :
        <path d="M143 64l7-2m-6-18 6 1" stroke={ART.ink} strokeWidth="6" />}
    </g>
    <path d="M65 95l-5 31H44l-1-32m63 0l6 32h17l-2-36" fill={ART.goldShade} />
    <path data-part="body" d="M49 67Q81 48 116 58Q139 62 141 84Q141 108 108 111L58 106Q43 94 49 67Z" fill={ART.gold} />
    <path d="M63 93Q100 100 130 91Q126 107 105 108L59 104Z" fill={ART.cream} stroke="none" />
    <Part name="legF"><path d="M71 99l-4 27H48l-1-27" fill={ART.gold} />{leopard?<circle cx="61" cy="114" r="4" fill={ART.brownShade} stroke="none" />:<path d="M50 111l18 3-1 5-17-1Z" fill={ART.ink} stroke="none" />}</Part><path d="M116 101l3 25h-19l-6-24" fill={ART.gold} />
    {leopard ? <g fill={ART.brownShade} stroke="none">
      {[[73,70,5],[94,66,6],[118,72,5],[85,86,5],[110,87,5],[60,90,3],[132,86,4],[110,114,4]].map(([x,y,r])=>
        <circle key={x+':'+y} cx={x} cy={y} r={r} />)}
    </g> : <g fill={ART.ink} stroke="none">
      <path d="M66 61l8-2 6 23-10-5Zm23-6 10 1-2 26-7-13Zm20 2 9 2-3 22-7-12Zm19 7 6 5-11 15-1-8ZM98 114l19-2 1 6-18 2Z" />
    </g>}
    <g data-part="head">
      <Part name="ears"><circle cx="23" cy="48" r="14" fill={ART.gold} />
      <circle cx="68" cy="46" r="14" fill={ART.gold} />
      <circle cx="23" cy="48" r="7" fill={ART.brownShade} stroke="none" />
      <circle cx="68" cy="46" r="7" fill={ART.brownShade} stroke="none" /></Part>
      <path d="M17 61Q24 39 46 40Q71 40 77 62Q87 86 71 101Q46 116 19 100Q4 86 17 61Z" fill={ART.gold} />
      <path d="M16 78Q26 77 45 88Q62 75 77 80Q83 100 58 105Q34 111 18 100Q9 93 16 78Z" fill={ART.cream} stroke="none" />
      {leopard ? <g fill={ART.brownShade} stroke="none"><circle cx="33" cy="52" r="4" /><circle cx="50" cy="51" r="4" /><circle cx="62" cy="57" r="3.5" /><circle cx="22" cy="73" r="4" /><circle cx="69" cy="75" r="4" /></g> :
        <path d="M33 43l7 15 6-17 6 17 7-14M13 64l15 10-14 1m62-12L62 73l15 1M13 84l13 6-10 6m64-13-13 6 9 7" stroke={ART.ink} strokeWidth="4.5" />}
      <Eye x={32} y={69} /><Eye x={60} y={69} />
      <path d="M38 84Q45 80 53 84L46 90Z" fill={ART.brownShade} stroke="none" />
      <Detail><path d="M46 90v5m-13-3q6 7 13 3q7 5 13-3" /></Detail><Mouth x={46} y={92} w={13} h={14} />
      <Detail stroke={ART.softInk}><path d="M27 87l-9-3m9 7l-10 0m45-4l9-3m-9 7h10" /></Detail>
    </g>
  </>;
}

function Gorilla({ orangutan = false }) {
  const coat = orangutan ? ART.coral : ART.violetShade;
  const shade = orangutan ? ART.coralShade : ART.ink;
  const face = orangutan ? ART.wood : ART.brown;
  return <>
    <path d="M52 71Q43 47 62 36Q81 25 101 37Q119 46 113 76L119 107Q106 126 80 124Q50 126 39 109Z" fill={coat} />
    <ellipse data-part="chest" cx="80" cy="85" rx="25" ry="30" fill={orangutan ? ART.coralShade : ART.violet} stroke="none" />
    <path d="M59 103Q38 98 31 116Q29 125 41 126H68L72 111m29-8q21-5 28 13q2 10-10 10H92l-4-15" fill={shade} />
    <g data-part="armL">
      <path d="M48 59Q27 53 18 85Q12 103 17 119Q20 126 38 126Q48 126 46 116L40 107Q40 92 56 77Z" fill={coat} />
      <path d="M20 115q12-6 23 2l2 8H18Z" fill={face} />
    </g>
    <Part name="armR"><path d="M107 59Q130 51 140 87Q147 109 140 121Q131 127 113 125Q106 122 111 113L119 105Q115 92 103 79Z" fill={coat} />
    <path d="M113 116q13-8 26-1l1 10h-27Z" fill={face} /></Part>
    <g data-part="head">
      {orangutan && <path data-part="hair" d="M60 29L64 12L75 23L86 10L92 22L103 16L103 31" fill={coat} />}
      <circle cx="43" cy="52" r="10" fill={coat}/><circle cx="117" cy="52" r="10" fill={coat}/>
      <path d="M47 54Q47 28 79 27Q112 27 113 54Q121 84 80 90Q40 85 47 54Z" fill={coat} />
      {orangutan && <path d="M49 53Q29 60 43 84Q55 95 68 85M111 53Q131 61 117 84Q105 95 92 85" fill={ART.coralShade} />}
      <path d="M53 55Q55 43 68 44Q79 44 80 53Q85 41 98 44Q109 48 108 60Q117 77 97 83Q80 90 63 82Q45 76 53 55Z" fill={face} stroke="none" />
      <Eye x={66} y={55} /><Eye x={94} y={55} />
      <ellipse cx="75" cy="67" rx="2.8" ry="2" fill={ART.ink} stroke="none" /><ellipse cx="85" cy="67" rx="2.8" ry="2" fill={ART.ink} stroke="none" />
      <Detail><path d="M67 74q13 10 26 0" /></Detail><Mouth x={80} y={73} w={11} h={13} />
      {orangutan && <path data-part="tongue" opacity="0" d="M71 75h18v11q-1 9-9 9t-9-9Z" fill={ART.pink} />}
    </g>
  </>;
}

function Dragonfly() {
  return <>
    <Part name="wingL" fill={ART.cream}><path d="M74 62Q37 15 10 24Q3 36 33 52L72 73Z" /><path d="M76 75Q35 57 10 72Q6 90 39 89L76 82Z" /><Detail stroke={ART.teal}><path d="M19 31l49 32M20 76l47 2" /></Detail></Part>
    <Part name="wingR" fill={ART.cream}><path d="M86 62Q123 15 150 24Q157 36 127 52L88 73Z" /><path d="M84 75Q125 57 150 72Q154 90 121 89L84 82Z" /><Detail stroke={ART.teal}><path d="M141 31L92 63m48 13-47 2" /></Detail></Part>
    <Part name="tail"><path d="M72 72Q65 97 76 128Q80 135 84 128Q95 97 88 72Z" fill={ART.teal} />
    <Detail stroke={ART.tealShade}><path d="M71 91h18m-17 10h16m-14 10h12" /></Detail></Part>
    <ellipse cx="80" cy="69" rx="15" ry="23" fill={ART.tealShade} />
    <Part name="head"><circle cx="80" cy="43" r="17" fill={ART.leaf} />
    <circle cx="69" cy="40" r="10" fill={ART.leaf}/><circle cx="91" cy="40" r="10" fill={ART.leaf}/>
    <Eye x={69} y={40} r={5.5}/><Eye x={91} y={40} r={5.5}/>
    <Detail><path d="M74 53q6 5 12 0" /></Detail></Part>
  </>;
}

function JungleOwl() {
  return <>
    <path d="M58 109v17m8-12v12m27-17v17m8-12v12" stroke={ART.goldShade} strokeWidth="4" />
    <path d="M43 57Q38 75 46 104Q62 121 80 121Q98 121 114 104Q122 75 117 57Z" fill={ART.woodShade} /><path data-part="wingL" d="M46 57Q25 71 31 104Q37 117 55 113Q48 88 58 66Z" fill={ART.woodShade} /><path data-part="wingR" d="M114 57Q135 71 129 104Q123 117 105 113Q112 88 102 66Z" fill={ART.woodShade} />
    <ellipse cx="80" cy="90" rx="31" ry="30" fill={ART.wood} />
    <Detail stroke={ART.brownShade}><path d="M63 94q5 7 11 0m8 0q5 7 11 0m-22 11q7 7 14 0" /></Detail>
    <g data-part="head">
      <path d="M39 40L36 14L59 27Q80 14 101 27L124 14L121 40Q135 69 109 84Q80 102 51 84Q25 69 39 40Z" fill={ART.wood} />
      <circle cx="60" cy="54" r="22" fill={ART.cream} stroke="none" />
      <circle cx="100" cy="54" r="22" fill={ART.cream} stroke="none" />
      <Part name="eyes"><circle cx="60" cy="54" r="13" fill={ART.gold} /><circle cx="100" cy="54" r="13" fill={ART.gold} />
      <Eye x={61} y={54} r={7} /><Eye x={99} y={54} r={7} /></Part>
      <path data-part="beak" d="M71 68Q80 62 89 68L80 81Z" fill={ART.goldShade} />
    </g>
  </>;
}

function FruitBat() {
  return <>
    <path d="M74 25l-3-9m12 9 3-9" stroke={ART.brownShade} strokeWidth="5" />
    <Part name="wingL" fill={ART.violetShade}><path d="M72 36Q31 20 7 53Q32 49 37 76Q55 63 66 91L79 63Z" /><Detail stroke={ART.violet}><path d="M69 45L25 48m42 0L45 67" /></Detail></Part>
    <Part name="wingR" fill={ART.violetShade}><path d="M88 36Q129 20 153 53Q128 49 123 76Q105 63 94 91L81 63Z" /><Detail stroke={ART.violet}><path d="M91 45l44 3m-42 0 22 19" /></Detail></Part>
    <ellipse cx="80" cy="52" rx="20" ry="31" fill={ART.brownShade} />
    <Part name="head"><path d="M60 73L56 108L74 93m26-20 4 35-18-15" fill={ART.brown} />
    <path d="M60 84Q62 66 80 66Q98 66 100 84Q100 105 80 113Q60 105 60 84Z" fill={ART.wood} />
    <Eye x={70} y={89} r={5}/><Eye x={90} y={89} r={5}/>
    <Mouth x={80} y={104} w={6} h={7} /><path d="M73 99q7-4 14 0l-7 6Z" fill={ART.brownShade} stroke="none" /></Part>
  </>;
}

function Chameleon() {
  return <>
    <path data-part="tail" d="M104 91Q141 105 147 78Q149 56 134 57Q123 58 128 71" stroke={ART.leafShade} strokeWidth="12" />
    <path d="M64 85L46 66L31 72m62 8 21-19 16 7" stroke={ART.leafShade} strokeWidth="8" />
    <path d="M63 72Q90 68 113 86Q128 104 105 114Q78 121 55 104Z" fill={ART.gold} />
    <path d="M64 74Q92 70 112 86Q113 99 93 104Q76 104 59 96Z" fill={ART.leaf} stroke="none" />
    {[["tint",ART.teal],["tintB",ART.coral]].map(([name,colour])=><path key={name} data-part={name} opacity="0" d="M64 74Q92 70 112 86Q113 99 93 104Q76 104 59 96Z" fill={colour} stroke="none" />)}
    <path d="M70 103L51 120m45-15 17 13" stroke={ART.leaf} strokeWidth="9" />
    <g stroke={ART.leafShade} strokeWidth="4"><path d="M30 72l-10-7m10 7-11 1m11-1-6 9m26 39-10 4m10-4-3 10m3-10 7 7m57-9 10-6m-10 6 11 2m-11-2 5 9m11-59 7-6m-7 6 9 3" /></g>
    <g fill={ART.gold} stroke="none"><circle cx="80" cy="84" r="4"/><circle cx="96" cy="96" r="3.5"/><circle cx="73" cy="99" r="3"/></g>
    <g data-part="head">
      <path d="M15 64Q23 43 47 47Q74 47 79 68Q87 91 62 101Q38 108 15 92Q3 80 15 64Z" fill={ART.leaf} />
      {[["tint",ART.teal],["tintB",ART.coral]].map(([name,colour])=><path key={name} data-part={name} opacity="0" d="M15 64Q23 43 47 47Q74 47 79 68Q87 91 62 101Q38 108 15 92Q3 80 15 64Z" fill={colour} />)}
      <path d="M11 79Q32 76 47 88Q64 78 79 80Q82 94 62 100Q38 108 15 92Q8 86 11 79Z" fill={ART.cream} stroke="none" />
      <circle cx="32" cy="62" r="13" fill={ART.gold} /><circle cx="60" cy="61" r="12" fill={ART.gold} />
      <Part name="eyeL"><Eye x={31} y={62} r={7}/></Part><Part name="eyeR"><Eye x={60} y={61} r={6}/></Part>
      <Detail><path d="M19 82q20 15 41 4" /></Detail><Mouth x={22} y={83} w={8} h={8} /><g data-part="tongue" opacity="0"><path d="M18 86H-34" stroke={ART.ink} strokeWidth="8" /><path d="M18 86H-34" stroke={ART.pink} strokeWidth="4.5" /><circle cx="-38" cy="86" r="7" fill={ART.pink} strokeWidth="2" /></g>
      <circle cx="20" cy="74" r="2" fill={ART.ink} stroke="none" />
    </g>
  </>;
}

function Snake() {
  const Spots = ({ y, xs }) => <g fill={ART.leafShade} stroke="none">{xs.map(x => <path key={x} d={`M${x - 9} ${y}Q${x} ${y - 7} ${x + 9} ${y}Q${x} ${y + 8} ${x - 9} ${y}Z`} />)}</g>;
  return <>
    <Part name="neck">
      <path d="M52 92Q36 66 52 47Q62 35 80 36L88 55Q72 53 69 63Q67 73 84 84Q94 92 84 95Q66 98 52 92Z" fill={ART.leaf} />
      <path d="M80 52Q66 52 65 63Q64 76 80 87Q84 91 80 93Q90 93 87 88Q70 75 71 64Q73 55 85 56Z" fill={ART.cream} stroke="none" />
      <g fill={ART.leafShade} stroke="none"><path d="M47 60Q55 54 58 62Q55 70 46 70ZM48 77Q58 73 62 82Q60 89 53 87ZM60 43Q69 42 67 50Q60 53 54 49Z" /></g>
      <g data-part="head">
        <path data-part="tongue" d="M126 45H140M139 45L147 40M139 45L147 50" stroke={ART.coralShade} strokeWidth="3" />
        <path d="M66 42Q64 21 88 17Q106 14 120 27Q134 36 130 45Q124 56 100 58Q70 60 66 42Z" fill={ART.leaf} />
        <path d="M72 50Q96 50 130 43Q128 54 102 57Q80 58 72 50Z" fill={ART.cream} stroke="none" />
        <path d="M71 24Q82 18 94 20Q90 30 77 32Z" fill={ART.leafShade} stroke="none" />
        <Detail><path d="M129 43Q104 51 84 47Q80 45 80 42" /></Detail>
        <Eye x={99} y={32} r={6} /><circle cx="121" cy="35" r="1.8" fill={ART.ink} stroke="none" />
      </g>
    </Part>
    <Part name="coil">
      <path data-part="tailTip" d="M128 104Q149 104 150 88Q151 80 155 78Q160 94 151 111Q143 124 126 124Z" fill={ART.leaf} />
      <path d="M34 100H126Q143 101 143 114Q143 127 126 127H34Q17 127 17 114Q17 101 34 100Z" fill={ART.leaf} />
      <path d="M22 119Q28 124 38 124H124Q134 124 139 118Q132 119 124 119H38Q28 119 22 119Z" fill={ART.cream} stroke="none" />
      <Spots y={109} xs={[38, 64, 96, 122]} />
      <path d="M47 81H113Q128 82 128 93Q128 105 113 105H47Q32 105 32 93Q32 82 47 81Z" fill={ART.leaf} />
      <path d="M37 98Q42 102 50 102H111Q119 102 124 97Q118 98 111 98H50Q42 98 37 98Z" fill={ART.cream} stroke="none" />
      <Spots y={89} xs={[52, 81, 109]} />
    </Part>
  </>;
}

function Cockatoo() {
  return <>
    <path data-part="tail" d="M74 83Q61 102 55 133Q75 136 91 104L101 85Z" fill={ART.cream} />
    <path d="M71 101v11h-7m26-11v11h-7" stroke={ART.goldShade} strokeWidth="4" />
    <path d="M58 51Q45 75 60 94Q74 115 100 98Q117 83 110 52Z" fill={ART.cream} />
    <path data-part="wing" d="M68 60Q94 52 100 75Q97 99 72 103Q60 85 68 60Z" fill={ART.paper} />
    <Detail stroke={ART.goldShade}><path d="M77 89q-4 7-5 13m14-20q-3 10-7 15" /></Detail>
    <g data-part="head">
      <path data-part="crest" d="M79 36Q60 4 74 9Q86 15 89 31Q90 3 100 9Q106 18 99 32Q117 14 123 24Q120 37 104 43Z" fill={ART.gold} />
      <path d="M75 40Q82 22 104 30Q124 36 122 56Q119 76 95 76Q71 72 75 40Z" fill={ART.paper} />
      <path data-part="jaw" d="M115 53Q126 53 125 61Q121 67 113 62Z" fill={ART.violetShade} /><path d="M118 43q18-1 18 13q0 8-9 12q2-10-11-14Z" fill={ART.violetShade} />
      <Eye x={106} y={45} r={5} />
      <ellipse cx="107" cy="57" rx="6" ry="4" fill={ART.gold} stroke="none" />
    </g>
  </>;
}

function Peacock() {
  return <>
    <g data-part="fan">
      <path d="M80 108Q2 92 6 48Q9 11 42 25Q49 1 68 19Q79-1 93 19Q116 2 123 25Q151 14 155 48Q158 91 80 108Z" fill={ART.leaf} />
      {[[28,48,-45],[49,35,-25],[80,29,0],[111,35,25],[132,48,45]].map(([x,y,rotation])=>
        <g key={x} transform={`translate(${x} ${y}) rotate(${rotation})`}>
          <ellipse rx="12" ry="17" fill={ART.tealShade} stroke="none" />
          <ellipse rx="8" ry="11" fill={ART.gold} stroke="none"/>
          <ellipse rx="4.5" ry="7" fill={ART.blueShade} stroke="none"/>
        </g>)}
      <Detail stroke={ART.leafShade}><path d="M35 68l29 25M57 56l15 34m31-34L88 90m37-22L96 93" /></Detail>
    </g>
    <path d="M68 112v14h-8m32-14v14h8" stroke={ART.goldShade} strokeWidth="4"/>
    <path data-part="body" d="M64 83Q47 96 60 111Q80 123 100 111Q113 96 97 83Z" fill={ART.blueShade} />
    <g data-part="head">
      <path d="M69 93Q59 78 65 60Q51 41 64 32Q77 24 90 35Q103 47 92 62Q87 76 96 94Q80 107 69 93Z" fill={ART.tealShade} />
      <Part name="crest"><path d="M68 30l-6-14m15 11V11m7 17 8-12" stroke={ART.tealShade} strokeWidth="3"/>
      <circle cx="62" cy="16" r="4" fill={ART.teal}/><circle cx="77" cy="11" r="4" fill={ART.teal}/><circle cx="92" cy="16" r="4" fill={ART.teal}/></Part>
      <path data-part="jaw" d="M64 48L50 49L65 54Z" fill={ART.goldShade}/><path d="M64 43L48 48L65 50Z" fill={ART.gold}/>
      <path d="M68 37q11-2 14 8q-7 7-14 4Z" fill={ART.cream} stroke="none"/>
      <Eye x={73} y={43} r={4.5}/>
    </g>
  </>;
}

function Waterwheel() {
  return <>
    <path data-part="frame" d="M45 124L71 42H89L115 124Z" fill={ART.woodShade} />
    <path d="M61 127H31m98 0h-30" stroke={ART.woodShade} strokeWidth="8"/>
    <g data-part="wheel">
      {[0,45,90,135,180,225,270,315].map(angle=><g key={angle} transform={`rotate(${angle} 80 69)`}>
        <path d="M76 69V15H84V69Z" fill={ART.wood} />
        <rect x="61" y="10" width="38" height="15" rx="3" fill={ART.gold} />
        <Detail stroke={ART.goldShade}><path d="M69 13v9m22-9v9" /></Detail>
      </g>)}
      <circle cx="80" cy="69" r="44" fill="none" stroke={ART.ink} strokeWidth="12"/>
      <circle cx="80" cy="69" r="44" fill="none" stroke={ART.wood} strokeWidth="8"/>
      <circle cx="80" cy="69" r="12" fill={ART.goldShade}/>
      <circle cx="80" cy="69" r="5" fill={ART.cream}/>
    </g>
    <g data-part="splashes" stroke={ART.tealShade} fill={ART.teal} strokeWidth="1.5">
      <path d="M29 111q-12-18-16-6q-1 5 16 6Zm101-4q12-16 17-7q2 7-17 7Z" />
    </g>
  </>;
}

function VineSwing() {
  return <>
    <path d="M80 13q-10 0-10-6q0-5 10-5t10 5q0 6-10 6Z" fill={ART.leafShade}/>
    <g>
      <path d="M76 12Q51 24 49 45L40 111m44-99q25 12 27 33l9 66" stroke={ART.woodShade} strokeWidth="5"/>
      <path data-part="leaves" d="M63 29q-18 5-22 18q13-1 22-18Zm35 1q18 5 22 18q-13-1-22-18ZM47 67q-16-5-17 11q14 2 17-11Zm67 0q16-5 17 11q-14 2-17-11Z" fill={ART.leaf} />
      <Part name="seat"><path d="M36 104Q80 99 124 104L131 119Q80 131 29 119Z" fill={ART.gold} />
      <path d="M29 119Q80 126 131 119v7Q80 137 29 126Z" fill={ART.woodShade} />
      <Detail stroke={ART.woodShade}><path d="M48 109q33-4 64 0" /></Detail></Part>
    </g>
  </>;
}

function BambooChimes() {
  return <>
    <Part name="bar"><path d="M80 16L41 39H119Z" stroke={ART.woodShade} strokeWidth="3"/>
    <path d="M38 37Q80 29 122 37V44Q80 51 38 44Z" fill={ART.woodShade}/>
    <g>
      {[{x:43,y:52,length:50},{x:67,y:55,length:65},{x:93,y:55,length:59},{x:117,y:52,length:45}].map(({x,y,length},index)=><g key={x} data-part={`tube${index}`}>
        <path d={`M${x} 44V${y}`} stroke={ART.woodShade} strokeWidth="2"/>
        <rect x={x-8} y={y} width="16" height={length} rx="4" fill={ART.gold}/>
        <path d={`M${x-5} ${y+9}h10m-10 ${length-20}h10`} stroke={ART.goldShade} strokeWidth="2"/>
        <ellipse cx={x} cy={y+length-3} rx="6" ry="2.5" fill={ART.woodShade} strokeWidth="1.5"/>
      </g>)}
      <Part name="clapper"><path d="M80 43v79" stroke={ART.woodShade} strokeWidth="2"/>
      <ellipse cx="80" cy="86" rx="11" ry="5" fill={ART.woodShade}/>
      <path d="M80 119q-18 3-13 13q16 6 26-1q-4-8-13-12Z" fill={ART.leaf}/></Part>
    </g></Part>
  </>;
}

export const JUNGLE_ADDITIONS = {
  elephant: Elephant, hippo: Hippo, tiger: BigCat, leopard: () => <BigCat leopard />,
  gorilla: Gorilla, orangutan: () => <Gorilla orangutan />, dragonfly: Dragonfly,
  jungleOwl: JungleOwl, fruitBat: FruitBat, chameleon: Chameleon, snake: Snake,
  cockatoo: Cockatoo, peacock: Peacock, waterwheel: Waterwheel, vineSwing: VineSwing,
  bambooChimes: BambooChimes,
};
