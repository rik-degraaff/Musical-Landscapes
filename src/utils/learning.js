// This catalog owns guide revisions, discovery rules and per-child practice preferences.
const PRACTICE_INTRO_REVISION=1;
// The latest addition announced on the start screen, and the guide revision that explains it.
const NEWS={revision:1,guide:'landscape',version:6};
export const LEARNING_KEY = 'farmjam-learning-v1';
export const GUIDES = [
  {id:'instruments',version:4,title:'Play an instrument',summary:'Start the band, then try the real playing controls.'},
  {id:'landscape',version:6,title:'Explore the landscape',summary:'Ride between environments, talk about what you see and change the music.'},
  {id:'practice',version:5,title:'Use the practice room',summary:'Hear a sound, take turns, echo a rhythm or join the band.'},
  {id:'settings',version:3,title:'Choose instruments and settings',summary:'Set up instruments, sound and learning hints.'},
  {id:'installation',version:2,title:'Install and prepare your device',summary:'Separate steps for installing, offline play and device restrictions.'},
  {id:'together',version:2,title:'Play together',summary:'Simple ideas for sharing music and taking it off screen.'},
  {id:'profiles',version:1,title:'Manage child profiles',summary:'Add, select or edit a musician.'},
];
export const HINTS = [
  {id:'tap',title:'Start a little band',text:'Tap an instrument to start or stop its music.',gesture:'tap',seconds:0,ages:['under3','3to4','5to7','8plus']},
  {id:'landscape',title:'Follow the sun',text:'Tap the sun or moon to visit another landscape. The band keeps its beat.',gesture:'tap',seconds:45,ages:['under3','3to4','5to7','8plus']},
  {id:'equip',title:'Play it yourself',text:'Drag an instrument onto your avatar, then try its controls.',gesture:'drag',seconds:120,ages:['3to4','5to7','8plus']},
  {id:'weather',title:'Change the musical weather',text:'Tap a cloud to try another style. The music changes gradually while the band keeps playing.',gesture:'tap',seconds:180,ages:['3to4','5to7','8plus']},
  {id:'practice',title:'Try a musical conversation',text:'Double-tap your avatar to visit practice, then tap the headphones to hear a sound.',gesture:'double-tap',seconds:300,ages:['5to7','8plus'],requires:'equip'},
];

export function emptyLearning() { return {guides:{},children:{}}; }
export function childLearning(state,id) { return Object.hasOwn(state.children,id)?state.children[id]:{enabled:true,seconds:0,hints:{}}; }
export function normalizeLearning(value) {
  const guides=Object.fromEntries(GUIDES.flatMap(guide=>{
    const revision=value?.guides?.[guide.id];
    return Number.isSafeInteger(revision)&&revision>0?[[guide.id,revision]]:[];
  }));
  const children=Object.fromEntries(Object.entries(value?.children??{}).filter(([id,child])=>id&&child&&typeof child==='object').map(([id,child])=>[
    id,{enabled:child.enabled!==false,seconds:Number.isFinite(child.seconds)?Math.max(0,child.seconds):0,
      ...(child.practiceEnabled===false?{practiceEnabled:false}:{}),
      ...(['visited','acknowledged'].includes(child.practiceVisit)?{practiceVisit:child.practiceVisit}:{}),
      ...(Number.isSafeInteger(child.practiceGuideRevision)&&child.practiceGuideRevision>0?{practiceGuideRevision:child.practiceGuideRevision}:{}),
      hints:Object.fromEntries(HINTS.flatMap(hint=>{
        const saved=child.hints?.[hint.id];
        return saved&&typeof saved==='object'?[[hint.id,{suggested:saved.suggested===true,seen:saved.seen===true,completed:saved.completed===true,
          // Older guides treated viewing a modal as dismissal. Preserve that choice on upgrade.
          dismissed:Object.hasOwn(saved,'dismissed')?saved.dismissed===true:saved.seen===true}]]:[];
      }))}
  ]));
  const news=value?.news;
  return {guides,children,...(Number.isSafeInteger(news)&&news>0?{news}:{})};
}
export function guideStatus(state,guide) {
  const read=state.guides[guide.id]??0;
  return read>=guide.version?'Read':read?'New':'Unread';
}
export function hasUnreadNews(state) {
  return !(state.news>=NEWS.revision)&&!(state.guides[NEWS.guide]>=NEWS.version);
}
/** Also used for a new family: nothing is an addition to someone who has just started. */
export function readNews(state) {
  return hasUnreadNews(state)?{...state,news:NEWS.revision}:state;
}
export function updateChildLearning(state,id,update) {
  if(!id)return state;
  return {...state,children:{...state.children,[id]:update(childLearning(state,id))}};
}
export function notePracticeVisit(state,id,acknowledged=false) {
  const progress=childLearning(state,id);
  if(acknowledged){
    if(hasReadPracticeIntro(state,id))return state;
    return updateChildLearning(state,id,child=>({...child,practiceVisit:'acknowledged',practiceGuideRevision:PRACTICE_INTRO_REVISION}));
  }
  if(progress.practiceVisit)return state;
  return updateChildLearning(state,id,child=>({...child,practiceVisit:'visited'}));
}
export function hasReadPracticeIntro(state,id) {
  return childLearning(state,id).practiceGuideRevision>=PRACTICE_INTRO_REVISION;
}

export function isPracticeEnabled(state,id) {
  return childLearning(state,id).practiceEnabled!==false;
}

export function setPracticeEnabled(state,id,enabled) {
  if(isPracticeEnabled(state,id)===enabled)return state;
  return updateChildLearning(state,id,child=>{
    const {practiceEnabled,...progress}=child;
    return enabled?progress:{...progress,practiceEnabled:false};
  });
}

export function hasPracticeReminder(startup,state,id) {
  return isPracticeEnabled(state,id)&&Boolean(childLearning(startup,id).practiceVisit)&&!hasReadPracticeIntro(state,id);
}
export function updateHint(state,id,hintId,patch) {
  if(!HINTS.some(hint=>hint.id===hintId))return state;
  return updateChildLearning(state,id,child=>({...child,hints:{...child.hints,[hintId]:{...child.hints[hintId],...patch}}}));
}
export function nextHint(state,child) {
  if(!child)return null;
  const progress=childLearning(state,child.id);
  if(!progress.enabled)return null;
  // Once offered (including by a parent), availability survives restarts and age changes.
  const available=hint=>{
    if(hint.id==='practice'&&!isPracticeEnabled(state,child.id))return false;
    const saved=progress.hints[hint.id];
    return !saved?.completed&&!(saved?.dismissed??saved?.seen??false);
  };
  return HINTS.find(hint=>available(hint)&&progress.hints[hint.id]?.suggested)
    ??HINTS.find(hint=>available(hint)&&hint.ages.includes(child.age)&&progress.seconds>=hint.seconds&&(!hint.requires||progress.hints[hint.requires]?.completed))
    ??null;
}
export function createLearningStorage(storageProvider=()=>window.localStorage,key=LEARNING_KEY) {
  let readError=null;
  return {
    load() {
      try {const state=normalizeLearning(JSON.parse(storageProvider().getItem(key)??'null'));readError=null;return {state,error:null};}
      catch(error){readError=error;return {state:emptyLearning(),error};}
    },
    save(state) {
      if(readError)return {ok:false,error:readError};
      try {storageProvider().setItem(key,JSON.stringify(normalizeLearning(state)));return {ok:true,error:null};}
      catch(error){return {ok:false,error};}
    }
  };
}
