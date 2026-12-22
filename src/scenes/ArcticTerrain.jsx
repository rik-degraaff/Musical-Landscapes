import React from 'react';
import { ART } from '../data/artStyle';
import { habitatAnchor } from '../utils/sceneComposition';
import './arctic-terrain.css';

export const ARCTIC_SKIES = {
  'arctic-morning':['#96bcd2','#fae2cb'],
  'arctic-coast':['#8bc2d7','#d8ece8'],
  'arctic-valley':['#9dcbe1','#f5e7cb'],
  'arctic-waterfall':['#8fa8c7','#e8d0da'],
  'arctic-twilight':['#323e61','#a599b3'],
  'arctic-aurora':['#152947','#567b88'],
  'arctic-dawn':['#899fbf','#f7dada'],
};

const SNOW = {
  'arctic-morning':{ridge:'#a2b4cc',near:'#bccbd8',snow:'#f6f3e7',shadow:'#d3e0e4',ice:'#b0cbd3',water:'#7da9b7',rock:'#9daeb9',tree:'#6e9390'},
  'arctic-coast':{ridge:'#98b8cb',near:'#bdcdd8',snow:'#f5f2e7',shadow:'#d1e5e7',ice:'#abd0d6',water:'#76aab9',rock:'#91afba',tree:'#789c9e'},
  'arctic-valley':{ridge:'#a2b5cc',near:'#bfd3d8',snow:'#f8f3e8',shadow:'#d2e0e6',ice:'#bbd3dc',water:'#7da7bb',rock:'#a0afbb',tree:'#789590'},
  'arctic-waterfall':{ridge:'#91a0bd',near:'#b2bfd0',snow:'#eee8e4',shadow:'#c1cfdc',ice:'#93becd',water:'#7795ae',rock:'#8b9fb3',tree:'#6b888b'},
  'arctic-twilight':{ridge:'#69738f',near:'#8794ad',snow:'#cbd4dc',shadow:'#a6b8cc',ice:'#829fb7',water:'#54768f',rock:'#718aa0',tree:'#536e80'},
  'arctic-aurora':{ridge:'#475d79',near:'#658197',snow:'#c4d8dc',shadow:'#8faab9',ice:'#88b3bf',water:'#456d85',rock:'#718ea2',tree:'#4f7980'},
  'arctic-dawn':{ridge:'#a4a5bf',near:'#c4cbd7',snow:'#f6eee9',shadow:'#cfdde6',ice:'#afc9d7',water:'#86a9bc',rock:'#91a9bc',tree:'#7c969a'},
};

export function ArcticSkyDetails({scene}) {
  return <>
    {scene === 'arctic-aurora' && <g data-name="Northern lights" className="arctic-aurora-sky" opacity=".78">
      <defs>
        <linearGradient id="arctic-aurora-green" x1="0" x2=".14" y1="0" y2="1">
          <stop stopColor="#bddfcb" stopOpacity=".08"/><stop offset=".65" stopColor="#91ceb5" stopOpacity=".5"/><stop offset="1" stopColor="#91ceb5" stopOpacity=".7"/>
        </linearGradient>
        <linearGradient id="arctic-aurora-violet" x1="0" x2=".05" y1="0" y2="1">
          <stop stopColor="#d2c4de" stopOpacity=".04"/><stop offset="1" stopColor="#c4add8" stopOpacity=".43"/>
        </linearGradient>
      </defs>
      <g className="arctic-aurora-ribbon">
        <path fill="url(#arctic-aurora-violet)" d="M-50 112Q170 45 346 172T736 106Q945 26 1148 146T1490 78V147Q1295 254 1138 201T739 174Q542 282 341 229T-50 180Z" />
        <path fill="url(#arctic-aurora-green)" d="M-30 98Q175 135 360 64T734 129Q922 217 1120 103T1470 106L1470 211Q1295 181 1122 253T725 241Q531 148 359 198T-30 208Z" />
        <path fill="none" stroke="#b7dfcc" strokeOpacity=".28" strokeWidth="12" strokeLinecap="round" d="M-30 198Q175 230 359 188T725 231Q932 309 1122 244T1470 202"/>
      </g>
    </g>}
    {(scene==='arctic-morning'||scene==='arctic-valley'||scene==='arctic-waterfall')&&
      <g data-name="Gentle snowfall" fill={ART.paper} opacity=".62" pointerEvents="none">
        {Array.from({length:22},(_,index)=><circle key={index} className="arctic-snowflake"
          cx={24+(index*163)%1390} cy={74+(index*89)%450} r={index%4===0?3.4:2.1} style={{animationDelay:`-${index%7*1.7}s`}}/>)}
      </g>}
  </>;
}

