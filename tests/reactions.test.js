import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {SCENE_SOUNDS} from '../src/audio/sceneSounds.js';
import {REACTIONS,parseEffect,parseMotion,reactionCss,reactionParts} from '../src/scenes/reactions.js';

function recording(sound) {
  const file=readFileSync(new URL(`../public/audio/scenery/${sound}.wav`,import.meta.url));
  let at=12,rate=0,channels=1;
  while(file.toString('ascii',at,at+4)!=='data'){
    if(file.toString('ascii',at,at+4)==='fmt '){channels=file.readUInt16LE(at+10);rate=file.readUInt32LE(at+12);}
    at+=8+file.readUInt32LE(at+4);
  }
  const frames=file.readUInt32LE(at+4)/2/channels;
  const loudness=(from,to)=>{
    let sum=0,count=0;
    for(let frame=Math.floor(from*rate);frame<Math.min(frames,to*rate);frame++,count++)sum+=(file.readInt16LE(at+8+frame*2*channels)/32768)**2;
    return count?Math.sqrt(sum/count):0;
  };
  return {seconds:frames/rate,loudness};
}
const animated=SCENE_SOUNDS.filter(sound=>sound!=='bikeBell');

test('every scenery object has its own reaction with several moving parts',()=>{
  const seen=new Set();
  for(const sound of animated){
    assert.ok(REACTIONS[sound],`${sound} needs a reaction`);
    assert.ok(reactionParts(sound).length>=3,`${sound} moves too few parts`);
    const {length,...movement}=REACTIONS[sound];
    seen.add(JSON.stringify(movement));
    assert.doesNotMatch(reactionCss(sound),/NaN|undefined/);
  }
  assert.equal(seen.size,animated.length);
});

test('reactions start and finish in the resting pose',()=>{
  for(const sound of animated)for(const part of reactionParts(sound)){
    const {poses}=parseMotion(REACTIONS[sound][part],REACTIONS[sound].length);
    for(const pose of [poses[0],poses.at(-1)]){
      if(part==='shine'||part==='friend'||part==='chunk')continue; // invisible at rest
      assert.deepEqual([pose.x,pose.y,pose.s*pose.sx,pose.s*pose.sy].map(Number),[0,0,pose.s*pose.sx,pose.s*pose.sy],`${sound} ${part}`);
      assert.ok(pose.r%(sound==='waterwheel'?45:sound==='windmill'?90:sound==='shootingStar'?72:360)===0,`${sound} ${part} rests turned`);
    }
  }
});

test('reactions last as long as their sound and mouths open while it is audible',()=>{
  const silent=[];
  for(const sound of animated){
    const {length,fx=[],mouth}=REACTIONS[sound],wav=recording(sound);
    assert.ok(Math.abs(length-wav.seconds)<=.3,`${sound} moves for ${length}s but sounds for ${wav.seconds.toFixed(2)}s`);
    const beats=fx.map(parseEffect).filter(({kind})=>kind==='call').flatMap(({times})=>times);
    if(mouth)beats.push(...parseMotion(mouth,length).poses.filter((pose,index,poses)=>pose.o===1&&poses[index-1].o===0).map(({at})=>at));
    const peak=Math.max(...Array.from({length:Math.ceil(wav.seconds/.05)},(_,index)=>wav.loudness(index*.05,index*.05+.18)));
    for(const at of beats)if(wav.loudness(at,at+.18)<peak*.12)silent.push(`${sound} at ${at}s`);
    for(const effect of fx.map(parseEffect))for(const at of effect.times)assert.ok(at>=0&&at<length,`${sound} ${effect.kind} at ${at}s`);
  }
  assert.deepEqual(silent,[]);
});
