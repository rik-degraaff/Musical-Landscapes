import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {SCENERY_FACTS} from '../src/data/sceneryFacts.js';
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
