import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {t,currentLanguage} from '../i18n/index.js';
import {createPortal} from 'react-dom';
import {PartyPopper} from 'lucide-react';
import {CaregiverDialog} from './CaregiverDialog';
import {TRIAL_SCENES} from '../utils/editions';
import {activeEvents,EVENT_TOYS} from '../data/events';
import {ENVIRONMENTS,sceneEnvironment} from '../data/environments';
import {eventObjectGeometry,EVENT_SLOTS} from '../utils/eventComposition';
import {SCENES} from '../scenes/Scene';
import {EventArt} from '../scenes/EventArt';
import {EventSky} from '../scenes/EventSky';
import './events.css';

const SHOW_LIFE={lantern:29000},FIREWORK_LIFE=7000,SHOW_LIMIT=4,ROCKET_AWAY=3600;

function useEvents(){
  const [events,setEvents]=useState(()=>activeEvents());
  useEffect(()=>{
    // Keep the same list until the date changes it, so scenes are not disturbed.
    const refresh=()=>setEvents(current=>{
      const next=activeEvents();
      return next.map(event=>event.id).join()===current.map(event=>event.id).join()?current:next;
    });
    const timer=setInterval(refresh,60000);
    document.addEventListener('visibilitychange',refresh);
    return ()=>{
      clearInterval(timer);
      document.removeEventListener('visibilitychange',refresh);
    };
  },[]);
  return events;
}

// Keeps the device's regional format when it already uses the chosen language.
function dateFormatter() {
  const language=currentLanguage();
  const regional=new Intl.DateTimeFormat().resolvedOptions().locale.split('-')[0]===language;
  return new Intl.DateTimeFormat(regional?undefined:language,{month:'short',day:'numeric',timeZone:'UTC'});
}
export function EventNotice({trial}){
  const events=useEvents();
  const [open,setOpen]=useState(false);
  if(!events.length)return null;
  const names=events.map(event=>t(event.name)).join(' + ');
  const dateLabel=dateFormatter();
  return <>
    <button type="button" className="event-notice" aria-haspopup="dialog" aria-label={t('Celebration guide: {names}',{names})} title={names} onClick={()=>setOpen(true)}>
      <PartyPopper size={18} aria-hidden="true"/><span>{names}</span>
    </button>
    {/* Outside the start menu: a dialog nested in that scroller can lose one-finger scrolling. */}
    {open&&createPortal(<CaregiverDialog title={t('Current celebrations')} onClose={()=>setOpen(false)} footer={<button onClick={()=>setOpen(false)}>{t('Back to main menu')}</button>}>
      <div className="event-guide">
        {events.map(({id,name,about,start,end,objects})=><section key={id}>
          <h3>{t(name)}</h3>
          <p className="event-dates">{t('In FarmJam {start} – {end}',{start:dateLabel.format(start),end:dateLabel.format(end)})}</p>
          <p>{t(about)}</p>
          <p>{t('Find these in the landscapes and tap them:')}</p>
          <ul>{objects.map(({scene,type,label,does})=><li key={scene}>
            <span className="event-thumb"><EventArt type={type}/></span>
            <span><strong>{t(label)}</strong><small>{t(ENVIRONMENTS[sceneEnvironment(scene)].name)} · {t(SCENES.find(value=>value.id===scene).name)}{trial&&!TRIAL_SCENES.includes(scene)&&` ${t('(full game)')}`}</small><span>{t('{action}.',{action:t(does)})}</span></span>
          </li>)}</ul>
        </section>)}
        {trial&&<p>{t('The trial includes Sunny Farm and Sleepy Night.')}</p>}
        <p className="event-dates">{t('Dates can vary by community.')}</p>
      </div>
    </CaregiverDialog>,document.body)}
  </>;
}

function EventToy({object:{type,label},geometry,audio,onShow}) {
  const [{turn,flights},setTapped]=useState({turn:0});
  const fired=useRef([]);
  const {x,y,width,height,floe}=geometry;
  function tap(event) {
    event.stopPropagation();
    const {sound,sky,launch}=EVENT_TOYS[type];
    audio.playSceneSound(sound);
    let from=launch,flights;
    if(type==='rockets'){
      // Any rocket still in its box may go next.
      const now=performance.now(),all=launch.map((_,index)=>index);
      const waiting=all.filter(index=>!(now-fired.current[index]<ROCKET_AWAY));
      const choices=waiting.length?waiting:all,next=choices[Math.floor(Math.random()*choices.length)];
      fired.current[next]=now;
      flights=all.map(index=>(now-fired.current[index])/1000);
      from=launch[next];
    }
    if(sky)onShow({kind:sky,turn,from:{x:x+(from[0]/160-.5)*width,y:y+(from[1]/140-.5)*height,unit:width/160}},event.currentTarget);
    setTapped({turn:turn+1,flights});
  }
  return <button type="button" className="event-object" data-event-object={type} aria-label={t(label)} title={t(label)} onClick={tap}
    style={{left:`${x-width/2}px`,top:`${y-height/2}px`,width:`${width}px`,height:`${height}px`}}>
    <EventArt type={type} turn={turn} flights={flights} floe={floe}/>
  </button>;
}

// Mounted per scene, so a show never carries on into the next landscape.
export function EventObjects({scene,audio,size,onPlaced}){
  const [shows,setShows]=useState([]);
  const timers=useRef(new Set());
  const nextKey=useRef(0);
  const [behind,setBehind]=useState(null);
  useEffect(()=>()=>timers.current.forEach(clearTimeout),[]);
  const objects=useEvents().flatMap(event=>event.objects.filter(object=>object.scene===scene).map(object=>({...object,event:event.id}))).slice(0,EVENT_SLOTS);
  const placed=objects.map(object=>object.type).join();
  const lastPlaced=useRef(placed);
  useLayoutEffect(()=>{
    // A celebration can begin at midnight during play: instruments make room for it.
    if(lastPlaced.current===placed)return;
    lastPlaced.current=placed;
    onPlaced?.();
  },[placed]);
  if(!objects.length)return null;
  function launch(show,toy) {
    // Two waves already fill the sky; more would only slow a small tablet down.
    if(show.kind==='lantern'&&shows.filter(({kind})=>kind==='lantern').length>1)return;
    setBehind(toy.closest('.scene')?.querySelector('[data-sky-slot]')??null);
    const key=nextKey.current++;
    setShows(current=>[...current.slice(1-SHOW_LIMIT),{...show,key}]);
    const timer=setTimeout(()=>{timers.current.delete(timer);setShows(current=>current.filter(value=>value.key!==key));},SHOW_LIFE[show.kind]??FIREWORK_LIFE);
    timers.current.add(timer);
  }
  return <>
    {shows.length>0&&<EventSky shows={shows} size={size} behind={behind}/>}
    {objects.map((object,slot)=><EventToy key={object.event} object={object} geometry={eventObjectGeometry(scene,slot,size)} audio={audio} onShow={launch}/>)}
  </>;
}