function Ridge({colors,scene}) {
  const glacier=scene==='arctic-dawn';
  const scale=scene==='arctic-coast'?.46:scene==='arctic-aurora'?.64:scene==='arctic-twilight'?.7:1;
  return <g data-name="Distant mountains">
    <g transform={`translate(0 ${550*(1-scale)}) scale(1 ${scale})`}>
    <path fill={colors.ridge} d="M0 405L145 234Q162 219 179 243L262 341 364 207Q386 180 408 211L566 411 687 251Q704 234 728 253L846 379 993 198Q1012 179 1033 206L1198 381 1305 267Q1326 247 1346 274L1440 380V670H0Z" />
    <path fill={colors.near} d="M0 403L145 234Q162 219 179 243L225 298 181 285 160 300 135 274 104 313 76 316ZM296 297L364 207Q386 180 408 211L471 290 432 280 404 301 374 273 348 294ZM925 282L993 198Q1012 179 1033 206L1106 286 1065 277 1037 294 1004 266 973 290Z" />
    <path fill={colors.near} d="M0 452Q190 343 395 426T825 405Q1102 340 1440 445V694H0Z"/>
    </g>
    {glacier&&<g data-name="Glacier" transform="translate(70 3)">
      <path fill={colors.ice} d="M419 373Q536 258 591 287Q654 329 705 287Q748 257 803 328L1016 503 417 529 337 476Z"/>
      <path fill={colors.snow} d="M419 373Q536 258 591 287Q654 329 705 287Q748 257 803 328L898 405Q797 365 769 392T639 386Q533 349 458 419L365 485 337 476Z"/>
      <path fill="none" stroke={colors.shadow} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" d="M473 413l-26 53 18 27m135-104 25 56-5 47m153-94 44 46 4 47m88-58 26 32"/>
    </g>}
  </g>;
}

function Drift({colors}) {
  return <g data-name="Snowdrifts">
    <path fill={colors.snow} d="M0 550Q239 468 455 548Q677 526 884 531Q1177 469 1440 550V900H0Z"/>
    <path fill="none" stroke={colors.shadow} strokeWidth="12" strokeLinecap="round" opacity=".65" d="M26 662q171-62 338-25m173-15q173 36 336-11m148 30q151-59 368-41M29 869q167-36 263-16m707-6q183-57 406-8"/>
  </g>;
}

function Spruce({colors,transform}) {
  return <g transform={transform}>
    <path fill={colors.rock} d="M-6-35H6V0H-6Z"/>
    <path fill={colors.tree} d="M0-193Q-39-123-54-118L-36-117Q-62-73-80-70L-53-68Q-81-28-107-24Q-21-4 0-21Q43-2 107-24Q76-31 54-68L80-70Q54-79 36-117L54-118Q30-139 0-193Z"/>
    <path fill={colors.snow} d="M0-193Q-25-151-42-132Q-12-123 0-135Q13-125 42-132ZM-34-112Q-59-82-65-79Q-35-66 2-84Q33-66 64-79Q48-88 34-112ZM-51-61Q-71-36-83-33Q-36-19-1-37Q45-20 84-33Q63-42 51-62Z"/>
  </g>;
}

function Grove({colors,stretch,trees}) {
  return <g data-name="Snow-covered spruce grove">{trees.map(([x,y,scale],index)=><Spruce key={index} colors={colors}
    transform={`translate(${x} ${y}) scale(${stretch*scale} ${scale})`}/>)}</g>;
}

function Cottage({landmark,colors,night}) {
  if(!landmark)return null;
  return <>
    <path data-name="Doorway path" d={landmark.road} fill={colors.shadow} opacity=".8"/>
    <g data-name="Snowy cottage" transform={landmark.transform}>
      <path d="M-115 10H115V150H-115Z" fill={night?'#a17a79':'#bd8e80'}/>
      <path d="M-134 12L-4-94Q0-98 5-94L136 12Z" fill={night?'#69778b':'#879aaa'}/>
      <path d="M-141 7L-10-105Q0-113 10-105L142 7Q136 21 120 13L0-86-119 15Q-135 20-141 7Z" fill={colors.snow}/>
      <path d="M65-56v-41h27v63" fill="#aa8278"/><path d="M62-97h34v8H62Z" fill={colors.snow}/>
      <g fill={ART.gold} stroke={ART.woodShade} strokeWidth="5"><rect x="-83" y="42" width="45" height="51" rx="4"/><rect x="38" y="42" width="45" height="51" rx="4"/></g>
      <path d="M-61 45v45m-20-22h40M61 45v45m-20-22h40" fill="none" stroke="#b68e68" strokeWidth="4"/>
      <path data-doorway="true" d="M-30 150V65Q0 43 30 65V150" fill="#77969c" stroke="#697f84" strokeWidth="3"/>
      <circle cx="17" cy="109" r="4" fill={ART.gold}/>
      <path d="M-109 123h65m88 0h65" stroke="#906f6e" strokeWidth="4" fill="none" opacity=".45"/>
    </g>
  </>;
}

