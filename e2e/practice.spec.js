import {test,expect,waitForInstrumentSettling,openFullPractice,seedPracticeDisplays} from './fixtures.js';

async function start(page){
  const size=page.viewportSize();
  if(size.height>size.width)await page.setViewportSize({width:size.height,height:size.width});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await seedPracticeDisplays(page);
  await page.goto('/');
  await page.evaluate(async()=>{
    const text=await(await fetch('/src/App.jsx')).text();
    const url=/from\s+["']([^"']*\/audio\/AudioEngine[^"']*)["']/.exec(text)[1];
    const {AudioEngine}=await import(url);
    const init=AudioEngine.prototype.initialize;
    AudioEngine.prototype.initialize=async function(){await init.call(this);window.audioEngine=this;};
  });
  await page.getByRole('button',{name:'Tap to play'}).click();
  await expect(page.locator('.start-overlay')).toHaveCount(0,{timeout:30000});
  await waitForInstrumentSettling(page);
  return errors;
}
async function enter(page){
  await waitForInstrumentSettling(page);
  const musician=page.locator('#young-musician');
  let position;
  await expect.poll(async()=>{
    position=await musician.evaluate(element=>{
      const box=element.getBoundingClientRect();
      const steps=[16,...Array.from({length:31},(_,index)=>index+1).filter(value=>value!==16)];
      for(const row of steps)for(const column of steps){
        const x=box.width*column/32,y=box.height*row/32;
        if(document.elementFromPoint(box.left+x,box.top+y)?.closest('#young-musician,.equipped-instrument'))return{x,y};
      }
      return null;
    });
    return Boolean(position);
  },{message:'Practice entry must have a reachable native pointer target'}).toBe(true);
  const equipped=await musician.evaluate(element=>element.classList.contains('equipped'));
  if(!equipped)await musician.click({position,trial:true});
  const bounds=await musician.boundingBox();
  const point={x:bounds.x+position.x,y:bounds.y+position.y};
  if(await page.evaluate(()=>matchMedia('(pointer: coarse)').matches)){
    const touch={id:1,...point};
    const session=await page.context().newCDPSession(page);
    for(let tap=0;tap<2;tap++){
      await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[touch]});
      await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    }
    await session.detach();
  }else if(equipped)await page.mouse.dblclick(point.x,point.y);
  else await musician.dblclick({position});
  await expect(page.getByRole('dialog',{name:'Farm practice room'})).toBeVisible();
  await openFullPractice(page);
}
async function key(page,note){const button=page.getByRole('button',{name:`Piano key ${note}`,exact:true});await button.focus();await page.keyboard.press('Space');}

test('double-tapping the girl opens the farm room with equipped instrument and restores farm on exit',async({page},testInfo)=>{
  const errors=await start(page);await page.locator('#instrument-drums').click();await page.locator('#instrument-ukulele').focus();await page.keyboard.press('e');
  // Pins retain the authored motif. Its rendered expression follows the current
  // movement and can change as the transport advances before or after practice.
  const phrasePin=()=>page.evaluate(()=>({name:window.audioEngine.equippedPhrase?.name,role:window.audioEngine.equippedPhrase?.role,identity:window.audioEngine.phraseIdentity,pinned:window.audioEngine.phrasePinned}));
  await page.getByRole('button',{name:'Next phrase',exact:true}).click();const pinned=await phrasePin();expect(pinned.pinned).toBe(true);
  await enter(page);await expect(page.getByRole('combobox',{name:'Practice instrument'})).toHaveValue('ukulele');await expect(page.locator('.practice-room-art')).toBeVisible();
  if(!testInfo.project.use.hasTouch)await expect(page.locator('.practice-musician')).toBeVisible();await expect(page.locator('.practice-musician .instrument-illustration')).toHaveClass(/illustration-ukulele/);await expect(page.locator('.practice-neighbors button')).toHaveCount(5);
  await expect(page.getByRole('button',{name:'Leave practice through the open door'})).toBeVisible();await expect(page.locator('.practice-room .metronome-widget')).toBeVisible();
  const metronome=await page.getByRole('button',{name:'Open metronome'}).boundingBox();const header=await page.locator('.practice-topbar').boundingBox();expect(metronome.y).toBeGreaterThanOrEqual(header.y-1);expect(metronome.y+metronome.height).toBeLessThanOrEqual(header.y+header.height+1);
  await page.getByRole('button',{name:'Open metronome'}).click();await expect(page.getByRole('dialog',{name:'Metronome'})).toBeVisible();await page.mouse.click(page.viewportSize().width-8,page.viewportSize().height/2);await expect(page.getByRole('button',{name:'Open metronome'})).toBeVisible();
  expect(await page.evaluate(()=>window.audioEngine.practiceSession.active.drums)).toBe(true);expect(await page.evaluate(()=>Object.values(window.audioEngine.active).some(Boolean))).toBe(false);
  await page.getByRole('combobox',{name:'Practice instrument'}).selectOption('panflute');await expect(page.locator('.panflute-pipes')).toBeVisible();
  await page.screenshot({path:`test-results/${testInfo.project.name}-farm-practice-room.png`});
  await page.getByRole('button',{name:'Leave practice through the open door'}).click();await expect(page.locator('.practice-room')).toHaveCount(0);
  expect(await page.evaluate(()=>({active:window.audioEngine.active.drums,manual:window.audioEngine.manualInstrument,practice:window.audioEngine.practiceSession}))).toEqual({active:true,manual:'ukulele',practice:null});
  expect(await phrasePin()).toEqual(pinned);
  await expect.poll(()=>page.evaluate(()=>[...window.audioEngine.scheduledBars.values()].at(-1)?.plan.phrases.ukulele?.name)).toBe(pinned.name);
  await expect(page.locator('.performance-ukulele')).toBeVisible();expect(errors).toEqual([]);
});

