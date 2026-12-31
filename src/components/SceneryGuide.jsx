import React from 'react';
import {t} from '../i18n/index.js';
import {SCENERY_FACTS} from '../data/sceneryFacts';
import {activeEvents} from '../data/events';
import {ObjectArt} from '../scenes/ObjectArt';
import {EventArt} from '../scenes/EventArt';
import './events.css';

/** Reads the objects on screen, so a rare visitor or a holiday find is never missed or promised in vain. */
export function visibleScenery(world,scene) {
  const events=activeEvents();
  return [...(world?.querySelectorAll('.interactive-object[data-sound],.event-object[data-event-object]')??[])].map(element=>{
    const {sound,eventObject:type}=element.dataset;
    if(sound)return {sound,label:sound==='bikeBell'?t('Bicycle'):element.getAttribute('aria-label'),about:t(SCENERY_FACTS[sound])};
    const label=element.getAttribute('aria-label');
    const event=events.find(({objects})=>objects.some(object=>object.scene===scene&&object.type===type));
    const does=event?.objects.find(object=>object.scene===scene&&object.type===type).does;
    return {type,label,event:event&&t(event.name),about:event&&t('{action}. {about}',{action:t(does),about:t(event.about)})};
  });
}

export function SceneryGuide({name,objects}) {
  return <section className="scenery-guide" aria-label={t('In the landscape now')}>
    <h3>{t('In the landscape now')}</h3>
    <p>{t('These are in {name} at the moment. Point to one, tell your child about it, then tap it together.',{name:t(name)})}</p>
    <ul>{objects.map(({sound,type,label,event,about})=><li key={sound??`event-${type}`}>
      <span className="event-thumb">{sound?<ObjectArt type={sound}/>:<EventArt type={type}/>}</span>
      <span><strong>{label}</strong>{event&&<small>{event}</small>}<span>{about}</span></span>
    </li>)}</ul>
  </section>;
}
