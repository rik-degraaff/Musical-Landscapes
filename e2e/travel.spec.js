import {test,expect,waitForInstrumentSettling} from './fixtures.js';

const bicycleName='Open travel map with the bicycle';

async function start(page) {
  const {width,height}=page.viewportSize();
  if(height>width)await page.setViewportSize({width:height,height:width});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto('/');
  await page.evaluate(async()=>{
    const source=await(await fetch('/src/App.jsx')).text();
    const url=/from\s+["']([^"']*\/audio\/AudioEngine[^"']*)["']/.exec(source)[1];
    const {AudioEngine}=await import(url);
    const audioSource=await(await fetch(url)).text();
    window.travelTestTone=await import(/import\s+\*\s+as\s+Tone\s+from\s+["']([^"']+)["']/.exec(audioSource)[1]);
    const init=AudioEngine.prototype.initialize;
    AudioEngine.prototype.initialize=async function(){
      await init.call(this);
      window.travelTestEngine=this;
    };
  });
  await expect(page.locator('[data-edition=full]')).toBeAttached();
  await expect(page.getByRole('button',{name:'For parents',exact:true})).toHaveCount(0);
  await page.getByRole('button',{name:'Tap to play'}).click();
  await expect(page.locator('.start-overlay')).toHaveCount(0,{timeout:30000});
  return errors;
}

test('a folded map takes the selected avatar both ways, rings twice per trip, and supports closing',async({page},testInfo)=>{
  const errors=await start(page);
  await page.emulateMedia({reducedMotion:'no-preference'});
  const bicycle=page.getByRole('button',{name:bicycleName});
  const map=page.getByRole('dialog',{name:'Travel map'});
  const farm=map.getByRole('button',{name:'Farm',exact:true});
  const jungle=map.getByRole('button',{name:'Jungle',exact:true});
  const rider=map.locator('.travel-map-rider');
  const bellVoices=()=>page.evaluate(()=>window.travelTestEngine.sceneVoices.bikeBell);
  const activate=locator=>testInfo.project.use.hasTouch?locator.tap():locator.click();
  const inSessionAvatar=await page.locator('#young-musician .child-avatar').getAttribute('data-avatar-hair-color');

  await page.evaluate(()=>{
    window.mapPhases=[];
    const inspect=()=>{
      const map=document.querySelector('.travel-map-dialog');
      if(!map?.open||map.dataset.phase===window.mapPhases.at(-1)?.name)return;
      window.mapPhases.push({
        name:map.dataset.phase,
        scene:document.querySelector('.scene').className,
        paperAnimation:getComputedStyle(map.querySelector('.travel-map-paper')).animationName,
        foldAnimation:getComputedStyle(map.querySelector('.travel-map-fold')).animationName,
      });
    };
    new MutationObserver(inspect).observe(document.querySelector('.app-shell'),{childList:true,subtree:true,attributes:true,attributeFilter:['data-phase','open']});
  });
  await activate(bicycle);
  await expect(map).toHaveAttribute('data-phase','ready');
  await expect(farm).toHaveAttribute('aria-current','location');
  await expect(rider.locator('.travel-bike-head')).toHaveAttribute('data-avatar-hair-color',inSessionAvatar);
  await expect.poll(bellVoices).toBe(1);
  await farm.press('Enter');
  await expect(map).toHaveAttribute('data-phase','ready');
  expect(await bellVoices()).toBe(1);
  await page.screenshot({path:testInfo.outputPath('farm-travel-map.png')});
  const farmPoint=await rider.evaluate(element=>parseFloat(element.style.left));
  await activate(jungle);
  await expect(map).toHaveAttribute('data-phase','riding');
  await expect.poll(bellVoices).toBe(2);
  await expect(jungle).toHaveAttribute('aria-disabled','true');
  await expect.poll(()=>rider.evaluate(element=>parseFloat(element.style.left))).toBeGreaterThan(farmPoint+2);
  await expect(page.locator('.scene-farm')).toBeVisible();
  await expect(map).toHaveCount(0);
  await expect(page.locator('.scene-jungle-clearing')).toBeVisible();
  await expect(bicycle).toBeFocused();
  expect(await page.evaluate(()=>window.mapPhases.slice(0,4).map(phase=>phase.name))).toEqual(['opening','ready','riding','closing']);
  expect(await page.evaluate(()=>window.mapPhases[0])).toMatchObject({paperAnimation:'travel-map-open',foldAnimation:'travel-map-unfold'});
  expect(await page.evaluate(()=>window.mapPhases[3].scene)).toContain('scene-jungle-clearing');

  await activate(bicycle);
  await expect(map).toHaveAttribute('data-phase','ready');
  await expect(jungle).toHaveAttribute('aria-current','location');
  await expect(rider).toHaveAttribute('data-direction','left');
  const junglePoint=await rider.evaluate(element=>parseFloat(element.style.left));
  expect(junglePoint).toBeGreaterThan(farmPoint+20);
  await page.keyboard.press('Escape');
  await expect(map).toHaveCount(0);
  await expect(page.locator('.scene-jungle-clearing')).toBeVisible();
  await expect(bicycle).toBeFocused();
  expect(await bellVoices()).toBe(3);

  await activate(bicycle);
  await expect(map).toHaveAttribute('data-phase','ready');
  await activate(farm);
  await expect.poll(()=>rider.evaluate(element=>parseFloat(element.style.left))).toBeLessThan(junglePoint-2);
  await expect(map).toHaveCount(0);
  await expect(page.locator('.scene-farm')).toBeVisible();
  expect(await page.evaluate(()=>[window.travelTestEngine.root,window.travelTestEngine.genre])).toEqual(['A','folk']);
  expect(await bellVoices()).toBe(5);
  expect(errors).toEqual([]);
});

