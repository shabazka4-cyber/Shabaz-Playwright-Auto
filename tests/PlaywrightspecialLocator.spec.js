const {test,expect} = require("@playwright/test");
const { only } = require("node:test");


test("Special Locators", async ({browser}) =>
{
    const context= await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Employed').click();
    await page.getByLabel('Gender').selectOption('Male');
    await page.getByPlaceholder('Password').fill('Khan@123')
    await page.getByRole('button',{name:'Submit'}).click(); 
    await page.getByText('The Form has been submitted successfully').isVisible();
    await page.getByRole('link',{name:'shop'}).click();
    await page.locator('app-card').filter({hasText:'Nokia Edge'}).getByRole('button').click();



});