test('learn waits for each right note and feedback leads into rhythm and accompanied attempts',async({page},testInfo)=>{
  const errors=await start(page);await enter(page);await expect(page.getByRole('combobox',{name:'Practice instrument'})).toHaveValue('piano');
  await page.getByRole('button',{name:'2. Learn',exact:true}).click();
  expect(await page.evaluate(()=>window.audioEngine.root)).toBe('A');
  await expect(page.locator('.practice-target strong')).toHaveText('A4 + C#5 + E5');
  await expect(page.locator('.practice-surface-host .note-key[data-practice-cue="true"]')).toHaveCount(3);
  await key(page,'D4');await expect(page.locator('.practice-feedback-display')).toHaveText('Try again');await expect(page.locator('.practice-target strong')).toHaveText('A4 + C#5 + E5');
  await key(page,'A4');await expect(page.locator('.practice-feedback-display')).toHaveText('Good note, finish the chord');await expect(page.locator('.practice-target strong')).toHaveText('A4 + C#5 + E5');
  for(const note of ['A4','C#5','E5'])await key(page,note);
  await expect(page.locator('.practice-feedback-display')).toHaveText('Phrase learned!');await expect(page.getByRole('button',{name:'Next practice step'})).toBeEnabled();await page.getByRole('button',{name:'Next practice step'}).click();await expect(page.getByRole('button',{name:'3. Rhythm'})).toHaveAttribute('aria-pressed','true');
  await page.evaluate(()=>{
    const engine=window.audioEngine;engine.setTempo(208);window.accompaniment=[];window.accompanimentCycles=[];window.practiceHints=[];window.loopCycles=[];window.practiceInputs=[];window.practiceClock=null;
    const input=engine.onPracticeInput;engine.onPracticeInput=value=>{window.practiceInputs.push({note:value.note,ticks:value.ticks});return input(value);};
    const run=engine.startPracticeRun;engine.startPracticeRun=function(...args){
      const step=args[2],cycle=args[3],accompaniment=args[5];
      args[2]=(...values)=>{window.practiceHints.push({cycle:values[0].cycle,eventIndex:values[0].eventIndex,notes:values[0].notes});return step(...values);};
      args[3]=(...values)=>{window.loopCycles.push(values[0]);return cycle(...values);};
      args[5]=(...values)=>{window.accompanimentCycles.push({instrument:values[0],phrase:values[1]});return accompaniment(...values);};
      const result=run.apply(this,args);window.practiceClock=result;return result;
    };
    const play=engine.playEvent;engine.playEvent=function(name,event,time){window.accompaniment.push({name,time});return play.call(this,name,event,time);};
  });
  async function playTimed(){
    await page.getByRole('button',{name:'Start repeating',exact:true}).click();
    const played=await page.evaluate(()=>new Promise((resolve,reject)=>{
      const engine=window.audioEngine,clock=window.practiceClock;
      const deadline=performance.now()+7000;
      // Scoring uses Transport ticks. A wall-clock timeout can fire before the
      // audio clock reaches the first downbeat on a busy/headless CI runner.
      const play=()=>{
        const ticks=engine.practiceTicks();
        if(ticks>=clock.startTick){
          for(const [index,note] of ['A4','C#5','E5'].entries()){engine.manualNoteOn(note,`test-${index}`);setTimeout(()=>engine.manualNoteOff(`test-${index}`),120);}
          resolve({beat:(ticks-clock.startTick)/clock.beatTicks});return;
        }
        if(performance.now()>deadline){reject(new Error('Practice transport did not reach its first downbeat'));return;}
        setTimeout(play,8);
      };
      play();
    }));
    expect(played.beat,'input lands inside the first-note scoring window').toBeLessThan(.5);
    await expect(page.locator('.practice-phrase-track .is-complete')).toHaveCount(1);
    await expect(page.getByRole('progressbar',{name:'Practice progress'})).toHaveAttribute('value','1');
  }
  await playTimed();expect(await page.evaluate(()=>window.accompaniment.length)).toBe(0);
  await expect.poll(()=>page.evaluate(()=>window.loopCycles.length)).toBeGreaterThan(1);
  await expect.poll(()=>page.evaluate(()=>window.practiceHints.some(value=>value.cycle>=1))).toBe(true);
  await expect(page.getByRole('button',{name:'Next practice step'})).toBeEnabled();await page.getByRole('button',{name:'Next practice step'}).click();await expect(page.getByRole('button',{name:'4. Together'})).toHaveAttribute('aria-pressed','true');
  await playTimed();
  await expect.poll(()=>page.evaluate(()=>window.accompanimentCycles.filter(value=>value.instrument==='drums').length)).toBeGreaterThan(1);
  await expect.poll(()=>page.evaluate(()=>window.accompanimentCycles.filter(value=>value.instrument==='ukulele').length)).toBeGreaterThan(1);
  expect(await page.evaluate(()=>['drums','ukulele'].every(name=>new Set(window.accompanimentCycles.filter(value=>value.instrument===name).map(value=>value.phrase)).size>1))).toBe(true);
  expect(await page.evaluate(()=>new Set(window.practiceHints.map(value=>JSON.stringify(value.notes))).size)).toBe(1);
  await page.screenshot({path:`test-results/${testInfo.project.name}-practice-together-loop.png`});
  await page.getByRole('button',{name:'Stop practice'}).click();expect(await page.evaluate(()=>window.audioEngine.practiceRun)).toBe(null);
  const hints=await page.evaluate(()=>window.practiceHints.length);await page.waitForTimeout(180);expect(await page.evaluate(()=>window.practiceHints.length)).toBe(hints);
  await page.getByRole('button',{name:'Leave practice through the open door'}).click();expect(errors).toEqual([]);
});

