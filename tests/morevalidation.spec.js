const {test,expect} = require('@playwright/test');
const { text } = require('node:stream/consumers');

test ('Popup validation',async ({browser}) =>
{

const context =await browser.newContext();
const page = await context.newPage();

await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
// await page.goto('https://www.google.com/');
// await page.goBack();
// await page.goForward();
await expect (page.locator('#displayed-text')).toBeVisible();
await page.locator('#hide-textbox').click();
await expect(page.locator('#displayed-text')).toBeHidden();
await page.locator('#confirmbtn').click();
page.on('dialog',dialog =>dialog.accept());
await page.locator('#mousehover').hover();
const framepage = page.frameLocator('#courses-iframe');
framepage.locator('li a[href="lifetime-access"]:visible').click();
const textcheck = await framepage.locator('.text h2').textContent();
await console.log(textcheck.split(' ')[1]);

})