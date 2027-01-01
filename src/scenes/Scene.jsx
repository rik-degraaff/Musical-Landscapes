import {EventObjects} from '../components/Events';
import {t} from '../i18n/index.js';
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { FarmScene } from './FarmScene';
import { GardenScene } from './GardenScene';
import { PondScene } from './PondScene';
import { NightScene } from './NightScene';
import { LateNightScene } from './LateNightScene';
import { DawnScene } from './DawnScene';
import { DuskScene } from './DuskScene';
import { CelestialControl, useCelestialPhase } from './CelestialControl';
import { LandscapeArt } from './LandscapeArt';
import { ObjectArt } from './ObjectArt';
import { ReactionEffects } from './ReactionEffects';
import { REACTIONS, reactionCss } from './reactions';
import './scene-art.css';
import './object-placement.css';
import { WATER_DROP_TIMES, WATER_DROP_FALL, WATER_DURATION } from '../audio/sceneSounds';
import {SCENE_ROOTS} from '../utils/dayCycle';
import {sceneObjectPair,visitorRoll} from '../utils/sceneVisitors';
import {sceneObjectStyle, OBJECT_PLACEMENT} from '../utils/sceneComposition';
import {JUNGLE_SCENES,ARCTIC_SCENES} from '../data/environments';

export const SCENES = [
  { id:'farm', name:'Sunny Farm', root:SCENE_ROOTS.farm, component:FarmScene },
  { id:'garden', name:'Little Garden', root:SCENE_ROOTS.garden, component:GardenScene },
  { id:'pond', name:'Pond Meadow', root:SCENE_ROOTS.pond, component:PondScene },
  { id:'dusk', name:'Evening Meadow', root:SCENE_ROOTS.dusk, component:DuskScene },
  { id:'night', name:'Sleepy Night', root:SCENE_ROOTS.night, component:NightScene },
  { id:'late-night', name:'Moonlit Meadow', root:SCENE_ROOTS.lateNight, component:LateNightScene },
  { id:'dawn', name:'First Light', root:SCENE_ROOTS.dawn, component:DawnScene },
  ...Object.entries({...JUNGLE_SCENES,...ARCTIC_SCENES}).map(([id,{name,root,residents}])=>({
    id, name, root, component:({audio})=><SceneObjects scene={id} audio={audio} objects={residents}/>,
  })),
];

export const ScenePreviewContext = createContext(null);
const SceneLayoutContext = createContext(null);
/** The longest pause, in milliseconds, between the two taps that ask for an object's name. */
export const DOUBLE_TAP = 400;

export function SceneObjects({scene,objects,audio}) {
  const preview = useContext(ScenePreviewContext);
  const [pair]=useState(()=>sceneObjectPair(scene,objects,preview === null ? visitorRoll() : preview));
  return <>{pair.map((object,index)=><InteractiveObject key={`${index}:${object.sound}`} audio={audio} {...object} className={`${object.className}${object.slot!==undefined?' visitor-object':''}`}/>)}</>;
}

export function InteractiveObject({ sound, audio, label, className='', onActivate, controlRef }) {
  const size = useContext(SceneLayoutContext);
  const [taps, setTaps] = useState(0);
  const [pulse, setPulse] = useState(false);
  const [startsAt, setStartsAt] = useState(0);
  const activate = useRef(onActivate);
  activate.current = onActivate;
  const activation = useRef(null);
  useEffect(() => () => clearTimeout(activation.current), []);
  const tap = (e) => {
    e.stopPropagation();
    if(onActivate){
      // Wait for a possible second tap, which asks for the object's name instead.
      const second = activation.current !== null;
      clearTimeout(activation.current);
      activation.current = null;
      if(e.detail === 0) onActivate();
      else if(!second) activation.current = setTimeout(() => { activation.current = null; activate.current?.(); }, DOUBLE_TAP);
      return;
    }
    const playback = audio?.playSceneSound(sound);
    setStartsAt(playback?.startsAt ?? performance.now());
    setTaps(value => value + 1);
    setPulse(true);
  };
  const delay = Math.max(-0.1, (startsAt - performance.now()) / 1000);
  return <>{REACTIONS[sound] && <style href={`reaction-${sound}`} precedence="reactions">{reactionCss(sound)}</style>}<button ref={controlRef} type="button" aria-label={t(label)} aria-haspopup={onActivate?'dialog':undefined} title={t(label)} data-sound={sound} data-habitat={OBJECT_PLACEMENT[sound]?.habitat} style={size?sceneObjectStyle(sound,size):undefined} className={`interactive-object ${className} ${pulse?'is-tapped':''}`} onClick={tap}>
    <span key={taps} className={`object-reaction ${pulse ? 'reacting' : ''}`} style={sound === 'water' ? { animationDuration: `${WATER_DURATION}s`, animationDelay: `${delay}s` } : undefined} onAnimationEnd={event => { if(event.target === event.currentTarget) setPulse(false); }}><ObjectArt type={sound} /></span>
    {pulse && (sound === 'water' ? <svg key={`effect-${taps}`} className="object-effect water-drops" viewBox="0 0 160 140" aria-hidden="true">
      {WATER_DROP_TIMES.map(impact => <g key={impact}>
        <path className="falling-drop" d="M106 73q-7 10 0 10q7 0 0-10Z" style={{ animationDuration: `${WATER_DROP_FALL}s`, animationDelay: `${delay + impact - WATER_DROP_FALL}s` }} />
        <ellipse className="drop-ripple" cx="106" cy="128" rx="12" ry="3" style={{ animationDelay: `${delay + impact}s` }} />
      </g>)}
    </svg> : <ReactionEffects key={`effect-${taps}`} type={sound}/>)}
  </button></>;
}

