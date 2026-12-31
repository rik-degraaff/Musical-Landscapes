import React from 'react';
import {t,currentLanguage} from '../i18n/index.js';
import {Headphones,Footprints,Timer,Users,Play,Pause,RotateCcw,DoorOpen,ArrowRight,Music,Check,CircleAlert} from 'lucide-react';
import {useEdition} from './EditionContext';
import {PRACTICE_STAGES} from '../utils/practice';
import {InstrumentArt} from './InstrumentArt';

const stageIcons=[Headphones,Footprints,Timer,Users];

export function PracticeReadout({target,accessibleCue,feedback,children}) {
  const Icon=feedback.tone==='correct'?Check:feedback.tone==='wrong'?CircleAlert:Music;
  return <div className="practice-guide"><div className="practice-target"><strong>{t(target)}</strong>{accessibleCue!==undefined&&<span className="practice-sr-only" aria-live="polite">{accessibleCue}</span>}</div><div key={`${feedback.tone}:${feedback.text}`} className="practice-feedback-display" data-tone={feedback.tone} role="status" aria-live="polite"><Icon size={feedback.tone==='pending'?24:28}/><strong>{t(feedback.text)}</strong></div>{children}</div>;
}

export function PracticePhraseTrack({events,current=-1,preview=-1,completed=0,results=[],showNotes=true}) {
  return <div className="practice-phrase-track" aria-label={t('Phrase actions')}>{events.map((value,index)=><span key={index} className={`${index<completed||results[index]==='correct'?'is-complete':''} ${index===current?'is-current':index===preview?'is-preview':''} ${results[index]==='missed'?'is-missed':''}`}>{showNotes?(value.notes??[value.note]).join('+'):index+1}</span>)}</div>;
}

export function PracticeDuration({remaining=0}) {
  return <div className="practice-duration-track" role="progressbar" aria-label={t('Note hold duration')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(remaining*100)}><i/></div>;
}

export function PracticeStageTabs({stage,onChange}) {
  return <nav className="practice-stages" aria-label={t('Practice stages')}>{PRACTICE_STAGES.map((label,index)=>{const Icon=stageIcons[index];return <button key={label} aria-pressed={stage===index} onClick={()=>onChange(index)}><Icon size={18}/>{index+1}. {t(label)}</button>;})}</nav>;
}

// Authored phrase names are English ids; other languages number the phrases instead.
const phraseName=({name},index)=>currentLanguage()==='en'?`${name[0].toUpperCase()}${name.slice(1)}`:t('Phrase {number}',{number:index+1});

export function PracticeSelectors({name,onInstrument,phraseIndex,onPhrase,phrases,phrasePrompt}) {
  const {catalog}=useEdition();
  return <>
    <label className="practice-select"><span className="practice-instrument-tools" aria-hidden="true"><InstrumentArt type={name}/></span><select aria-label={t('Practice instrument')} value={name} onChange={event=>onInstrument(event.target.value)}>{Object.entries(catalog).map(([id,instrument])=><option key={id} value={id}>{t(instrument.label)}</option>)}</select></label>
    <label className="practice-select"><select aria-label={t('Practice phrase')} value={phrasePrompt?'':Math.min(phraseIndex,phrases.length-1)} onChange={event=>onPhrase(Number(event.target.value))}>{phrasePrompt&&<option value="" disabled>{t('Choose a phrase')}</option>}{phrases.map((value,index)=><option key={index} value={index}>{value.role?`${phraseName(value,index)} · ${t(value.role)} · ${value.chord}`:t('Phrase {number}',{number:index+1})} · {t('{count} actions',{count:value.events.length})}</option>)}</select></label>
  </>;
}

export function PracticeProgress({beat,progress,max}) {
  return <div className="practice-tools"><div className="practice-progress"><progress aria-label={t('Practice progress')} max={max} value={progress}/></div><div className="practice-beat-strip" aria-label={t('Beat')}>{[0,1,2,3].map(value=><i key={value} className={beat===value?'is-current':''}/>)}</div></div>;
}

export function PracticeTransport({stage,running,summary,complete,finite=false,onToggle,onRestart,onNext}) {
  return <div className="practice-control-dock">{stage!==1&&<button className="practice-run-button" data-run={running?'stop':finite?'challenge':'repeat'} aria-label={running?t('Stop practice'):finite?(summary?t('Repeat phrase challenge'):t('Start phrase challenge')):t('Start repeating')} onClick={onToggle}>{running?<Pause size={18}/>:<Play size={18}/>}<span>{running?t('Stop'):summary?t('Repeat'):t('Ready')}</span></button>}<button className="practice-restart-button" aria-label={t('Restart practice')} title={t('Restart practice')} onClick={onRestart}><RotateCcw size={17}/><span>{t('Restart')}</span></button><button className="practice-next-button" aria-label={stage===3?t('Finish practice'):t('Next practice step')} data-complete={complete} onClick={onNext}><span>{stage===3?t('Finish'):t('Next')}</span><ArrowRight size={17}/></button></div>;
}

export function PracticeExit({onClose}) {
  return <button className="practice-exit" aria-label={t('Leave practice through the open door')} title={t('Leave practice')} onClick={onClose}><DoorOpen size={26}/><span>{t('Leave')}</span></button>;
}
