const {test, expect}= require('@playwright/test');


test.only('Browser Context PlayWrite test', async({browser}) =>
{


const context = await browser.newContext();
const page = await context.newPage();
const username = page.locator("#username");
const password = page.locator("#password");
const signIN = page.locator("#signInBtn"); 
const cardTitels = page.locator(".card-body a");
await page.goto("https://www.rahulshettyacademy.com/loginpagePractise/");

console.log(await page.title());

//CSS selector

await username.fill('rahulshetty');
await page.locator("#password").fill('learning');
await page.locator("#signInBtn").click();
console.log(await page.locator("[style*='block']").textContent());
await expect(page.locator("[style*='block']")).toContainText("Incorrect");
await username.fill("");
await username.fill("rahulshettyacademy");
await password.fill("");
await password.fill("Learning@830$3mK2");
await signIN.click();
// console.log(await cardTitels.nth(0).textContent());
// console.log(await cardTitels.first().textContent());
console.log(await cardTitels.allTextContents());
const allTitles = await cardTitels.allTextContents();
console.log(allTitles);





});
// test('Page PlayWrite test', async({page}) =>
// {
// await page.goto('https://google.com');
// });