test('reduced-motion travel keeps the band and instrument and cycles every Jungle key and common visitor',async({page},testInfo)=>{
  const errors=await start(page);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.locator('#instrument-drums').click();
  await page.evaluate(()=>window.travelTestEngine.setTempo(150));
  await page.locator('#instrument-piano').press('e');
  await waitForInstrumentSettling(page);
  const bicycle=page.getByRole('button',{name:bicycleName});
  const map=page.getByRole('dialog',{name:'Travel map'});
  await bicycle.press('Enter');
  await expect(map).toHaveAttribute('data-phase','ready');
  await expect(map.locator('.travel-map-fold').first()).toHaveCSS('transform','none');
  await page.evaluate(()=>window.__testVisitorRoll=.1);
  await map.getByRole('button',{name:'Jungle',exact:true}).press('Enter');
  await expect(map).toHaveCount(0);
  const rotate=page.getByRole('button',{name:'Change landscape'});
  const scenes=[
    ['clearing','D','Toucan','Elephant','elephant'],
    ['river','G','Lizard','Hippo','hippo'],
    ['waterfall','F','Dragonfly','Waterwheel','waterwheel'],
    ['canopy','Em','Sloth','Vine swing','vineSwing'],
    ['night','Bm','Fruit bat','Tiger','tiger'],
    ['moonlit','Dm','Leopard','Chameleon','chameleon'],
    ['dawn','Bb','Hummingbird','Cockatoo','cockatoo'],
  ];
  for(const [index,[scene,root,visitor,resident,sound]] of scenes.entries()){
    const landscape=page.locator(`.scene-jungle-${scene}`);
    await expect(landscape).toBeVisible();
    await expect.poll(()=>page.evaluate(()=>window.travelTestEngine.root)).toBe(root);
    await expect.poll(()=>page.evaluate(()=>{
      const engine=window.travelTestEngine;
      return {audible:engine.playbackRoot,requested:engine.root,bar:engine.barIndex,transport:window.travelTestTone.Transport.state,
        context:window.travelTestTone.getContext().state,backgrounded:engine.backgrounded,hidden:document.hidden,
        planned:[...engine.scheduledBars.values()].map(({bar,root})=>[bar,root])};
    })).toMatchObject({audible:root,transport:'started',context:'running'});
    await expect(landscape.getByRole('button',{name:visitor,exact:true})).toHaveClass(/visitor-object/);
    await expect(bicycle).toHaveCount(index===0?1:0);
    await landscape.getByRole('button',{name:resident,exact:true}).press('Enter');
    await expect.poll(()=>page.evaluate(type=>window.travelTestEngine.sceneVoices[type],sound)).toBe(1);
    if(scene==='river'){
      await landscape.getByRole('button',{name:visitor,exact:true}).click();
      expect(await page.evaluate(()=>window.travelTestEngine.sceneVoices.iguana)).toBe(1);
      await page.screenshot({path:testInfo.outputPath('jungle-river-with-piano.png')});
    }
    if(scene==='canopy')await page.setViewportSize({width:360,height:240});
    if(scene==='canopy'||scene==='dawn'){
      const target=landscape.getByRole('button',{name:scene==='dawn'?'Cockatoo':visitor,exact:true});
      await expect.poll(()=>target.evaluate(element=>{
        const box=element.getBoundingClientRect();
        return element.contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2));
      })).toBe(true);
    }
    await rotate.press('Enter');
  }
  await expect(bicycle).toBeVisible();
  expect(await page.evaluate(()=>({genre:window.travelTestEngine.genre,active:window.travelTestEngine.active.drums,equipped:window.travelTestEngine.manualInstrument})))
    .toEqual({genre:'samba',active:true,equipped:'piano'});
  expect(errors).toEqual([]);
});

