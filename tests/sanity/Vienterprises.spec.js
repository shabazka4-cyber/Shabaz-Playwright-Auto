const {expect,test} =require('@playwright/test');

const BusinessURL = "https://www.myvi.in/business";

test('Regressuin suit',async({page})=>
{
  await page.goto(BusinessURL,{waitUntil:'load'});
});
