import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {t} from '../i18n/index.js';
import {Info} from 'lucide-react';
import {CaregiverDialog} from './CaregiverDialog';
import {SceneryEntry} from './SceneryGuide';
import './object-name.css';

const BUBBLE_LIFE=7000,EDGE=8,CORNER_BUTTONS=64;

/** The object's name beside it in the landscape. It never blocks play and leaves by itself. */
export function ObjectBubble({object,element,focus,onOpen,onClose}) {
  const button=useRef(null);
  const [place,setPlace]=useState(null);
  const close=useRef(onClose);close.current=onClose;
  useLayoutEffect(()=>{
    const target=element.getBoundingClientRect(),{offsetWidth:width,offsetHeight:height}=button.current;
    const above=target.top-height-10>=EDGE,below=target.bottom+height+10<=innerHeight-EDGE;
    const top=above?target.top-height-10:below?target.bottom+10:EDGE;
    // The help, sound and settings buttons keep their corners.
    const margin=top<CORNER_BUTTONS?CORNER_BUTTONS*2:EDGE;
    const centre=target.left+target.width/2;
    const left=Math.max(margin,Math.min(innerWidth-margin-width,centre-width/2));
    setPlace({left,top,side:above?'above':below?'below':'over',tail:Math.max(18,Math.min(width-18,centre-left))});
  },[element]);
  // A hidden button cannot take focus, so wait until it is in place.
  useEffect(()=>{if(place&&focus)button.current.focus({preventScroll:true});},[Boolean(place),focus]);
  useEffect(()=>{
    let timer;
    const leave=()=>{timer=setTimeout(()=>{if(document.activeElement===button.current&&focus)leave();else close.current();},BUBBLE_LIFE);};
    leave();
    const outside=event=>{if(!button.current?.contains(event.target)&&!element.contains(event.target))close.current();};
    const gone=()=>close.current();
    const escape=event=>{if(event.key==='Escape')close.current();};
    document.addEventListener('pointerdown',outside,true);
    window.addEventListener('resize',gone);window.addEventListener('keydown',escape);
    return ()=>{clearTimeout(timer);document.removeEventListener('pointerdown',outside,true);window.removeEventListener('resize',gone);window.removeEventListener('keydown',escape);};
  },[element,focus]);
  return <button ref={button} type="button" className="object-bubble" data-side={place?.side} aria-haspopup="dialog" aria-label={t('{name}: learn more',{name:object.label})} onClick={onOpen}
    style={place?{left:place.left,top:place.top,'--tail':`${place.tail}px`}:{visibility:'hidden'}}>
    <span>{object.label}</span><Info size={20} aria-hidden="true"/>
  </button>;
}

export function ObjectDialog({object,element,onClose}) {
  return <CaregiverDialog title={object.label} className="object-dialog" kicker={null} closeLabel={t('Close')} dismissOutside returnFocus={()=>element} onClose={onClose}>
    <div className="scenery-guide object-entry"><ul><SceneryEntry object={object} heading={false}/></ul></div>
  </CaregiverDialog>;
}
