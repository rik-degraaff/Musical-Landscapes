import React, { useEffect, useRef, useState } from 'react';
import {t} from '../i18n/index.js';
import { celestialPosition } from '../utils/dayCycle';
import { ART } from '../data/artStyle';
import { landscapeMetrics, habitatAnchor, landmarkGeometry, cloudLayouts } from '../utils/sceneComposition';
import { JUNGLE_SKIES, JungleTerrain, JungleTree } from './JungleTerrain';
import { ARCTIC_SKIES, ArcticSkyDetails, ArcticTerrain } from './ArcticTerrain';

import {CloudShape,CelestialArtwork} from './SkyArt';
const cloudWeather={
  folk:{color:[255,253,242],opacity:[.5,.7,0],scale:[.82,.9,.78]},
  jazz:{color:[164,188,202],opacity:[.92,.98,.88],scale:[1,1.08,1.02]},
  rock:{color:[248,204,166],opacity:[.85,.92,.72],scale:[.94,1,.92]},
  samba:{color:[181,224,189],opacity:[.86,.92,.76],scale:[.94,1.01,.97]},
  classical:{color:[224,224,244],opacity:[.78,.85,.7],scale:[.86,.95,.88]},
};

function blendColor(from,to,amount) {
  return `rgb(${from.map((value,index)=>Math.round(value+(to[index]-value)*amount)).join(' ')})`;
}

function Tree({ x, y, size = 1, stretch = 1, habitat = false, color = '#397b59' }) {
  return <g data-habitat-tree={habitat?(x<720?'left':'right'):undefined} data-name={`Tree ${x < 720 ? 'left' : 'right'} ${x}`} transform={`translate(${x} ${y}) scale(${size * stretch} ${size})`}>
    <path d="M-7 0 L-4-105 L8-105 L12 0Z" fill={ART.woodShade} />
    <path d="M1-64 L-28-92 M4-82 L31-118" fill="none" stroke={ART.woodShade} strokeWidth="7" />
    <path d="M0-205 C-50-210-64-175-52-151 C-99-123-65-67-25-82 C-5-55 28-63 39-89 C90-84 97-139 56-151 C66-187 31-216 0-205Z" fill={color} />
    <path data-name="Perch branch" d={x<720?"M2-76Q22-52 49-57":"M2-76Q-22-52-49-57"} fill="none" stroke={ART.woodShade} strokeWidth="7" strokeLinecap="round"/>
    <path d="M-32-156 Q-44-191-8-190" fill="none" stroke="#ffffff" strokeOpacity=".12" strokeWidth="10" strokeLinecap="round" />
  </g>;
}