test('the Arctic supports all direct routes, winter clothing, weather and seven playable scenes',async({page},testInfo)=>{
  const errors=await start(page);
  const bicycle=page.getByRole('button',{name:bicycleName});
  const map=page.getByRole('dialog',{name:'Travel map'});
  const rider=map.locator('.travel-map-rider');
  const avatar=page.locator('#young-musician .child-avatar');
  const original=await avatar.getAttribute('data-avatar-top-primary');
  const originalProfile=await page.evaluate(()=>JSON.parse(localStorage.getItem('farmjam-children-v1')).children[0].avatar??null);
  const activate=locator=>testInfo.project.use.hasTouch?locator.tap():locator.click();
  await page.locator('#instrument-drums').click();
  await page.locator('#instrument-piano').press('e');
  await page.evaluate(()=>{window.travelTestEngine.setTempo(150);window.__testVisitorRoll=.9;});

  async function ride(from,to,road,arrival,root,genre) {
    await page.emulateMedia({reducedMotion:'no-preference'});
    await activate(bicycle);
    await expect(map).toHaveAttribute('data-phase','ready');
    await expect(map.getByRole('button',{name:from,exact:true})).toHaveAttribute('aria-current','location');
    const startPoint=await rider.evaluate(element=>parseFloat(element.style.left));
    const destination=map.getByRole('button',{name:to,exact:true});
    await activate(destination);
    await expect(map).toHaveAttribute('data-phase','riding');
    await expect.poll(()=>rider.evaluate((element,point)=>Math.abs(parseFloat(element.style.left)-point),startPoint)).toBeGreaterThan(1);
    const distance=await map.evaluate((dialog,route)=>{
      const road=dialog.querySelector(`.travel-map-fold:nth-child(2) [data-map-route="${route}"]`);
      const cyclist=dialog.querySelector('.travel-map-rider');
      const x=parseFloat(cyclist.style.left)*9,y=parseFloat(cyclist.style.top)*4;
      const length=road.getTotalLength();
      let minimum=Infinity;
      for(let s=0;s<=length;s+=2){
        const point=road.getPointAtLength(s);
        minimum=Math.min(minimum,Math.hypot(point.x-x,point.y-y));
      }
      return minimum;
    },road);
    expect(distance).toBeLessThan(2);
    await expect(map).toHaveCount(0);
    await expect(page.locator(`.scene-${arrival}`)).toBeVisible();
    await expect(bicycle).toBeFocused();
    await expect.poll(()=>page.evaluate(()=>[window.travelTestEngine.root,window.travelTestEngine.genre])).toEqual([root,genre]);
    await expect(avatar).toHaveAttribute('data-avatar-top-primary',original);
    if(to==='Arctic')await expect(avatar).toHaveAttribute('data-avatar-winter','true');
    else await expect(avatar).not.toHaveAttribute('data-avatar-winter','true');
  }

  await ride('Farm','Arctic','farm-arctic','arctic-morning','G','classical');
  await page.emulateMedia({reducedMotion:'reduce'});
  const weather=page.getByRole('button',{name:'Change music weather'});
  await waitForInstrumentSettling(page);
  for(const genre of ['folk','jazz','rock','classical']){
    if(genre==='folk')await activate(weather.locator('.cloud-1 path'));
    else await weather.press('Enter');
    await expect.poll(()=>page.evaluate(()=>window.travelTestEngine.genre)).toBe(genre);
  }
  const scenes=[
    ['morning','G','polarBear','sled'],
    ['coast','D','seal','walrus'],
    ['valley','C','reindeer','snowman'],
    ['waterfall','Em','arcticFox','icicles'],
    ['twilight','Bm','snowyOwl','lantern'],
    ['aurora','Am','narwhal','iceChimes'],
    ['dawn','F','orca','snowmobile'],
  ];
  for(const [index,[id,root,...sounds]] of scenes.entries()){
    const scene=page.locator(`.scene-arctic-${id}`);
    await expect(scene).toBeVisible();
    await expect.poll(()=>page.evaluate(()=>window.travelTestEngine.playbackRoot)).toBe(root);
    await expect(bicycle).toHaveCount(index===0?1:0);
    await waitForInstrumentSettling(page);
    await expect.poll(()=>scene.locator('.cloud-1').evaluate(cloud=>{
      const b=cloud.getBoundingClientRect();
      return Boolean(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)?.closest('.scenery-cloud'));
    })).toBe(true);
    for(const sound of sounds){
      const object=scene.locator(`[data-sound="${sound}"]`);
      await expect(object.locator('.object-art g').first()).toBeAttached();
      await object.press('Enter');
      await expect.poll(()=>page.evaluate(type=>window.travelTestEngine.sceneVoices[type],sound)).toBe(1);
    }
    if(id==='aurora'){
      await expect(scene.locator('[data-name="Northern lights"]')).toBeVisible();
      await page.screenshot({path:testInfo.outputPath('arctic-aurora-with-piano.png')});
    }
    await page.getByRole('button',{name:'Change landscape'}).press('Enter');
  }
  await ride('Arctic','Jungle','arctic-jungle','jungle-clearing','D','samba');
  await ride('Jungle','Arctic','arctic-jungle','arctic-morning','G','classical');
  await ride('Arctic','Farm','farm-arctic','farm','A','folk');
  expect(await page.evaluate(()=>({active:window.travelTestEngine.active.drums,equipped:window.travelTestEngine.manualInstrument,transport:window.travelTestTone.Transport.state,bells:window.travelTestEngine.sceneVoices.bikeBell})))
    .toEqual({active:true,equipped:'piano',transport:'started',bells:8});
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('farmjam-children-v1')).children[0].avatar??null)).toEqual(originalProfile);
  expect(errors).toEqual([]);
});

