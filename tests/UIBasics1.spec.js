const {test, expect}= require('@playwright/test');


test.only('Browser Context PlayWrite test', async({browser}) =>
{


const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

console.log(await page.title());

//css selector 
// await page.locator(".text-reset").click();
// const  firstName = page.locator("#firstName");
// await firstName.fill("Shabaz");
// const lastName = page.locator("#lastName");

// await lastName.fill("Khan");
// const email = page.locator("#userEmail");
// await email.fill('shabazka4@gmail.com');
// const Mobile = page.locator("#userMobile");
// await Mobile.fill("9880094740");
// const 

const Email = page.locator('#userEmail');
await Email.fill('shabazka4@gmail.com');
const Password = page.locator('#userPassword')
await Password.fill('$Habaz@2026');
const LoginButton = page.locator('#login');
await LoginButton.click();
// // ID
// await page.waitForLoadState('networkidle');

await page.locator('.card-body b').first().waitFor();
const titles = await page.locator('.card-body b').allTextContents();
console.log(titles);







});