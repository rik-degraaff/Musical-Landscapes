import React,{useEffect,useRef,useState} from 'react';
import {t,inline} from '../i18n/index.js';
import {ArrowLeft,ArrowRight,BookOpen,Check,Download,Play,RotateCcw} from 'lucide-react';
import {GUIDES,guideStatus} from '../utils/learning';
import {guidePages,guidePageNote} from '../utils/guidePages';
import {instrumentHelp} from '../utils/caregiverHelp';
import {useEdition} from './EditionContext';
import {TrialInformation} from './TrialInformation';
import {installationGuide} from '../utils/installation';
import {CaregiverDialog} from './CaregiverDialog';
import {GuideIllustration} from './GuideIllustration';
import './guides.css';

export function editionGuides({trial}) {
  return GUIDES.filter(guide=>!trial||guide.id!=='profiles').map(guide=>{
    if(trial&&guide.id==='landscape')return {...guide,summary:'Play in Sunny Farm and Sleepy Night and change the beat.'};
    if(trial&&guide.id==='settings')return {...guide,summary:'Change the age range, playing controls and sound.'};
    return guide;
  });
}

export function GuideLibrary({learning,onOpen}) {
  const edition=useEdition();
  return <div className="guide-library">{editionGuides(edition).map(guide=>{
    const status=guideStatus(learning,guide);
    return <article className="guide-card" key={guide.id}>
      <h3>{t(guide.title)}<span className={`guide-status ${status==='Read'?'is-read':''}`}>{t(status)}</span></h3>
      <p>{t(guide.summary)}</p><button onClick={()=>onOpen(guide.id)}><BookOpen size={17}/>{t('Read {title}',{title:inline(guide.title)})}</button>
    </article>;
  })}</div>;
}

function InstallationPage({pageId,installation}) {
  const [deviceGuide]=useState(()=>installationGuide(typeof navigator==='undefined'?{}:navigator));
  const {installed=false,available=false,status='',pending=false,install}=installation??{};
  if(pageId==='install')return <div className="guide-device-instructions">
    {installed&&<p className="guide-install-state"><Check size={17}/>{t('FarmJam is already running as an installed app.')}</p>}
    <ol className="parent-install-steps">{deviceGuide.steps.map(text=><li key={text}>{t(text)}</li>)}</ol>
    {!installed&&available&&<button className="learning-action" disabled={pending} onClick={install}><Download size={17}/>{pending?t('Opening installation…'):t('Install FarmJam')}</button>}
    {status&&<p role="status">{t(status)}</p>}
    <p><a href={deviceGuide.installUrl} target="_blank" rel="noopener noreferrer">{t('Official installation help for {device}',{device:t(deviceGuide.label)})}</a></p>
  </div>;
  if(pageId==='restrict')return <div className="guide-device-instructions">
    <h4>{t(deviceGuide.restriction.title)}</h4>
    <ol className="parent-restriction-steps">{deviceGuide.restriction.steps.map(text=><li key={text}>{t(text)}</li>)}</ol>
    {deviceGuide.restriction.url&&<p><a href={deviceGuide.restriction.url} target="_blank" rel="noopener noreferrer">{t('Official help: {title}',{title:t(deviceGuide.restriction.title)})}</a></p>}
    <p><a href={deviceGuide.restriction.searchUrl} target="_blank" rel="noopener noreferrer">{t('Find instructions for {title}',{title:inline(deviceGuide.restriction.title)})}</a></p>
  </div>;
  return null;
}

// Kept for consumers that embed a single topic illustration.
export function TopicDemonstration({topic,child}) {
  const props={instruments:{kind:'equip',gesture:'drag'},practice:{kind:'profile',gesture:'double-tap'},landscape:{kind:'sun',gesture:'tap'}}[topic];
  return props?<GuideIllustration {...props} child={child}/>:null;
}

function GuidePageArt({illustration,child,instrument}) {
  const visual=useRef(null);
  const [replay,setReplay]=useState(0);
  const [detail,setDetail]=useState('simple');
  const [speed,setSpeed]=useState(1);
  const animated=illustration.gesture||['practice-room','practice-stage','practice-guided'].includes(illustration.kind);
  const replayGesture=()=>{
    setReplay(value=>value+1);
    requestAnimationFrame(()=>visual.current?.querySelector('.guide-illustration')?.scrollIntoView({block:'start'}));
  };
  return <figure ref={visual} className="guide-task-visual">
    <GuideIllustration key={replay} {...illustration} instrument={instrument} child={child} detail={detail} speed={speed} demonstrating={replay>0}/>
    {animated&&<div className="guide-demo-controls"><button className="guide-replay" onClick={replayGesture}>{replay?<RotateCcw size={16}/>:<Play size={16}/>}<span>{replay?t('Replay gesture'):t('Show gesture')}</span></button><label>{t('Speed')} <select aria-label={t('Demonstration speed')} value={speed} onChange={event=>setSpeed(Number(event.target.value))}><option value={1}>{t('Gentle')}</option><option value={.75}>{t('Slower')}</option></select></label></div>}
    {['surface','practice-stage','practice-guided'].includes(illustration.kind)&&<label className="guide-demo-detail">{t('Controls')} <select aria-label={t('Demonstration controls')} value={detail} onChange={event=>setDetail(event.target.value)}><option value="simple">{t('Simple')}</option>{child?.settings&&<option value="child">{child.name?t('{name}’s controls',{name:child.name}):t('Saved controls')}</option>}</select></label>}
  </figure>;
}

