import React from 'react';
import { ART, ART_STROKE } from '../data/artStyle';
import {Eye,Mouth,Part} from './ArtParts';
import { JUNGLE_ADDITIONS } from './JungleObjectArt';

function Detail({ children, ...props }) {
  return <g strokeWidth={ART_STROKE.detail} {...props}>{children}</g>;
}

function Macaw() {
  return <>
    <path data-part="tail" d="M66 78Q58 109 47 127Q44 133 35 134L48 97L37 111L49 79Z" fill={ART.blueShade} />
    <path d="M70 88v9h-7m26-10v10h-8" stroke={ART.goldShade} strokeWidth="3" />
    <path d="M57 50Q53 74 46 91Q76 108 100 82Q111 69 107 48Z" fill={ART.coral} />
    <g data-part="wing">
      <path d="M83 58Q95 72 75 91Q61 105 48 100Q51 71 72 58Z" fill={ART.gold} />
      <path d="M52 84Q67 84 85 71Q85 82 75 91Q61 105 48 100Z" fill={ART.blueShade} />
    </g>
    <g data-part="head">
      <path d="M71 50Q66 21 94 14Q117 9 130 29Q137 46 122 57Q111 69 87 63Z" fill={ART.coral} />
      <path d="M102 29Q114 20 126 31L128 46Q113 57 100 48Q92 39 102 29Z" fill={ART.cream} stroke="none" />
      <path data-part="jaw" d="M122 44Q134 45 135 52Q132 61 123 57Z" fill={ART.brownShade} />
      <path d="M124 27Q147 26 145 46Q144 58 134 59Q137 48 123 45Z" fill={ART.cream} />
      <Eye x={111} y={35} r={4.5} />
    </g>
  </>;
}

function Toucan() {
  return <>
    <path data-part="tail" d="M70 84Q53 95 43 127Q60 130 78 103Z" fill={ART.violetShade} />
    <path d="M70 104v10h-7m25-9v9h-7" stroke={ART.goldShade} strokeWidth="3" />
    <path d="M65 53Q51 81 61 99Q77 117 99 98Q118 77 113 54Z" fill={ART.violetShade} />
    <path data-part="wing" d="M65 68Q83 61 90 72Q88 97 64 100Q53 88 65 68Z" fill={ART.blueShade} />
    <g data-part="head">
      <path d="M70 45Q68 19 91 17Q114 12 125 35Q125 55 113 72Q102 87 84 70Z" fill={ART.violetShade} />
      <path d="M102 35Q120 26 124 38Q126 56 111 68Q96 80 83 66Q85 56 102 35Z" fill={ART.cream} stroke="none" />
      <path data-part="jaw" d="M117 43Q138 42 152 50L150 57Q131 53 117 51Z" fill={ART.goldShade} />
      <path d="M116 28Q144 25 152 42Q154 47 152 51Q137 42 117 44Z" fill={ART.gold} />
      <path d="M142 31Q153 36 152 49L142 44Q144 38 142 31Z" fill={ART.brownShade} stroke="none" />
      <Eye x={106} y={37} r={4.7} />
    </g>
  </>;
}

function Morpho() {
  return <>
    {['left','right'].map((side,index)=><g key={side} transform={index ? 'translate(160) scale(-1 1)' : undefined}>
      <Part name="hindWing">
        <path d="M80 68Q60 66 44 70Q18 84 34 104Q50 120 73 99L82 77Z" fill={ART.blueShade} />
        <path d="M77 71Q60 69 47 74Q30 91 43 102Q58 112 75 91Z" fill={ART.blue} stroke="none" />
        <Detail stroke={ART.tealShade}><path d="M75 81Q59 86 48 96" /></Detail>
      </Part>
      <Part name="wing">
        <path d="M80 66Q56 27 23 19Q9 17 12 34Q16 57 38 74Q58 80 80 78Z" fill={ART.blueShade} />
        <path d="M77 69Q55 36 22 28Q22 52 45 70Q60 75 77 74Z" fill={ART.blue} stroke="none" />
        <Detail stroke={ART.tealShade}><path d="M74 72Q50 67 34 48" /></Detail>
        <circle cx="28" cy="36" r="3" fill={ART.cream} stroke="none" />
      </Part>
    </g>)}
    <path data-part="antennae" d="M78 56Q70 43 67 43q-2-3-5-2m20 15q8-13 11-13q2-3 5-2" strokeWidth={ART_STROKE.detail} />
    <path d="M73 61Q80 53 87 61L86 84Q80 100 74 84Z" fill={ART.woodShade} />
    <circle cx="80" cy="59" r="9" fill={ART.wood} /><Eye x={78} y={58} r={3} />
  </>;
}

