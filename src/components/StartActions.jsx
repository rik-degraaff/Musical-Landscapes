import React,{useState} from 'react';
import {createPortal} from 'react-dom';
import {t} from '../i18n/index.js';
import {Download,Settings2,Share2} from 'lucide-react';
import {CaregiverDialog} from './CaregiverDialog';
import './start-actions.css';

/** Only the site's own address: the current one may carry a family's private invitation. */
const gameLink=()=>`${window.location.origin}/`;

function ShareDialog({url,copied,onClose}) {
  return <CaregiverDialog title={t('Share FarmJam')} kicker={null} className="share-dialog" closeLabel={t('Close')} dismissOutside onClose={onClose}>
    <p role="status">{copied?t('Link copied. Paste it into a message to your friends.'):t('Copy this link and send it to your friends.')}</p>
    <input className="share-link" readOnly value={url} dir="ltr" aria-label={t('Link to FarmJam')} onFocus={event=>event.target.select()}/>
  </CaregiverDialog>;
}

/** Settings, sharing and, in a browser, installation. */
export function StartActions({loading,onSettings,settingsNote,installation,onInstallGuide,children}) {
  const [shared,setShared]=useState(null);
  async function share() {
    const url=gameLink();
    if(navigator.share) {
      try {await navigator.share({title:'FarmJam',text:t('Play music with the animals in FarmJam, a musical landscape for children.'),url});return;}
      catch(error) {if(error.name==='AbortError')return;}
    }
    let copied=false;
    try {await navigator.clipboard.writeText(url);copied=true;} catch {/* The link stays on screen to copy by hand. */}
    setShared({url,copied});
  }
  return <>
    <div className="start-actions">
      {installation&&!installation.installed&&<button className="learning-action start-install" disabled={loading||installation.pending} onClick={installation.available?installation.install:onInstallGuide}><Download size={19}/>{t('Install as an app')}</button>}
      <button className="learning-action" disabled={loading} onClick={share}><Share2 size={19}/>{t('Share')}</button>
      {onSettings&&<button className="start-settings learning-action" disabled={loading} onClick={onSettings}><Settings2 size={19}/>{t('Settings')}{settingsNote}</button>}
      {children}
    </div>
    {shared&&createPortal(<ShareDialog {...shared} onClose={()=>setShared(null)}/>,document.body)}
  </>;
}
