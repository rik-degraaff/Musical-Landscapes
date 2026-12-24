import test from 'node:test';
import assert from 'node:assert/strict';
import {activeEvents} from '../src/data/events.js';
import {JUNGLE_SCENES,ARCTIC_SCENES} from '../src/data/environments.js';

test('each celebration has a discovery in every setting',()=>{
  const names=new Set();
  for(const date of [214,217,304,320,405,925,1031,1102,1108,1205,1225,1231]){
    const events=activeEvents(new Date(2026,Math.floor(date/100)-1,date%100));
    assert.ok(events.length,date.toString());
    for(const {name,objects} of events){
      names.add(name);
      assert.ok(objects.some(([id])=>['farm','night','garden','pond','dusk'].includes(id)));
      for(const scenes of [JUNGLE_SCENES,ARCTIC_SCENES])assert.ok(objects.some(([id])=>Object.hasOwn(scenes,id)));
    }
  }
  assert.equal(names.size,12);
});

test('inclusive local dates, simultaneous celebrations and year rollover',()=>{
  const names=(month,date)=>activeEvents(new Date(2026,month-1,date)).map(event=>event.name);
  assert.deepEqual(names(12,21),[]);
  assert.deepEqual(names(12,22),['Christmas']);
  assert.deepEqual(names(12,28),['Christmas','New Year’s Eve']);
  assert.deepEqual(names(13,3),['New Year’s Eve']);
  assert.deepEqual(names(13,4),[]);
  assert.ok(names(12,15).includes('Hanukkah'));
});
