const {test, expect}= require('@playwright/test');


test.only('Browser Context PlayWrite test', async({browser}) =>
{


const context = await browser.newContext();
const page = await context.newPage();

await page.goto("https://www.rahulshettyacademy.com/loginpagePractise/");

const username = page.locator("#username");
const password = page.locator("#password");
await username.fill("rahulshettyacademy");
await password.fill("");
await password.fill("Learning@830$3mK2");
const dropDown = await page.locator('select.form-control');
await dropDown.selectOption("consult");
// await page.pause();

const radioBox = await page.locator(".radiotextsty")
await radioBox.last().click();
await page.locator("#okayBtn").click();
console.log(await radioBox.last().isChecked());
await expect (radioBox.last()).toBeChecked();
await page.locator("#terms").click();
console.log(await page.locator("#terms").isChecked());
await expect (page.locator("#terms")).toBeChecked();
await page.locator("#terms").uncheck();
expect (await page.locator("#terms").isChecked()).toBeTruthy();






// await page.locator("terms").click

});