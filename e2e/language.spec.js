import {test,expect} from './fixtures.js';

const landscape=async page=>{
  const viewport=page.viewportSize();
  if(viewport.height>viewport.width)await page.setViewportSize({width:viewport.height,height:viewport.width});
};
const picker=page=>page.getByRole('combobox',{name:'Language',exact:true});

test.describe('on a Dutch device',()=>{
  test.use({locale:'nl-NL'});

  test('the first launch is Dutch and the English language setting changes and restores it',async({page})=>{
    await landscape(page);
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang','nl');
    await expect(page.locator('.start-button')).not.toHaveText('Tap to play');
    await page.locator('.start-settings').click();
    await expect(picker(page)).toHaveValue('auto');
    await expect(picker(page).locator('option').first()).toHaveText('Device language (Dutch)');

    await picker(page).selectOption('ja');
    await expect(page.locator('html')).toHaveAttribute('lang','ja');
    for(const tab of await page.getByRole('tab').all()){
      await tab.click();
      await expect(page.locator('.language-picker')).toContainText('Language');
      await expect(picker(page)).toBeInViewport({ratio:1});
    }
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang','ja');

    await page.locator('.start-settings').click();
    await picker(page).selectOption('en');
    await expect(page.getByRole('heading',{name:'Settings'})).toBeVisible();
    await expect(page.getByRole('button',{name:'Close settings'})).toBeVisible();
  });
});

test.describe('on a device with an unsupported language',()=>{
  test.use({locale:'is-IS'});
  test('the game is in English',async({page})=>{
    await landscape(page);
    await page.goto('/');
    await expect(page.getByRole('button',{name:'Tap to play'})).toBeVisible();
  });
});

test.describe('on an Arabic device',()=>{
  test.use({locale:'ar-EG'});
  test('text mirrors while the instruments keep their order, and playing works during a language change',async({page})=>{
    await landscape(page);
    await page.goto('/');
    await page.locator('.start-button').click();
    await expect(page.locator('.start-overlay')).toHaveCount(0,{timeout:30000});
    await page.locator('#instrument-piano').focus();
    await page.keyboard.press('e');
    const keys=page.locator('.performance-piano .natural-key');
    await expect(keys.first()).toBeVisible();
    const [first,last]=[await keys.first().boundingBox(),await keys.last().boundingBox()];
    expect(first.x).toBeLessThan(last.x);
    await page.locator('.game-settings-button').dblclick();
    const dialog=page.locator('.settings-dialog');
    await expect(dialog).toHaveCSS('direction','rtl');
    await expect(page.locator('.language-picker')).toHaveCSS('direction','ltr');
    await picker(page).selectOption('en');
    await expect(dialog).toHaveCSS('direction','ltr');
    await page.getByRole('button',{name:'Close settings'}).first().click();
    await expect(page.locator('.performance-piano')).toBeVisible();
    await expect(page.getByRole('button',{name:'Piano key C4',exact:true})).toBeVisible();
  });
});
