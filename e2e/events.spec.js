import {test,expect} from './fixtures.js';

test('holiday guide and extra scene toy',async({page})=>{
  await page.clock.setFixedTime(new Date(2026,11,24,12));
  await page.goto('/');
  await page.getByRole('link',{name:'Learn more',exact:true}).click();
  await expect(page.getByRole('dialog')).toContainText('Wrapped present');
  await page.getByRole('button',{name:'Close',exact:true}).click();
  await page.getByRole('button',{name:'Tap to play'}).click();
  const present=page.getByRole('button',{name:'Wrapped present'});
  await present.click({timeout:30000});
  await expect(present).toContainText('🧸');
});
