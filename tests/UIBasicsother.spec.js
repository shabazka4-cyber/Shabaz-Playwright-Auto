const {test, expect}= require('@playwright/test');



test('Browser Context PlayWrite test', async({browser}) =>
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
const email = 'shabazka4@gmail.com'
await page.getByPlaceholder('email@example.com').fill(email);
const Password = '$Habaz@2026';
await page.getByPlaceholder('enter your passsword').fill(Password)
await page.getByRole('button',{name:'Login'}).click();

// // ID
await page.waitForLoadState('networkidle');  //wait for all api to run

await page.locator('.card-body b').first().waitFor();

await page.locator('.card-body').filter({hasText:'ZARA COAT 3'}).getByRole('button',{name:' Add To Cart'}).click();
    await page.getByRole('listitem').getByRole('button',{name:'Cart'}).click();
    await page.locator("div li").first().waitFor();
    await expect(page.getByText("ZARA COAT 3")).toBeVisible();
    await page.getByRole('button',{name:'Checkout'}).click();

    await page.getByPlaceholder("Select Country").pressSequentially('ind', { delay: 150 });
    await page.getByRole('Button',{name:'India'}).nth(1).click();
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
        await expect(page.locator('p.mt-1.ng-star-inserted')).toHaveText('* Coupon Applied');
        await page.getByText('Place Order ').click();

        await expect(page.getByText(' Thankyou for the order. ')).toBeVisible();
   

// const dropdown = page.locator(".ta-results");   
// await dropdown.waitFor();

// const options = dropdown.locator('button');
// const optioncount = await options.count();
// console.log('Country options count:', optioncount);

// for (let i = 0; i < optioncount; ++i) {
//   const rawText = await options.nth(i).textContent();
//   const text = rawText ? rawText.trim() : '';
//   console.log(`Option ${i}:`, JSON.stringify(text));

//   // Match "India..." but not "British Indian..."
//   if (text.startsWith('India') && !text.includes('British')) {
//     console.log('Clicking option:', text);
//     await options.nth(i).click();
// //     break;
//   }
// }

        

// Click "Apply" button
     

// Wait for coupon applied message
        // await expect(page.locator('p.mt-1.ng-star-inserted')).toHaveText(/coupon applied/i);

        // await expect(page.getByText(' Thankyou for the order. ')).isVisible();

// Then place order
        // await page.locator('.action__submit').click();






// await page.pause();    
});


// Zar Code ;