export function LandscapeArt({ scene, phase, worldSize, genre='folk', genreTransition, onGenreChange }) {
  const artRef=useRef(null);
  const [cloudPulse,setCloudPulse]=useState(false);
  const [cloudWeatherFrom,setCloudWeatherFrom]=useState(null);
  const cloudWeatherTimer=useRef(null);
  const [measuredSize, setMeasuredSize] = useState(() => ({width:window.innerWidth,height:window.innerHeight}));
  const size=worldSize ?? measuredSize;
  const stretch=1440*size.height/(900*size.width);
  const metrics=landscapeMetrics({...size,scene});
  const landmark=landmarkGeometry(scene,size);
  const treeProps=tree=>({habitat:true,stretch,x:tree.x/size.width*1440,y:tree.y/size.height*900,size:tree.scale*900/size.height});
  useEffect(() => {
    const resize = () => {
      const bounds=artRef.current?.getBoundingClientRect();
      if(!bounds?.width)return;
      setMeasuredSize(current=>current.width===bounds.width&&current.height===bounds.height?current:{width:bounds.width,height:bounds.height});
    };
    const observer=new ResizeObserver(resize);
    observer.observe(artRef.current);resize();
    return () => observer.disconnect();
  }, []);
  const night = scene === 'night'||scene==='late-night';
  const jungleSky = JUNGLE_SKIES[scene];
  const arcticSky = ARCTIC_SKIES[scene];
  const darkSky = night || scene === 'jungle-night' || scene === 'jungle-moonlit' || scene === 'arctic-twilight' || scene === 'arctic-aurora';
  const lateNight = scene === 'late-night';
  const weatherMix=cloudWeatherFrom?0:1;
  const oldWeather=cloudWeather[cloudWeatherFrom?.genre??genre];
  const newWeather=cloudWeather[genre];
  const cloudColor=blendColor(oldWeather.color,newWeather.color,weatherMix);
  const cloudOpacity=oldWeather.opacity.map((value,index)=>value+(newWeather.opacity[index]-value)*weatherMix);
  const cloudScale=oldWeather.scale.map((value,index)=>value+(newWeather.scale[index]-value)*weatherMix);
  const pond = scene === 'pond';
  const garden = scene === 'garden';
  const dawn = scene === 'dawn';
  const dusk = scene === 'dusk';
  const celestial = celestialPosition(phase);
  const celestialX = celestial.x * 14.4;
  const celestialY = Math.max(36 * 900 / size.height, celestial.y * 9);
  const celestialRadius = 30 * 900 / size.height;
  const frogPad=habitatAnchor('frog',size);
  const palette = lateNight ? ['#171f35', '#647d83', '#536d73', '#3c655e', '#244a42'] : dusk ? ['#6c88a0','#efb09a','#87978b','#617f72','#3e685d'] : dawn ? ['#879ab8', '#d4e4eb', '#95aeb6', '#7a999d', '#527d7b'] : night ? ['#232b4d', '#79768e', '#465c66', '#345b58', '#234b47'] : pond ? ['#9edbdc', '#f5eed0', '#8ab6a0', '#659d78', '#4d8965'] : garden ? ['#96d9e7', '#f9e9c9', '#a6c399', '#7fb27e', '#54946b'] : ['#8cd3ed', '#fff0ca', '#a4bf8a', '#85ad65', '#60914c'];
  function changeWeather(event) {
    event.stopPropagation();
    setCloudWeatherFrom({genre});
    clearTimeout(cloudWeatherTimer.current);
    cloudWeatherTimer.current=setTimeout(()=>setCloudWeatherFrom(null),280);
    onGenreChange?.();
    setCloudPulse(true);
  }
  useEffect(()=>()=>clearTimeout(cloudWeatherTimer.current),[]);
  return <><svg ref={artRef} className="landscape-art landscape-background" viewBox="0 0 1440 900" preserveAspectRatio="none" role="presentation" aria-hidden="false">
    <defs>
      <linearGradient id={`${scene}-sky`} x2="0" y2="1"><stop stopColor={jungleSky?.[0] ?? arcticSky?.[0] ?? palette[0]} /><stop offset="1" stopColor={jungleSky?.[1] ?? arcticSky?.[1] ?? palette[1]} /></linearGradient>
      <linearGradient id={`${scene}-ground`} x2=".3" y2="1"><stop stopColor={palette[3]} /><stop offset="1" stopColor={palette[4]} /></linearGradient>
      <linearGradient id={`${scene}-water`} x2="0" y2="1"><stop stopColor="#8bc7cb" /><stop offset="1" stopColor="#468f9b" /></linearGradient>
    </defs>
    <path data-name="Sky" fill={`url(#${scene}-sky)`} d="M0 0H1440V900H0Z" />
    {arcticSky && <ArcticSkyDetails scene={scene} />}
    <CelestialArtwork moon={celestial.moon} radius={celestialRadius} x={celestialX} y={celestialY} stretch={stretch} opacity={celestial.opacity} dusk={dusk || scene === 'jungle-canopy' || scene === 'arctic-waterfall'} dawn={dawn || scene === 'jungle-dawn' || scene === 'arctic-dawn'}/>
    {darkSky ? <>
      {Array.from({ length: 28 }, (_, index) => <circle key={index} className="sky-star" cx={(index * 173 + 70) % 1400} cy={65 + (index * 67) % 310} r={index % 3 ? 1.7 : 3} fill="#fff5da" style={{ animationDelay: `${index % 5}s` }} />)}
    </> : <>
      {dusk && <g fill="#fff6d8" opacity=".7"><circle cx="210" cy="105" r="2.5"/><circle cx="420" cy="78" r="2"/><circle cx="800" cy="118" r="2.5"/><circle cx="1250" cy="90" r="2"/></g>}
      <g fill="none" stroke="#638b93" strokeWidth="3" strokeLinecap="round"><path d="M415 142q10-12 20 0q10-12 20 0 M476 170q8-10 16 0q8-10 16 0" /></g>
    </>}
    <g className={`scenery-cloud${cloudPulse?' is-tapped':''}`} {...(onGenreChange?{role:'button',tabIndex:0,'aria-label':t('Change music weather'),onClick:changeWeather,onKeyDown:event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();changeWeather(event);}}}:{'aria-hidden':true})} onAnimationEnd={()=>setCloudPulse(false)} fill={cloudColor}>
      {cloudLayouts(size,scene).map(({x,y,scale},index)=><CloudShape key={index} index={index} x={x/size.width*1440} y={y/size.height*900} stretch={stretch} scale={cloudScale[index]*scale*900/size.height} opacity={cloudOpacity[index]}/>)}
    </g>
    {/* Wishing lanterns rise here, behind the hills. */}
    <svg data-sky-slot="" width="1440" height="900" viewBox={`0 0 ${size.width} ${size.height}`} preserveAspectRatio="none" aria-hidden="true"/>
    {jungleSky ? <JungleTerrain scene={scene} stretch={stretch} /> : arcticSky ? <ArcticTerrain scene={scene} stretch={stretch} landmark={landmark} size={size}/> : <>
    <path data-name="Distant hills" d="M0 403 Q180 269 370 376 T750 378 T1120 349 T1440 366 V900H0Z" fill={palette[2]} />
    <path data-name="Near hills" d="M0 482 Q220 332 474 463 Q699 521 923 417 T1440 481 V900H0Z" fill={palette[3]} />
    <g opacity=".6">{[0, 80, 148, 1270, 1340, 1440].map((position, index) => <Tree key={position} stretch={stretch} x={position} y={465 + index % 2 * 35} size={0.55 + index % 3 * 0.1} color={night ? '#3e5960' : '#6c9b7a'} />)}</g>
    <path data-name="Meadow ground" d="M0 577 Q205 502 423 561 T940 532 T1440 559 V900H0Z" fill={`url(#${scene}-ground)`} />
    {landmark && <path data-name="Doorway path" d={landmark.road} fill={night ? '#71847a' : '#ded5b4'} opacity=".64" />}
    {scene === 'farm' && <>
      <path d="M0 678Q262 580 535 640L331 900H0Z" fill="#adc168" /><path d="M0 730Q226 622 487 675 M0 791Q210 670 433 727 M0 853Q166 749 379 790" stroke="#6e944c" strokeWidth="8" opacity=".45" fill="none" />
      <g data-name="Barn" transform={landmark.transform}><path d="M-118 12H118V154H-118Z" fill="#bf8b77" /><path d="M-143 15L0-108L143 15Z" fill="#7e7770" /><path d="M-111 15L0-79L111 15Z" fill="#cfa28a" /><path data-doorway="true" d="M-41 154V58H41V154" fill="#8b7663" stroke="#e4d8b6" strokeWidth="7" /><path d="M-37 63L37 150 M37 63L-37 150" stroke="#e4d8b6" strokeWidth="5" /><rect x="-17" y="-31" width="34" height="34" fill="#f3dba2" /><path d="M-110 36H-67 M66 36H110" stroke="#d4b59a" strokeWidth="6" /></g>
      <g data-name="Farm fence" stroke="#d9dbb5" strokeWidth="6" opacity=".65" fill="none"><path d="M0 578Q235 537 458 583 M0 607Q235 566 458 612 M1170 587L1440 562 M1170 616L1440 591" />{[24, 91, 158, 225, 292, 359, 426, 1190, 1257, 1324, 1391].map(position => <path key={position} d={`M${position} ${position < 460 ? 550 + Math.abs(230 - position) / 14 : 565}v86`} />)}</g>
    </>}
    {dawn && <>
      <path d="M0 605Q350 548 716 588T1440 585 M0 650Q310 601 620 638T1440 643" stroke="#f1e8d4" strokeWidth="16" opacity=".22" fill="none" />
      <g data-name="Dawn cottage" transform={landmark.transform}>
        <path d="M-125 20H125V155H-125Z" fill="#d5b997" /><path d="M-150 20L0-85L150 20Z" fill="#8e777b" />
        <path d="M-85 56h53v53h-53Z" fill="#e8d394" stroke="#967d67" strokeWidth="5" /><path data-doorway="true" d="M30 155V66H88V155Z" fill="#927d6b" />
        <path d="M-116 45H116M-116 123H116" stroke="#b69d84" strokeWidth="4" />
      </g>
      <g data-name="Dawn fence" stroke="#b9baa0" strokeWidth="5" opacity=".55" fill="none"><path d="M160 665H635M160 698H635" />{[180,260,340,420,500,580,630].map(position => <path key={position} d={`M${position} 640v89`} />)}</g>
      <g fill="#c9d6b4" opacity=".55">{Array.from({ length: 16 }, (_, index) => <ellipse key={index} cx={50 + index * 85} cy={760 + index % 3 * 35} rx="3" ry="2" />)}</g>
    </>}
    {dusk && <>
      <path d="M0 669Q300 581 584 630T1440 604" stroke="#b7c5b0" strokeWidth="8" fill="none" opacity=".35"/>
      <g data-name="Evening cottage" transform={landmark.transform}>
        <path d="M-84 0H84V111H-84Z" fill="#a59788"/><path d="M-104 4L0-66L104 4Z" fill="#56666a"/>
        <rect x="-55" y="36" width="35" height="34" fill="#f1d19a" stroke="#6a7465" strokeWidth="5"/><path data-doorway="true" d="M26 111V41h34v70" fill="#62776d"/>
        <path d="M-37 37v32m-16-16h31" stroke="#6a7465" strokeWidth="3"/>
      </g>
      <g stroke="#345b4e" strokeWidth="4" fill="none">{Array.from({length:7},(_,index)=><path key={index} d={`M${90+index*190} 877q-15-32-5-${50+index%3*12}m5 50q12-24 24-30`}/>)}</g>
      {Array.from({length:8},(_,index)=><circle key={index} className="firefly-light" cx={160+index*145} cy={685+(index*37)%150} r="2.5" fill="#f5db94" style={{animationDelay:`${index%4*.7}s`}}/>)}
    </>}
    {garden && <>
      <g data-name="Garden cottage" transform={landmark.transform}><rect x="-117" y="0" width="234" height="178" rx="5" fill="#ded2b2" /><path d="M-150 12L0-103L150 12Z" fill="#a98578" /><path d="M-133 9L0-86L133 9" fill="none" stroke="#c5a68b" strokeWidth="8" /><rect data-doorway="true" x="29" y="77" width="53" height="101" rx="24" fill="#68918c" /><circle cx="68" cy="132" r="4" fill="#f7d584" /><rect x="-84" y="47" width="62" height="62" rx="3" fill="#9ab9bb" stroke="#e6ddc4" strokeWidth="8" /><path d="M-53 49V108 M-82 78H-25" stroke="#e6ddc4" strokeWidth="5" /><path d="M-100 118H-5L-13 140H-93Z" fill="#ba7366" /><g fill="#75935f"><circle cx="-82" cy="115" r="14" /><circle cx="-54" cy="114" r="17" /><circle cx="-28" cy="115" r="13" /></g></g>
      <path d="M230 789Q415 699 576 770L581 820Q386 763 244 838Z" fill="#466d52" />
      {Array.from({ length: 10 }, (_, index) => <g key={index} transform={`translate(${255 + index * 29} ${780 + Math.sin(index) * 18})`}><path d="M0 0v-27m0 14q-15-16-17-1m17-7q15-16 18-4" fill="none" stroke="#40724e" strokeWidth="3" /><circle cy="-29" r="9" fill={['#f3a5a3', '#fff0b0', '#d8b7dd'][index % 3]} /><circle cy="-29" r="3" fill="#dc9955" /></g>)}
      <g data-name="Bee flower patch" transform={`translate(950 794) scale(${stretch} 1)`} fill={ART.pink} stroke={ART.leafShade} strokeWidth="3">
        {[-27,0,27].map((x,index)=><g key={x} transform={`translate(${x} ${index%2*10})`}><path d="M0 16V-8m0 12l-10-6m10-1l10-7" fill="none"/><circle cy="-13" r="8" stroke="none"/><circle cy="-13" r="3" fill={ART.gold} stroke="none"/></g>)}
      </g>
    </>}
    {pond && <>
      <path d="M404 579 Q692 525 1052 605 T1310 780 L1440 900 H198 Q270 829 305 792 Q345 758 305 715 Q347 642 404 579Z" fill="#afc99a" />
      <path data-name="Pond water" d="M426 600 Q698 551 1037 621 T1285 791 L1390 900 H249 Q313 835 352 797 Q400 755 349 716 Q379 653 426 600Z" fill={`url(#${scene}-water)`} />
      <g className="pond-reflections" stroke="#d1eee2" strokeWidth="4" strokeLinecap="round" opacity=".45"><path d="M480 652h98 M843 684h110 M540 758h127 M1090 803h108 M759 857h143 M1025 730h47 M378 822h59" /></g>
      <g fill={ART.leafShade}><ellipse data-name="Frog lily pad" cx={frogPad.x/size.width*1440} cy={frogPad.y/size.height*900} rx={Math.max(24,40*metrics.unit)/size.width*1440} ry={Math.max(4,8*metrics.unit)/size.height*900}/><ellipse cx="675" cy="787" rx="43" ry="13" /><ellipse cx="1030" cy="717" rx="35" ry="10" /><ellipse cx="1133" cy="846" rx="48" ry="14" /></g>
      <g fill="#f5c2cc"><path d="M659 785q-3-33 16-13q16-27 25 6Z" /><path d="M1017 715q-6-24 12-14q14-20 25 11Z" /></g>
      <g stroke="#486f49" strokeWidth="5" fill="none">{[285, 311, 338, 362, 1202, 1231, 1254].map((position, index) => <path key={position} d={`M${position} 742q${index % 2 ? 23 : -20}-35 5-${65 + index % 3 * 18}`} />)}</g>
      <g stroke="#886e4c" strokeWidth="12" strokeLinecap="round"><path d="M290 658v22 M316 640v23 M343 627v24 M1207 635v28 M1259 647v23" /></g>
    </>}
    {lateNight && <g className="moonlit-meadow-art">
      <path d="M860 510Q700 578 899 632T775 760Q650 822 1080 900H1440Q980 796 1000 760Q1230 666 990 620T887 510Z" fill="#78a4a8" />
      <path d="M860 510Q700 578 899 632T775 760Q650 822 1080 900" fill="none" stroke="#b1c7b1" strokeWidth="12" opacity=".55" />
      <g className="pond-reflections" stroke="#d8e6cf" strokeWidth="4" strokeLinecap="round" opacity=".65"><path d="M834 577h51m10 58h92m-50 50h71m-151 67h69m-22 58h104m26 48h126" /></g>
      <g transform={`translate(215 631) scale(${stretch} 1)`}>
        <path d="M-18 0Q23-99 5-243L24-244Q44-105 4 0Z" fill="#797d72" />
        <path d="M9-167q-77-113-134-3m140-44q90-75 141 22" fill="none" stroke="#797d72" strokeWidth="9" />
        <path d="M-153-128Q-151-302 4-290Q170-308 173-123Q109-185 24-182Q-81-172-153-128Z" fill="#396b64" />
        <g stroke="#81a293" strokeWidth="7" opacity=".65" fill="none">{[-124,-91,-58,-25,40,73,106,139].map((position,index) => <path key={position} d={`M${position} -190q-19 70 -8 ${103 + index % 3 * 25}`} />)}</g>
      </g>
      <g transform={`translate(1160 535) scale(${stretch * .7} .7)`}>
        <path d="M-17 0L0-195H19L12 0Z" fill="#6a786e" />
        <path d="M-140-90Q-137-251 9-241Q146-255 153-83Q72-137 11-137Q-65-128-140-90Z" fill="#365f5b" />
        <g stroke="#739184" strokeWidth="6" fill="none">{[-100,-60,-20,30,70,110].map(position => <path key={position} d={`M${position} -157q-12 43 -8 105`} />)}</g>
      </g>
      <g transform={`translate(540 735) scale(${stretch} 1)`}>
        <ellipse rx="102" ry="17" fill="#183c35" opacity=".5" />
        <path d="M-84-9Q-52-60 8-36L92-5Q52 12-84-9Z" fill="#78877e" /><path d="M-63-12q40-22 95 0" stroke="#b4bd9e" strokeWidth="5" fill="none" />
        <g fill="#bf9879">{[-67,-33,10,57,92].map((position,index) => <path key={position} d={`M${position} ${index % 2 * 12}q-15-22 12-14q13 13-12 14Z`} />)}</g>
      </g>
      <g fill="#e1e6c8" stroke="#92b399" strokeWidth="2">{[75,130,340,398,1110,1200,1308,1375].map((position,index) => <g key={position} transform={`translate(${position} ${790 + index % 3 * 32}) scale(${stretch} 1)`}><path d="M0 20v-32m0 20q-16-15-20-4m20-5q12-18 22-9" fill="none" /><path d="M0-8q-24-4-15-18q12-8 15 5q4-18 16-8q9 13-16 21Z" /><circle cy="-14" r="3" fill="#e8c780" stroke="none" /></g>)}</g>
    </g>}
    {night && !lateNight && <>
      <g fill="#283e46">{[80, 164, 250, 1210, 1300, 1400].map((position, index) => <path key={position} d={`M${position} ${310 + index % 2 * 50}l-68 178h40l-61 89h178l-61-89h40Z`} />)}</g>
      <g data-name="Night cottage" transform={landmark.transform}><path d="M-115 0H115V159H-115Z" fill="#8d7068" /><path d="M-145 8L0-100L145 8Z" fill="#39454c" /><path d="M-110 29H110 M-110 61H110 M-110 93H110 M-110 125H110" stroke="#72595b" strokeWidth="5" /><rect x="-78" y="48" width="57" height="58" rx="2" fill="#f9d990" stroke="#51464d" strokeWidth="7" /><path d="M-49 49V104 M-77 77H-23" stroke="#51464d" strokeWidth="5" /><path data-doorway="true" d="M29 159V61Q56 30 83 61V159" fill="#51464d" /><path d="M72-56V-108H96V-36" fill="#72595b" /></g>
      {Array.from({ length: 10 }, (_, index) => <circle key={index} className="firefly-light" cx={90 + index * 130} cy={650 + (index * 59) % 210} r="3" fill="#f4dd8f" style={{ animationDelay: `${index % 4 * 0.6}s` }} />)}
    </>}
    <g fill={night ? '#6c8b76' : '#b7cd83'} opacity=".30">{Array.from({ length: 23 }, (_, index) => {
      const x = index * 67;
      return scene === 'farm' && x >= 1170 && x <= 1420 ? null : <path key={index} d={`M${x} ${820 + (index * 31) % 80}l-4-12l8 9l5-14l-1 17Z`} />;
    })}</g>
    </>}

  </svg>
    {scene !== 'late-night' && !arcticSky && <svg className="landscape-art landscape-foreground" viewBox="0 0 1440 900" preserveAspectRatio="none" role="presentation" aria-hidden="true">
      {jungleSky ? <>
        <JungleTree {...treeProps(metrics.leftTree)} scene={scene} />
        <JungleTree {...treeProps(metrics.rightTree)} scene={scene} />
      </> : <>
        <Tree {...treeProps(metrics.leftTree)} color={night ? '#3d625c' : '#719875'}/>
        <Tree {...treeProps(metrics.rightTree)} color={night ? '#496d62' : '#86a07c'}/>
      </>}
    </svg>}
  </>;
}
