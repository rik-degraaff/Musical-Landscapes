// One chunk per language: only the chosen one is loaded, and all are precached for offline play.
const dictionaries=import.meta.glob('./locales/*.json',{import:'default'});
export const loadDictionary=code=>dictionaries[`./locales/${code}.json`]();
