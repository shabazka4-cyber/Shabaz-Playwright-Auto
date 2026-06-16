const {test, expect}= require('@playwright/test');



test.only('Browser Context PlayWrite test', async({browser}) =>
{
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
const product = await page.locator('.card-body');
const productname = 'ZARA COAT 3';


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
const email = 'shabazka4@gmail.com'
const Password = page.locator('#userPassword')
await Password.fill('$Habaz@2026');
const LoginButton = page.locator('#login');
await LoginButton.click();
// // ID
await page.waitForLoadState('networkidle');  //wait for all api to run

// await page.locator('.card-body b').first().waitFor();
const titles = await page.locator('.card-body b').allTextContents();
console.log(titles);
const count = await product.count();
for (let i=0; i<count; ++i)
    { 
        if (await product.nth(i).locator("b").textContent() ===productname)

    {
      
    await product.nth(i).locator('text= Add To Cart').click();
    break;
    }

    }

    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    console.log(bool);
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();

    await page.locator("[placeholder*='Country']").pressSequentially('ind', { delay: 150 });

const dropdown = page.locator(".ta-results");
await dropdown.waitFor();

const options = dropdown.locator('button');
const optioncount = await options.count();
console.log('Country options count:', optioncount);

for (let i = 0; i < optioncount; ++i) {
  const rawText = await options.nth(i).textContent();
  const text = rawText ? rawText.trim() : '';
  console.log(`Option ${i}:`, JSON.stringify(text));

  // Match "India..." but not "British Indian..."
  if (text.startsWith('India') && !text.includes('British')) {
    console.log('Clicking option:', text);
    await options.nth(i).click();
    break;
  }
}

        await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);

        const cvv= await page.locator('.field input').nth(1);
        await cvv.fill('123');
        const cardname= await page.locator('.field input').nth(2);
        await cardname.fill('Shabaz khan');
        // Fill coupon code
        const couponInput = page.locator('.field input').nth(3);
        await couponInput.fill('rahulshettyacademy');

// Click "Apply" button
        await page.locator('.btn-primary').click();

// Wait for coupon applied message
        await expect(page.locator('p.mt-1.ng-star-inserted')).toHaveText(/coupon applied/i);

// Then place order
        await page.locator('.action__submit').click();


await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderId);
 
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();





// await page.pause();    
});


// Zar Code ;