function RiverTurtle() {
  return <>
    <path data-part="flipB" d="M50 89q-24-2-32 10q13 8 36 3" fill={ART.leafShade} /><path data-part="flipF" d="M93 97q18 15 33 4q-8-9-26-14" fill={ART.leafShade} />
    <path d="M31 93Q31 50 78 47Q117 50 117 94Q103 107 70 105Q44 105 31 93Z" fill={ART.leaf} />
    <path d="M36 91q34 10 72 0l8 5q-14 14-46 10q-22 1-34-10Z" fill={ART.gold} />
    <path d="M56 70l21-12l19 16l-13 17l-22-5Z" fill={ART.leafShade} strokeWidth={ART_STROKE.detail} />
    <Detail stroke={ART.leafShade}><path d="M77 58V49m19 25l16-5M56 70l-16-5m21 21l-7 10m29-5l4 6" /></Detail>
    <g data-part="head">
      <path d="M105 83Q112 76 116 67Q123 52 140 59Q153 66 150 80Q145 95 114 95Z" fill={ART.leaf} />
      <Eye x={137} y={69} />
      <Detail><path d="M135 82q6 3 13-4" /></Detail><Mouth x={141} y={80} w={6} h={7} />
    </g>
  </>;
}

function Crocodile() {
  return <>
    {/* A slightly smaller body leaves room for the long snout. */}
    <g transform="translate(20 14) scale(.88)" strokeWidth={ART_STROKE.outline/.88}>
      <path d="M57 86Q42 99 29 109L42 115L58 105L68 94m26-4q14 7 14 22h17q2-16-17-26" fill={ART.leafShade} />
      <path data-part="tail" d="M99 73Q128 86 142 66Q150 53 146 38Q160 54 151 78Q140 110 102 108Z" fill={ART.leaf} />
      <path data-part="crest" d="M57 59L65 45L76 57L85 43L96 57L107 49L116 66L128 64L132 79" fill={ART.leafShade} />
      <path d="M43 74Q66 51 93 58Q120 63 129 92Q114 112 82 110Q49 113 38 97Z" fill={ART.leaf} />
      <path d="M63 90Q94 102 125 92Q116 110 82 110Q58 111 48 101Z" fill={ART.gold} stroke="none" />
      <path data-part="legF" d="M67 93Q77 103 65 111L48 116H37l8-9" fill={ART.leafShade} /><path d="M108 95q15 5 18 17h-16l-12-9" fill={ART.leafShade} />
      <Detail stroke={ART.leafShade}><path d="M73 69l7-3m9 6l7-2m10 8l6-1M82 82l7-2m12 8l6-2" /></Detail>
    </g>
    <g data-part="head">
      <path data-part="gum" d="M-4 85L66 80L81 90L66 99L-2 92Z" fill={ART.coralShade} strokeWidth={ART_STROKE.detail} />
      <Part name="jaw">
        <path d="M-7 87Q28 96 66 84L83 88Q79 107 44 104Q-5 102 -7 87Z" fill={ART.leaf} />
        <path d="M-5 89Q28 98 64 87L75 94Q66 104 46 103Q0 102 -5 89Z" fill={ART.gold} stroke="none" />
        <path d="M13 94l3-6 4 6m9 0l3-6 4 6m8-2l3-6 4 5" fill={ART.cream} strokeWidth={ART_STROKE.detail} />
      </Part>
      <path d="M82 72Q80 46 66 46Q54 46 49 60Q40 67 27 67L9 62Q-9 59 -9 74L-8 86Q28 95 66 82L83 89Z" fill={ART.leaf} />
      <path d="M1 89l4 7 5-6m10 1l4 7 5-7m10-1l4 7 5-8" fill={ART.cream} strokeWidth={ART_STROKE.detail} />
      <ellipse cx="2" cy="71" rx="3" ry="2.5" fill={ART.ink} stroke="none" />
      <circle cx="65" cy="61" r="10" fill={ART.gold}/>
      <Eye x={65} y={61} r={5.5} />
    </g>
  </>;
}

