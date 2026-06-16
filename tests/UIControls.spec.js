const { test, expect } = require('@playwright/test');
const { only } = require('node:test');


test('Browser Context PlayWrite test', async ({ browser }) => {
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

    const documentLink = page.locator("a[href*='request']");
    const radioBox = await page.locator(".radiotextsty");
    await radioBox.last().click();
    await page.locator("#okayBtn").click();
    console.log(await radioBox.last().isChecked());
    await expect(radioBox.last()).toBeChecked(); 
    await page.locator("#terms").click();
    console.log(await page.locator("#terms").isChecked());
    await expect(page.locator("#terms")).toBeChecked();   // play dont support tobeunchecked
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();  //****Interview question****/
    await expect(documentLink).toHaveAttribute("class", "blinkingText");
});

test('Child winmdow handling', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator("#username");
    await page.goto("https://www.rahulshettyacademy.com/loginpagePractise/");

    const documentLink = await page.locator("a[href*='request']");

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),      //****Interview question****/
        documentLink.click() // New page Opened
    ])

    const text = await newPage.locator(".red").textContent();  //****Interview question****/
    const arraytest = await text.split('@');
    const  domain = arraytest[1].split(' ')[0]
    console.log(domain);

    await page.locator('#username').fill(domain)
    
    
    console.log(await page.locator('#username').inputValue());
    await newPage.pause();   //****Interview question****/
    await page.pause(); //opens playwright console 

}); 


test ('Client app Login', async ({page})=>

{

await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

const email1 = await page.locator('#userEmail');
const password2 = await page.locator('#userPassword');
const login = await page.locator('#login');
await email1.fill('shabazka4@gmail.com');
await password2.fill('$Habaz@2026');
await login.click();
await page.pause();
});
