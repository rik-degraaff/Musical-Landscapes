import React from 'react';
import {t} from '../i18n/index.js';
import {CHILD_AGE_OPTIONS} from '../utils/caregiverHelp.js';
import {TRIAL_DESCRIPTION,TRIAL_CONTENT,FULL_CONTENT} from '../utils/editions.js';
import './edition.css';

export function TrialAge({value,onChange}) {
  return <label className="trial-age">{t('Child age range')}
    <select value={value??''} onChange={event=>onChange(event.target.value)}>
      <option value="" disabled>{t('Choose the child’s age range')}</option>
      {CHILD_AGE_OPTIONS.map(([id,label])=><option key={id} value={id}>{t(label)}</option>)}
    </select>
  </label>;
}

export function TrialInformation() {
  return <section className="edition-comparison">
    <h3>{t('Unlimited free trial')}</h3><p>{t(TRIAL_DESCRIPTION)}</p><p>{t(TRIAL_CONTENT)}</p>
    <h3>{t('Full version')}</h3><p>{t(FULL_CONTENT)}</p>
    <p>{t('A parent can unlock the full version with a one-time payment or an invitation. Use the same parent email on your devices to access it.')}</p>
  </section>;
}
