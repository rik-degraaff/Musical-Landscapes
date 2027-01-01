import React from 'react';
import {t,rich} from '../i18n/index.js';
import {Sparkles} from 'lucide-react';
import {CaregiverDialog} from './CaregiverDialog';
import {GuideIllustration} from './GuideIllustration';

export function WhatsNewTrigger({onOpen}) {
  return <button type="button" className="practice-visit-trigger" aria-haspopup="dialog" aria-label={t('New for caregivers: talk about what you see')} onClick={onOpen}>
    <Sparkles size={20} aria-hidden="true"/><span><strong>{t('New: talk about what you see')}</strong><small>{t('Tap to learn more')}</small></span>
  </button>;
}

export function WhatsNew({onRead,onLater,onGuide,onClose}) {
  return <CaregiverDialog title={t('New for caregivers')} onClose={onClose} footer={<><button onClick={onLater}>{t('Later')}</button><button className="is-next" onClick={onRead}>{t('Got it')}</button></>}>
    <section className="guide-task">
      <div className="guide-task-copy">
        <h3>{t('Talk about what you see')}</h3>
        <p>{rich('While you play, tap <b>?</b> at the top left. It now explains every animal and object in the landscape at that moment, so you can tell your child about them.')}</p>
        <p>{t('Or double-tap an animal or object to see its name in a speech bubble. Tap the bubble to read about it and to find a children’s website where you can learn more together.')}</p>
        <p>{t('Rare visitors and holiday finds are included when they are there.')}</p>
        <button className="learning-action" onClick={onGuide}>{t('Read: Explore the landscape')}</button>
      </div>
      <GuideIllustration kind="objects"/>
    </section>
  </CaregiverDialog>;
}