function Ocean({colors,d}) {
  return <g data-name="Arctic seawater">
    <path d={d} fill={colors.water}/>
    <g fill="none" stroke={colors.snow} strokeLinecap="round" strokeWidth="5" opacity=".35">
      <path d="M105 592h104m336-3h103m473 4h130M67 674h81m497-22h102m403 28h84m-805 179h121m200-39h83"/>
    </g>
  </g>;
}

function Floe({colors,transform}) {
  return <g data-name="Sea ice floe" transform={transform}>
    <path d="M-136 2Q-149-23-113-33L-47-42 39-40 131-22Q156-3 128 25L44 36-51 36-126 21Z" fill={colors.ice}/>
    <path d="M-136 2Q-149-23-113-33L-47-42 39-40 131-22Q149-8 126 10L44 19-51 19-126 6Z" fill={colors.snow}/>
  </g>;
}

function MusicianIce({colors}) {
  return <g data-name="Snow-covered ice shelf">
    <path fill={colors.ice} d="M579 545Q686 521 808 537L867 587 839 640Q713 681 578 636L556 591Z"/>
    <path fill={colors.snow} d="M579 545Q686 521 808 537L867 587 820 621Q693 646 578 610L556 591Z"/>
  </g>;
}

function DistantIce({colors,transform}) {
  return <g data-name="Distant icebergs" transform={transform}>
    <path d="M-121 4L-71-76Q-65-87-52-78L-13-34 29-103Q39-113 48-100L123 4Q17 29-121 4Z" fill={colors.ice}/>
    <path d="M-72-76Q-65-87-52-78L-13-34-40-38-61-47-93-41ZM29-103Q39-113 48-100L88-47 54-58 36-48 10-66Z" fill={colors.snow}/>
  </g>;
}