export function GuideReader({id,learning,familiarity,child,onOpen,onRead,onClose,installation,saveError,onRetry}) {
  const edition=useEdition();
  const {trial,catalog}=edition;
  const guide=editionGuides(edition).find(value=>value.id===id);
  const pages=guidePages(id,edition);
  const [location,setLocation]=useState({id,index:0});
  const [instrument,setInstrument]=useState('piano');
  const heading=useRef(null);
  const index=location.id===id?Math.min(location.index,Math.max(0,pages.length-1)):0;
  const page=pages[index];
  const last=index===pages.length-1;
  const go=next=>setLocation({id,index:next});
  useEffect(()=>{
    const frame=requestAnimationFrame(()=>{
      heading.current?.focus();
      const content=heading.current?.closest('.parent-guide-content');
      if(content)content.scrollTop=0;
    });
    return ()=>cancelAnimationFrame(frame);
  },[id,index]);
  const read=guide&&!saveError&&guideStatus(learning,guide)==='Read';
  const playing=page?.id==='surface'?instrumentHelp(instrument,familiarity):null;
  const illustration=playing?{...page.illustration,gesture:['guitar','ukulele','panflute','harp'].includes(instrument)?'swipe':['flute','melody','accordion'].includes(instrument)?'hold':'tap'}:page?.illustration;
  const note=page?guidePageNote(page,familiarity):null;
  return <CaregiverDialog title={t(guide?.title??'Guides')} onClose={onClose} footer={guide&&page?<div className="guide-reader-footer">
    <button onClick={()=>onOpen('index')}>{t('All guides')}</button>
    <nav aria-label={t('Guide pages')} className="guide-page-buttons">
      <button disabled={index===0} onClick={()=>go(index-1)}><ArrowLeft size={17}/>{t('Back')}</button>
      {last?<button className="is-next" disabled={read} onClick={()=>onRead(guide)}><Check size={17}/>{read?t('Read'):t('Mark as read')}</button>:<button className="is-next" onClick={()=>go(index+1)}>{t('Next')}<ArrowRight size={17}/></button>}
    </nav>
  </div>:<button onClick={onClose}>{t('Close guides')}</button>}>
    {saveError&&<div className="guide-save-error" role="alert"><p>{typeof saveError==='string'?t(saveError):t('Guide progress could not be saved on this device.')}</p>{onRetry&&<button className="learning-action" onClick={onRetry}>{t('Retry saving')}</button>}</div>}
    {!guide||!page?<>
      <p className="guide-library-intro" ref={heading} tabIndex={-1}>{t('Choose any guide. You can leave, revisit pages or jump ahead whenever you like. Reading never changes what your child can play.')}</p>
      {trial&&<TrialInformation/>}
      <GuideLibrary learning={learning} onOpen={onOpen}/>
    </>:<>
      <div className="guide-page-picker">
        <label htmlFor="guide-page-jump">{t('Page')} <select id="guide-page-jump" aria-label={t('Choose a guide page')} value={index} onChange={event=>go(Number(event.target.value))}>{pages.map((value,number)=><option key={value.id} value={number}>{number+1}. {t(value.title)}</option>)}</select></label>
        <span>{t('{page} of {total}',{page:index+1,total:pages.length})}</span>
      </div>
      <p className="guide-page-announcement" role="status" aria-live="polite" aria-atomic="true">{t('{title}. Page {page} of {total}.',{title:t(page.title),page:index+1,total:pages.length})}</p>
      <section key={`${id}-${page.id}`} className={`guide-task ${page.illustration?'has-illustration':'guide-text-page'}`} data-guide-page={page.id}>
        <div className="guide-task-copy">
          <h3 ref={heading} tabIndex={-1}>{t(page.title)}</h3>
          {page.paragraphs.map(text=><p key={text}>{t(text)}</p>)}
          {playing&&<><label className="guide-instrument-picker">{t('Instrument')} <select aria-label={t('Guide instrument')} value={instrument} onChange={event=>setInstrument(event.target.value)}>{Object.entries(catalog).map(([name,value])=><option key={name} value={name}>{t(value.label)}</option>)}</select></label><p>{t(playing.action)}</p><p>{t(playing.note)}</p></>}
          {note&&<p className="guide-explanation">{t(note)}</p>}
          {id==='installation'&&<InstallationPage pageId={page.id} installation={installation}/>}
          {id==='together'&&<p>{t('Keep screen use brief and responsive to your child, especially for very young children. Follow your family’s professional guidance.')}</p>}
          {last&&<p className="guide-read-note">{read?t('This guide is marked as read.'):t('Mark as read saves a reminder for you. You can return to every page at any time.')}</p>}
        </div>
        {illustration&&<GuidePageArt illustration={illustration} instrument={instrument} child={child}/>}
      </section>
    </>}
  </CaregiverDialog>;
}

