import React from 'react';
import {Languages} from 'lucide-react';
import {chooseLanguage,useLanguage} from '../i18n/index.js';
import '../i18n/i18n.css';
import {LANGUAGES,deviceLanguage,languageFor} from '../i18n/languages.js';

/**
 * Always in English, on every Settings tab, so a language chosen by accident can be undone.
 * Do not pass these labels through `t`.
 */
export function LanguagePicker() {
  const {preference}=useLanguage();
  return <label className="language-picker" lang="en" dir="ltr" translate="no">
    <Languages size={18} aria-hidden="true"/><span>Language</span>
    <select aria-label="Language" value={preference} onChange={event=>void chooseLanguage(event.target.value)}>
      <option value="auto">Device language ({languageFor(deviceLanguage()).name})</option>
      {LANGUAGES.map(({code,name,native})=><option key={code} value={code}>{name===native?name:`${name} – ${native}`}</option>)}
    </select>
  </label>;
}
