import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {LANGUAGES,deviceLanguage,languageFor} from '../src/i18n/languages.js';
import {LANGUAGE_KEY,chooseLanguage,currentLanguage,inline,languagePreference,startLanguage,t} from '../src/i18n/index.js';
import {englishMessages} from '../scripts/i18n-messages.mjs';

const folder=new URL('../src/i18n/locales/',import.meta.url);
const dictionary=code=>JSON.parse(readFileSync(new URL(`${code}.json`,folder),'utf8'));
const marks=text=>(text.match(/\{\w+\}|<\/?b>/g)??[]).sort();

test('the device language is matched by preference, script and region, with English as the fallback',()=>{
  assert.equal(deviceLanguage(['nl-BE','en']),'nl');
  assert.equal(deviceLanguage(['de-CH']),'de');
  assert.equal(deviceLanguage(['is-IS','fr-CA','en']),'fr');
  assert.equal(deviceLanguage(['zh-TW']),'zh-Hant');
  assert.equal(deviceLanguage(['zh-Hant-HK']),'zh-Hant');
  assert.equal(deviceLanguage(['zh-CN']),'zh-Hans');
  assert.equal(deviceLanguage(['zh-Hans-HK']),'zh-Hans');
  assert.equal(deviceLanguage(['in-ID']),'id');
  assert.equal(deviceLanguage(['is-IS']),'en');
  assert.equal(deviceLanguage([]),'en');
  assert.equal(deviceLanguage([undefined]),'en');
});

test('every language has a complete dictionary with intact placeholders',()=>{
  const messages=englishMessages();
  assert.ok(messages.length>1000);
  assert.deepEqual(readdirSync(folder).sort(),LANGUAGES.filter(({code})=>code!=='en').map(({code})=>`${code}.json`).sort());
  for(const {code} of LANGUAGES.filter(language=>language.code!=='en')){
    const translated=dictionary(code);
    assert.deepEqual(messages.filter(message=>!Object.hasOwn(translated,message)),[],`${code} is missing messages`);
    assert.deepEqual(Object.keys(translated).filter(key=>!messages.includes(key)),[],`${code} has unused messages`);
    for(const [english,text] of Object.entries(translated)){
      assert.ok(text.trim(),`${code}: ${english}`);
      assert.deepEqual(marks(text),marks(english),`${code}: ${english}`);
    }
  }
});

test('the first launch follows the device, a choice is kept, and unreadable or failed data stays usable',async t2=>{
  const records=new Map();
  let failWrites=false;
  const previous={window:globalThis.window,navigator:Object.getOwnPropertyDescriptor(globalThis,'navigator')};
  globalThis.window={addEventListener(){},localStorage:{getItem:key=>records.get(key)??null,setItem(key,value){if(failWrites)throw new Error('full');records.set(key,value);}}};
  Object.defineProperty(globalThis,'navigator',{configurable:true,value:{languages:['nl-NL','en']}});
  t2.after(()=>{globalThis.window=previous.window;Object.defineProperty(globalThis,'navigator',previous.navigator);});
  const load=async code=>{if(code==='fr')throw new Error('offline');return {Settings:`${code} settings`,'Edit {name}':`${code} {name}`};};

  await startLanguage(load);
  assert.equal(currentLanguage(),'nl');
  assert.equal(records.has(LANGUAGE_KEY),false,'following the device needs no record');
  assert.equal(t('Settings'),'nl settings');
  assert.equal(t('Edit {name}',{name:'{name} $&'}),'nl {name} $&');
  assert.equal(t('Not translated'),'Not translated');
  assert.equal(inline('Settings'),'nl settings');

  await chooseLanguage('de');
  assert.equal(records.get(LANGUAGE_KEY),'de');
  await startLanguage(load);
  assert.equal(currentLanguage(),'de');

  t2.mock.method(console,'warn',()=>{});
  await chooseLanguage('fr');
  assert.equal(currentLanguage(),'de','the readable language stays when another cannot load');

  failWrites=true;
  await chooseLanguage('en');
  assert.equal(currentLanguage(),'en');
  assert.equal(inline('Settings'),'settings');
  failWrites=false;
  records.set(LANGUAGE_KEY,'nonsense');
  await startLanguage(load);
  assert.equal(languagePreference(),'auto');
  assert.equal(currentLanguage(),'nl');
});

test('only right-to-left languages mirror text, and every language has an English name',()=>{
  assert.equal(languageFor('ar').direction,'rtl');
  assert.equal(languageFor('nl').direction,'ltr');
  for(const {name} of LANGUAGES)assert.match(name,/^[A-Za-z ()]+$/);
});
