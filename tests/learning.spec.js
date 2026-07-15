const {test,expect} = require("@playwright/test");

test("logion function",async({page})=>
{
// const context =await browser.newContext();
// const page =await context.newPage();
await page.goto('https://agenthub-internal.phonepe.com/home');
// await page.locator("")
await page.locator('button.ant-btn').click();
await page.locator("#signInButton").click();
await page.locator("#identifierId").fill('shabaz.quali.con@phonepe.com');
await page.getByRole("button",{name:"Next"}).click(); 
await page.getByLabel("Enter your password").fill("Pappa@2026");
await page.locator(".VfPpkd-RLmnJb").click();
await page.getByText("Start New Chat").click();
await page.locator('textarea.rc-textarea').fill("Explain playwiright interview question");
await page.locator('div.sendButtonContainer_YR4El').click();
await page.pause();

});
