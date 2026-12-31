import React, {useEffect,useRef,useState} from 'react';
import {t,inline} from '../i18n/index.js';
import {ChevronDown,ChevronUp} from 'lucide-react';
import {STRING_INSTRUMENTS,fretPosition,guitarEvent,voiceStringEvent} from '../utils/guitar';
import {useSwipeNotes} from './useSwipeNotes';
import {flashInput} from './inputFeedback';
import {useInputReset} from './useInputReset';
import './strings.css';

function ChordDiagram({chord}) {
  const pressed=chord.frets.filter(fret=>fret>0);
  const start=pressed.length?Math.max(1,Math.min(...pressed)):1;
  const end=9+(chord.frets.length-1)*10;
  const rows=Math.max(4,...pressed.map(fret=>fret-start+1));
  const step=36/rows;
  return <svg className="chord-diagram" viewBox={`0 0 ${end+9} 48`} aria-label={t('{chord} fingering',{chord:chord.name})} role="img">
    {chord.frets.map((_,string)=><path key={`string-${string}`} d={`M${9+string*10} 10V46`} stroke="#547164" strokeWidth="1"/>)}
    {Array.from({length:rows+1},(_,fret)=><path key={`fret-${fret}`} d={`M9 ${10+fret*step}H${end}`} stroke="#547164" strokeWidth={start===1&&fret===0?2:1}/>)}
    {chord.frets.map((fret,string)=>fret===0?<circle key={string} data-string={string+1} data-fret={fret} cx={9+string*10} cy="4" r="2.5" stroke="#d65300" strokeWidth="1.5" fill="none"/>:<circle key={string} data-string={string+1} data-fret={fret} cx={9+string*10} cy={10+(fret-start+.5)*step} r="3" fill="#ff7900" stroke="#713000" strokeWidth="1"/>)}
    {start>1&&<text x="1" y="17" fontSize="7" fill="#547164">{start}</text>}
  </svg>;
}

