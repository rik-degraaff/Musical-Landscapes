import React, { useEffect, useId, useRef, useState } from 'react';
import {t} from '../i18n/index.js';
import {InstrumentActions} from './GameButtons';
import { AVAILABLE_INSTRUMENTS as INSTRUMENTS } from '../utils/music';
import { PIANO_NOTES, MARIMBA_NOTES } from '../utils/performance';
import './performance.css';
import { useSwipeNotes } from './useSwipeNotes';
import { flashInput } from './inputFeedback';
import { guitarInputs } from '../utils/autoplay';
import {Flute as KeyFlute,Trumpet as LipTrumpet} from './WindControls';
import {Guitar as FretboardGuitar} from './Guitar';
import {PanFlute} from './PanFlute';
import {TouchInstrument} from './TouchInstruments';
import {useInputReset} from './useInputReset';
import {equippedProfile} from '../utils/difficulty';
import {HarmonyHints} from './HarmonyHints';

export function PressControl({ label, className='', onPress, onRelease=()=>{}, onActivate, children, style, swipeNote, note=swipeNote, chord, demoPressed=false, held=false }) {
  const owners=useRef(new Set());
  const [pressed,setPressed]=useState(false);
  const buttonRef=useRef(null);
  const activationTimer=useRef(null);
  const activationToken=`activation-${useId()}`;
  function down(token) { if(owners.current.has(token))return;flashInput(buttonRef.current); owners.current.add(token);setPressed(true);onPress(token); }
  function up(token) { if(!owners.current.delete(token))return;onRelease(token);setPressed(owners.current.size>0); }
  const releaseRef=useRef(up);releaseRef.current=up;
  useEffect(()=>{
    const end=event=>releaseRef.current(`pointer-${event.pointerId}`);
    const lostMouse=event=>{if(event.pointerType==='mouse'&&event.buttons===0)end(event);};
    window.addEventListener('pointerup',end,true);window.addEventListener('pointercancel',end,true);window.addEventListener('pointermove',lostMouse,true);
    return ()=>{window.clearTimeout(activationTimer.current);for(const token of [...owners.current])releaseRef.current(token);window.removeEventListener('pointerup',end,true);window.removeEventListener('pointercancel',end,true);window.removeEventListener('pointermove',lostMouse,true);};
  },[]);
  useInputReset(()=>{window.clearTimeout(activationTimer.current);const held=[...owners.current];owners.current.clear();setPressed(false);held.forEach(onRelease);});
  return <button ref={buttonRef} type="button" aria-label={label} aria-pressed={pressed||held} data-practice-cue={demoPressed||undefined} data-swipe-note={swipeNote} data-note={note} data-chord={chord} className={`${className} ${pressed||demoPressed?'pressed':''}`} style={style}
    onClick={event=>{
      // Pointer/swipe and held-key paths already played. Accessibility activation
      // sends a click without either path, so give it one bounded owned pulse.
      if(event.detail!==0)return;
      if(onActivate){flashInput(buttonRef.current);onActivate();return;}
      window.clearTimeout(activationTimer.current);up(activationToken);down(activationToken);
      activationTimer.current=window.setTimeout(()=>releaseRef.current(activationToken),160);
    }}
    onPointerDown={event=>{if(event.button!==0)return;event.preventDefault();if(swipeNote!==undefined)return;event.currentTarget.setPointerCapture(event.pointerId);down(`pointer-${event.pointerId}`);}}
    onPointerUp={event=>up(`pointer-${event.pointerId}`)} onPointerCancel={event=>up(`pointer-${event.pointerId}`)} onLostPointerCapture={event=>up(`pointer-${event.pointerId}`)}
    onKeyDown={event=>{if(!event.repeat&&['Enter',' '].includes(event.key)){event.preventDefault();down(`key-${event.key}`);}}}
    onKeyUp={event=>{if(['Enter',' '].includes(event.key)){event.preventDefault();up(`key-${event.key}`);}}}
    onBlur={()=>{for(const token of [...owners.current])if(token.startsWith('key-'))up(token);}}>{children}</button>;
}

