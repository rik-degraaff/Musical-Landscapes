import React from 'react';
import {t} from '../i18n/index.js';
import {Menu,X,SkipForward,ArrowUpFromLine} from 'lucide-react';
import './controls.css';

export function SettingsButton({open=false,onClick}) {
  return <button className="mixer-button game-settings-button" onClick={onClick} aria-expanded={open} aria-controls="landscape-mixer" aria-label={open?t('Close settings'):t('Open settings')} title={open?t('Close settings'):t('Double-click or double-tap to open settings')}>{open?<X size={22}/>:<Menu size={22}/>}</button>;
}

export function InstrumentActions({onNext,onReturn,canNext=true}) {
  return <><button className="next-phrase" aria-label={t('Next phrase')} title={t('Next phrase')} disabled={!canNext} onClick={onNext}><SkipForward size={20}/></button><button className="return-instrument" aria-label={t('Put instrument down')} title={t('Put instrument down')} onClick={onReturn}><ArrowUpFromLine size={20}/></button></>;
}
