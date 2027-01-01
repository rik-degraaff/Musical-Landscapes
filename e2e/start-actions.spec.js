import {test,expect} from './fixtures.js';

test.beforeEach(async({page})=>{
  const size=page.viewportSize();if(size.height>size.width)await page.setViewportSize({width:size.height,height:size.width});
});

test('sharing sends only the site address, or offers the link where the device cannot share',async({page},testInfo)=>{
  await page.addInitScript(()=>{
    window.shares=[];navigator.share=async data=>{window.shares.push(data);};
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.copied=text;}}});
  });
  await page.goto('/?private=token#invite');
  const share=page.getByRole('button',{name:'Share',exact:true});
  await expect(share).toBeInViewport({ratio:1});
  await expect(page.getByRole('button',{name:'Install as an app'})).toBeInViewport({ratio:1});
  await page.screenshot({path:testInfo.outputPath('menu.png')});
  await share.click();
  const url=new URL('/',page.url()).href;
  await expect.poll(()=>page.evaluate(()=>window.shares.map(data=>data.url))).toEqual([url]);
  await page.evaluate(()=>{navigator.share=undefined;});
  await share.click();
  const dialog=page.getByRole('dialog',{name:'Share FarmJam'});
  await expect(dialog.getByText('Link copied.')).toBeVisible();
  await expect(dialog.getByLabel('Link to FarmJam')).toHaveValue(url);
  expect(await page.evaluate(()=>window.copied)).toBe(url);
  await page.screenshot({path:testInfo.outputPath('share.png')});
});

test('the menu installs the game through the browser, else shows the steps, and is silent once installed',async({page})=>{
  await page.goto('/');
  const install=page.getByRole('button',{name:'Install as an app'});
  await install.click();
  await expect(page.getByRole('heading',{name:'Add FarmJam to your device'})).toBeVisible();
  await page.keyboard.press('Escape');
  await page.evaluate(()=>{
    window.installs=0;const event=new Event('beforeinstallprompt',{cancelable:true});
    event.prompt=async()=>{window.installs++;};event.userChoice=Promise.resolve({outcome:'accepted'});window.dispatchEvent(event);
  });
  await install.click();
  await expect.poll(()=>page.evaluate(()=>window.installs)).toBe(1);
  await page.evaluate(()=>window.dispatchEvent(new Event('appinstalled')));
  await expect(install).toHaveCount(0);
});