function Capybara() {
  return <>
    <path d="M45 92l-4 32h15l8-31m40 5l7 26h13l-4-29" fill={ART.brownShade} />
    <path data-part="body" d="M54 61Q71 44 106 51Q140 55 144 80Q148 104 126 110Q98 118 60 106Q43 96 54 61Z" fill={ART.brown} />
    <path d="M48 99l-4 27h16l9-25m49 4l4 21h15l-6-26" fill={ART.brown} />
    <g data-part="head">
      <path data-part="ears" d="M42 58Q35 37 47 37Q59 37 55 57m3 0q6-25 15-16q8 7-1 23" fill={ART.brownShade} />
      <path d="M24 64Q38 48 61 53Q84 62 79 84Q73 104 49 107L24 105Q11 101 11 88L15 73Z" fill={ART.wood} />
      <path d="M15 82Q32 82 34 96Q31 104 25 104Q14 102 12 94Z" fill={ART.brownShade} stroke="none" />
      <Detail><path d="M20 92q9 7 17 3" /></Detail><Mouth x={26} y={92} w={8} h={8} />
      <Eye x={46} y={71} r={4.6} /><g data-part="lids" opacity="0"><circle cx="46" cy="71" r="6" fill={ART.wood} stroke="none" /><path d="M40 71q6 5 12 0" strokeWidth="2" /></g>
      <circle cx="19" cy="84" r="2.5" fill={ART.ink} stroke="none" />
    </g>
  </>;
}

function Sloth() {
  return <>
    <path d="M96 69Q92 58 101 45Q105 37 99 26L111 22Q121 40 111 56L108 76Z" fill={ART.brownShade} />
    <path data-part="body" d="M47 64Q73 48 107 61Q130 74 115 100Q103 122 68 116Q40 112 34 91Z" fill={ART.brown} />
    <path d="M57 79Q80 65 103 80Q113 91 105 104Q94 119 70 110Z" fill={ART.wood} stroke="none" />
    <path d="M44 78Q27 61 40 43Q48 33 47 23L59 21Q68 41 55 51Q51 59 64 72M99 98Q119 97 124 81Q130 67 113 65" fill={ART.brown} />
    <path d="M48 25q-4-7-2-9m9 7q-3-7-1-9m47 12q-4-7-2-10m9 8q-1-9 1-10" stroke={ART.goldShade} strokeWidth="3.5" />
    <g data-part="head">
      <path d="M29 82Q29 58 48 55Q68 50 78 68Q93 96 76 109Q60 121 39 106Q28 97 29 82Z" fill={ART.brown} />
      <path d="M37 81Q32 69 44 65Q54 60 59 67Q68 63 74 75Q87 95 73 103Q50 117 37 96Q32 89 37 81Z" fill={ART.cream} stroke="none" />
      <path d="M40 75q14-9 14 0q-4 7-11 13q-6 1-3-13m20-3q6-9 15 3q5 8-1 9q-11-4-14-12" fill={ART.brownShade} stroke="none" />
      <Eye x={47} y={77} r={3.5} /><Eye x={67} y={76} r={3.5} />
      <path d="M52 85q5-3 10 0l-5 5Z" fill={ART.ink} stroke="none" />
      <Detail><path d="M51 94q7 7 15 0" /></Detail><Mouth x={58} y={92} w={8} h={13} /><g data-part="lids" opacity="0"><circle cx="47" cy="77" r="5" fill={ART.brownShade} stroke="none" /><circle cx="67" cy="76" r="5" fill={ART.brownShade} stroke="none" /><path d="M42 77q5 4 10 0m10-1q5 4 10 0" strokeWidth="2" /></g>
    </g>
  </>;
}