function Keyboard({ audio, notes, kind, options, cue, focused }) {
  const surface=useRef(null);
  useSwipeNotes(surface,(note,token)=>kind==='marimba'?audio.manualStrike(note,`${note}-${token}`):audio.manualNoteOn(note,token),(_,token)=>{if(kind==='piano')audio.manualNoteOff(token);});
  let whiteIndex=-1;
  const whiteCount=notes.filter(note=>!note.includes('#')).length;
  return <div ref={kind==='flute'?undefined:surface} className={`manual-keyboard ${kind}${focused?' focused-keyboard':''}`} style={{'--white-count':focused?notes.length:whiteCount}}>
    {notes.map(note=>{
      const sharp=note.includes('#');if(!sharp)whiteIndex++;
      return <PressControl key={note} swipeNote={kind==='flute'?undefined:note} demoPressed={cue?.note===note||Boolean(cue?.notes?.includes(note))} note={note} label={t(kind==='marimba'?'Marimba bar {note}':kind==='flute'?'Flute note {note}':'Piano key {note}',{note})} className={`note-key ${sharp?'sharp-key':'natural-key'}`}
        style={focused?undefined:sharp?{left:`${Math.min((whiteIndex+.68)/whiteCount*100,100-.64/whiteCount*100)}%`,width:`${.64/whiteCount*100}%`}:{gridColumn:whiteIndex+1}}
        onPress={token=>kind==='marimba'?audio.manualStrike(note,`${note}-${token}`):audio.manualNoteOn(note,`${note}-${token}`)}
        onRelease={token=>{if(kind!=='marimba')audio.manualNoteOff(`${note}-${token}`);}}><span hidden={!options.noteLabels}>{note}</span>{kind==='marimba'&&<i className="bar-bolt"/>}</PressControl>;
    })}
  </div>;
}

function Drums({ audio, options, profile, cue }) {
  const pads=[['hat','Hi-hat'],['crash','Crash cymbal'],['ride','Ride cymbal'],['tom','High tom'],['floorTom','Floor tom'],['rim','Rim'],['snare','Snare'],['kick','Kick drum'],['clap','Hand clap'],['shaker','Shaker']];
  return <div className="manual-drums">
    <svg className="drum-stands" viewBox="0 0 1000 230" preserveAspectRatio="none" aria-hidden="true"><g stroke="#7c9495" strokeWidth="5" fill="none"><path d="M130 45v130l-55 45m55-45l55 45M835 45v130l-55 45m55-45l55 45M340 87v75l-55 45m55-45l45 45M680 87v75l-50 45m50-45l50 45M475 156l-32 61m115-61l32 61"/></g></svg>
    {pads.filter(([hit])=>profile.hits.includes(hit)).map(([hit,label])=><PressControl key={hit} demoPressed={cue?.note===hit||Boolean(cue?.notes?.includes(hit))} label={t(label)} className={`drum-pad pad-${hit}`} onPress={token=>audio.manualNoteOn(hit,`${hit}-${token}`,hit==='hat'?.5:.7)}><span hidden={!options.noteLabels}>{t(label)}</span><b className="drum-lug one"/><b className="drum-lug two"/></PressControl>)}
  </div>;
}

export function InstrumentSurface({ name, audio, root, options={complexity:1.5}, profile, cue, practice=false, focusEvents }) {
  if(!INSTRUMENTS[name])return null;
  profile=profile??equippedProfile(name,root,options);
  const focusNotes=focusEvents&&[...new Set(focusEvents.map(event=>event.note))];
  if(focusNotes)profile={...profile,keyboardNotes:focusNotes,notes:focusNotes,hits:focusNotes};
  const playableKey=`${name}:${root}:${profile.level}`;
  return <div className="performance-surface">
    {name==='piano'&&<Keyboard key={playableKey} audio={audio} notes={focusNotes??(profile.level==='Advanced'?PIANO_NOTES:profile.keyboardNotes)} focused={Boolean(focusNotes)} kind="piano" options={options} cue={cue}/>}
    {['accordion','harp'].includes(name)&&<TouchInstrument key={playableKey} name={name} audio={audio} cue={cue} profile={profile} PressControl={PressControl} options={options}/>}
    {name==='flute'&&<KeyFlute key={playableKey} audio={audio} cue={cue} profile={profile} PressControl={PressControl} options={options}/>}
    {name==='panflute'&&<PanFlute focused={Boolean(focusNotes)} key={playableKey} audio={audio} cue={cue} profile={profile} PressControl={PressControl} options={options}/>}
    {name==='marimba'&&<Keyboard key={playableKey} audio={audio} notes={focusNotes??(profile.level==='Advanced'?MARIMBA_NOTES:profile.keyboardNotes)} focused={Boolean(focusNotes)} kind="marimba" options={options} cue={cue}/>}
    {name==='melody'&&<LipTrumpet focusNotes={focusNotes} key={playableKey} audio={audio} cue={cue} profile={profile} PressControl={PressControl} options={options}/>}
    {['guitar','ukulele'].includes(name)&&<FretboardGuitar focusEvents={focusEvents} key={playableKey} name={name} audio={audio} cue={cue} root={root} profile={profile} PressControl={PressControl} options={options} practice={practice}/>}
    {name==='drums'&&<Drums key={playableKey} audio={audio} options={options} profile={profile} cue={cue}/>}
  </div>;
}