test('switching instrument or phrase and leaving cancels timed guidance and background interruption pauses practice',async({page})=>{
  await start(page);await enter(page);await page.getByRole('button',{name:'3. Rhythm'}).click();await page.getByRole('button',{name:'Start repeating',exact:true}).click();
  await page.getByRole('combobox',{name:'Practice instrument'}).selectOption('marimba');expect(await page.evaluate(()=>window.audioEngine.practiceRun)).toBe(null);expect(await page.evaluate(()=>window.audioEngine.manualInstrument)).toBe('marimba');
  await page.getByRole('combobox',{name:'Practice phrase'}).selectOption('1');await page.getByRole('button',{name:'Start repeating',exact:true}).click();
  await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));});
  await expect(page.getByRole('status')).toHaveText('Paused — restart when ready');expect(await page.evaluate(()=>window.audioEngine.practiceRun)).toBe(null);
  await page.getByRole('button',{name:'Leave practice through the open door'}).click();expect(await page.evaluate(()=>window.audioEngine.practiceSession)).toBe(null);
  expect(await page.evaluate(()=>Object.values(window.audioEngine.nodes).every(node=>node.gain.volume.value<=-59))).toBe(true);
  await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:false});document.dispatchEvent(new Event('visibilitychange'));});
});

test('all enabled instruments guide playable notes and fit the practice surface',async({page},testInfo)=>{
  const errors=await start(page);await enter(page);
  await page.getByRole('button',{name:'2. Learn',exact:true}).click();
  for(const name of ['piano','marimba','drums','guitar','ukulele','panflute','melody','accordion','harp']){
    await page.getByRole('combobox',{name:'Practice instrument'}).selectOption(name);
    await expect.poll(()=>page.evaluate(()=>window.audioEngine.manualInstrument)).toBe(name);
    await expect(page.locator('.practice-feedback-display')).toHaveText('Ready');
    const surface=await page.locator('.practice-surface-host').boundingBox();expect(surface.height).toBeGreaterThan(90);if(!['guitar','ukulele'].includes(name))expect(surface.height/page.viewportSize().height).toBeLessThanOrEqual(.72);
    await expect(page.locator('.practice-control-dock')).toBeVisible();
    const surfaceTop=surface.y;
    for(const button of await page.locator('.practice-control-dock button').all()){
      const bounds=await button.boundingBox();expect(bounds.y+bounds.height).toBeLessThanOrEqual(surfaceTop+1);
      expect(bounds.x).toBeGreaterThanOrEqual(0);expect(bounds.x+bounds.width).toBeLessThanOrEqual(page.viewportSize().width);
    }
    if(['piano','marimba','drums','guitar','ukulele','panflute','accordion','harp'].includes(name)){
      const guided=page.locator('.practice-surface-host .note-key[data-practice-cue="true"],.practice-surface-host .drum-pad[data-practice-cue="true"],.practice-surface-host .playable-string[data-practice-cue="true"],.practice-surface-host .panflute-pipe[data-practice-cue="true"]');
      await expect(guided.first()).toBeVisible();expect(await guided.count()).toBeGreaterThanOrEqual(1);
      const targets=await guided.evaluateAll(items=>items.map(item=>item.getAttribute('aria-label')));
      for(const target of targets){await page.getByRole('button',{name:target,exact:true}).focus();await page.keyboard.press('Space');if(/Correct!|Phrase learned!/.test(await page.locator('.practice-feedback-display').innerText()))break;}
      await expect(page.locator('.practice-feedback-display')).toHaveText(/Correct!|Phrase learned!/);
      if(['guitar','ukulele'].includes(name)){
        await page.getByRole('button',{name:'Restart practice',exact:true}).click();
        const chord=page.locator('.chord-control.playing-chord');const bounds=await chord.boundingBox();
        await page.mouse.move(bounds.x+bounds.width/2,bounds.y+bounds.height/2);await page.mouse.down();
        const frets=await page.locator('.fingering-dot').evaluateAll(items=>items.map(item=>item.getAttribute('data-fret')));
        const string=page.locator('.playable-string[data-practice-cue="true"]').first();await string.focus();await page.keyboard.press('Space');
        expect(await page.locator('.fingering-dot').evaluateAll(items=>items.map(item=>item.getAttribute('data-fret')))).toEqual(frets);
        await page.mouse.up();
      }
    }else if(name==='flute'){
      const fingers=await page.locator('.flute-physical-key[data-practice-cue="true"]').all();expect(fingers.length).toBeGreaterThan(0);
      const client=await page.context().newCDPSession(page);const points=[];
      for(const [index,finger] of fingers.entries()){const box=await finger.boundingBox();points.push({id:index+1,x:box.x+box.width/2,y:box.y+box.height/2});}
      await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:points});await expect(page.locator('.practice-feedback-display')).toHaveText(/Correct!|Phrase learned!/);await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await client.detach();
    }else{
      const client=await page.context().newCDPSession(page);const points=[];
      for(const [index,valve] of (await page.locator('.valve-control[data-practice-cue="true"]').all()).entries()){const box=await valve.boundingBox();points.push({id:index+2,x:box.x+box.width/2,y:box.y+box.height/2});}
      const marker=await page.locator('.lip-indicator.is-demo').boundingBox();const lips=await page.getByRole('slider',{name:'Trumpet embouchure'}).boundingBox();points.push({id:1,x:marker.x+marker.width/2,y:lips.y+lips.height/2});
      await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:points});await expect(page.locator('.practice-feedback-display')).toHaveText(/Correct!|Phrase learned!/);await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await client.detach();
    }
    await page.screenshot({path:`test-results/${testInfo.project.name}-practice-${name}.png`});
    expect(await page.evaluate(()=>[...window.audioEngine.manualVoices.values()].filter(voice=>voice.name!=='harp').length)).toBeLessThanOrEqual(1);
  }
  await page.getByRole('button',{name:'3. Rhythm'}).click();await expect(page.getByRole('button',{name:'Start repeating'})).toBeVisible();
  const ready=await page.getByRole('button',{name:'Start repeating'}).boundingBox();const board=await page.locator('.practice-surface-host').boundingBox();expect(ready.y+ready.height).toBeLessThanOrEqual(board.y+1);
  await page.getByRole('button',{name:'Leave practice through the open door'}).click();expect(errors).toEqual([]);
});

