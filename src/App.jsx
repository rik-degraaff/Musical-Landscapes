import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import { AVAILABLE_INSTRUMENTS as INSTRUMENTS,INSTRUMENT_SLOTS } from './utils/music';
import { Instrument } from './components/Instrument';
import { Mixer } from './components/Mixer';
import { StartScreen } from './components/StartScreen';
import { Scene, SCENES, DOUBLE_TAP } from './scenes/Scene';
import { AudioEngine } from './audio/AudioEngine';
import {ENVIRONMENTS,HOME_ENVIRONMENT,sceneEnvironment} from './data/environments';
import {TravelMap} from './scenes/TravelMap';
import {SettingsButton} from './components/GameButtons';
import { YoungMusician } from './components/YoungMusician';
import { PerformancePanel } from './components/PerformancePanel';
import { slidePosition } from './utils/performance';
import { cloudLayouts } from './utils/sceneComposition';
import './components/controls.css';
import { LandscapeGuard, requestLandscape } from './components/LandscapeGuard';
import {Metronome} from './components/Metronome';
import {PracticeVisitNotice,PracticeVisitTrigger} from './components/PracticeVisitNotice';
import {PracticeRoom} from './components/PracticeRoom';
import {ParentGuide} from './components/ParentGuide';
import {ChildEditor} from './components/ChildEditor';
import {CaregiverHelp,HelpButton} from './components/CaregiverHelp';
import {editChild,removeChild} from './utils/children';
import {useAppUpdates} from './components/useAppUpdates.js';
import {resetSoundMix} from './utils/settings.js';
import {useFamily} from './components/useFamily.js';
import {useCaregiver} from './components/useCaregiver.js';
import savedVisuals from './data/visual-overrides.json';
import {instrumentHome} from './utils/responsiveVisuals.js';
import {GuideReader} from './components/Guides';
import {WhatsNew} from './components/WhatsNew';
import {describeObject,visibleScenery,SCENERY_OBJECTS} from './components/SceneryGuide';
import {ObjectBubble,ObjectDialog} from './components/ObjectName';
import {useLearning} from './components/useLearning';
import {GUIDES,childLearning,guideStatus,hasPracticeReminder,hasUnreadNews,readNews,hasReadPracticeIntro,isPracticeEnabled,nextHint,notePracticeVisit,setPracticeEnabled,updateHint} from './utils/learning';
import {useLearningClock} from './components/useLearningClock';
import {LearningBeacon,LearningHint} from './components/LearningHint';
import {useInstallation} from './components/useInstallation';
import {SoundHelp,SoundHelpButton} from './components/SoundHelp';
import {useEdition} from './components/EditionContext.js';
import {useTrialPreferences} from './components/useTrialPreferences.js';
import {SCENE_VISITORS} from './utils/sceneVisitors.js';
import {TRIAL_SCENES,editionAllowsTravel} from './utils/editions.js';
import {SCENE_SOUNDS} from './audio/sceneSounds.js';
import {eventSounds} from './data/events.js';
import {t,useLanguage} from './i18n/index.js';

const sceneIndexFor=id=>SCENES.findIndex(scene=>scene.id===id);
const trialSceneSounds=['moo','tractor','bell','owl',...TRIAL_SCENES.flatMap(scene=>SCENE_VISITORS[scene].map(visitor=>visitor.sound))];

function initialInstruments(selected, preview = false,catalog=INSTRUMENTS) {
  const size = {width:window.innerWidth,height:window.innerHeight};
  return Object.fromEntries(Object.entries(catalog).map(([name,value])=>{
    const home = {...value,...(selected.includes(name)?INSTRUMENT_SLOTS[selected.indexOf(name)]:{})};
    return [name,{...(preview?home:instrumentHome(savedVisuals,name,home,size)),active:false}];
  }));
}