export function PerformancePanel({ name, audio, root, onClose, options={complexity:1.5}, settingsOpen, harmonyPlan }) {
  const profile=equippedProfile(name,root,options);
  const playableKey=`${name}:${root}:${profile.level}`;
  const [autoplay,setAutoplay]=useState(()=>audio.manualAutoplay);
  const [cue,setCue]=useState(null);
  const panelRef=useRef(null);
  const cueTimer=useRef(null);
  function stopAutoplay() { audio.setManualAutoplay(false);setAutoplay(false);setCue(null); }
  function nextPhrase() { audio.skipEquippedPhrase();setAutoplay(audio.manualAutoplay); }
  useEffect(()=>{
    window.clearTimeout(cueTimer.current);setCue(null);setAutoplay(audio.manualAutoplay);
    return ()=>{audio.stopManualVoices();window.dispatchEvent(new Event('farmjam-input-reset'));};
  },[audio,playableKey]);
  useEffect(()=>{
    audio.onManualAutoplayEvent=event=>{window.clearTimeout(cueTimer.current);setCue(event);setAutoplay(audio.manualAutoplay);if(event)cueTimer.current=window.setTimeout(()=>setCue(null),Math.max(30,event.duration*1000));};
    const cancel=event=>{
      const surface=panelRef.current?.querySelector('.performance-surface');
      if(surface?.contains(event.target)) stopAutoplay();
    };
    window.addEventListener('pointerdown',cancel,true);
    window.addEventListener('keydown',cancel,true);
    return ()=>{window.clearTimeout(cueTimer.current);audio.onManualAutoplayEvent=null;window.removeEventListener('pointerdown',cancel,true);window.removeEventListener('keydown',cancel,true);};
  },[audio]);
  useEffect(()=>{
    if(!panelRef.current)return;
    if(!cue){
      for(const element of panelRef.current.querySelectorAll('button'))if(element.getAnimations().some(animation=>animation.id==='autoplay-hit'))flashInput(element);
      return;
    }
    const notes=cue.notes??[cue.note];
    for(const button of panelRef.current.querySelectorAll('.note-key,.drum-pad')) {
      if(notes.some(note=>button.dataset.note===note)||button.classList.contains(`pad-${cue.note}`))flashInput(button,name==='piano'?cue.duration*1000:0,'autoplay-hit');
    }
    if(['guitar','ukulele'].includes(name))(cue.fingering??guitarInputs(notes)).forEach(input=>flashInput(panelRef.current.querySelectorAll('.playable-string')[input.string],0,'autoplay-hit'));
  },[cue,name]);
  useEffect(()=>{
    const stop=()=>audio.stopManualVoices();const hidden=()=>{if(document.hidden)stop();};
    window.addEventListener('blur',stop);document.addEventListener('visibilitychange',hidden);
    return ()=>{if(audio.manualInstrument===name)stop();window.removeEventListener('blur',stop);document.removeEventListener('visibilitychange',hidden);};
  },[audio]);
  return <section ref={panelRef} inert={settingsOpen} className={`performance-panel performance-${name}`} aria-label={t('{instrument} play surface',{instrument:t(INSTRUMENTS[name].label)})}>
    <InstrumentSurface name={name} audio={audio} root={root} options={options} profile={profile} cue={cue}/>
    <header><h2>{t(INSTRUMENTS[name].label)}</h2><HarmonyHints hostRef={panelRef} plan={harmonyPlan} root={root} name={name} profile={profile} options={options}/><output className="autoplay-notes" hidden={!options.playbackNotes}>{autoplay?(cue?.notes??(cue?.note?[cue.note]:[])).join(' + '):''}</output><InstrumentActions onNext={nextPhrase} onReturn={onClose} canNext={profile.phrases.length>=2}/></header>
  </section>;
}