test('outside taps interrupt the entry gesture and keyboard entry contains focus until Escape',async({page})=>{
  await start(page);const box=await page.locator('#young-musician').boundingBox();const point={x:box.x+box.width/2,y:box.y+box.height*.2};
  await page.mouse.click(point.x,point.y);await page.locator('.instrument:not(.equipped-instrument)').first().click();await page.mouse.click(point.x,point.y);
  await expect(page.locator('.practice-room')).toHaveCount(0);
  await page.locator('#young-musician').focus();await page.keyboard.press('Enter');await expect(page.locator('.practice-room')).toBeVisible();
  await expect(page.getByRole('button',{name:'Hear it',exact:true})).toBeFocused();await page.keyboard.press('Shift+Tab');
  expect(await page.evaluate(()=>document.activeElement.closest('.practice-room')!==null)).toBe(true);
  await page.keyboard.press('Escape');await expect(page.locator('.practice-room')).toHaveCount(0);await expect(page.locator('#young-musician')).toBeFocused();
});

test('Listen repeats the phrase with receding orange duration and marks the exercise complete after a full loop',async({page},testInfo)=>{
  const errors=await start(page);await enter(page);
  await expect(page.getByRole('button',{name:'1. Listen',exact:true})).toHaveAttribute('aria-pressed','true');
  const next=page.getByRole('button',{name:'Next practice step'});await expect(next).toHaveAttribute('data-complete','false');
  await page.evaluate(()=>{
    const engine=window.audioEngine;engine.setTempo(160);window.demoEvents=[];
    const play=engine.playEvent;engine.playEvent=function(name,event,time){window.demoEvents.push({name,notes:event.notes??[event.note],time});return play.call(this,name,event,time);};
  });
  await page.getByRole('button',{name:'Start repeating'}).click();
  await expect(page.locator('.practice-surface-host[data-timed-cue="true"]')).toBeVisible();
  const meter=page.getByRole('progressbar',{name:'Note hold duration'});
  await expect.poll(()=>meter.getAttribute('aria-valuenow')).not.toBe('100');
  const first=Number(await meter.getAttribute('aria-valuenow'));
  await expect.poll(async()=>Number(await meter.getAttribute('aria-valuenow'))).toBeLessThan(first);
  await page.screenshot({path:testInfo.outputPath('listen-duration.png')});
  await expect(next).toHaveAttribute('data-complete','true',{timeout:10000});
  await expect.poll(()=>page.evaluate(()=>window.demoEvents.length)).toBeGreaterThan(1);
  expect(await page.evaluate(()=>window.demoEvents.every(event=>event.name==='piano'))).toBe(true);
  await next.click();await expect(page.getByRole('button',{name:'2. Learn',exact:true})).toHaveAttribute('aria-pressed','true');
  expect(await page.evaluate(()=>window.audioEngine.practiceRun)).toBe(null);await expect(next).toHaveAttribute('data-complete','false');expect(errors).toEqual([]);
});

