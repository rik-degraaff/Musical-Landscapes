import {test,expect} from './fixtures.js';

const play=async page=>{
  const size=page.viewportSize();if(size.height>size.width)await page.setViewportSize({width:size.height,height:size.width});
  await page.clock.setFixedTime(new Date(2026,11,31,12));
  await page.goto('/');
  await page.getByRole('button',{name:'Tap to play'}).click();
  await expect(page.locator('.start-overlay')).toHaveCount(0,{timeout:30000});
};
const doubleTap=async(page,locator,touch)=>{
  await locator.click({trial:true});
  const box=await locator.boundingBox(),x=box.x+box.width/2,y=box.y+box.height/2;
  for(let tap=0;tap<2;tap++)await (touch?page.touchscreen.tap(x,y):page.mouse.click(x,y));
};
const bubble=(page,name)=>page.getByRole('button',{name:`${name}: learn more`,exact:true});

test('a double tap names an object and its bubble opens a window about that object alone',async({page},testInfo)=>{
  const touch=Boolean(testInfo.project.use.hasTouch);
  await play(page);
  const cow=page.getByRole('button',{name:'Cow',exact:true});
  await cow.click();
  await page.waitForTimeout(500);
  await expect(page.locator('.object-bubble')).toHaveCount(0);

  for(const [name,locator] of [['Cow',cow],['Tractor',page.getByRole('button',{name:'Tractor',exact:true})],['Party popper',page.getByRole('button',{name:'Party popper',exact:true})],['Bicycle',page.locator('[data-sound=bikeBell]')]]){
    await doubleTap(page,locator,touch);
    const label=bubble(page,name);
    await expect(label).toBeVisible();
    await expect(page.locator('.object-bubble')).toHaveCount(1);
    await expect(page.locator('.travel-map-dialog')).toHaveCount(0);
    await label.evaluate(node=>Promise.all(node.getAnimations().map(animation=>animation.finished)));
    const size=page.viewportSize(),box=await label.boundingBox(),target=await locator.boundingBox();
    expect(box.height).toBeGreaterThanOrEqual(44);
    expect(box.x).toBeGreaterThanOrEqual(0);expect(box.y).toBeGreaterThanOrEqual(0);
    expect(box.x+box.width).toBeLessThanOrEqual(size.width);expect(box.y+box.height).toBeLessThanOrEqual(size.height);
    expect(box.y+box.height<=target.y+1||box.y>=target.y+target.height-1).toBe(true);
    await page.screenshot({path:testInfo.outputPath(`${name}-bubble.png`)});
    await label.click();
    const dialog=page.getByRole('dialog',{name,exact:true});
    await expect(dialog.getByRole('listitem')).toHaveCount(1);
    const link=dialog.getByRole('link',{name:new RegExp(`^${name}\\. Learn more: `)});
    await expect(link).toHaveAttribute('href',/^https:/);await expect(link).toHaveAttribute('target','_blank');await expect(link).toHaveAttribute('rel','noopener noreferrer');
    await page.waitForTimeout(500);
    // The window is as tall as its text, so there is room to tap outside it.
    expect(await dialog.evaluate(node=>node.getBoundingClientRect().bottom-node.querySelector('li').getBoundingClientRect().bottom)).toBeLessThan(50);
    await page.screenshot({path:testInfo.outputPath(`${name}-window.png`)});
    await dialog.getByRole('listitem').click({position:{x:5,y:5}});
    await expect(dialog).toBeVisible();
    await (touch?page.touchscreen.tap(4,size.height/2):page.mouse.click(4,size.height/2));
    await expect(dialog).toHaveCount(0);
    await expect(locator).toBeFocused();
  }
});

test('the bubble leaves on a tap elsewhere, and a single tap on the bicycle still opens the map',async({page})=>{
  await play(page);
  const cow=page.getByRole('button',{name:'Cow',exact:true});
  await cow.focus();await page.keyboard.press('Enter');await page.keyboard.press('Enter');
  await expect(bubble(page,'Cow')).toBeFocused();
  await page.keyboard.press('Escape');await expect(page.locator('.object-bubble')).toHaveCount(0);
  await doubleTap(page,cow,false);await expect(bubble(page,'Cow')).toBeVisible();
  await page.locator('#instrument-piano').click();await expect(page.locator('.object-bubble')).toHaveCount(0);
  await page.locator('[data-sound=bikeBell]').click();
  await expect(page.locator('.travel-map-dialog')).toBeVisible();
});
