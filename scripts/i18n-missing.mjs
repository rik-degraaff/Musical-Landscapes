// Lists what each dictionary lacks, or no longer needs, after English text changes. Fails while any does.
import {readFileSync} from 'node:fs';
import {LANGUAGES} from '../src/i18n/languages.js';
import {englishMessages} from './i18n-messages.mjs';

const messages=englishMessages();
for(const {code,name} of LANGUAGES.filter(language=>language.code!=='en')){
  const translated=JSON.parse(readFileSync(new URL(`../src/i18n/locales/${code}.json`,import.meta.url),'utf8'));
  const missing=messages.filter(message=>!Object.hasOwn(translated,message));
  const unused=Object.keys(translated).filter(key=>!messages.includes(key));
  console.log(`${name} (${code}): ${missing.length} missing, ${unused.length} unused`);
  if(missing.length||unused.length)process.exitCode=1;
  for(const message of missing)console.log(`  + ${message}`);
  for(const message of unused)console.log(`  - ${message}`);
}
