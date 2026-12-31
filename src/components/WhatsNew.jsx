import React from 'react';
import {Sparkles} from 'lucide-react';
import {CaregiverDialog} from './CaregiverDialog';
import {GuideIllustration} from './GuideIllustration';

export function WhatsNewTrigger({onOpen}) {
  return <button type="button" className="practice-visit-trigger" aria-haspopup="dialog" aria-label="New for caregivers: talk about what you see" onClick={onOpen}>
    <Sparkles size={20} aria-hidden="true"/><span><strong>New: talk about what you see</strong><small>Tap to learn more</small></span>
  </button>;
}

export function WhatsNew({onRead,onLater,onGuide,onClose}) {
  return <CaregiverDialog title="New for caregivers" onClose={onClose} footer={<><button onClick={onLater}>Later</button><button className="is-next" onClick={onRead}>Got it</button></>}>
    <section className="guide-task">
      <div className="guide-task-copy">
        <h3>Talk about what you see</h3>
        <p>While you play, tap <strong>?</strong> at the top left. It now explains every animal and object in the landscape at that moment, so you can tell your child about them.</p>
        <p>Rare visitors and holiday finds are included when they are there.</p>
        <button className="learning-action" onClick={onGuide}>Read: Explore the landscape</button>
      </div>
      <GuideIllustration kind="objects"/>
    </section>
  </CaregiverDialog>;
}