export function Guitar({audio,cue,root,profile,PressControl,options={},name='guitar',practice=false,focusEvents}) {
  const {tuning,frets:fretCount}=STRING_INSTRUMENTS[name];
  const label=name==='ukulele'?'Ukulele':'Guitar';
  const owners=useRef(new Map());
  const selection=useRef(null);
  const surface=useRef(null);
  const [manual,setManual]=useState(null);
  const [played,setPlayed]=useState(null);
  const buttons=profile.chords;
  const selected=manual?.root===root&&manual?.instrument===name&&manual?.practice===practice&&buttons.some(value=>value.name===manual.chord)?manual.chord:null;
  const candidate=cue?(cue.chord?cue:guitarEvent(root,cue,name)):null;
  const demoChord=buttons.find(value=>value.name===candidate?.chord);
  const demo=demoChord?voiceStringEvent(candidate,demoChord):null;
  const focusEvent=focusEvents?.[0];
  const focusStrings=focusEvents?.map(event=>event.fingering[0].string).sort((first,second)=>first-second);
  const shown=focusEvent?.chord??selected??demo?.chord;
  const chord=buttons.find(value=>value.name===shown);
  const selectedChord=buttons.find(value=>value.name===selected);
  const highlighted=selectedChord&&demo?voiceStringEvent(demo,selectedChord):demo;
  const notes=chord?.notes??tuning;
  const heldFrets=chord?.frets??tuning.map(()=>0);
  const separateChords=practice&&!focusEvent;
  const stringY=string=>focusStrings?(focusStrings.indexOf(string)+.5)/focusStrings.length*100:(string+.5)/tuning.length*100;
  const notesRef=useRef(notes);notesRef.current=notes;
  useEffect(()=>{owners.current.clear();selection.current=null;setManual(null);setPlayed(null);},[root,name,practice]);
  useInputReset(()=>{owners.current.clear();selection.current=null;setManual(null);setPlayed(null);});
  function choose(token,chordName) {
    const previousNotes=notesRef.current;
    if(chordName)owners.current.set(token,chordName);else owners.current.delete(token);
    const active=[...owners.current.values()].at(-1)??null;
    selection.current={root,instrument:name,chord:active,practice};
    setManual(selection.current);
    setPlayed(null);
    const shape=buttons.find(value=>value.name===(active??demo?.chord));
    notesRef.current=shape?.notes??tuning;
    if(previousNotes.some((note,index)=>note!==notesRef.current[index]))audio.stopManualVoices(name);
  }
  function pluck(string) {
    const current=selection.current;
    const held=current?.root===root&&current?.instrument===name&&current?.practice===practice?buttons.find(value=>value.name===current.chord):null;
    const note=(held?.notes??notesRef.current)[string];
    if(note) {
      audio.manualStrike(note,`string-${string}`,.7);
      setPlayed({root,instrument:name,practice,string,fret:(held?.frets[string]??heldFrets[string])??0});
    }
  }
  const position=fret=>fret===0?0:(fretPosition(fret-1,fretCount)+fretPosition(fret,fretCount))*50;
  const playedHere=played?.root===root&&played?.instrument===name&&played?.practice===practice?played:null;
  useSwipeNotes(surface,value=>pluck(Number(value)));
  const chordControls=focusEvent?null:<div className={`guitar-chords neck-chord-controls ${options.fingeringCharts?'with-charts':''}`} role="group" aria-label={t('Chords in the current key')}>
    {buttons.map(value=><PressControl key={value.name} held={selected===value.name} demoPressed={selected===value.name||(practice&&demo?.chord===value.name)} chord={value.name} label={t('Hold {instrument} chord {chord}',{instrument:inline(label),chord:value.name})} className={`chord-control ${shown===value.name?'playing-chord':''}`} onActivate={()=>choose('activation',owners.current.get('activation')===value.name?null:value.name)} onPress={token=>choose(token,value.name)} onRelease={token=>choose(token,null)}><span className="chord-name">{value.name}</span>{options.fingeringCharts&&<ChordDiagram chord={value}/>}</PressControl>)}
  </div>;
  function scrollStrings(direction) {
    surface.current?.scrollBy({top:direction*88});
  }
  return <div className={`manual-guitar guitar-fretboard-layout strings-layout strings-${name}${focusEvent?' focused-strings':separateChords?' practice-full-strings':''}`} style={{'--string-count':focusStrings?.length??tuning.length}}>
    <div ref={surface} className="guitar-stringboard" role="group" aria-label={t('{instrument} strings',{instrument:t(label)})} tabIndex={separateChords?0:undefined} onPointerDown={event=>{if(!separateChords||event.target.closest('.playable-string'))event.preventDefault();}}>
      <div className="guitar-neck" aria-hidden="true">
        {Array.from({length:fretCount+1},(_,fret)=><i className={`fret-line ${fret===0?'nut':''}`} key={fret} style={{left:`${fretPosition(fret,fretCount)*100}%`}}/>)}
        {[3,5,7,9,12,15,17,19,21].filter(fret=>fret<=fretCount).map(fret=><i className="neck-inlay" key={fret} style={{left:`${position(fret)}%`}}/>)}
      </div>
      <div className="guitar-soundhole" aria-hidden="true"/>
      {notes.map((note,string)=>{
        if(focusStrings&&!focusStrings.includes(string))return null;
        const demoPressed=practice&&Boolean(highlighted?.fingering?.some(input=>input.string===string));
        return <button key={string} data-swipe-note={string} className={`playable-string${demoPressed?' pressed':''}`} data-practice-cue={demoPressed||undefined} data-note={note} aria-label={t('{instrument} string {number} {note}',{instrument:t(label),number:string+1,note})} style={{'--string-weight':`${3-string*.3}px`}} onClick={event=>{if(event.detail===0){flashInput(event.currentTarget);pluck(string);}}} onKeyDown={event=>{if(!event.repeat&&[' ','Enter'].includes(event.key)){event.preventDefault();flashInput(event.currentTarget);pluck(string);}}}><i/>{practice&&options.noteLabels&&<span>{note}</span>}</button>;
      })}
      {!separateChords&&chordControls}
      <div className="guitar-fingering-overlay" aria-hidden="true">
        {(!practice||options.fretDots)&&heldFrets.map((fret,string)=>(!focusStrings||focusStrings.includes(string))&&<i className={`fingering-dot ${fret===0?'open-string-dot':''}`} key={string} data-string={string+1} data-fret={fret} style={{left:`${position(fret)}%`,top:`${stringY(string)}%`}}/>)}
        {shown&&(!focusEvent||options.fingeringCharts)&&<span className="neck-chord-name">{shown}</span>}
        {focusEvent&&options.fingeringCharts&&chord&&<ChordDiagram chord={chord}/>}
        {!selected&&demo?.fingering?.map((input,index)=><i className="phrase-note-dot" key={`${input.string}-${index}`} data-string={input.string+1} data-fret={input.fret} style={{left:`${position(input.fret)}%`,top:`${stringY(input.string)}%`}}/>)}
        {playedHere&&<i className="phrase-note-dot manual-note-dot" data-string={playedHere.string+1} data-fret={playedHere.fret} style={{left:`${position(playedHere.fret)}%`,top:`${stringY(playedHere.string)}%`}}/>}
      </div>
    </div>
    {separateChords&&<div className="practice-string-tools">
      {chordControls}
      <div className="practice-string-scroll" aria-label={t('Scroll through strings')} role="group">
        <button aria-label={t('Scroll up through strings')} onClick={()=>scrollStrings(-1)}><ChevronUp size={18}/></button>
        <button aria-label={t('Scroll down through strings')} onClick={()=>scrollStrings(1)}><ChevronDown size={18}/></button>
      </div>
    </div>}
  </div>;
}