test('the minimum landscape map keeps every destination and the Arctic rider visible',async({page},testInfo)=>{
  await page.setViewportSize({width:360,height:240});
  await page.emulateMedia({reducedMotion:'reduce'});
  const errors=await start(page);
  const bicycle=page.getByRole('button',{name:bicycleName});
  const map=page.getByRole('dialog',{name:'Travel map'});
  await bicycle.press('Enter');
  await expect(map).toHaveAttribute('data-phase','ready');
  await map.getByRole('button',{name:'Arctic',exact:true}).press('Enter');
  await expect(map).toHaveCount(0);
  await expect(page.locator('.scene-arctic-morning')).toBeVisible();
  await bicycle.press('Enter');
  await expect(map).toHaveAttribute('data-phase','ready');
  const label=map.getByRole('button',{name:'Arctic',exact:true}).locator('span');
  const rider=await map.locator('.travel-map-rider').boundingBox();
  const arcticLabel=await label.boundingBox();
  expect(rider.y).toBeGreaterThanOrEqual(arcticLabel.y+arcticLabel.height-2);
  for(const button of await map.locator('[data-place]').all()){
    expect(await button.evaluate(element=>{
      const b=element.querySelector('span').getBoundingClientRect();
      return b.width>=44&&b.height>=44&&element.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2));
    })).toBe(true);
  }
  await page.screenshot({path:testInfo.outputPath('minimum-arctic-map.png')});
  const jungle=map.getByRole('button',{name:'Jungle',exact:true});
  if(testInfo.project.use.hasTouch)await jungle.tap();else await jungle.click();
  await expect(map).toHaveCount(0);
  await expect(page.locator('.scene-jungle-clearing')).toBeVisible();
  expect(errors).toEqual([]);
});
