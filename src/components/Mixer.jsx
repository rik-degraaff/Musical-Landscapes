import {InstrumentSlots,ComplexityControl,DisplayControls,VolumeControl,HintToggle} from './SettingsControls';
import {t,inline,useLanguage,languagePreference,chooseLanguage} from '../i18n/index.js';
import React, {useEffect,useRef,useState} from 'react';
import {X,Volume2,Music,Settings2,Eye,Home,RotateCcw,BookOpen,Users} from 'lucide-react';
import {InstrumentArt} from './InstrumentArt';
import './settings.css';
import {useDismissible} from './useDismissible';
import {SaveStatus} from './SaveStatus';
import {LanguagePicker} from './LanguagePicker';
import {HelpButton} from './CaregiverHelp';
import {CAREGIVER_FAMILIARITY,caregiverHelp} from '../utils/caregiverHelp';
import {HINTS,childLearning,guideStatus,isPracticeEnabled,setPracticeEnabled,updateChildLearning,updateHint} from '../utils/learning';
import {GuideLibrary,editionGuides} from './Guides';
import {useEdition} from './EditionContext';
import {TrialAge,TrialInformation} from './TrialInformation';

export function Mixer({instruments,onVolume,sceneVolume,onSceneVolume,onRestoreSound,onClose,onMenu,settings,onSettings,saveError,onRetrySave,familiarity,onFamiliarity,onHelp,playing=true,child,learning,onLearning,onGuide,onPracticeIntro,trialPreferences}) {
  const edition=useEdition();
  const {saveFailed:languageUnsaved}=useLanguage();
  const {trial,openMembership,membershipOpen}=edition;
  const [tab,setTab]=useState(playing?'Sound':'Caregiver');
  const [selected,setSelected]=useState(settings.selected[2]);
  const modal=useRef(null);
  const latest=useRef({settings,onSettings});
  latest.current={settings,onSettings};
  useDismissible(modal,!membershipOpen,onClose);
  useEffect(()=>{
    const previous=document.activeElement;
    modal.current.querySelector('button').focus();
    const keydown=event=>{
      if(event.key!=='Tab'||document.querySelector('dialog[open]'))return;
      const elements=[...modal.current.querySelectorAll('button,input,select,summary,[tabindex="0"]')].filter(element=>!element.disabled&&element.tabIndex>=0&&element.getClientRects().length>0&&(!element.closest('details:not([open])')||element.tagName==='SUMMARY'));
      const first=elements[0],last=elements.at(-1);
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    };
    window.addEventListener('keydown',keydown);
    return ()=>{window.removeEventListener('keydown',keydown);previous?.focus();};
  },[]);
  const options=settings.instruments[selected];
  function updateSettings(next) {latest.current.settings=next;latest.current.onSettings(next);}
  function change(key,value) {
    const current=latest.current.settings;
    updateSettings({...current,instruments:{...current.instruments,[selected]:{...current.instruments[selected],[key]:value}}});
  }
  const tabs=[...(playing?[['Sound',Volume2]]:[]),...(child||trial?[['Instruments',Music]]:[]),['Caregiver',Users],['Guides',BookOpen]];
  const progress=learning?childLearning(learning,child?.id):null;
  const practiceEnabled=progress&&isPracticeEnabled(learning,child?.id);
  const unread=learning?editionGuides(edition).filter(guide=>guideStatus(learning,guide)!=='Read').length:0;
  function selectSlot(index,name) {
    const current=latest.current.settings;
    const slots=[...current.selected];
    const other=slots.indexOf(name);
    if(other>=0)slots[other]=slots[index];
    slots[index]=name;
    updateSettings({...current,selected:slots});
  }
  return <div className="settings-backdrop">
    <section ref={modal} id="landscape-mixer" className="mixer settings-dialog" role="dialog" aria-modal="true" aria-labelledby="settings-title">
      <div className="mixer-head settings-head"><HelpButton onOpen={onHelp}/><h2 id="settings-title"><Settings2 size={21}/>{t('Settings')}</h2><LanguagePicker/><button onClick={onClose} aria-label={t('Close settings')} title={t('Close settings')}><X size={20}/></button></div>
      <div className="settings-tabs" role="tablist" aria-label={t('Settings categories')}>{tabs.map(([name,Icon],index)=><button key={name} role="tab" id={`settings-tab-${name}`} aria-selected={tab===name} aria-controls="settings-panel" tabIndex={tab===name?0:-1} onClick={()=>setTab(name)} onKeyDown={event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(index+(event.key==='ArrowRight'?1:tabs.length-1))%tabs.length;setTab(tabs[next][0]);event.currentTarget.parentElement.children[next].focus();}}}><Icon size={16}/>{t(name)}{name==='Guides'&&unread>0&&<span className="guide-status" aria-label={t('{count} unread or updated guides',{count:unread})}>{unread}</span>}</button>)}</div>
      <div id="settings-panel" role="tabpanel" aria-labelledby={`settings-tab-${tab}`} tabIndex={0} className="settings-content">
        {tab==='Sound'?<div className="sound-settings">
          <button className="restore-sound" onClick={onRestoreSound} title={t('Reset all instrument and scenery volumes to defaults')}><RotateCcw size={16}/>{t('Restore defaults')}</button>
          {Object.entries(instruments).map(([name,instrument])=><VolumeControl key={name} name={name} label={t(instrument.label)} value={instrument.volume} onChange={value=>onVolume(name,value)}/>)}
          <VolumeControl scenery label={t('Scenery sounds')} value={sceneVolume} onChange={onSceneVolume}/>
          <p className="settings-explanation">{familiarity==='confident'?t('These dB controls change relative gain, not pitch or tempo. Mix levels last for this play session.'):familiarity==='new'?t('Move a slider left for quieter sound or right for louder sound. This changes loudness, not the notes or beat. Sound levels last for this play session.'):t('Balance the band and scenery here. Volume changes loudness, not tempo; the mix lasts for this play session.')}</p>
        </div>:tab==='Instruments'?<>
          {!trial&&<InstrumentSlots selected={settings.selected} instruments={instruments} onSelect={selectSlot}/>}
          <div className="instrument-configuration">
          <label className="settings-instrument configure-instrument"><i className="settings-art configuration-art" aria-hidden="true"><InstrumentArt type={selected}/></i>{t('Configure instrument')}<select aria-label={t('Configure instrument')} value={selected} onChange={event=>setSelected(event.target.value)}>{Object.entries(instruments).map(([name,instrument])=><option key={name} value={name}>{t(instrument.label)}</option>)}</select></label>
          <ComplexityControl value={options.complexity} onChange={value=>change('complexity',value)}/>
          <p className="settings-explanation">{t(caregiverHelp('settings',familiarity).items[0][1])} {t(caregiverHelp('settings',familiarity).note)}</p>
          <details key={selected} className="settings-display-details"><summary><Eye size={16}/>{t('Display details')}</summary>
            <p className="settings-explanation">{t(caregiverHelp('settings',familiarity).items[1][1])}</p>
            <DisplayControls options={options} instrument={selected} onChange={change}/>
          </details>
          </div>
        </>:tab==='Guides'?<><p>{t('Read a guide whenever you like. The ? button also offers help for your current screen.')}</p><GuideLibrary learning={learning} onOpen={onGuide}/></>:<>
          {trial&&<><TrialAge value={trialPreferences.age} onChange={trialPreferences.setAge}/><p className="settings-explanation">{t('Age guides the practice activities and the starting difficulty. This setting stays on this device.')}</p><TrialInformation/></>}
          {openMembership&&<button className="learning-action" onClick={openMembership}>{trial?t('Unlock FarmJam'):t('Manage parent account')}</button>}
          <fieldset className="parent-choices caregiver-familiarity"><legend>{t('Caregiver music familiarity')}</legend><div>{CAREGIVER_FAMILIARITY.map(([value,label])=><label key={value} className={familiarity===value?'is-selected':''}><input type="radio" name="caregiver-familiarity" checked={familiarity===value} onChange={()=>onFamiliarity(value)}/><span>{t(label)}</span></label>)}</div><p className="settings-explanation">{trial?t('Changes the explanations in help and guides.'):t('Shared by all children on this device. Changes explanations in help and setup, not the music or complexity.')}</p></fieldset>
          {child&&progress&&<section className="hint-controls">
            <h3>{t('Practice room for {name}',{name:child.name})}</h3>
            <label className="settings-check"><input type="checkbox" checked={practiceEnabled} onChange={event=>{
              const enabled=event.target.checked;
              onLearning(state=>setPracticeEnabled(state,child.id,enabled));
            }}/>{t('Allow practice room')}</label>
            {onPracticeIntro&&<button className="learning-action" onClick={onPracticeIntro}><BookOpen size={17}/>{t('Practice guide for caregivers')}</button>}
          </section>}
          {child&&progress&&<section className="hint-controls"><h3>{t('Learning hints for {name}',{name:child.name})}</h3><HintToggle enabled={progress.enabled} onChange={enabled=>onLearning(state=>updateChildLearning(state,child.id,value=>({...value,enabled})))}/><p className="settings-explanation">{t('Hints appear gradually during play. Tap the learning symbol to see a hand demonstrate on the real controls. Play stays available; stop the hint whenever you like. Suggesting a hint again also makes it available before its usual age or timing.')}</p>{HINTS.map(hint=><div className="hint-control" key={hint.id}><span>{t(hint.title)} · {progress.hints[hint.id]?.completed?t('Discovered'):progress.hints[hint.id]?.dismissed?t('Dismissed'):progress.hints[hint.id]?.suggested?t('Available'):t('Not yet offered')}</span><button className="learning-action" disabled={!progress.enabled||hint.id==='practice'&&!practiceEnabled} onClick={()=>onLearning(state=>updateHint(state,child.id,hint.id,{suggested:true,seen:false,completed:false,dismissed:false}))}>{t('Suggest {title} again',{title:inline(hint.title)})}</button></div>)}</section>}
        </>}
      </div>
      {(saveError||languageUnsaved)&&<SaveStatus onRetry={()=>{if(languageUnsaved)void chooseLanguage(languagePreference());if(saveError)onRetrySave();}}/>}
      <footer className="settings-footer"><button onClick={playing?onMenu:onClose} aria-label={playing?t('Return to main menu'):t('Done with settings')}><Home size={18}/>{playing?t('Main menu'):t('Done')}</button></footer>
    </section>
  </div>;
}
