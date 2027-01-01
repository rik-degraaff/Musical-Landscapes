import React from 'react';
import {t,currentLanguage} from '../i18n/index.js';
import {ExternalLink} from 'lucide-react';
import {SCENERY_FACTS} from '../data/sceneryFacts';
import {SCENERY_LINKS,EVENT_LINKS,learnLink} from '../data/learnLinks';
import {activeEvents} from '../data/events';
import {ObjectArt} from '../scenes/ObjectArt';
import {EventArt} from '../scenes/EventArt';
import './events.css';
import './object-name.css';

export const SCENERY_OBJECTS='.interactive-object[data-sound],.event-object[data-event-object]';

/** What help and the name bubble say about one object in the landscape. */
export function describeObject(element,scene) {
  const {sound,eventObject:type}=element.dataset;
  const label=sound==='bikeBell'?t('Bicycle'):element.getAttribute('aria-label');
  if(sound)return {sound,label,about:t(SCENERY_FACTS[sound]),link:learnLink(SCENERY_LINKS[sound])};
  const event=activeEvents().find(({objects})=>objects.some(object=>object.scene===scene&&object.type===type));
  const does=event?.objects.find(object=>object.scene===scene&&object.type===type).does;
  return {type,label,event:event&&t(event.name),about:event&&t('{action}. {about}',{action:t(does),about:t(event.about)}),link:learnLink(EVENT_LINKS[type])};
}

/** Reads the objects on screen, so a rare visitor or a holiday find is never missed or promised in vain. */
export function visibleScenery(world,scene) {
  return [...(world?.querySelectorAll(SCENERY_OBJECTS)??[])].map(element=>describeObject(element,scene));
}

export function SceneryEntry({object:{sound,type,label,event,about,link},heading=true}) {
  const more=t('Learn more: {site}',{site:link.site});
  return <li>
    <span className="event-thumb">{sound?<ObjectArt type={sound}/>:<EventArt type={type}/>}</span>
    <span>{heading&&<strong>{label}</strong>}{event&&<small>{event}</small>}<span>{about}</span>
      <a className="learn-link" href={link.url} target="_blank" rel="noopener noreferrer" aria-label={`${label}. ${more}`}><ExternalLink size={17} aria-hidden="true"/><span>{more}{currentLanguage()!=='en'&&` (${t('in English')})`}</span></a>
    </span>
  </li>;
}

export function SceneryGuide({name,objects}) {
  return <section className="scenery-guide" aria-label={t('In the landscape now')}>
    <h3>{t('In the landscape now')}</h3>
    <p>{t('These are in {name} at the moment. Point to one, tell your child about it, then tap it together.',{name:t(name)})}</p>
    <ul>{objects.map(object=><SceneryEntry key={object.sound??`event-${object.type}`} object={object}/>)}</ul>
  </section>;
}