function Monkey() {
  return <>
    <path data-part="tail" d="M105 106Q145 120 147 90Q148 72 134 72Q124 72 125 83" stroke={ART.brownShade} strokeWidth="9" />
    <path d="M77 54Q64 40 70 24L83 22Q80 40 94 50L106 62Z" fill={ART.brown} />
    <path d="M70 25q-7-4-5-11q3-5 8 1q2-9 6-7q4 0 3 7q5-6 8-2q3 6-7 12Z" fill={ART.wood} />
    <path d="M55 83Q66 62 88 65Q117 67 119 95Q121 120 96 127Q67 128 54 105Z" fill={ART.brown} />
    <ellipse cx="86" cy="99" rx="20" ry="22" fill={ART.cream} stroke="none" />
    <path d="M68 102Q50 106 48 119Q46 130 63 128L75 118m31-15q20 2 25 16q2 10-11 9l-17-10" fill={ART.wood} />
    <Part name="arm"><path d="M61 77Q45 87 35 86Q25 83 23 73Q15 71 12 81Q11 95 27 101Q50 104 72 91Z" fill={ART.brown} />
    <circle cx="22" cy="84" r="9" fill={ART.wood} /></Part>
    <g data-part="head">
      <Part name="ears"><circle cx="37" cy="55" r="14" fill={ART.wood} /><circle cx="101" cy="55" r="14" fill={ART.wood} />
      <circle cx="37" cy="55" r="6" fill={ART.pink} stroke="none" /><circle cx="101" cy="55" r="6" fill={ART.pink} stroke="none" /></Part>
      <path d="M37 60Q30 34 57 28L67 20L74 28Q100 28 101 55Q108 81 88 92Q67 105 45 88Q34 78 37 60Z" fill={ART.brown} />
      <path d="M47 48Q56 39 69 51Q81 39 92 48Q101 56 90 68Q105 79 86 88Q68 97 51 88Q36 79 49 68Q39 56 47 48Z" fill={ART.cream} stroke="none" />
      <Eye x={56} y={57} r={5} /><Eye x={83} y={57} r={5} />
      <Detail><path d="M64 68q5-4 10 0m-15 8q10 10 21 0" /></Detail><Mouth x={69} y={74} w={9} h={13} />
    </g>
  </>;
}

function TreeFrog() {
  return <>
    <path d="M52 80Q29 72 24 94Q22 106 39 111L49 104m62-24q23-8 28 14q2 12-15 17l-10-7" fill={ART.tealShade} />
    <path d="M44 83Q42 69 49 62Q56 39 78 42Q101 37 112 60Q129 74 115 99Q100 123 78 119Q49 116 44 83Z" fill={ART.leaf} />
    <path data-part="throat" d="M56 87Q80 100 105 86Q104 111 80 114Q62 112 56 87Z" fill={ART.cream} stroke="none" />
    <path d="M52 95q-4 18-17 29m73-29q4 18 17 29" stroke={ART.leafShade} strokeWidth="6" />
    <path d="M42 119l-13 6m14-6l2 7m72-7l13 6m-14-6l-2 7" stroke={ART.coral} strokeWidth="5" />
    <Part name="eyes"><circle cx="56" cy="57" r="16" fill={ART.leaf} /><circle cx="104" cy="57" r="16" fill={ART.leaf} />
    <circle cx="56" cy="56" r="11" fill={ART.coral} stroke="none" /><circle cx="104" cy="56" r="11" fill={ART.coral} stroke="none" />
    <Eye x={57} y={56} r={6} /><Eye x={103} y={56} r={6} /></Part>
    <Detail><path d="M57 78q22 17 46 0" /></Detail><Mouth x={80} y={83} w={15} h={8} />
  </>;
}

function Firefly() {
  return <>
    <g data-part="glow" opacity="0" stroke="none"><circle cx="103" cy="90" r="46" fill={ART.gold} opacity=".3" /><circle cx="103" cy="90" r="34" fill={ART.cream} opacity=".55" /></g>
    <Part name="wingL" fill={ART.cream}><path d="M78 64Q47 52 31 24Q23 10 39 18Q74 24 84 57Z" /><Detail stroke={ART.teal}><path d="M78 56Q61 46 41 26" /></Detail></Part>
    <Part name="wingR" fill={ART.cream}><path d="M84 58Q85 30 110 17Q127 11 125 29Q121 55 89 67Z" /><Detail stroke={ART.teal}><path d="M91 51q15-24 27-32" /></Detail></Part>
    <path d="M62 60Q63 38 54 32m25 19Q84 28 94 29" strokeWidth={ART_STROKE.detail} />
    <g data-part="lamp">
      <path d="M76 68Q103 59 123 79Q137 94 123 110Q106 128 83 113Q64 99 76 68Z" fill={ART.gold} />
      <path d="M101 75Q122 75 130 94Q125 116 103 117Q111 106 101 75Z" fill={ART.cream} stroke="none" />
    </g>
    <path d="M67 55Q86 48 99 69L102 83Q83 104 68 94Q52 85 67 55Z" fill={ART.leafShade} />
    <circle cx="57" cy="65" r="20" fill={ART.leaf} />
    <Eye x={49} y={63} r={4} /><Eye x={64} y={59} r={4} />
    <Detail><path d="M51 73q7 7 14-2" /></Detail>
    <path d="M77 89l-12 15m26-13l-5 18" strokeWidth={ART_STROKE.detail} />
  </>;
}