test('Learn accepts every action after the first and reinitializes on restart and phrase changes',async({page})=>{
  const errors=await start(page);await enter(page);await page.getByRole('button',{name:'2. Learn',exact:true}).click();
  const index=await page.evaluate(async()=>{
    const {equippedProfile}=await import('/src/utils/difficulty.js');
    return equippedProfile('piano',window.audioEngine.root,{complexity:1.5}).phrases.findIndex(phrase=>phrase.events.length>=3);
  });
  expect(index).toBeGreaterThanOrEqual(0);await page.getByRole('combobox',{name:'Practice phrase'}).selectOption(String(index));
  const next=page.getByRole('button',{name:'Next practice step'});await expect(next).toHaveAttribute('data-complete','false');
  for(let action=0;action<16;action++){
    const target=await page.locator('.practice-target strong').innerText();if(target==='Finished')break;
    for(const note of target.split(' + '))await key(page,note);
    await expect(page.locator('.practice-feedback-display')).toHaveText(/Correct!|Phrase learned!/);
  }
  await expect(page.locator('.practice-target strong')).toHaveText('Finished');await expect(next).toBeEnabled();
  await page.getByRole('button',{name:'Restart practice'}).click();await expect(next).toHaveAttribute('data-complete','false');
  const first=(await page.locator('.practice-target strong').innerText()).split(' + ');for(const note of first)await key(page,note);
  await expect(page.locator('.practice-feedback-display')).toHaveText('Correct!');
  await page.getByRole('combobox',{name:'Practice phrase'}).selectOption('0');await expect(page.locator('.practice-feedback-display')).toHaveText('Ready');expect(errors).toEqual([]);
});

