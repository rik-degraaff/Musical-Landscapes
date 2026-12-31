import {EventNotice} from './Events';
import {t,rich} from '../i18n/index.js';
import React from 'react';
import { Play, LoaderCircle,Plus,Check,Pencil,Settings2 } from 'lucide-react';
import {ChildAvatar} from './ChildAvatar';
import {PracticeVisitTrigger} from './PracticeVisitNotice';
import {WhatsNewTrigger} from './WhatsNew';
import {SaveStatus} from './SaveStatus';
import {TrialAge} from './TrialInformation';
import {TRIAL_DESCRIPTION} from '../utils/editions';
import './parent-guide.css';
import './avatar.css';
import './caregiver.css';
export function StartScreen({children=[],selectedId,loading,error,onStart,onSelect,onAdd,onEdit,saveError,onRetrySave,onSettings,unreadGuides=0,practiceReminder,onPracticeReminder,inert=false,trialPreferences,onMembership,onNews}) {
  const notices=(practiceReminder||onNews)&&<div className="practice-menu-notice">
    {practiceReminder&&<PracticeVisitTrigger child={practiceReminder} onOpen={onPracticeReminder}/>}
    {onNews&&<WhatsNewTrigger onOpen={onNews}/>}
  </div>;
  if(trialPreferences)return <div className={`start-overlay trial-menu${notices?' has-practice-reminder':''}`} inert={inert}>
    {notices}
    <h1>Farm<span>Jam</span></h1>
    <EventNotice trial={Boolean(trialPreferences)}/>
    <p className="trial-menu-note">{t(TRIAL_DESCRIPTION)}</p>
    {!trialPreferences.age&&<TrialAge value={trialPreferences.age} onChange={age=>{trialPreferences.setAge(age);requestAnimationFrame(()=>document.getElementById('trial-play')?.focus());}}/>}
    {error&&<p className="trial-menu-note" role="alert">{t(error)}</p>}
    {saveError&&<SaveStatus onRetry={onRetrySave}/>}
    <button id="trial-play" className="start-button" disabled={loading||!trialPreferences.age} onClick={onStart}>{loading?<LoaderCircle className="loading-icon" size={24}/>:<Play size={24} fill="currentColor"/>}{loading?t('Loading sounds…'):t('Tap to play')}</button>
    <div className="trial-menu-actions">
      <button className="start-settings learning-action" disabled={loading} onClick={onSettings}><Settings2 size={19}/>{t('Settings')}</button>
      {onMembership&&<button className="learning-action" disabled={loading} onClick={onMembership}>{t('For parents')}</button>}
    </div>
  </div>;
  return <div className={`start-overlay${notices?' has-practice-reminder':''}`} inert={inert}>
    {notices}
    <h1>Farm<span>Jam</span></h1>
    <EventNotice trial={Boolean(trialPreferences)}/>
    <div className="child-menu" role="radiogroup" aria-label={t('Choose a child')}>{children.map(child=><div className="child-profile" key={child.id}><button className={`child-choice ${selectedId===child.id?'is-selected':''}`} role="radio" aria-checked={selectedId===child.id} aria-label={t('Select {name}',{name:child.name})} disabled={loading} onClick={()=>onSelect(child.id)}><ChildAvatar avatar={child.avatar} age={child.age}/><span>{child.name}</span>{selectedId===child.id&&<Check className="child-selected" size={18}/>}</button><button className="child-edit" disabled={loading} aria-label={t('Edit {name}',{name:child.name})} title={t('Edit {name}',{name:child.name})} onClick={()=>onEdit(child.id)}><Pencil size={17}/></button></div>)}<button className="child-add" aria-label={t('Add child')} title={t('Add child')} disabled={loading} onClick={onAdd}><Plus size={32}/></button></div>
    {error && <p role="alert">{t(error)}</p>}
    {!children.length&&<p className="start-empty">{rich('Choose <b>Add child (+)</b> to set up a musician and start playing.')}</p>}
    {saveError&&<SaveStatus onRetry={onRetrySave}/>}
    <button className="start-button" disabled={loading||!children.some(child=>child.id===selectedId)} onClick={onStart}>{loading?<LoaderCircle className="loading-icon" size={24}/>:<Play size={24} fill="currentColor"/>}{loading?t('Loading sounds…'):t('Tap to play')}</button>
    {onSettings&&<button className="start-settings learning-action" disabled={loading} onClick={onSettings}><Settings2 size={19}/>{t('Settings')}{unreadGuides>0&&<span className="guide-status">{t('{count} unread guides',{count:unreadGuides})}</span>}</button>}
  </div>;
}