function Iguana() {
  return <>
    <path d="M67 97L54 123h15l16-21m15-6l14 22h12l-7-23" fill={ART.leafShade} />
    <path data-part="tail" d="M96 84Q123 98 149 81Q153 101 130 110Q106 119 88 104Z" fill={ART.leaf} />
    <path data-part="crest" d="M54 75l10-11l6 9l10-14l5 12l12-8l3 13l13-1l-4 12" fill={ART.leafShade} />
    <path d="M39 81Q68 65 97 76Q117 85 119 101Q103 118 68 108Q45 103 39 81Z" fill={ART.leaf} />
    <path data-part="legF" d="M65 98q8 10 3 17l-9 11H44q8-9 8-15L49 98" fill={ART.leaf} /><path data-part="legB" d="M101 99q12 4 18 20l9 7h-15l-17-16" fill={ART.leaf} />
    <Detail stroke={ART.leafShade}><path d="M64 85l10-3m9 5l10-3m-14 8l11 1" /></Detail>
    <g data-part="head">
      <path data-part="dewlap" d="M48 87Q47 110 32 115Q21 110 22 96Z" fill={ART.gold} />
      <path d="M16 68Q25 57 42 59Q57 61 60 80Q62 99 43 103Q23 102 12 89Q5 78 16 68Z" fill={ART.leaf} />
      <Eye x={31} y={73} r={5} />
      <Detail><path d="M15 83q8 8 18 5" /></Detail><Mouth x={22} y={85} w={7} h={7} />
      <circle cx="15" cy="77" r="2" fill={ART.ink} stroke="none" />
    </g>
  </>;
}

function Hummingbird() {
  return <>
    <path data-part="tail" d="M66 77Q46 79 26 102L44 104L37 119Q63 107 81 91Z" fill={ART.tealShade} />
    <g data-part="wingF">
      <path d="M68 69Q65 35 90 23Q110 40 88 72Z" fill={ART.blueShade} />
    </g>
    <path d="M54 74Q60 53 86 60Q102 65 108 85Q98 105 74 101Q55 95 54 74Z" fill={ART.teal} />
    <g data-part="wingN">
      <path d="M71 78Q32 73 22 34Q50 28 64 48Q76 60 78 74Z" fill={ART.leafShade} />
      <Detail stroke={ART.teal}><path d="M32 43q14 21 37 29" /></Detail>
    </g>
    <g data-part="head">
      <path d="M75 66Q73 41 100 40Q119 42 119 63Q114 90 94 94Q86 79 75 66Z" fill={ART.leaf} />
      <path d="M96 69Q107 69 117 62Q113 83 96 91Z" fill={ART.coral} stroke="none" />
      <path d="M114 53l36-11l-32 18Z" fill={ART.goldShade} />
      <Eye x={103} y={53} r={4.4} />
    </g>
  </>;
}

const ANIMALS = {
  macaw: Macaw, toucan: Toucan, morpho: Morpho, riverTurtle: RiverTurtle,
  crocodile: Crocodile, capybara: Capybara, sloth: Sloth, monkey: Monkey,
  treeFrog: TreeFrog, firefly: Firefly, iguana: Iguana, hummingbird: Hummingbird,
  ...JUNGLE_ADDITIONS,
};

export function JungleAnimalArt({ type }) {
  const Animal = ANIMALS[type];
  return Animal ? <g className="jungle-animal-art"><Animal /></g> : null;
}
