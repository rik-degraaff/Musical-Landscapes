// English names are shown alongside every native name, so the setting can always be found again.
export const LANGUAGES=Object.freeze([
  ['en','English','English'],
  ['am','Amharic','አማርኛ'],
  ['ar','Arabic','العربية','rtl'],
  ['bn','Bengali','বাংলা'],
  ['zh-Hans','Chinese (Simplified)','简体中文'],
  ['zh-Hant','Chinese (Traditional)','繁體中文'],
  ['cs','Czech','Čeština'],
  ['nl','Dutch','Nederlands'],
  ['fr','French','Français'],
  ['de','German','Deutsch'],
  ['el','Greek','Ελληνικά'],
  ['ha','Hausa','Hausa'],
  ['hi','Hindi','हिन्दी'],
  ['id','Indonesian','Bahasa Indonesia'],
  ['it','Italian','Italiano'],
  ['ja','Japanese','日本語'],
  ['ko','Korean','한국어'],
  ['pl','Polish','Polski'],
  ['pt','Portuguese','Português'],
  ['ro','Romanian','Română'],
  ['ru','Russian','Русский'],
  ['es','Spanish','Español'],
  ['sw','Swahili','Kiswahili'],
  ['sv','Swedish','Svenska'],
  ['th','Thai','ไทย'],
  ['tr','Turkish','Türkçe'],
  ['uk','Ukrainian','Українська'],
  ['vi','Vietnamese','Tiếng Việt'],
  ['zu','Zulu','isiZulu'],
].map(([code,name,native,direction='ltr'])=>Object.freeze({code,name,native,direction})));

export const languageFor=code=>LANGUAGES.find(language=>language.code===code);

/** The supported language closest to one device tag, such as `nl-BE` or `zh-TW`. */
function matchTag(tag) {
  const parts=String(tag).toLowerCase().split(/[-_]/);
  if(parts[0]==='zh'){
    const traditional=parts.includes('hant')||!parts.includes('hans')&&parts.some(part=>['tw','hk','mo'].includes(part));
    return traditional?'zh-Hant':'zh-Hans';
  }
  const base=parts[0]==='in'?'id':parts[0];
  return languageFor(base)?.code;
}

/** Follows the device's own order of preference; English when nothing matches. */
export function deviceLanguage(tags=typeof navigator==='undefined'?[]:navigator.languages?.length?navigator.languages:[navigator.language]) {
  for(const tag of tags){
    const match=tag&&matchTag(tag);
    if(match)return match;
  }
  return 'en';
}