export function ArcticTerrain({scene,stretch,landmark,size}) {
  const colors=SNOW[scene];
  const anchor=sound=>{
    const {x,y}=habitatAnchor(sound,{...size,scene});
    return `translate(${1440*x/size.width} ${900*y/size.height})`;
  };
  return <g data-name="Arctic terrain">
    <Ridge colors={colors} scene={scene}/>
    {scene==='arctic-morning'&&<>
      <Grove colors={colors} stretch={stretch} trees={[[39,560,1.15],[141,550,.7],[1250,555,.8],[1395,565,1.2]]}/>
      <Drift colors={colors}/>
      <Cottage landmark={landmark} colors={colors}/>
    </>}
    {scene==='arctic-coast'&&<>
      <Ocean colors={colors} d="M0 548Q337 531 683 550T1440 548V900H0Z"/>
      <DistantIce colors={colors} transform="translate(117 553) scale(.72)"/>
      <DistantIce colors={colors} transform="translate(1250 552) scale(1.06)"/>
      <Floe colors={colors} transform={`${anchor('seal')} scale(1.28 1.6)`}/>
      <Floe colors={colors} transform={`${anchor('walrus')} scale(1.31 1.55)`}/>
      <MusicianIce colors={colors}/>
    </>}
    {scene==='arctic-valley'&&<>
      <Grove colors={colors} stretch={stretch} trees={[[48,557,1.45],[177,547,.93],[287,560,.65],[1134,547,.65],[1262,563,1.1],[1385,554,1.5]]}/>
      <Drift colors={colors}/>
      <path data-name="Snow-covered tundra stones" fill={colors.ice} d="M20 691Q56 643 89 666L120 699ZM1305 745q26-39 51-29l41 33Z M582 804q23-35 51-17l24 21Z"/>
    </>}
    {scene==='arctic-waterfall'&&<>
      <Drift colors={colors}/>
      <g data-name="Frozen cascade">
        <path fill={colors.rock} d="M786 439Q859 353 997 359L1177 330Q1313 383 1440 404V697Q1300 663 1166 678L992 679Q869 664 786 603Z"/>
        <path fill={colors.ice} d="M850 425Q923 396 984 420L1093 414 1174 387 1262 408Q1246 460 1285 503L1271 603Q1150 688 984 634L921 545Z"/>
        <path fill={colors.snow} d="M798 448Q851 353 997 359L1177 330Q1299 376 1440 404V425Q1327 424 1262 408L1177 395 1109 441Q1013 438 954 415L855 450Z"/>
        <path fill="none" stroke={colors.snow} strokeWidth="12" strokeLinecap="round" opacity=".7" d="M925 445Q966 491 968 574M1020 458q23 56 35 132m100-166q-10 57 8 158m71-144q19 43 13 91"/>
        <g data-name="Frozen ledge for icicles" transform={anchor('icicles')}>
          <path fill={colors.ice} d="M-105-28Q-9-37 83-21L65 1H-87Z"/>
          <path fill={colors.snow} d="M-105-28Q-9-37 83-21L67-14-89-17Z"/>
        </g>
      </g>
      <path data-name="Frozen pool" fill={colors.ice} d="M733 712Q862 649 993 654T1331 703Q1466 751 1361 782Q1206 833 1014 811T733 712Z" opacity=".7"/>
      <path fill="none" stroke={colors.snow} strokeWidth="7" strokeLinecap="round" d="M787 738q137-46 237-38m62 74q122-8 190-26" opacity=".7"/>
    </>}
    {scene==='arctic-twilight'&&<>
      <Grove colors={colors} stretch={stretch} trees={[[25,562,1.1],[144,550,.7],[1305,556,.9],[1400,564,1.25]]}/>
      <Drift colors={colors}/>
      <Cottage landmark={landmark} colors={colors} night/>
      <g data-name="Owl and raven perch" transform={anchor('snowyOwl')}>
        <path fill={colors.rock} d="M-87 48Q-90 9-39 4H48Q81 14 91 46Q8 60-87 48Z"/>
        <path fill="#e2e8e8" d="M-87 25Q-78 0-39 0H48Q75 7 83 25Q4 37-87 25Z"/>
      </g>
    </>}
    {scene==='arctic-aurora'&&<>
      <Ocean colors={colors} d="M0 535Q380 520 763 538T1440 529V900H0Z"/>
      <g data-name="Aurora reflections" className="arctic-aurora-reflection" fill="none" strokeLinecap="round">
        <path stroke="#9acfc2" strokeWidth="10" opacity=".4" d="M252 574h126m90 24h244m30 35h201M180 668h149m202 48h230m117 25h130m-475 94h168"/>
        <path stroke="#c3a8d3" strokeWidth="6" opacity=".27" d="M363 583h196m210 25h119m-587 76h191m185 101h202"/>
      </g>
      <DistantIce colors={colors} transform="translate(123 542) scale(.63)"/>
      <MusicianIce colors={colors}/>
      <path data-name="Ice cliff shelter" fill={colors.ice} d="M1440 519Q1350 490 1285 515Q1233 534 1214 579L1188 692Q1179 755 1252 790L1440 843Z"/>
      <path fill={colors.snow} d="M1440 519Q1350 490 1285 515Q1233 534 1214 579Q1310 554 1440 577Z"/>
      <g data-name="Ice chime attachment" transform={anchor('iceChimes')}>
        <path d="M234-20Q173-15 130-8L0 0" stroke={colors.ice} strokeWidth="18" strokeLinecap="round" fill="none"/>
        <path d="M233-26Q173-22 130-15L0-7" stroke={colors.snow} strokeWidth="7" strokeLinecap="round" fill="none"/>
      </g>
    </>}
    {scene==='arctic-dawn'&&<>
      <Ocean colors={colors} d="M0 545Q318 519 680 543T1440 535V900H0Z"/>
      <Floe colors={colors} transform={`${anchor('seagull')} scale(1 .9)`}/>
      <MusicianIce colors={colors}/>
      <path data-name="Glacier shore" fill={colors.shadow} d="M779 665Q890 602 1123 601Q1295 591 1440 651V900H598Q681 824 746 779T779 665Z"/>
      <path fill={colors.snow} d="M799 657Q890 598 1123 601Q1295 591 1440 642V900H632Q717 827 771 775T799 657Z"/>
      <path fill="none" stroke={colors.ice} strokeWidth="7" strokeLinecap="round" opacity=".6" d="M945 702q119-29 214-18m28 125q127-25 220-8"/>
      <DistantIce colors={colors} transform="translate(100 556) scale(.43)"/>
    </>}
  </g>;
}
