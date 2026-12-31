// Collects every English message, for the dictionary check and for `npm run i18n:missing`.
import {readFileSync,readdirSync} from 'node:fs';
import {parseAst} from 'vite';
import {GUIDES,HINTS} from '../src/utils/learning.js';
import {GUIDE_PAGES,guidePages} from '../src/utils/guidePages.js';
import {caregiverHelp,contextualHelp,instrumentHelp,CAREGIVER_FAMILIARITY,CHILD_AGE_OPTIONS} from '../src/utils/caregiverHelp.js';
import {installationGuide} from '../src/utils/installation.js';
import {INSTRUMENTS} from '../src/utils/music.js';
import {PRACTICE_ACTIVITIES} from '../src/utils/guidedPractice.js';
import {PRACTICE_STAGES} from '../src/utils/practice.js';
import {TRIAL_DESCRIPTION,TRIAL_CONTENT,FULL_CONTENT} from '../src/utils/editions.js';
import {ENVIRONMENTS,JUNGLE_SCENES,ARCTIC_SCENES} from '../src/data/environments.js';
import {SCENE_VISITORS} from '../src/utils/sceneVisitors.js';
import {SCENERY_FACTS} from '../src/data/sceneryFacts.js';
import {EVENTS} from '../src/data/events.js';
import {FLUTE_KEYS} from '../src/utils/wind.js';

const root=new URL('../src/',import.meta.url);
const files=['App.jsx',...['components','scenes','accounts'].flatMap(folder=>readdirSync(new URL(`${folder}/`,root)).filter(file=>/\.jsx?$/.test(file)&&file!=='parentAccountPage.js').map(file=>`${folder}/${file}`)),
  'utils/parentGuide.js','utils/guideDemonstrations.js'];
// Interface text held in a constant or in state, rather than written inside t(): starts like a sentence or a label.
const prose=/^[A-Z][a-z’'-]+(?:[ ,.!…?—].*)?$/s;
const notText=new Set(['Enter','Escape','Home','End','Tab','Backspace','Farm','Jam','Language','Unread','New','Read','Eb']);

// These name drawing parts for the development editor, so only their t() calls are text.
const artwork=/(Art|ArtParts|Terrain|reactions|ReactionEffects)\.jsx?$/;

function literals(file) {
  const found=[];
  const visit=(node,context)=>{
    if(!node||typeof node!=='object')return;
    if(Array.isArray(node)){for(const child of node)visit(child,context);return;}
    if(node.type==='ImportDeclaration'||node.type==='BinaryExpression'&&/[=<>]/.test(node.operator))return;
    if(node.type==='JSXAttribute'&&/^(className|style|d|id|name|lang)$/.test(node.name.name))return;
    if(node.type==='CallExpression'){
      const callee=node.callee.name??node.callee.property?.name;
      if(['t','rich','inline'].includes(callee)){
        const collect=value=>{
          if(value?.type==='Literal'&&typeof value.value==='string')found.push(value.value);
          else if(value?.type==='ConditionalExpression'){collect(value.consequent);collect(value.alternate);}
          else visit(value,context);
        };
        collect(node.arguments[0]);
        for(const argument of node.arguments.slice(1))visit(argument,context);
        return;
      }
      if(/^(warn|error|Error|includes|createElement|addEventListener|removeEventListener|getElementById|querySelector|querySelectorAll|closest)$/.test(callee??''))return;
    }
    if(node.type==='NewExpression')return;
    if(node.type==='Literal'&&typeof node.value==='string'&&!artwork.test(file)&&prose.test(node.value)&&!notText.has(node.value))found.push(node.value);
    for(const [key,child] of Object.entries(node))if(key!=='key'&&child&&typeof child==='object')visit(child,context);
  };
  visit(parseAst(readFileSync(new URL(file,root),'utf8'),{lang:'jsx'}));
  return found;
}

const devices=['iPhone Version/17 Safari/','iPhone CriOS/','Android Chrome/','Android Firefox/','Windows Edg/','Windows Chrome/','Windows Firefox/',
  'Macintosh Version/17 Safari/','Macintosh Version/16 Safari/','Macintosh Chrome/','Linux Chrome/','Linux Firefox/','Other'];

export function englishMessages() {
  const messages=new Set(files.flatMap(literals));
  const add=(...values)=>{for(const value of values.flat(Infinity))if(typeof value==='string'&&value)messages.add(value);};
  const familiarity=['new','some','confident'];
  add('Read','New','Unread','accompaniment','melody','rhythm');
  add(GUIDES.map(guide=>[guide.title,guide.summary]),HINTS.map(hint=>[hint.title,hint.text]));
  for(const trial of [false,true])for(const id of Object.keys(GUIDE_PAGES))for(const page of guidePages(id,{trial}))add(page.title,page.paragraphs,Object.values(page.notes??{}));
  for(const level of familiarity){
    const settings=caregiverHelp('settings',level);
    add(settings.items[0][1],settings.items[1][1],settings.note);
    for(const id of Object.keys(INSTRUMENTS)){const help=instrumentHelp(id,level);if(help)add(help.action,help.note);}
    for(const trial of [false,true]){
      for(const topic of ['menu','instruments','landscape','settings'])for(const help of [contextualHelp(topic,level,undefined,trial)])add(help.title,help.paragraphs,help.note);
      for(const stage of [undefined,'copy','rhythm','band',0,1,2,3]){const help=contextualHelp('practice',level,stage,trial);add(help.title,help.paragraphs,help.note);}
    }
  }
  add(CAREGIVER_FAMILIARITY.map(([,label])=>label),CHILD_AGE_OPTIONS.map(([,label])=>label).filter(label=>/[a-z]/.test(label)));
  for(const userAgent of devices){const {label,steps,restriction}=installationGuide({userAgent});add(label,steps,restriction.title,restriction.steps);}
  add(Object.values(INSTRUMENTS).map(value=>value.label),PRACTICE_ACTIVITIES.map(value=>value.label),PRACTICE_STAGES,TRIAL_DESCRIPTION,TRIAL_CONTENT,FULL_CONTENT);
  add(Object.values(ENVIRONMENTS).map(value=>value.name),FLUTE_KEYS.map(([,label])=>label),Object.values(SCENERY_FACTS));
  for(const scene of Object.values({...JUNGLE_SCENES,...ARCTIC_SCENES}))add(scene.name,[...scene.residents,...scene.visitors].map(value=>value.label));
  add(Object.values(SCENE_VISITORS).flat().map(value=>value.label));
  for(const [name,about,...objects] of Object.values(EVENTS))add(name,about,objects.map(([,,label,does])=>[label,does]));
  return [...messages];
}