export function Scene({ worldSize, sceneIndex, playing, audio, onRotate, onGenreChange, genre='folk', genreTransition, onCelestialSettled, showBike, onOpenMap, bikeRef }) {
  const sceneRef = useRef(null);
  const advanceRef = useRef(onRotate);
  const pointerAdvanced = useRef(false);
  advanceRef.current = onRotate;
  const scene = SCENES[sceneIndex];
  const SceneComponent = scene.component;
  const {phase,settled} = useCelestialPhase(scene.id,onCelestialSettled);
  const sceneAudio = { playSceneSound: (type) => audio?.playSceneSound(type) };
  useEffect(() => {
    if(!onRotate)return;
    function handleCelestialTap(event) {
      // A tap advances on pointerdown. Its own click belongs to that tap even if
      // the finger drifts, so it must never count as a second tap.
      if (event.type === 'pointerdown') pointerAdvanced.current = false;
      else if (pointerAdvanced.current && event.detail > 0) {
        pointerAdvanced.current = false;
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      const sceneElement = sceneRef.current;
      const world = sceneElement?.parentElement;
      if (!world?.contains(event.target) || event.target.closest?.('.mixer,.performance-panel,.top-bar,.scenery-cloud')) return;
      const control = sceneElement.querySelector('.celestial-control');
      if (!control) return;
      const bounds = control.getBoundingClientRect();
      const x = event.clientX - (bounds.left + bounds.width / 2);
      const y = event.clientY - (bounds.top + bounds.height / 2);
      if ((event.type !== 'pointerdown' || event.isPrimary) && (event.target.closest?.('.celestial-control') || Math.hypot(x, y) <= bounds.width / 2)) {
        if (event.type === 'pointerdown') {
          event.preventDefault();
          event.stopImmediatePropagation();
          pointerAdvanced.current = true;
          advanceRef.current();
          return;
        }
        event.preventDefault();
        event.stopImmediatePropagation();
        advanceRef.current();
      }
    }
    document.addEventListener('pointerdown', handleCelestialTap, true);
    document.addEventListener('click', handleCelestialTap, true);
    return () => {
      document.removeEventListener('pointerdown', handleCelestialTap, true);
      document.removeEventListener('click', handleCelestialTap, true);
    };
  }, [Boolean(onRotate)]);
  return <div ref={sceneRef} className={`scene scene-${scene.id}`}>
    <LandscapeArt key={scene.id} worldSize={worldSize} scene={scene.id} phase={phase} genre={genre} genreTransition={genreTransition} onGenreChange={onGenreChange}/>
    <SceneLayoutContext.Provider value={worldSize?{...worldSize,scene:scene.id}:null}>
      <SceneComponent key={`${scene.id}-objects-${playing?'play':'menu'}`} audio={sceneAudio} />
      {showBike&&<InteractiveObject sound="bikeBell" label={t('Open travel map with the bicycle')} audio={sceneAudio} onActivate={onOpenMap} controlRef={bikeRef}/>}
      {playing&&<EventObjects key={scene.id} scene={scene.id} audio={sceneAudio} size={worldSize} onPlaced={onCelestialSettled}/>}
    </SceneLayoutContext.Provider>
    {onRotate&&<CelestialControl scene={scene.id} phase={phase} settled={settled} />}
  </div>;
}
