import {Fragment,createElement,useSyncExternalStore} from 'react';
import {deviceLanguage,languageFor} from './languages.js';

// One device-wide choice: 'auto' (or no record) follows the device, otherwise a language code.
export const LANGUAGE_KEY='farmjam-language-v1';

// The English text is the key, so anything untranslated still reads as English.
let language='en';
let messages={};
let preference='auto';
let saveFailed=false;
let request=0;
let version=0;
let loadMessages=async()=>({});
const listeners=new Set();

const fill=(text,values)=>values?text.replace(/\{(\w+)\}/g,(match,name)=>Object.hasOwn(values,name)?String(values[name]):match):text;
const lookup=text=>Object.hasOwn(messages,text)?messages[text]:text;

export function t(text,values) {
  return typeof text==='string'?fill(lookup(text),values):text;
}

/** For sentences with one or more <b>emphasised</b> parts. */
export function rich(text,values) {
  return lookup(text).split(/<b>(.*?)<\/b>/).map((part,index)=>index%2
    ?createElement('strong',{key:index},fill(part,values))
    :createElement(Fragment,{key:index},fill(part,values)));
}

/** A title placed inside a sentence. Only English lowers it: German nouns, for example, stay capitalised. */
export function inline(text) {
  return language==='en'?text.toLowerCase():t(text);
}

export const currentLanguage=()=>language;
export const languagePreference=()=>preference;

function apply(code,next) {
  language=code;messages=next;
  if(typeof document!=='undefined'){
    document.documentElement.lang=code;
    // Text areas mirror for right-to-left scripts. Instruments and landscapes keep their real layout.
    document.documentElement.dataset.textDirection=languageFor(code).direction;
  }
}
function announce() {version++;for(const listener of listeners)listener();}

async function show(code) {
  const id=++request;
  try {
    const next=code==='en'?{}:await loadMessages(code);
    if(id===request)apply(code,next);
  } catch(error) {
    // Keep the language on screen when a dictionary cannot be fetched.
    console.warn(`Language ${code} could not be loaded`,error);
  }
  if(id===request)announce();
}

function readPreference() {
  try {
    const saved=window.localStorage.getItem(LANGUAGE_KEY);
    return languageFor(saved)?saved:'auto';
  } catch {return 'auto';}
}

/** Resolves once the first screen can be drawn in the right language. */
export async function startLanguage(loader) {
  loadMessages=loader;
  preference=readPreference();
  await show(preference==='auto'?deviceLanguage():preference);
  window.addEventListener('languagechange',()=>{if(preference==='auto')void show(deviceLanguage());});
}

export function chooseLanguage(next) {
  preference=languageFor(next)?next:'auto';
  try {window.localStorage.setItem(LANGUAGE_KEY,preference);saveFailed=false;}
  catch {saveFailed=true;}
  announce();
  return show(preference==='auto'?deviceLanguage():preference);
}

const subscribe=listener=>{listeners.add(listener);return ()=>listeners.delete(listener);};
/** Redraws the caller, and everything it renders, when the language changes. */
export function useLanguage() {
  useSyncExternalStore(subscribe,()=>version);
  return {language,preference,saveFailed};
}
