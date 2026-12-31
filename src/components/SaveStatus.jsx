import {RotateCw} from 'lucide-react';
import {t} from '../i18n/index.js';
import './save-status.css';

export function SaveStatus({onRetry}) {
  return <div className="save-status" role="status">
    <span>{t('This device could not save your changes. They may be lost when you close FarmJam.')}</span>
    <button type="button" onClick={onRetry} aria-label={t('Retry saving')} title={t('Retry saving')}><RotateCw size={20}/></button>
  </div>;
}