test('double-tapping the held instrument enters practice and preserves its pre-tap playback state',async({page},testInfo)=>{
  const errors=await start(page);
  const instrument=page.locator('#instrument-ukulele');await instrument.focus();await page.keyboard.press('e');
  await expect(instrument).toHaveClass(/equipped-instrument/);
  await instrument.click();await expect(page.locator('.practice-room')).toHaveCount(0);
  await expect(instrument).toHaveAttribute('aria-pressed','true');
  await page.waitForTimeout(500);
  const bounds=await instrument.boundingBox();const point={x:bounds.x+bounds.width/2,y:bounds.y+bounds.height/2};
  if(testInfo.project.use.hasTouch){
    const client=await page.context().newCDPSession(page);
    for(let tap=0;tap<2;tap++){
      await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...point,id:1}]});
      await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});if(tap===0)await page.waitForTimeout(120);
    }
    await client.detach();
  }else await page.mouse.dblclick(point.x,point.y);
  await expect(page.getByRole('dialog',{name:'Farm practice room'})).toBeVisible();
  await expect(page.locator('.guided-instrument .instrument-illustration')).toHaveClass(/illustration-ukulele/);
  expect(await page.evaluate(()=>window.audioEngine.practiceSession.active.ukulele)).toBe(true);
  await page.getByRole('button',{name:'Leave practice through the open door'}).click();
  await expect(instrument).toHaveAttribute('aria-pressed','true');expect(errors).toEqual([]);
});

test('full practice scrolls with one finger on a small screen while its keys still play',async({page},testInfo)=>{
  test.skip(testInfo.project.name!=='phone-landscape','Needs a small touch screen');
  await page.goto('/');
  await page.getByRole('button',{name:'Tap to play'}).click();
  await expect(page.locator('.start-overlay')).toHaveCount(0,{timeout:30000});
  await page.locator('#young-musician').focus();await page.keyboard.press('Enter');
  await openFullPractice(page);
  const main=page.locator('.practice-main');
  await expect.poll(()=>main.evaluate(node=>node.scrollHeight-node.clientHeight)).toBeGreaterThan(30);
  const touch=await page.context().newCDPSession(page);
  const drag=async selector=>{
    await main.evaluate(node=>{node.scrollTop=0;});
    const box=await page.locator(selector).first().boundingBox(),x=box.x+box.width/2,y=box.y+Math.min(20,box.height/2);
    await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    for(let step=1;step<=8;step++)await touch.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-step*10}]});
    await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  };
  await drag('.practice-phrase-track');
  await expect.poll(()=>main.evaluate(node=>node.scrollTop)).toBeGreaterThan(20);
  // Let the first drag's momentum run out, so it can't be mistaken for a second scroll.
  await page.waitForTimeout(1000);
  await drag('.practice-main .note-key');
  await page.waitForTimeout(200);
  expect(await main.evaluate(node=>node.scrollTop)).toBe(0);
});
