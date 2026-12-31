import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {activeEvents,eventSounds,EVENT_TOYS} from '../src/data/events.js';
import {JUNGLE_SCENES,ARCTIC_SCENES,ENVIRONMENTS} from '../src/data/environments.js';
import {EVENT_SOUNDS} from '../src/audio/eventSounds.js';
import {eventObjectGeometry,burstPoint,EVENT_SLOTS} from '../src/utils/eventComposition.js';
import {sceneObjectGeometry} from '../src/utils/sceneComposition.js';
import {sceneObjectPair} from '../src/utils/sceneVisitors.js';

const dates=[214,217,304,320,405,925,1031,1102,1108,1205,1225,1231];
const on=date=>activeEvents(new Date(2026,Math.floor(date/100)-1,date%100));
const everyObject=dates.flatMap(date=>on(date).flatMap(event=>event.objects));

const SHARED_SCENES=['farm','garden','night','jungle-clearing','arctic-morning','arctic-twilight'];

test('each celebration has a discovery in every setting',()=>{
  const names=new Set();
  for(const date of dates){
    const events=on(date);
    assert.ok(events.length,date.toString());
    for(const {name,objects} of events){
      names.add(name);
      assert.equal(new Set(objects.map(({scene})=>scene)).size,objects.length,`${name} uses each scene once`);
      for(const {scenes} of Object.values(ENVIRONMENTS))assert.ok(objects.some(({scene})=>scenes.includes(scene)),`${name} in every environment`);
    }
  }
  assert.equal(names.size,12);
});

test('every discovery has a drawing, a reaction, a sound and guide text',()=>{
  const drawings=readFileSync(new URL('../src/scenes/EventArt.jsx',import.meta.url),'utf8');
  const css=readFileSync(new URL('../src/scenes/event-art.css',import.meta.url),'utf8');
  for(const {type,label,does} of everyObject){
    assert.match(drawings,new RegExp(`^  ${type}:`,'m'),`${type} drawing`);
    assert.ok(EVENT_SOUNDS.includes(EVENT_TOYS[type].sound),`${type} sound`);
    assert.ok(label&&does,`${type} guide text`);
  }
  const used=new Set([...drawings.matchAll(/\bev-[a-z-]+/g)].map(([name])=>name).filter(name=>!name.endsWith('-')));
  for(const name of used)assert.ok(css.includes(`.${name}`),`${name} has an animation`);
  assert.deepEqual(eventSounds([]),[]);
});

test('New Year fireworks launch from several night scenes in every environment',()=>{
  const [{objects}]=on(1231).filter(({id})=>id==='newYear');
  const night=objects.filter(({scene})=>/night|dusk|moonlit|twilight|aurora/.test(scene));
  assert.ok(night.length>=6);
  assert.ok(night.filter(({type})=>EVENT_TOYS[type].sky).length>=4,'most fill the sky');
  for(const {scenes} of Object.values(ENVIRONMENTS))assert.ok(night.some(({scene,type})=>scenes.includes(scene)&&EVENT_TOYS[type].sky));
});

test('no scene ever holds more celebration objects than it has places for',()=>{
  for(const day=new Date(2025,0,1);day.getFullYear()<2037;day.setDate(day.getDate()+1)){
    const count={};
    for(const {objects} of activeEvents(day))for(const {scene} of objects)count[scene]=(count[scene]??0)+1;
    for(const [scene,total] of Object.entries(count))assert.ok(total<=EVENT_SLOTS,`${day.toDateString()} ${scene}`);
    for(const [scene,total] of Object.entries(count))if(total>1)assert.ok(SHARED_SCENES.includes(scene),`${scene} back place is checked below`);
  }
});

test('celebration objects are tappable and clear of scenery, animals and each other',()=>{
  const sizes=[[1440,900],[1024,768],[852,393],[780,284],[640,360],[360,240],[1920,1080],[1180,250]].map(([width,height])=>({width,height}));
  const residents={farm:['moo','tractor'],garden:['water','bird'],pond:['frog','windmill'],dusk:['cricket','airplane'],night:['bell','owl'],'late-night':['bat','hedgehog'],dawn:['rooster','chimes'],
    ...Object.fromEntries(Object.entries({...JUNGLE_SCENES,...ARCTIC_SCENES}).map(([id,scene])=>[id,scene.residents.map(({sound})=>sound)]))};
  const apart=(a,b)=>Math.abs(a.x-b.x)>=(a.width+b.width)/2-1||Math.abs(a.y-b.y)>=(a.height+b.height)/2-1;
  for(const size of sizes){
    for(let turn=0;turn<5;turn++){
      const burst=burstPoint(size,turn);
      assert.ok(burst.x>0&&burst.x<size.width&&burst.y>0&&burst.y<size.height*.45,'bursts open in the sky');
    }
    for(const [scene,sounds] of Object.entries(residents)){
      const front=eventObjectGeometry(scene,0,size),back=eventObjectGeometry(scene,1,size);
      for(const box of [front,back]){
        assert.ok(box.width>=44&&box.height>=43.99,`${scene} touch bounds`);
        assert.ok(box.x-box.width/2>=3.99&&box.x+box.width/2<=size.width-3.99&&box.y-box.height/2>=3.99&&box.y+box.height/2<=size.height-3.99,`${scene} inside the world`);
      }
      assert.ok(apart(front,back),`${size.width}×${size.height} ${scene} pair`);
      for(const roll of [.9,.1,.27])for(const {sound} of sceneObjectPair(scene,sounds.map(sound=>({sound})),roll))
        for(const box of SHARED_SCENES.includes(scene)?[front,back]:[front])assert.ok(apart(box,sceneObjectGeometry(sound,{...size,scene})),`${size.width}×${size.height} ${scene} overlaps ${sound}`);
    }
  }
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
