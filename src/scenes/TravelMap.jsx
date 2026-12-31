import React,{useLayoutEffect,useRef,useState} from 'react';
import {t} from '../i18n/index.js';
import {X} from 'lucide-react';
import {ENVIRONMENTS} from '../data/environments';
import {BikeRider,MAP_DESTINATIONS,MAP_RIDE_POINTS,MAP_ROUTES,MAP_HEIGHT,MAP_WIDTH,TravelMapArt} from './TravelMapArt';
import './travel-map.css';

const RIDE_TIME=1550;
const FOLD_TIME=440;

export function TravelMap({child,environment,onDepart,onArrive,onClose}) {
  const [origin]=useState(environment);
  const [phase,setPhase]=useState('opening');
  const [destination,setDestination]=useState(null);
  const route=MAP_ROUTES.find(({from,to})=>(from===origin&&to===destination)||(to===origin&&from===destination));
  const direction=(destination?MAP_RIDE_POINTS[destination].x:MAP_WIDTH/2)<MAP_RIDE_POINTS[origin].x?'left':'right';
  const dialog=useRef(null);
  const closeButton=useRef(null);
  const road=useRef(null);
  const rider=useRef(null);
  const actions=useRef(null);
  actions.current={onArrive,onClose};

  useLayoutEffect(()=>{
    const element=dialog.current;
    element.showModal();
    closeButton.current.focus({preventScroll:true});
    return ()=>element.close();
  },[]);

  useLayoutEffect(()=>{
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    if(phase==='opening'||phase==='closing'){
      const finish=()=>phase==='opening'?setPhase('ready'):actions.current.onClose();
      const timeout=window.setTimeout(finish,motion.matches?0:FOLD_TIME);
      return ()=>window.clearTimeout(timeout);
    }
  },[phase]);

  useLayoutEffect(()=>{
    const marker=rider.current;
    const place=point=>{
      marker.style.left=`${point.x/MAP_WIDTH*100}%`;
      marker.style.top=`${point.y/MAP_HEIGHT*100}%`;
    };
    if(phase==='opening'){place(MAP_RIDE_POINTS[origin]);return;}
    if(phase!=='riding'||!route)return;
    const path=road.current;
    const length=path.getTotalLength();
    const forward=route.from===origin;
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    const start=performance.now();
    let frame;
    const advance=now=>{
      const progress=motion.matches?1:Math.min(1,(now-start)/RIDE_TIME);
      const eased=progress*progress*(3-2*progress);
      place(path.getPointAtLength(length*(forward?eased:1-eased)));
      if(progress<1)frame=requestAnimationFrame(advance);
      else {
        setPhase('closing');
        actions.current.onArrive(destination);
      }
    };
    frame=requestAnimationFrame(advance);
    return ()=>cancelAnimationFrame(frame);
  },[phase,origin,destination,route]);

  function depart(id) {
    if(phase!=='ready'||id===origin||!MAP_ROUTES.some(({from,to})=>(from===origin&&to===id)||(to===origin&&from===id)))return;
    onDepart();
    setDestination(id);
    setPhase('riding');
  }

  const close=()=>setPhase('closing');
  const moving=phase==='riding';
  return <dialog ref={dialog} className="travel-map-dialog" aria-labelledby="travel-map-title" data-phase={phase}
    onCancel={event=>{event.preventDefault();close();}}>
    <div className="travel-map-paper" style={{'--fold-time':`${FOLD_TIME}ms`,'--map-aspect':MAP_WIDTH/MAP_HEIGHT}}>
      <div className="travel-map-sheet" aria-hidden="true">
        {[0,1,2].map(panel=><div className="travel-map-fold" key={panel} style={{'--panel':panel}}>
          <TravelMapArt roadRef={panel===1?road:undefined} route={route}/>
        </div>)}
      </div>
      <div className="travel-map-content">
        <h2 id="travel-map-title">{t('Travel map')}</h2>
        <button ref={closeButton} type="button" className="travel-map-close" aria-label={t('Close travel map')} onClick={close}><X size={24}/></button>
        {Object.entries(MAP_DESTINATIONS).map(([id,{x,y}])=><button type="button" className="travel-map-place" key={id} data-place={id}
          style={{left:`${x/MAP_WIDTH*100}%`,top:`${y/MAP_HEIGHT*100}%`}}
          aria-current={id===environment?'location':undefined} aria-disabled={id===origin||phase!=='ready'}
          onClick={()=>depart(id)}><span>{t(ENVIRONMENTS[id].name)}</span></button>)}
        <div ref={rider} className="travel-map-rider" data-direction={direction} aria-hidden="true">
          <BikeRider child={child} travelling={moving} winter={origin==='arctic'||destination==='arctic'}/>
        </div>
        <p className="travel-map-caption" role="status">{moving?t('Riding to the {place}…',{place:t(ENVIRONMENTS[destination].name)}):phase==='closing'&&environment!==origin?t('Arrived at the {place}',{place:t(ENVIRONMENTS[environment].name)}):t('Choose where to ride')}</p>
      </div>
    </div>
  </dialog>;
}
