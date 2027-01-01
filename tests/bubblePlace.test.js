import test from 'node:test';
import assert from 'node:assert/strict';
import {bubblePlace} from '../src/utils/bubblePlace.js';

const box=(left,top,width,height)=>({left,top,width,height,right:left+width,bottom:top+height});
const size={width:120,height:44},screen={width:780,height:284};
const overlaps=(place,other)=>place.left<other.right&&place.left+size.width>other.left&&place.top<other.bottom&&place.top+size.height>other.top;

test('a name sits above its object, or below it near the top of the screen',()=>{
  assert.equal(bubblePlace(box(300,180,60,50),size,screen).side,'above');
  assert.equal(bubblePlace(box(300,20,60,50),size,screen).side,'below');
});

test('a name never covers its object or the sun and moon, and stays on screen',()=>{
  for(let sunX=20;sunX<=700;sunX+=40)for(let x=0;x<=700;x+=20)for(let y=60;y<=200;y+=20){
    const sky=box(sunX,5,60,60),target=box(x,y,70,70),place=bubblePlace(target,size,screen,sky);
    assert.equal(overlaps(place,sky),false,`sun ${sunX}, object ${x},${y}`);
    assert.equal(overlaps(place,target),false,`object ${x},${y}`);
    assert.ok(place.left>=0&&place.top>=0&&place.left+size.width<=screen.width&&place.top+size.height<=screen.height);
  }
});
