import React from 'react';
import {t} from '../i18n/index.js';
import {Hand,Music} from 'lucide-react';
import {PracticeRoomArt} from './PracticeRoomArt';
import {YoungMusicianArt} from './YoungMusician';
import {InstrumentArt} from './InstrumentArt';
import {HelpButton} from './CaregiverHelp';
import {SoundHelpButton} from './SoundHelp';
import {PracticeSelectors,PracticeExit,PracticeStageTabs} from './PracticeRoomControls';
import {AVAILABLE_INSTRUMENTS as INSTRUMENTS} from '../utils/music';
import './practice.css';

/** One header and spatial arrangement for live practice and passive guide state. */
export function PracticeRoomHeader({child,name,selected,companions={},phrases,phraseIndex,onInstrument,onPhrase,onHelp,onSoundHelp,audioStatus,soundMuted,onClose,metronome,onGuided}) {
  return <header className="practice-topbar"><HelpButton onOpen={onHelp}/><SoundHelpButton status={audioStatus} muted={soundMuted} onOpen={onSoundHelp}/><h1 className="practice-room-title"><Music size={22}/>{t('Farm Practice')}</h1>
    <div className="practice-lineup" role="group" aria-label={t('Musician and instruments')}>
      <div className="practice-musician" data-child-name={child?.name}><YoungMusicianArt child={child}/><InstrumentArt type={name}/><span>{t(INSTRUMENTS[name].label)}</span></div>
      <div className="practice-neighbors" aria-label={t('Other landscape instruments')}>{selected.filter(instrument=>instrument!==name).map(instrument=><button key={instrument} className={companions[instrument]!==undefined?'is-accompanying':''} aria-label={t('Switch to {instrument}',{instrument:t(INSTRUMENTS[instrument].label)})} title={companions[instrument]!==undefined?t('{instrument}, phrase {number}',{instrument:t(INSTRUMENTS[instrument].label),number:companions[instrument]+1}):t('Practice {instrument}',{instrument:t(INSTRUMENTS[instrument].label)})} onClick={()=>onInstrument(instrument)}><InstrumentArt type={instrument}/></button>)}</div>
    </div>
    <PracticeSelectors name={name} onInstrument={onInstrument} phraseIndex={phraseIndex} onPhrase={onPhrase} phrases={phrases}/>
    {metronome}{onGuided&&<button className="practice-guided-switch" aria-label={t('Guided practice')} title={t('Guided practice')} onClick={onGuided}><Hand size={18}/></button>}<PracticeExit onClose={onClose}/>
  </header>;
}

export function PracticeRoomLayout({roomRef,roomProps={},header,notice,stage,onStage,readout,transport,phraseTrack,surface,feedback,overlay}) {
  const {className='',...attributes}=roomProps;
  return <section ref={roomRef} className={`practice-room ${className}`} {...attributes}>
    <PracticeRoomArt/>{header}{notice&&<div className="practice-room-notice">{notice}</div>}{onStage&&<PracticeStageTabs stage={stage} onChange={onStage}/>}
    <main className="practice-main">{readout}{transport}{phraseTrack}{surface}</main>
    {feedback}{overlay}
  </section>;
}
