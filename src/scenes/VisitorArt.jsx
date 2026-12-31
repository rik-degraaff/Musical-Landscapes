import React from 'react';
import { ART, ART_STROKE } from '../data/artStyle';
import { Eye, Mouth, Part } from './ArtParts';

export function VisitorArt({ type }) {
  switch (type) {
    case 'sheep':
      return <g className="visitor-art visitor-sheep" stroke={ART.ink} strokeWidth={ART_STROKE.outline}>
        <g>
          <path d="M48 100v23h10v-21m40-2v23h10v-25" fill={ART.pink} />
          <path d="M47 122h13m37 0h13" stroke={ART.ink} strokeWidth="6" />
          <path data-part="tail" d="M119 78q24-12 19 4q-2 8-14 8" fill={ART.paper} />
          <Part name="body"><path d="M35 66q-6-15 9-19q1-15 18-12q10-14 24-4q16-8 26 5q19-3 21 14q16 6 10 22q12 16-2 27q0 16-18 16q-11 13-25 4q-15 8-27-2q-19 3-23-13q-18-5-13-22q-8-9 0-16Z" fill={ART.cream} />
          <path d="M75 47q-8 0-8 8m37 0q-8-4-10 4m-15 24q-9-3-11 5" fill="none" stroke={ART.wood} strokeWidth={ART_STROKE.detail} /></Part>
          <g data-part="head">
            <Part name="ears"><path d="M35 58Q14 44 12 59q3 13 23 12m23-13q20-16 22-2q0 14-20 16" fill={ART.pink} />
            <path d="M19 60l12 4m33 1l9-6" stroke={ART.coral} strokeWidth={ART_STROKE.detail} /></Part>
            <path d="M32 56q14-11 29 0l2 31q-2 17-16 17q-16 0-19-17Z" fill={ART.brown} />
            <path d="M29 57q-7-12 5-14q5-9 13-3q9-7 15 3q12 5 2 15q-8 5-16 0q-10 6-19-1Z" fill={ART.paper} />
            <Eye x={37} y={74} r={3.5} /><Eye x={56} y={74} r={3.5} />
            <ellipse cx="47" cy="90" rx="11" ry="8" fill={ART.pink} stroke="none" />
            <path d="M43 87h8l-4 4Z" fill={ART.brownShade} stroke="none" /><path d="M47 91v3m-5 0q5 5 10 0" fill="none" strokeWidth={ART_STROKE.detail} /><Mouth x={47} y={92} w={7} h={11} />
          </g>
        </g>
      </g>;
    case 'horse':
      return <g className="visitor-art visitor-horse" stroke={ART.ink} strokeWidth={ART_STROKE.outline}>
        <g>
          <path data-part="tail" d="M37 65Q8 49 11 92l-5 15q18-1 18-20q-1-17 15-8" fill={ART.violetShade} />
          <path d="M44 96l-5 28h11l8-24m21-1l4 25h11l-3-27" fill={ART.brown} />
          <path d="M38 123h14m30 0h13" stroke={ART.ink} strokeWidth="7" />
          <path d="M34 71q7-16 44-8l19 10l16-25l19 12l-20 41q-10 11-28 3H45q-17-11-11-33Z" fill={ART.wood} />
          <Part name="legB"><path d="M57 97l-4 28h12l8-27" fill={ART.wood} /><path d="M53 125h14" stroke={ART.ink} strokeWidth="7" /></Part>
          <Part name="legF"><path d="M100 91l8 34h12l-8-39" fill={ART.wood} /><path d="M107 125h15" stroke={ART.ink} strokeWidth="7" /></Part>
          <g data-part="head">
            <path data-part="mane" d="M103 65q-14-24 1-34q18-14 29 6l-12 29Z" fill={ART.violetShade} />
            <path d="M113 34l-4-23q13 3 17 20m3 0l8-18q10 14 1 28" fill={ART.wood} />
            <path d="M116 20l5 12m13-8l-3 10" stroke={ART.ink} strokeWidth={ART_STROKE.detail} />
            <path d="M113 34q21-14 28 9l-1 16l10 14q3 13-12 17q-15 2-20-11l-11-16Z" fill={ART.wood} />
            <path d="M124 35q-6 7-4 17l7 18l7-4l-6-17l3-15" fill={ART.cream} stroke="none" />
            <path d="M111 34q-11 4-13 19l10-4l-3 15l12-8l-2-14l13-9Z" fill={ART.violetShade} />
            <ellipse cx="138" cy="78" rx="13" ry="10" fill={ART.cream} />
            <Eye x={136} y={52} r={3.5} /><ellipse cx="145" cy="76" rx="2.5" ry="3" fill={ART.brownShade} stroke="none" />
            <path d="M131 83q6 4 11 0m-39-42l7-3" fill="none" strokeWidth={ART_STROKE.detail} /><Mouth x={137} y={82} w={7} h={12} />
          </g>
        </g>
      </g>;
    case 'bee':
      return <g className="visitor-art visitor-bee" stroke={ART.ink} strokeWidth={ART_STROKE.outline}>
        <g>
          <Part name="wingL"><path d="M74 59Q33 35 41 17q8-15 25 4q13 15 15 37Z" fill={ART.paper} /><path d="M51 25l26 30" strokeWidth={ART_STROKE.detail} /></Part>
          <Part name="wingR"><path d="M82 56q2-43 24-44q22 5 2 31L86 63Z" fill={ART.paper} /><path d="M101 24L86 54" strokeWidth={ART_STROKE.detail} /></Part>
          <path d="M51 87l-9 17m27-11l-4 15m23-18l12 13m-65-31l-9 5l10 5" fill="none" strokeWidth={ART_STROKE.detail} />
          <ellipse cx="76" cy="76" rx="39" ry="25" fill={ART.gold} transform="rotate(-12 76 76)" />
          <path d="M54 56q-7 22 6 42l11 1q-14-24-6-46m14-1q-3 23 11 41l10-5q-14-21-10-35" fill={ART.brownShade} stroke="none" />
          <g data-part="head">
            <circle cx="112" cy="63" r="22" fill={ART.gold} />
            <path d="M103 43q-12-22-18-18m33 17q7-24 16-19" fill="none" strokeWidth={ART_STROKE.detail} /><circle cx="85" cy="25" r="3" fill={ART.brownShade} /><circle cx="134" cy="23" r="3" fill={ART.brownShade} />
            <Eye x={107} y={61} r={3.5} /><Eye x={123} y={58} r={3.5} />
            <path d="M110 72q7 6 13-2" fill="none" strokeWidth={ART_STROKE.detail} /><ellipse cx="101" cy="69" rx="4" ry="3" fill={ART.pink} stroke="none" />
          </g>
          <g data-part="pollen" fill={ART.gold} stroke={ART.ink} strokeWidth="1.5"><circle cx="47" cy="105" r="6" /><circle cx="65" cy="108" r="5" /><circle cx="96" cy="102" r="6" /><path d="M44 104h4m14 3h3m-20-11h1m51 4h3" stroke={ART.ink} /></g>
        </g>
      </g>;
    case 'woodpecker':
      return <g className="visitor-art visitor-woodpecker" stroke={ART.ink} strokeWidth={ART_STROKE.outline}>
        <g>
          <Part name="tail"><path d="M61 92L42 130l25-9l15-27" fill={ART.ink} /><path d="M48 122l18-19" stroke={ART.cream} strokeWidth={ART_STROKE.detail} /></Part>
          <path data-part="body" d="M62 51q-20 23-11 45q7 15 25 9q26-13 24-41Z" fill={ART.cream} />
          <g data-part="wing">
            <path d="M62 58q-21 16-13 42q20 9 39-16q-2-20-26-26Z" fill={ART.tealShade} />
            <path d="M55 72l18 1m-20 9l18 1m-18 8l10 1" stroke={ART.cream} strokeWidth={ART_STROKE.detail} />
          </g>
          <path d="M67 101l11 1l-9 11l-9-6" fill={ART.coral} stroke="none" />
          <path d="M88 90l20 2l9-7m-31 14l22 5l8-6m-8-6l9 4m-9 8l9 3" fill="none" stroke={ART.ink} strokeWidth={ART_STROKE.detail} />
          <g data-part="head">
            <path data-part="crest" d="M62 43L58 20l14 4l8-15l9 14l12 1l-7 23Z" fill={ART.coral} stroke={ART.ink} />
              <path d="M61 42q3-20 26-15q20 6 15 27q-5 17-26 14Z" fill={ART.tealShade} /><path d="M66 43q18-8 34 4l-2 12q-18-9-26 1Z" fill={ART.cream} stroke="none" />
            <path d="M99 44l16 4l-15 7Z" fill={ART.wood} /><Eye x={88} y={43} r={3.5} />
            </g>
        </g>
      </g>;
    case 'duck':
      return <g className="visitor-art visitor-duck" stroke={ART.ink} strokeWidth={ART_STROKE.outline}>
        <g>
          <path data-part="tail" d="M114 74l31-13l-13 32" fill={ART.blueShade} /><path d="M40 79q35-27 82 0q19 13 3 29q-23 20-64 5q-26-9-21-34Z" fill={ART.brown} />
          <path d="M49 93q8 26 53 18q20-4 28-18q-40 14-81 0Z" fill={ART.cream} stroke="none" />
          <g data-part="wing">
            <path d="M73 78q34-14 47 16q-22 21-47-2Z" fill={ART.leafShade} /><path d="M88 89l17 10l13-9" fill={ART.blue} stroke={ART.cream} strokeWidth={ART_STROKE.detail} />
          </g>
          <g data-part="head">
            <path d="M38 50q-5 22 12 39l20-9l-8-28" fill={ART.teal} /><circle cx="46" cy="44" r="25" fill={ART.teal} /><path d="M29 60q15 11 34 5" stroke={ART.cream} strokeWidth="3" />
            <path data-part="jaw" d="M9 54L29 52L37 57L27 62Q12 60 9 54Z" fill={ART.goldShade} /><path d="M28 45L9 48Q5 52 8 55L30 56L38 53Z" fill={ART.gold} />
            <Eye x={38} y={39} r={3.5} /><ellipse cx="45" cy="51" rx="5" ry="3" fill={ART.leaf} stroke="none" />
          </g>
        </g>
      </g>;
    case 'otter':
      return <g className="visitor-art visitor-otter" stroke={ART.ink} strokeWidth={ART_STROKE.outline}>
        <g>
          <g data-part="tail">
            <path d="M104 99q29 18 42 15q-9 19-34 9l-29-19" fill={ART.brown} /><path d="M111 115l18 6" stroke={ART.ink} strokeWidth={ART_STROKE.detail} />
          </g>
          <path d="M44 114l-12 5q-8 10 14 10l17-10m36-5l15 8q7 9-16 6l-14-9" fill={ART.brown} />
          <ellipse cx="77" cy="93" rx="35" ry="34" fill={ART.brown} /><ellipse cx="76" cy="95" rx="23" ry="27" fill={ART.cream} stroke="none" />
          <g data-part="head">
            <circle cx="48" cy="44" r="11" fill={ART.brown} /><circle cx="100" cy="44" r="11" fill={ART.brown} /><circle cx="48" cy="44" r="5" fill={ART.pink} stroke="none" /><circle cx="100" cy="44" r="5" fill={ART.pink} stroke="none" />
            <path d="M44 54q1-24 30-24q30 0 32 24q8 25-31 27q-39-2-31-27Z" fill={ART.brown} /><path d="M52 61q8-9 22-2q15-7 23 2q0 18-23 17q-22 1-22-17Z" fill={ART.cream} stroke="none" />
            <Eye x={59} y={52} r={3.5} /><Eye x={90} y={52} r={3.5} /><path d="M69 60q6-4 12 0l-6 6Z" fill={ART.brownShade} stroke="none" />
            <path d="M75 66v4m-8-2q3 7 8 2q5 5 9-2m-27-5l-18-3m17 8l-17 2m52-7l19-3m-18 8l18 2" fill="none" strokeWidth={ART_STROKE.detail} /><Mouth x={75} y={70} w={7} h={9} />
          </g>
          <path d="M54 85q-15-5-17 8q4 14 24 6m38-14q18-4 18 10q-9 11-24 4" fill={ART.brown} />
          <path data-part="shell" d="M60 94q11-17 29 0l-4 14H66Z" fill={ART.teal} stroke={ART.ink} />
          <g data-part="paws">
            <path d="M44 91q13-5 17 3q1 9-12 6m57-9q-12-6-17 3q-1 9 12 6" fill={ART.pink} /><path d="M49 94l1 5m5-6l1 5m43-4l-1 5m-5-6l-1 5" strokeWidth="1.5" />
          </g>
        </g>
      </g>;
    case 'cicada':
      return <g className="visitor-art visitor-cicada" stroke={ART.ink} strokeWidth={ART_STROKE.outline}>
        <g>
          <path d="M63 76l-25 18l7 18m50-36l24 19l-7 16m-49-22l-9 29m40-29l9 29" fill="none" strokeWidth={ART_STROKE.detail} />
          <Part name="tummy"><path d="M64 61q15-10 31 0l-4 34l-13 19l-12-19Z" fill={ART.wood} /><path d="M68 76h23m-22 9h20m-20 9h17m-14 9h10" stroke={ART.ink} strokeWidth={ART_STROKE.detail} /></Part>
          <Part name="wingL" strokeWidth={ART_STROKE.detail}><path d="M70 61Q22 43 15 77q-4 26 30 32l28-38Z" fill={ART.cream} fillOpacity=".92" /><path d="M68 65L29 88" stroke={ART.leaf} /></Part>
          <Part name="wingR" strokeWidth={ART_STROKE.detail}><path d="M89 61q48-18 55 16q4 26-30 32L86 71Z" fill={ART.cream} fillOpacity=".92" /><path d="M90 65l41 23" stroke={ART.leaf} /></Part>
          <Part name="head"><path data-part="antennae" d="M70 37l-7-15m24 15l9-15" fill="none" strokeWidth={ART_STROKE.detail} /><path d="M59 49q2-15 20-16q19 1 22 16l-10 22H68Z" fill={ART.leaf} />
          <circle cx="63" cy="47" r="8" fill={ART.gold} /><circle cx="97" cy="47" r="8" fill={ART.gold} /><Eye x={62} y={46} r={4} /><Eye x={98} y={46} r={4} />
          <path d="M75 45h9m-13 9l8 5l9-5m-12 9h7" fill="none" strokeWidth={ART_STROKE.detail} /></Part>
        </g>
      </g>;
    case 'balloon':
      return <g className="visitor-art visitor-balloon" stroke={ART.ink} strokeWidth={ART_STROKE.outline}>
        <g>
          <Part name="basket">
          <path d="M47 76L62 111m50-35l-14 35" fill="none" stroke={ART.ink} /><path d="M65 80l3 31m25-31l-3 31" fill="none" stroke={ART.ink} strokeWidth={ART_STROKE.detail} />
          <path d="M60 109h40l-5 23H65Z" fill={ART.wood} stroke={ART.ink} /><path d="M59 109h42" stroke={ART.ink} strokeWidth="4" />
          </Part>
          <g data-part="flame"><path d="M73 104q-5-7 2-13l4-10l5 12q7 7 1 11Z" fill={ART.gold} stroke={ART.ink} strokeWidth="1.5" /><path d="M78 102q-3-5 2-11l3 10" fill={ART.cream} stroke="none" /></g>
          <Part name="envelope">
          <path d="M79 8q-49 0-49 34q0 25 35 46h29q35-22 35-46q0-34-50-34Z" fill={ART.pink} />
          <path d="M79 8Q48 8 49 42q1 26 20 46h10V8Z" fill={ART.gold} stroke="none" /><path d="M79 8q31 0 30 34q-1 26-20 46H79Z" fill={ART.teal} stroke="none" />
          <path d="M79 8q-16 18-15 36q1 23 12 44h7q12-24 12-44q0-24-16-36Z" fill={ART.cream} stroke="none" />
            <g data-part="glow" opacity="0" stroke="none"><ellipse cx="80" cy="60" rx="36" ry="32" fill={ART.cream} /></g>
          <path d="M79 8Q48 8 49 42q1 26 20 46m10-80q31 0 30 34q-1 26-20 46M79 8q-16 18-15 36q1 23 12 44m3-80q16 12 16 36q0 20-12 44" fill="none" strokeWidth={ART_STROKE.detail} />
          <path d="M65 88h29" stroke={ART.ink} strokeWidth="4" />
          </Part>
        </g>
      </g>;
    case 'fox':
      return <g className="visitor-art visitor-fox" stroke={ART.ink} strokeWidth={ART_STROKE.outline}>
        <g>
          <Part name="tail"><path d="M89 91q23 1 36-32q26 21 18 49q-6 26-52 15l-15-13Z" fill={ART.coral} /><path d="M125 59q25 20 18 47l-12-6l-4-12l-12-3Z" fill={ART.cream} /></Part>
          <path d="M49 71q34-15 50 19l8 31H47Z" fill={ART.coral} /><path d="M57 76q15-4 20 12l-5 32H48Z" fill={ART.cream} stroke="none" />
          <path d="M48 101l-7 27h16l6-26m19-4l5 30h17l-8-29" fill={ART.brown} /><path d="M42 126h15m31 0h16" stroke={ART.ink} strokeWidth="5" />
          <g data-part="head">
            <Part name="ears"><path d="M33 51L25 15l28 21m30 0l25-21l-5 40" fill={ART.coral} /><path d="M33 28l6 18l12-7m40 1l8-13l-2 19" fill={ART.pink} stroke="none" /></Part>
            <path d="M30 46q28-25 63-9q15 7 15 23L70 85L31 66Z" fill={ART.coral} /><path d="M31 54l28 7l10 15l11-15l28-8q-7 25-39 31q-28-7-38-30Z" fill={ART.cream} stroke="none" />
            <path d="M59 74q10-6 19 0l-9 9Z" fill={ART.brownShade} stroke="none" /><Eye x={49} y={51} r={3.5} /><Eye x={88} y={51} r={3.5} />
            <path d="M69 82v5m-7-1q7 5 14 0m-39-24l9 3m45 0l9-3" fill="none" strokeWidth={ART_STROKE.detail} /><Mouth x={69} y={86} w={7} h={10} />
          </g>
        </g>
      </g>;
    case 'badger':
      return <g className="visitor-art visitor-badger" stroke={ART.ink} strokeWidth={ART_STROKE.outline}>
        <g>
          <path data-part="tail" d="M114 83q27-3 22 16l-18 6" fill={ART.violet} />
          <path d="M94 98l6 26h17l-6-33" fill={ART.violetShade} /><path d="M105 123l1 5m6-5l1 5" strokeWidth={ART_STROKE.detail} /><Part name="legF"><path d="M39 94l-5 30h18l8-26" fill={ART.violetShade} /><path d="M36 123l1 5m6-5l1 5" strokeWidth={ART_STROKE.detail} /></Part>
          <path d="M31 75q15-27 56-20q41 9 38 39q-1 26-47 23q-51-1-47-42Z" fill={ART.violet} />
          <g data-part="head">
            <Part name="ears"><circle cx="34" cy="44" r="12" fill={ART.violetShade} /><circle cx="81" cy="43" r="12" fill={ART.violetShade} /><circle cx="34" cy="44" r="6" fill={ART.pink} stroke="none" /><circle cx="81" cy="43" r="6" fill={ART.pink} stroke="none" /></Part>
            <path d="M28 53q0-22 29-22q27 0 33 23q4 15-30 44q-35-25-32-45Z" fill={ART.cream} /><path d="M37 38q12-4 12 8L45 67l11 22q-18-8-22-26Z M73 36q-12-1-11 10l6 20l-7 23q19-12 22-27Z" fill={ART.ink} stroke="none" />
            <circle cx="42" cy="55" r="5.5" fill={ART.paper} stroke="none" /><circle cx="75" cy="54" r="5.5" fill={ART.paper} stroke="none" /><Eye x={42} y={55} r={3} /><Eye x={75} y={54} r={3} /><path d="M53 82q7-6 14 0l-7 8Z" fill={ART.ink} stroke="none" /><path d="M60 90v4m-9-2q9 7 17-1m-27-17l-13 1m49-1l13 1" fill="none" strokeWidth="1.5" />
          </g>
        </g>
      </g>;
    case 'moth':
      return <g className="visitor-art visitor-moth" stroke={ART.ink} strokeWidth={ART_STROKE.outline}>
        <g fill={ART.leaf}>
          <g data-part="wingL">
            <path d="M76 55Q39 8 11 22q-5 34 19 52q-16 31 12 32l9 25q11-3 4-34l21-20Z" />
            <path d="M71 57Q37 28 18 26q2 24 16 37l26 7Z" fill={ART.cream} stroke="none" /><path d="M35 82q0 20 12 15l9 31q4-5-2-30l14-19Z" fill={ART.teal} stroke="none" />
            <path d="M14 24q23-5 59 33M30 72l35 4m-32 5l25 5" fill="none" stroke={ART.ink} strokeWidth={ART_STROKE.detail} />
            <ellipse cx="40" cy="53" rx="12" ry="10" fill={ART.gold} stroke={ART.ink} /><ellipse cx="41" cy="53" rx="7" ry="6" fill={ART.teal} stroke="none" /><ellipse cx="42" cy="53" rx="3" ry="4" fill={ART.ink} stroke="none" /><circle cx="43" cy="51" r="1.5" fill={ART.cream} stroke="none" />
            <ellipse cx="44" cy="85" rx="7" ry="5" fill={ART.gold} /><circle cx="44" cy="85" r="2.5" fill={ART.tealShade} stroke="none" />
          </g>
          <g data-part="wingR">
            <path d="M84 55q37-47 65-33q5 34-19 52q16 31-12 32l-9 25q-11-3-4-34L84 77Z" />
            <path d="M89 57q34-29 53-31q-2 24-16 37l-26 7Z" fill={ART.cream} stroke="none" /><path d="M125 82q0 20-12 15l-9 31q-4-5 2-30L92 79Z" fill={ART.teal} stroke="none" />
            <path d="M146 24q-23-5-59 33m43 15l-35 4m32 5l-25 5" fill="none" stroke={ART.ink} strokeWidth={ART_STROKE.detail} />
            <ellipse cx="120" cy="53" rx="12" ry="10" fill={ART.gold} stroke={ART.ink} /><ellipse cx="119" cy="53" rx="7" ry="6" fill={ART.teal} stroke="none" /><ellipse cx="118" cy="53" rx="3" ry="4" fill={ART.ink} stroke="none" /><circle cx="117" cy="51" r="1.5" fill={ART.cream} stroke="none" />
            <ellipse cx="116" cy="85" rx="7" ry="5" fill={ART.gold} /><circle cx="116" cy="85" r="2.5" fill={ART.tealShade} stroke="none" />
          </g>
        </g>
        <g>
          <path d="M72 60l-9 10m9-3l-7 15m23-22l9 10m-9-3l7 15" stroke={ART.ink} strokeWidth={ART_STROKE.detail} />
          <path d="M71 48q9-7 18 0l-1 36l-8 12l-8-12Z" fill={ART.cream} /><path d="M75 68h10m-10 9h10m-8 9h6" stroke={ART.ink} strokeWidth={ART_STROKE.detail} />
          <path data-part="antennae" d="M71 41q-13-8-10-23q12 0 17 20m11 3q13-8 10-23q-12 0-17 20" fill={ART.wood} stroke={ART.ink} strokeWidth={ART_STROKE.detail} />
          <path d="M69 43l4-4l3 2l4-3l4 3l3-2l4 4l-1 10l-5 4H75l-5-4Z" fill={ART.cream} /><Eye x={75} y={46} r={2.5} /><Eye x={85} y={46} r={2.5} /><path d="M77 52q3 2 6 0" fill="none" strokeWidth="1.5" />
        </g>
      </g>;
    case 'shootingStar':
      return <g className="visitor-art visitor-shooting-star" stroke={ART.ink} strokeWidth={ART_STROKE.outline}>
        <g>
          <g data-part="ribbon">
            <path d="M67 88Q48 49 9 18q48 2 88 62Z" fill={ART.pink} stroke={ART.ink} /><path d="M67 88Q49 63 15 44q42-6 74 41Z" fill={ART.gold} /><path d="M76 91Q60 66 37 52q28 1 49 32" fill={ART.cream} stroke="none" />
              <path d="M27 72l-9-6m37-51l8 8m-18 78l-11-5" stroke={ART.ink} strokeWidth={ART_STROKE.detail} />
          </g>
          <Part name="star"><path d="M105 53l9 24l27 3l-20 19l5 27l-24-13l-24 13l4-27l-19-19l27-4Z" fill={ART.gold} /><path d="M105 53l-1 25l-20 6l10 9l-3 20l11-10l17 11l-7-17l15-13l-18 1Z" fill={ART.cream} stroke="none" /></Part>
          <path d="M95 77l7-13" stroke={ART.ink} strokeWidth="4" /><Eye x={94} y={90} r={4} /><Eye x={115} y={90} r={4} />
          <ellipse cx="88" cy="100" rx="5" ry="3" fill={ART.pink} stroke="none" /><ellipse cx="122" cy="100" rx="5" ry="3" fill={ART.pink} stroke="none" /><path d="M98 102q6 8 13 0" fill="none" stroke={ART.ink} strokeWidth={ART_STROKE.outline} />
        </g>
        <g data-part="sparks" fill={ART.cream} stroke={ART.ink} strokeWidth="1.5"><path d="M130 24l3 8l8 3l-8 3l-3 8l-3-8l-8-3l8-3Z M29 110l2 6l6 2l-6 2l-2 6l-2-6l-6-2l6-2Z" /><circle cx="145" cy="59" r="2.5" fill={ART.paper} /><circle cx="67" cy="16" r="2" fill={ART.pink} /></g>
      </g>;
    case 'dove':
      return <g className="visitor-art visitor-dove" stroke={ART.ink} strokeWidth={ART_STROKE.outline}>
        <g>
          <Part name="tail"><path d="M91 82l46 9l-13 12l-26-6l31 14l-14 7l-33-23" fill={ART.paper} /><path d="M108 99l16 7" stroke={ART.ink} strokeWidth={ART_STROKE.detail} /></Part>
          <Part name="body"><path d="M45 60q26-20 48 4q26 31 2 44q-40 11-60-18Z" fill={ART.cream} /><path d="M40 81q-4 22 28 26q15 0 23-6" fill={ART.cream} stroke="none" /></Part>
          <g data-part="wing"><path d="M65 66q27-15 45 28q-10 13-34 4q-12-7-11-32Z" fill={ART.paper} /><path d="M75 73l20 22m-21-10l13 15m3-21l13 15" fill="none" stroke={ART.ink} strokeWidth={ART_STROKE.detail} /><path d="M72 70q9-2 14 5" stroke={ART.ink} strokeWidth={ART_STROKE.detail} /></g>
          <path d="M58 107l-2 11l-9 4m11-4l6 3m14-14v10l9 3m-10-3l-7 4" stroke={ART.ink} strokeWidth={ART_STROKE.detail} />
          <g data-part="head">
            <path data-part="throat" d="M36 60q-8 21 7 31l20-13l-6-20" fill={ART.cream} /><circle cx="44" cy="45" r="23" fill={ART.cream} /><path d="M24 45L9 52l17 6Z" fill={ART.pink} stroke={ART.ink} /><Eye x={37} y={41} r={3.5} />
            <path d="M38 65q11 4 20-3" stroke={ART.ink} strokeWidth="4" /><ellipse cx="43" cy="54" rx="5" ry="3" fill={ART.cream} stroke="none" />
          </g>
        </g>
      </g>;
    case 'deer':
      return <g className="visitor-art visitor-deer" stroke={ART.ink} strokeWidth={ART_STROKE.outline}>
        <g>
          <path data-part="tail" d="M118 68q22-12 25-1q-7 18-23 16" fill={ART.cream} />
          <path d="M61 93l-4 34h9l8-33m34-3l5 36h9l-5-41" fill={ART.brown} /><path d="M57 126h10m47 0h9" stroke={ART.ink} strokeWidth="5" />
          <path d="M52 68q29-18 63-5q23 16 10 37q-26 13-63-1L44 81Z" fill={ART.wood} /><path d="M63 94q31 14 58-1l-1 10q-28 10-54-3Z" fill={ART.cream} stroke="none" />
          <Part name="legF"><path d="M52 91l-8 36h10l10-34" fill={ART.wood} /><path d="M44 127h11" strokeWidth="5" /></Part><Part name="legB"><path d="M94 94l5 33h10l-6-36" fill={ART.wood} /><path d="M99 127h11" strokeWidth="5" /></Part>
          <g fill={ART.cream} stroke="none"><ellipse cx="73" cy="70" rx="4" ry="3" /><ellipse cx="89" cy="67" rx="4" ry="3" /><ellipse cx="104" cy="70" rx="4" ry="3" /><ellipse cx="67" cy="82" rx="3" ry="2.5" /><ellipse cx="83" cy="80" rx="4" ry="3" /><ellipse cx="99" cy="83" rx="3" ry="2.5" /><ellipse cx="114" cy="81" rx="3" ry="2.5" /></g>
          <path d="M45 46q-7 22-4 44l18 10l9-30l-8-23" fill={ART.wood} /><path d="M45 63l4 25l7 6l4-20" fill={ART.cream} stroke="none" />
          <g data-part="head">
            <g fill="none" stroke={ART.woodShade} strokeWidth="3"><path d="M44 30L33 16l-1-12m5 16l-13-7l-2-7m12 8l9-8m19 24l9-15V4m-5 18l15-9l3-7m-12 8l-8-7" /></g>
            <g data-part="ears" fill={ART.wood}><path d="M36 37Q8 17 12 39q7 15 26 10m25-12q27-21 24 1q-5 15-25 13" /><path d="M19 34l14 10m34 1l12-11" stroke={ART.ink} strokeWidth="5" /></g>
            <path d="M35 37q17-13 33 0l-2 29q-3 14-15 16q-16-3-18-17Z" fill={ART.wood} /><path d="M40 62q10-7 20 0l-2 12q-6 8-15 0Z" fill={ART.cream} stroke="none" />
            <Eye x={40} y={50} r={3.5} /><Eye x={61} y={50} r={3.5} /><path d="M46 65q5-3 10 0l-5 6Z" fill={ART.brownShade} stroke="none" /><path d="M51 71v4m-5-1q5 5 10 0" fill="none" strokeWidth="1.5" /><Mouth x={51} y={74} w={5} h={8} />
          </g>
        </g>
      </g>;
    default:
      return null;
  }
}