export default function App({developmentPreview}={}) {
  useLanguage();
  const {trial,catalog,openMembership,membershipOpen}=useEdition();
  const trialPreferences=useTrialPreferences(trial);
  const audioRef = useRef(developmentPreview?.audio ?? null);
  const [started,setStarted] = useState(Boolean(developmentPreview)&&developmentPreview.playing!==false);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState(null);
  const [sceneIndex,setSceneIndex] = useState(developmentPreview?.sceneIndex ?? 0);
  const scene=SCENES[sceneIndex];
  const environmentId=sceneEnvironment(scene.id);
  const environment=ENVIRONMENTS[environmentId];
  const [genre,setGenre] = useState(environment.defaultGenre);
  const [performanceRoot,setPerformanceRoot] = useState(scene.root);
  const [mapOpen,setMapOpen] = useState(false);
  const bikeRef=useRef(null);
  const restoreBikeFocus=useRef(false);
  const [harmonyPlan,setHarmonyPlan] = useState(null);
  const weatherPlanRef=useRef(null);
  const practiceActive=useRef(false);
  const [mixer,setMixer] = useState(false);
  const [metronomeOpen,setMetronomeOpen] = useState(false);
  const [practice,setPractice]=useState(null);
  const [parentGuide,setParentGuide]=useState(false);
  const [editingId,setEditingId]=useState(null);
  const [help,setHelp]=useState(null);
  const [soundHelp,setSoundHelp]=useState(false);
  const [audioStatus,setAudioStatus]=useState('unavailable');
  const [guideView,setGuideView]=useState(null);
  const [practiceNoticeId,setPracticeNoticeId]=useState(null);
  const [deferredPracticeNotices,setDeferredPracticeNotices]=useState(()=>new Set());
  const [newsOpen,setNewsOpen]=useState(false);
  const [newsDeferred,setNewsDeferred]=useState(false);
  const [naming,setNaming]=useState(null);
  const [objectView,setObjectView]=useState(null);
  const lastObjectTap=useRef(null);
  const [hintView,setHintView]=useState(null);
  const learning=useLearning(Boolean(developmentPreview),trial);
  const installation=useInstallation();
  const profiles=useFamily(developmentPreview,trial);
  const {family,selectedChild}=profiles;
  const settings=trialPreferences?.settings??profiles.settings;
  const musician=trial?{age:trialPreferences.age,settings}:selectedChild;
  const caregiver=useCaregiver(profiles.initial,Boolean(developmentPreview));
  const saveWarning=Boolean(profiles.error||caregiver.error||learning.error||trialPreferences?.error);
  const [sceneVolume,setSceneVolume] = useState(-4);
  const mixerTap = useRef(null);
  const [instruments,setInstruments] = useState(()=>initialInstruments(settings.selected,Boolean(developmentPreview),catalog));
  const stateRef = useRef(instruments);
  const drag = useRef(null);
  const startInProgress = useRef(false);
  const worldRef = useRef(null);
  const [worldSize,setWorldSize] = useState(()=>({width:window.innerWidth,height:window.innerHeight}));
  const equippedRef = useRef(null);
  const [equipped,setEquipped] = useState(null);
  const [hasEquipped,setHasEquipped]=useState(false);
  const [hasPracticed,setHasPracticed]=useState(false);
  const [dragging,setDragging] = useState(null);
  const [nearChild,setNearChild] = useState(false);
  const startupState=useRef({settings,sceneIndex});
  const mounted=useRef(false);
  const activeLandscape=started&&!loading&&!mixer&&!metronomeOpen&&!practice&&!parentGuide&&!editingId&&!help&&!soundHelp&&!guideView&&!practiceNoticeId&&!membershipOpen&&!developmentPreview&&!mapOpen&&!objectView;
  const showBike=started&&editionAllowsTravel(trial)&&scene.id===environment.scenes[0];
  const soundMuted=started&&sceneVolume<=-60&&settings.selected.every(name=>instruments[name].volume<=-60);
  const learningActive=activeLandscape&&!hintView;
  const practiceEnabled=trial||isPracticeEnabled(learning.state,selectedChild?.id);
  const pendingPracticeChild=!started&&!loading&&[selectedChild,...family.children].find(child=>
    child&&!deferredPracticeNotices.has(child.id)&&hasPracticeReminder(learning.startup,learning.state,child.id));
  const showRoomNotice=practice&&selectedChild&&practiceEnabled&&!developmentPreview&&
    !deferredPracticeNotices.has(selectedChild.id)&&!hasReadPracticeIntro(learning.state,selectedChild.id);
  // Only someone who already used FarmJam before this launch has news to catch up on.
  const [returning]=useState(()=>!developmentPreview&&(trial?Boolean(trialPreferences.age):family.children.length>0));
  const [newHere]=useState(()=>!returning&&!developmentPreview&&!saveWarning);
  const settledIn=trial?Boolean(trialPreferences.age):family.children.length>0;
  useEffect(()=>{if(newHere&&settledIn)learning.change(readNews);},[newHere,settledIn,learning.change]);
  const showNews=!started&&!loading&&returning&&!newsDeferred&&!learning.error&&hasUnreadNews(learning.state);
  const practiceNoticeChild=family.children.find(child=>child.id===practiceNoticeId);
  const suggestion=nextHint(learning.state,selectedChild);
  useEffect(()=>{if(selectedChild&&(!childLearning(learning.state,selectedChild.id).enabled||hintView?.id==='practice'&&!practiceEnabled))setHintView(null);},[learning.state,selectedChild,hintView,practiceEnabled]);
  useLearningClock({active:activeLandscape,childId:selectedChild?.id,change:learning.change});
  useEffect(()=>{
    if(learningActive&&suggestion&&!childLearning(learning.state,selectedChild.id).hints[suggestion.id]?.suggested){
      learning.change(state=>updateHint(state,selectedChild.id,suggestion.id,{suggested:true}));
    }
  },[learningActive,suggestion,learning.state,selectedChild,learning.change]);
  useEffect(()=>{if(!activeLandscape)setNaming(null);},[activeLandscape,scene.id]);
  useAppUpdates({started,loading,parentGuide:parentGuide||mixer||membershipOpen||soundHelp||Boolean(guideView)||Boolean(hintView)||Boolean(editingId)||Boolean(help)||Boolean(practiceNoticeChild)||newsOpen||Boolean(objectView)||saveWarning});

  function discovered(id,coached=false) {
    if(!started||!selectedChild||developmentPreview)return;
    if(!coached&&hintView?.id===id&&['equip','practice'].includes(id))return;
    learning.change(state=>childLearning(state,selectedChild.id).hints[id]?.completed?state:updateHint(state,selectedChild.id,id,{completed:true}));
    if(['tap','landscape','weather'].includes(id))setHintView(current=>current?.id===id?null:current);
  }

  useEffect(()=>{ stateRef.current=instruments; },[instruments]);
  useLayoutEffect(()=>{startupState.current={settings,sceneIndex,genre};},[settings,sceneIndex,genre]);
  useEffect(()=>{mounted.current=true;return ()=>{mounted.current=false;audioRef.current?.dispose();};},[]);
  useEffect(()=>{if(developmentPreview)setSceneIndex(developmentPreview.sceneIndex);},[developmentPreview?.sceneIndex]);
  useLayoutEffect(()=>{
    if(!mapOpen&&restoreBikeFocus.current){
      bikeRef.current?.focus({preventScroll:true});
      restoreBikeFocus.current=false;
    }
  },[mapOpen]);
  useEffect(()=>{
    if(audioRef.current)audioRef.current.updatePerformanceSettings(settings.instruments);
  },[settings]);

  async function start() {
    if(trial&&!trialPreferences.age)return;
    if(!trial&&!selectedChild){setParentGuide(true);return;}
    if(startInProgress.current) return;
    requestLandscape();
    startInProgress.current=true;
    setLoading(true); setError(null);
    try {
      if(!audioRef.current)audioRef.current = new AudioEngine({...(trial?{instruments:settings.selected}:{}),sceneSounds:[...(trial?trialSceneSounds:SCENE_SOUNDS),...eventSounds()]});
      const engine=audioRef.current;
      engine.onAudioStatus=status=>{if(mounted.current&&audioRef.current===engine)setAudioStatus(status);};
      engine.onSceneKeyChange=root=>{if(mounted.current&&audioRef.current===engine)setPerformanceRoot(root);};
      engine.onHarmonyChange=plan=>{if(mounted.current&&audioRef.current===engine&&!practiceActive.current){if(plan)weatherPlanRef.current=plan;setHarmonyPlan(plan);}};
      engine.onActiveChange=(name,active)=>{
          if(!mounted.current||audioRef.current!==engine)return;
          const next={...stateRef.current,[name]:{...stateRef.current[name],active}};
          stateRef.current=next;setInstruments(next);
      };
      await engine.init();
      if(!mounted.current||audioRef.current!==engine)return;
      engine.updatePerformanceSettings(startupState.current.settings.instruments);
      engine.setGenre(startupState.current.genre);
      engine.setSceneKey(SCENES[startupState.current.sceneIndex].root);
      setPerformanceRoot(engine.playbackRoot);
      setHarmonyPlan(engine.harmonyPlan??null);
      weatherPlanRef.current=engine.harmonyPlan??null;
      setStarted(true);
      setAudioStatus(engine.audioStatus);
    }
    catch(e) { if(mounted.current){console.error(e);setAudioStatus('blocked');setError('The sound engine could not start. Try tapping play again, or tap the speaker symbol for sound help.');} }
    finally { startInProgress.current=false;if(mounted.current)setLoading(false); }
  }

  function toggle(name) {
    if(!started) return;
    discovered('tap');
    const next = !stateRef.current[name].active;
    const nextState = {...stateRef.current,[name]:{...stateRef.current[name],active:next}};
    stateRef.current=nextState; setInstruments(nextState);
    audioRef.current.setInstrumentActive(name,next);
  }

  function volume(name,value) {
    const next={...stateRef.current,[name]:{...stateRef.current[name],volume:Number(value)}};
    stateRef.current=next; setInstruments(next);
    audioRef.current.setVolumes({[name]:Number(value)});
  }

  function restoreSound() {
    const reset=resetSoundMix(stateRef.current);
    stateRef.current=reset.instruments;setInstruments(reset.instruments);
    audioRef.current?.setVolumes(reset.volumes);
    changeSceneVolume(reset.sceneVolume);
  }

  function openSoundHelp() {
    window.dispatchEvent(new Event('farmjam-input-reset'));
    setSoundHelp(true);
  }

  function arrangeSelection(next) {
    const changed=next.selected.some((name,index)=>name!==settings.selected[index]);
    if(changed) {
      if(equippedRef.current&&!next.selected.includes(equippedRef.current))equip(null);
      for(const name of settings.selected)if(!next.selected.includes(name))audioRef.current?.setInstrumentActive(name,false);
      const positions={...stateRef.current};
      next.selected.forEach((name,index)=>{if(settings.selected[index]!==name){
        const fallback=INSTRUMENT_SLOTS[index];
        const home=developmentPreview?fallback:instrumentHome(savedVisuals,name,fallback,{width:window.innerWidth,height:window.innerHeight});
        positions[name]={...positions[name],...home};
      }});
      stateRef.current=positions;setInstruments(positions);
    }
  }

  function updateSettings(next) {
    if(trial){trialPreferences.updateSettings(next);return;}
    const saved=profiles.updateSettings(next);
    arrangeSelection(saved.settings);
  }

  function resetInstruments(nextSettings) {
    const next=initialInstruments(nextSettings.selected,Boolean(developmentPreview));
    stateRef.current=next;setInstruments(next);
  }

  function selectChild(id) {
    const next=profiles.selectChild(id);
    if(next)resetInstruments(next.settings);
  }

  function addChild(draft) {
    const next=profiles.addChild(draft);if(!next)return false;
    const child=next.family.children.find(value=>value.id===next.family.selectedId);
    resetInstruments(next.settings);
    caregiver.update(child.profile.parent);
    setParentGuide(false);return true;
  }

  function retrySave() {
    if(learning.error)learning.retry();
    caregiver.retry();
    if(trial){trialPreferences.retry();return;}
    const retried=profiles.retry();
    if(retried?.recovered){
      const {snapshot}=retried;
      caregiver.recoverFamily(snapshot);
      if(started)arrangeSelection(snapshot.settings);
      if(!started)resetInstruments(snapshot.settings);
    }
  }

  function saveFamily(nextFamily) {
    const next=profiles.saveFamily(nextFamily);if(!next)return false;
    const removed=family.children.filter(child=>!nextFamily.children.some(next=>next.id===child.id)).map(child=>child.id);
    if(removed.length)learning.change(state=>({...state,children:Object.fromEntries(Object.entries(state.children).filter(([id])=>!removed.includes(id)))}));
    resetInstruments(next.settings);
    return true;
  }

  function pointerDown(e,name) {
    if(e.pointerType==='mouse' && e.button!==0) return;
    if(drag.current) return;
    const rect=e.currentTarget.getBoundingClientRect();
    drag.current={name,id:e.pointerId,startX:e.clientX,startY:e.clientY,baseX:rect.left+rect.width/2,baseY:rect.top+rect.height/2,moved:false};
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function changeSceneVolume(value) {
    const next = Number(value);
    setSceneVolume(next);
    audioRef.current?.setSceneVolume(next);
  }

  function activateMixer() {
    setMetronomeOpen(false);
    if(mixer) {
      setMixer(false);
      mixerTap.current=null;
      return;
    }
    const now=performance.now();
    if(mixerTap.current!==null && now-mixerTap.current<=450) {
      setMixer(true);
      mixerTap.current=null;
    } else mixerTap.current=now;
  }
  function pointerMove(e,name) {
    const d=drag.current;
    if(!d || d.name!==name || d.id!==e.pointerId) return;
    const dx=e.clientX-d.startX,dy=e.clientY-d.startY;
    if(Math.hypot(dx,dy)>(e.pointerType==='touch'?12:7)) d.moved=true;
    if(!d.moved) return;
    setDragging(name);
    const world=worldRef.current.getBoundingClientRect();
    const x=Math.max(5,Math.min(95,(d.baseX+dx-world.left)/world.width*100));
    const y=Math.max(15,Math.min(90,(d.baseY+dy-world.top)/world.height*100));
    const child=document.getElementById('young-musician').getBoundingClientRect();
    setNearChild(e.clientX>=child.left-20&&e.clientX<=child.right+20&&e.clientY>=child.top-15&&e.clientY<=child.bottom+15);
    const nextState={...stateRef.current,[name]:{...stateRef.current[name],x,y}};
    stateRef.current=nextState; setInstruments(nextState);
  }
  function pointerUp(e,name) {
    const d=drag.current;
    if(!d || d.name!==name || d.id!==e.pointerId) return;
    if(d.moved) {
      const child=document.getElementById('young-musician').getBoundingClientRect();
      const dropped=e.clientX>=child.left-20&&e.clientX<=child.right+20&&e.clientY>=child.top-15&&e.clientY<=child.bottom+15;
      if(dropped) equip(name);
      else {
        if(equippedRef.current===name) equip(null,false);
        requestAnimationFrame(()=>settle(name));
      }
    } else toggle(name);
    drag.current=null;
    setDragging(null);setNearChild(false);
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch {}
  }

  function pointerCancel(e) {
    if(drag.current?.id===e.pointerId) { const name=drag.current.name;drag.current=null;setDragging(null);setNearChild(false);requestAnimationFrame(()=>settle(name)); }
  }

  function equip(name, resetPrevious=true) {
    if(!started) return;
    if(name)discovered('equip');
    if(name)setHasEquipped(true);
    const previous=equippedRef.current;
    equippedRef.current=name;setEquipped(name);
    audioRef.current.setManualInstrument(name);
    if(previous&&previous!==name&&resetPrevious) {
      const fallback=INSTRUMENT_SLOTS[settings.selected.indexOf(previous)]??INSTRUMENTS[previous];
      const home=developmentPreview?fallback:instrumentHome(savedVisuals,previous,fallback,{width:window.innerWidth,height:window.innerHeight});
      const next={...stateRef.current,[previous]:{...stateRef.current[previous],x:home.x,y:home.y}};
      stateRef.current=next;setInstruments(next);
    }
    requestAnimationFrame(()=>{if(name)attachToChild(name);if(previous&&previous!==name)settle(previous);});
  }

  function attachToChild(name) {
    if(!mounted.current)return;
    const world=worldRef.current?.getBoundingClientRect();
    const child=document.getElementById('young-musician')?.getBoundingClientRect();
    if(!world||!child)return;
    const next={...stateRef.current,[name]:{...stateRef.current[name],x:(child.left+child.width/2-world.left)/world.width*100,y:(child.top+child.height*.65-world.top)/world.height*100}};
    stateRef.current=next;setInstruments(next);
  }

  function settle(name) {
    if(!mounted.current)return;
    if(equippedRef.current===name) return;
    const world=worldRef.current?.getBoundingClientRect();
    const element=document.getElementById(`instrument-${name}`);
    if(!world||!element)return;
    const rect=element.getBoundingClientRect();
    const artSize=node=>{const art=node.querySelector('.instrument-illustration')?.getBoundingClientRect();return art?.width?{width:art.width,height:art.height}:null;};
    const size=artSize(element)??rect;
    const insetX=(rect.width-size.width)/2,insetY=(rect.height-size.height)/2;
    const others=[...worldRef.current.querySelectorAll('.instrument,.interactive-object,.event-object,#young-musician,.celestial-control[data-settled="true"]'),...document.querySelectorAll('.mixer-button,.metronome-mini,.caregiver-help-corner')];
    const obstacles=others.filter(other=>other!==element).map(other=>{
      const bounds=other.getBoundingClientRect();
      const peer=other.id.startsWith('instrument-')?stateRef.current[other.id.slice(11)]:null;
      const peerSize=peer?artSize(other)??bounds:bounds;
      return {x:peer?peer.x/100*world.width:bounds.left+bounds.width/2-world.left,y:peer?peer.y/100*world.height:bounds.top+bounds.height/2-world.top,width:peerSize.width,height:peerSize.height};
    });
    obstacles.push(...cloudLayouts(world,SCENES[sceneIndex].id).map(cloud=>({x:cloud.left+cloud.width/2,y:cloud.top+cloud.height/2,width:cloud.width,height:cloud.height})));
    const point=slidePosition({x:stateRef.current[name].x/100*world.width,y:stateRef.current[name].y/100*world.height},size,obstacles,{left:insetX,top:8+insetY,right:world.width-insetX,bottom:world.height-8-insetY},3);
    const next={...stateRef.current,[name]:{...stateRef.current[name],x:point.x/world.width*100,y:point.y/world.height*100}};
    stateRef.current=next;setInstruments(next);
  }

  useLayoutEffect(()=>{
    let frame;
    const layout=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(equippedRef.current)attachToChild(equippedRef.current);for(const name of Object.keys(catalog))settle(name);});};
    if(started)layout();
    window.addEventListener('resize',layout);
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',layout);};
  },[equipped,sceneIndex,started,settings.selected,worldSize.width,worldSize.height]);

  useLayoutEffect(()=>{
    const world=worldRef.current;
    const measure=()=>{
      const {width,height}=world.getBoundingClientRect();
      if(width>0&&height>0)setWorldSize(current=>current.width===width&&current.height===height?current:{width,height});
    };
    const observer=new ResizeObserver(measure);
    observer.observe(world);measure();
    return ()=>observer.disconnect();
  },[]);

  function rotateScene() {
    discovered('landscape');
    const cycle=trial?TRIAL_SCENES:environment.scenes;
    const next=sceneIndexFor(cycle[(cycle.indexOf(scene.id)+1)%cycle.length]);
    setSceneIndex(next);
    audioRef.current?.setSceneKey(SCENES[next].root);
  }

  /** Each tap still plays the object. Two quick taps on the same one also show its name. */
  function nameObject(event) {
    const element=event.target.closest?.(SCENERY_OBJECTS),previous=lastObjectTap.current,now=performance.now();
    lastObjectTap.current=element?{element,time:now}:null;
    if(!element||!activeLandscape||previous?.element!==element||now-previous.time>DOUBLE_TAP)return;
    setNaming({element,scene:scene.id,object:describeObject(element,scene.id),focus:event.detail===0});
  }

  function openMap() {
    if(!activeLandscape||!showBike)return;
    const held=drag.current;
    drag.current=null;
    setDragging(null);setNearChild(false);
    if(held)settle(held.name);
    window.dispatchEvent(new Event('farmjam-input-reset'));
    audioRef.current?.playSceneSound('bikeBell');
    restoreBikeFocus.current=true;
    setMapOpen(true);
  }

  function arriveAt(destination) {
    if(!editionAllowsTravel(trial)||destination===environmentId)return;
    const next=ENVIRONMENTS[destination];
    const morning=sceneIndexFor(next.scenes[0]);
    setGenre(next.defaultGenre);
    setSceneIndex(morning);
    audioRef.current?.setSceneKey(SCENES[morning].root);
    audioRef.current?.setGenre(next.defaultGenre);
  }

  function changeGenre(next) {
    if(next===genre)return;
    discovered('weather');
    setGenre(next);
    audioRef.current?.setGenre(next);
  }

  const audiblePlan=started?(audioRef.current?.harmonyPlan??weatherPlanRef.current):null;
  const audibleGenre=audiblePlan?.genre??(started&&audioRef.current?.genreTransition?.to===genre?audioRef.current.genreTransition.from:genre);
  const weatherTransition=audiblePlan&&audioRef.current?.genreTransition?.to===audiblePlan.genre?{from:audioRef.current.genreTransition.from,progress:audiblePlan.genreBlend??0}:null;

  function enterPractice(playback) {
    if(!practiceEnabled)return;
    discovered('practice');
    if(selectedChild&&!developmentPreview)learning.change(state=>notePracticeVisit(state,selectedChild.id));
    if(playback)audioRef.current.setInstrumentActive(playback.name,playback.active);
    practiceActive.current=true;
    setHarmonyPlan(null);
    drag.current=null;setDragging(null);setNearChild(false);
    setMixer(false);setMetronomeOpen(false);setHasPracticed(true);
    setPractice(equippedRef.current??settings.selected[0]);
  }

  function leavePractice() {
    practiceActive.current=false;
    setHarmonyPlan(null);
    setPractice(null);
  }

  function openPracticeIntro() {
    if(!selectedChild)return;
    setHelp(null);
    setMixer(false);
    setPracticeNoticeId(selectedChild.id);
  }

  function disablePracticeFromIntro() {
    learning.change(state=>setPracticeEnabled(state,practiceNoticeId,false));
    if(practice&&selectedChild?.id===practiceNoticeId)leavePractice();
    setPracticeNoticeId(null);
  }

  function returnToMenu() {
    practiceActive.current=false;setHarmonyPlan(null);
    weatherPlanRef.current=null;
    window.dispatchEvent(new Event('farmjam-input-reset'));
    audioRef.current?.dispose();audioRef.current=null;
    drag.current=null;equippedRef.current=null;mixerTap.current=null;
    setEquipped(null);setDragging(null);setNearChild(false);setPractice(null);
    setHasEquipped(false);setHasPracticed(false);
    setMixer(false);setMetronomeOpen(false);setHintView(null);setSoundHelp(false);setAudioStatus('unavailable');setStarted(false);setSceneIndex(0);setGenre(ENVIRONMENTS[HOME_ENVIRONMENT].defaultGenre);setError(null);setSceneVolume(-4);
    const next=initialInstruments(settings.selected,false,catalog);stateRef.current=next;setInstruments(next);
  }

  return <main className={`app-shell ${equipped?'manual-open':''}`} data-edition={trial?'trial':'full'}>
    <div className="landscape-world" ref={worldRef} onClickCapture={nameObject} style={{'--world-width':`${worldSize.width}px`,'--world-height':`${worldSize.height}px`}} inert={mixer||Boolean(practice)||mapOpen}>
    <Scene key={environmentId} worldSize={worldSize} sceneIndex={sceneIndex} playing={started} audio={audioRef.current} genre={audibleGenre} genreTransition={weatherTransition}
      onGenreChange={trial?undefined:()=>changeGenre(environment.genres[(environment.genres.indexOf(genre)+1)%environment.genres.length])}
      onRotate={rotateScene} onCelestialSettled={()=>{if(started)for(const name of Object.keys(catalog))settle(name);}}
      showBike={showBike} onOpenMap={developmentPreview?undefined:openMap} bikeRef={bikeRef}/>
    {started&&<YoungMusician child={musician} winter={environmentId==='arctic'} equipped={equipped?t(INSTRUMENTS[equipped].label):null} accepting={nearChild} onPractice={practiceEnabled?enterPractice:undefined}/>}
    <div className="instrument-layer">
      {settings.selected.map(name=>{const i=instruments[name];return <Instrument key={name} name={name} label={t(i.label)} x={i.x} y={i.y} active={i.active} equipped={equipped===name} sliding={dragging!==name} onEquip={()=>equip(name)} onToggle={toggle}
        onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerCancel}/>;}) }
    </div>
    </div>

    <div className="top-bar" inert={mixer||Boolean(practice)} aria-hidden={mixer||Boolean(practice)}>
      {started && <SettingsButton open={mixer} onClick={activateMixer}/>}
    </div>

    {mixer && <Mixer playing={started} child={selectedChild} trialPreferences={trialPreferences} learning={learning.state} onLearning={learning.change} onGuide={setGuideView} onPracticeIntro={trial?undefined:openPracticeIntro} familiarity={caregiver.familiarity} onFamiliarity={caregiver.update} onHelp={()=>setHelp({topic:'settings',instrument:equipped})} saveError={saveWarning} onRetrySave={retrySave} instruments={instruments} onVolume={volume} sceneVolume={sceneVolume} onSceneVolume={changeSceneVolume} onRestoreSound={restoreSound} settings={settings} onSettings={updateSettings} onMenu={returnToMenu} onClose={()=>{setMixer(false);mixerTap.current=null;}}/>}
    {started&&<Metronome audio={audioRef.current} open={metronomeOpen} disabled={mixer||Boolean(practice)} onOpen={()=>setMetronomeOpen(true)} onClose={()=>setMetronomeOpen(false)}/>}

    {equipped&&!practice&&<PerformancePanel key={equipped} name={equipped} audio={audioRef.current} root={performanceRoot} options={settings.instruments[equipped]} settingsOpen={mixer} harmonyPlan={harmonyPlan} onClose={()=>equip(null)}/>}
    {practice&&<PracticeRoom child={musician} audio={audioRef.current} audioStatus={audioStatus} soundMuted={soundMuted} onSoundHelp={openSoundHelp} blocked={Boolean(help||soundHelp||guideView||practiceNoticeChild)}
      caregiverNotice={showRoomNotice&&<PracticeVisitTrigger child={selectedChild} inRoom onOpen={openPracticeIntro}/>} initialInstrument={practice} settings={settings} root={SCENES[sceneIndex].root} onHelp={(instrument,practiceStage)=>setHelp({topic:'practice',instrument,practiceStage})} onClose={leavePractice}/>}

    {!started && <StartScreen installation={developmentPreview?undefined:installation} onInstallGuide={()=>setGuideView('installation')} onNews={showNews?()=>setNewsOpen(true):undefined} trialPreferences={trialPreferences} onMembership={openMembership} inert={mixer||parentGuide||Boolean(editingId)} onSettings={()=>setMixer(true)} practiceReminder={pendingPracticeChild} onPracticeReminder={()=>setPracticeNoticeId(pendingPracticeChild.id)} unreadGuides={GUIDES.filter(guide=>guideStatus(learning.state,guide)!=='Read').length} saveError={saveWarning&&!mixer} onRetrySave={retrySave} children={family.children} selectedId={family.selectedId} loading={loading} error={error} onStart={start} onSelect={selectChild} onEdit={setEditingId} onAdd={()=>setParentGuide(true)}/>}
    {!started&&parentGuide&&<ParentGuide learning={learning.state} onGuide={setGuideView} familiarity={caregiver.familiarity} familiarityEstablished={caregiver.established} settings={settings} onComplete={addChild} onClose={()=>{profiles.cancelChildSetup();setParentGuide(false);}}/>}
    {!started&&editingId&&<ChildEditor child={family.children.find(child=>child.id===editingId)} onSave={draft=>saveFamily(editChild(family,editingId,draft))} onDelete={()=>saveFamily(removeChild(family,editingId))} onClose={()=>setEditingId(null)}/>}
    {!mixer&&!practice&&!parentGuide&&!editingId&&!loading&&<HelpButton className="caregiver-help-corner" onOpen={()=>{window.dispatchEvent(new Event('farmjam-input-reset'));setHelp({topic:started?(equipped?'instruments':'landscape'):'menu',instrument:equipped,scenery:started?{name:scene.name,objects:visibleScenery(worldRef.current,scene.id)}:null});}}/>}
    {!mixer&&!practice&&!parentGuide&&!editingId&&!loading&&!developmentPreview&&<SoundHelpButton className="sound-help-corner" status={audioStatus} muted={soundMuted} onOpen={openSoundHelp}/>}
    {learningActive&&suggestion&&childLearning(learning.state,selectedChild.id).hints[suggestion.id]?.suggested&&<LearningBeacon hint={suggestion} onOpen={()=>{setHintView(suggestion);learning.change(state=>updateHint(state,selectedChild.id,suggestion.id,{seen:true,dismissed:false}));}}/>}
    {hintView&&<LearningHint hint={hintView} instruments={settings.selected} equipped={equipped} practice={practice} suspended={!started||loading||mixer||metronomeOpen||mapOpen||parentGuide||soundHelp||Boolean(editingId)||Boolean(help)||Boolean(guideView)||Boolean(practiceNoticeChild)} onComplete={id=>{discovered(id,true);setHintView(null);}} onClose={()=>{learning.change(state=>updateHint(state,selectedChild.id,hintView.id,{dismissed:true}));setHintView(null);}}/>}
    {practiceNoticeChild&&<PracticeVisitNotice key={practiceNoticeChild.id} child={practiceNoticeChild}
      read={hasReadPracticeIntro(learning.state,practiceNoticeChild.id)} enabled={isPracticeEnabled(learning.state,practiceNoticeChild.id)}
      onClose={()=>setPracticeNoticeId(null)} onDisable={disablePracticeFromIntro}
      onLater={()=>{setDeferredPracticeNotices(previous=>new Set([...previous,practiceNoticeId]));setPracticeNoticeId(null);}}
      onAcknowledge={()=>{learning.change(state=>notePracticeVisit(state,practiceNoticeId,true));setPracticeNoticeId(null);}}/>}
    {naming&&activeLandscape&&naming.scene===scene.id&&<ObjectBubble key={naming.object.sound??naming.object.type} {...naming} onClose={()=>setNaming(null)} onOpen={()=>{window.dispatchEvent(new Event('farmjam-input-reset'));setObjectView(naming);setNaming(null);}}/>}
    {objectView&&<ObjectDialog {...objectView} onClose={()=>setObjectView(null)}/>}
    {newsOpen&&<WhatsNew onClose={()=>setNewsOpen(false)} onLater={()=>{setNewsDeferred(true);setNewsOpen(false);}}
      onRead={()=>{learning.change(readNews);setNewsOpen(false);}} onGuide={()=>{setNewsOpen(false);setGuideView('landscape');}}/>}
    {help&&<CaregiverHelp {...help} child={musician} instruments={started&&!practice?settings.selected:null}
      onEquip={name=>{setHelp(null);setMixer(false);equip(name);}}
      onPractice={practiceEnabled?()=>{setHelp(null);setMixer(false);enterPractice();}:null}
      onGuides={setGuideView} onPracticeIntro={trial?undefined:openPracticeIntro}
      discovery={started&&help.topic!=='practice'?{hasEquipped,hasPracticed}:null}
      familiarity={caregiver.familiarity} onClose={()=>setHelp(null)}/>}
    {guideView&&<GuideReader id={guideView} child={musician} saveError={learning.error} onRetry={learning.retry} installation={installation} learning={learning.state} familiarity={caregiver.familiarity} onOpen={setGuideView} onRead={guide=>learning.change(state=>({...state,guides:{...state.guides,[guide.id]:Math.max(state.guides[guide.id]??0,guide.version)}}))} onClose={()=>setGuideView(null)}/>}
    {soundHelp&&<SoundHelp audio={started?audioRef.current:null} status={audioStatus} muted={soundMuted} onClose={()=>setSoundHelp(false)} onRestore={started?restoreSound:null} onSettings={started&&!practice?()=>{setSoundHelp(false);setMixer(true);}:null}/>}
    {mapOpen&&<TravelMap child={musician} environment={environmentId} onDepart={()=>audioRef.current?.playSceneSound('bikeBell')} onArrive={arriveAt} onClose={()=>setMapOpen(false)}/>}
    <LandscapeGuard/>
  </main>;
}
