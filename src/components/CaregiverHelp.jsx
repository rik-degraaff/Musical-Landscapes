import React from 'react';
import {t,inline} from '../i18n/index.js';
import {BookOpen,CircleHelp} from 'lucide-react';
import {CaregiverDialog} from './CaregiverDialog';
import {contextualHelp,instrumentHelp} from '../utils/caregiverHelp';
import {GUIDES} from '../utils/learning';
import {AVAILABLE_INSTRUMENTS as INSTRUMENTS} from '../utils/music';
import {GestureDemo} from './GestureDemo';
import {GuideIllustration} from './GuideIllustration';
import {PlayActions} from './LearningHint';
import {useEdition} from './EditionContext';
import {TrialInformation} from './TrialInformation';
import {TRIAL_PHRASES} from '../utils/editions';
import {SceneryGuide} from './SceneryGuide';
import './guides.css';

export function HelpButton({onOpen,className=''}) {
  return <button className={`caregiver-help-button ${className}`} aria-label={t('Open caregiver help')} title={t('Help for this screen')} onClick={onOpen}><CircleHelp size={23}/></button>;
}

export function GuideTopic({topic,familiarity,heading=true,child,instrument,practiceStage,illustrate=false}) {
  const {trial}=useEdition();
  const content=contextualHelp(topic,familiarity,practiceStage,trial);
  return <section className={`help-topic ${illustrate?'guide-task':''}`}>
    <div className="guide-task-copy">{heading&&<h3>{t(content.title)}</h3>}{content.paragraphs.map(text=><p key={text}>{t(text)}</p>)}{content.note&&<p>{t(content.note)}</p>}</div>
    {illustrate&&content.illustration&&<GuideIllustration {...content.illustration} child={child} instrument={instrument??undefined}/>}
  </section>;
}

export function CaregiverHelp({topic,familiarity,instrument,child,practiceStage,onClose,onGuides,instruments,onEquip,onPractice,onPracticeIntro,scenery}) {
  const {trial}=useEdition();
  const playing=topic==='instruments'?instrumentHelp(instrument,familiarity):null;
  const content=contextualHelp(topic,familiarity,practiceStage,trial);
  const guide=GUIDES.find(value=>value.id===(playing?'instruments':content.guide));
  const openGuide=id=>{onClose();onGuides(id);};
  return <CaregiverDialog title={t('Caregiver help')} onClose={onClose} footer={<button onClick={onClose}>{topic==='menu'?t('Back to main menu'):topic==='practice'?t('Back to practice'):topic==='settings'?t('Back to Settings'):t('Back to play')}</button>}>
    {playing?<section className="guide-task instrument-help">
      <div className="guide-task-copy"><h3>{t('Play the {instrument}',{instrument:inline(INSTRUMENTS[instrument].label)})}</h3><p>{t(playing.action)}</p><p>{t(playing.note)}</p></div>
      <GestureDemo instrument={instrument} child={child} gesture={['guitar','ukulele','panflute'].includes(instrument)?'swipe':['flute','melody'].includes(instrument)?'hold':'tap'}/>
    </section>:<GuideTopic topic={topic} familiarity={familiarity} child={child} instrument={instrument} practiceStage={practiceStage} illustrate/>}
    {scenery?.objects.length>0&&<SceneryGuide {...scenery}/>}
    {trial&&topic==='menu'&&<TrialInformation/>}
    {trial&&topic==='practice'&&<p>{t('Phrase practice includes {count} phrases per instrument, with unlimited replays.',{count:TRIAL_PHRASES})}</p>}
    {['instruments','landscape'].includes(topic)&&instruments?.length>0&&onEquip&&<PlayActions instruments={instruments} onEquip={onEquip} onPractice={onPractice}/>}
    {topic==='practice'&&onPracticeIntro&&<button className="learning-action" onClick={onPracticeIntro}><BookOpen size={17}/>{t('Practice guide for caregivers')}</button>}
    {onGuides&&<nav className="help-guide-links" aria-label={t('More caregiver help')}>
      {guide&&<button className="learning-action" onClick={()=>openGuide(guide.id)}><BookOpen size={17}/>{t('Read: {title}',{title:t(guide.title)})}</button>}
      <button className="learning-action" onClick={()=>openGuide('index')}>{t('All guides')}</button>
    </nav>}
  </CaregiverDialog>;
}
