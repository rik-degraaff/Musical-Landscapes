import {test,expect} from './fixtures.js';

const start=async(page,date)=>{
  await page.clock.setFixedTime(date);
  await page.goto('/');
};
const play=async page=>{
  await page.getByRole('button',{name:'Tap to play'}).click();
  await expect(page.locator('.start-overlay')).toHaveCount(0,{timeout:30000});
};

test('the celebration guide opens from a small corner button and scrolls',async({page},testInfo)=>{
  await start(page,new Date(2026,11,31,12));
  const notice=page.getByRole('button',{name:'Celebration guide: New Year’s Eve'});
  const box=await notice.boundingBox();
  expect(box.height).toBeGreaterThanOrEqual(44);
  expect(box.height).toBeLessThanOrEqual(48);
  expect(box.width).toBeLessThanOrEqual(230);
  await notice.click();
  const guide=page.getByRole('dialog',{name:'Current celebrations'});
  await expect(guide).toContainText('Firework rockets');
  await expect(guide.locator('[data-event-art]')).toHaveCount(9);
  const body=guide.locator('.parent-guide-content');
  const area=await body.boundingBox(),x=area.x+area.width/2,y=area.y+area.height*.75;
  if(testInfo.project.use.hasTouch){
    const touch=await page.context().newCDPSession(page);
    await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    for(let step=1;step<=10;step++)await touch.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-step*14}]});
    await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  } else {
    await page.mouse.move(x,y);
    await page.mouse.wheel(0,120);
  }
  await expect.poll(()=>body.evaluate(node=>node.scrollTop)).toBeGreaterThan(40);
  await guide.getByRole('button',{name:'Close caregiver dialog',exact:true}).click();
  await expect(guide).toHaveCount(0);
});

test('a present is a drawn object that opens, again and again',async({page})=>{
  await start(page,new Date(2026,11,24,12));
  await play(page);
  const present=page.getByRole('button',{name:'Wrapped present'});
  const art=present.locator('svg.event-art');
  await expect(art).not.toHaveClass(/is-on/);
  for(let tap=0;tap<2;tap++){
    await present.click();
    await expect(art).toHaveClass(/is-on/);
    await expect.poll(()=>art.evaluate(node=>node.getAnimations({subtree:true}).filter(({playState})=>playState==='running').length)).toBeGreaterThan(5);
  }
});

test('a firework rocket plays its sound and bursts in the night sky, then clears',async({page})=>{
  const sound=page.waitForResponse(response=>response.url().includes('/audio/scenery/fireworkRocket.wav'));
  await start(page,new Date(2026,11,31,12));
  await play(page);
  expect((await sound).ok()).toBe(true);
  const turn=page.getByRole('button',{name:'Change landscape'});
  for(let step=0;step<4;step++){
    await turn.press('Enter');
    await page.waitForTimeout(150);
  }
  await expect(page.locator('.scene-night')).toBeVisible();
  const rockets=page.getByRole('button',{name:'Firework rockets'});
  await rockets.click();
  const show=page.locator('[data-sky-show="rocket"]');
  await expect(show).toHaveCount(1);
  // One rocket leaves its box, and its burst lights the land without blocking taps.
  await expect(rockets.locator('.ev-launched')).toHaveCount(1);
  await expect(page.locator('.event-light')).toHaveCSS('pointer-events','none');
  await expect.poll(()=>show.evaluate(node=>{
    const sky=node.ownerSVGElement.getBoundingClientRect();
    return [...node.querySelectorAll('.sky-dot')].some(dot=>getComputedStyle(dot).opacity>.5&&dot.getBoundingClientRect().y<sky.y+sky.height*.5);
  })).toBe(true);
  // The show belongs to this landscape only.
  await turn.press('Enter');
  await expect(page.locator('.event-sky')).toHaveCount(0);
});

test('wishing lanterns rise from behind the hills across the whole sky',async({page})=>{
  await start(page,new Date(2026,11,31,12));
  await play(page);
  await page.getByRole('button',{name:'Open travel map with the bicycle'}).click();
  await page.getByRole('dialog',{name:'Travel map'}).getByRole('button',{name:'Jungle',exact:true}).click();
  await expect(page.locator('.scene-jungle-clearing')).toBeVisible();
  const turn=page.getByRole('button',{name:'Change landscape'}),moonlit=page.locator('.scene-jungle-moonlit');
  for(let step=0;step<8&&!await moonlit.count();step++){
    await turn.press('Enter');
    await page.waitForTimeout(150);
  }
  await expect(moonlit).toBeVisible();
  const lantern=page.getByRole('button',{name:'Wishing lantern',exact:true});
  await lantern.click();
  const behind=page.locator('.landscape-background [data-sky-slot]');
  await expect(behind.locator('.sky-lantern')).toHaveCount(36);
  expect(await behind.evaluate(node=>Boolean(node.compareDocumentPosition(node.parentNode.querySelector('[data-name="Jungle ridge"]'))&Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
  // Tapping on and on never fills the sky with more than two waves.
  for(let tap=0;tap<3;tap++)await lantern.click();
  await expect(page.locator('[data-sky-show="lantern"]')).toHaveCount(2);
  await turn.press('Enter');
  await expect(page.locator('.sky-lantern')).toHaveCount(0);
});
