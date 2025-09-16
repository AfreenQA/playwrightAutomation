//const{test,expect}=require('@playwright/test');
import { test, expect } from '@playwright/test';
test('Locator Test', async ({page})=>{
    await page.goto('https://www.demoblaze.com/index.html');
   //click on login button--property
  // await page.locator("id=login2").click();
  await page.click('id=login2');
  //provide username  -css
  //await page.locator('#loginUsername').fill('Afreen');
await page.fill('#loginusername','pavanol')
//await page.locator.type('#loginUsername')--css
//provide password
await page.fill('input[id="loginpassword"]','test@123')
await page.click("//button[normalize-space()='Log in']")
//verify logout link presence
const logoutlink=await page.locator("#logout2")
await expect(logoutlink).toBeVisible();
await logoutlink.click()
await page.close();

});