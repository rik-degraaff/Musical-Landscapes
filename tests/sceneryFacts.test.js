import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {SCENERY_FACTS} from '../src/data/sceneryFacts.js';
import {SCENERY_LINKS,EVENT_LINKS,learnLink} from '../src/data/learnLinks.js';
import {EVENT_TOYS} from '../src/data/events.js';
import {SCENE_VISITORS} from '../src/utils/sceneVisitors.js';
import {JUNGLE_SCENES,ARCTIC_SCENES} from '../src/data/environments.js';

test('every scenery object that can appear has an explanation, and no explanation is left over',()=>{
  const scenes=new URL('../src/scenes/',import.meta.url);
  const farm=readdirSync(scenes).filter(name=>/^[A-Z]\w+Scene\.jsx$/.test(name))
    .flatMap(name=>[...readFileSync(new URL(name,scenes),'utf8').matchAll(/\{sound:'(\w+)'/g)].map(match=>match[1]));
  assert.equal(farm.length,14);
  const regular=Object.values({...JUNGLE_SCENES,...ARCTIC_SCENES}).flatMap(scene=>scene.residents.map(({sound})=>sound));
  const visitors=Object.values(SCENE_VISITORS).flat().map(({sound})=>sound);
  assert.deepEqual(Object.keys(SCENERY_FACTS).sort(),[...new Set(['bikeBell',...farm,...regular,...visitors])].sort());
  for(const [sound,about] of Object.entries(SCENERY_FACTS))assert.ok(about.length>40&&about.length<170,`${sound}: ${about.length} characters`);
});

test('every scenery object and holiday find has one page on a site made for children',()=>{
  assert.deepEqual(Object.keys(SCENERY_LINKS).sort(),Object.keys(SCENERY_FACTS).sort());
  assert.deepEqual(Object.keys(EVENT_LINKS).sort(),Object.keys(EVENT_TOYS).sort());
  for(const entry of [...Object.values(SCENERY_LINKS),...Object.values(EVENT_LINKS)]){
    const {site,url}=learnLink(entry);
    assert.ok(site);
    assert.equal(new URL(url).protocol,'https:');
    assert.match(url,/^https:\/\/(sdzwildlifeexplorers\.org\/animals|www\.natgeokids\.com\/uk|spaceplace\.nasa\.gov|kids\.kiddle\.co)\/[^\s]+$/);
  }
});
