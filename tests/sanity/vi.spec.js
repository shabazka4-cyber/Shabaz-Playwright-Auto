const { test, expect } = require('@playwright/test');
const { link } = require('node:fs');

const BASE_URL = 'https://www.myvi.in/'; // full URL with protocol
const MOBILE_SELECTOR = '.ORCMobileInput_mobileNumber__Xb__O';

test.beforeEach(async ({ page }) => {
  await page.goto(BASE_URL, { waitUntil: 'load' });

  // Close the marketing popup if it appears
  const cancelPopup = page.locator('#wzrk-cancel');
  try {
    await cancelPopup.waitFor({ state: 'visible', timeout: 3000 });
    await cancelPopup.click();
  } catch {
    // popup didn't appear; ignore
  }
});

test('VodafoneIdea automation', async ({ page }) => { 

// VALIDATE ALL PREPAID LINKS //    (Recharge, Data Packs, Hero Packs, Annual Packs)


  // --- Recharge link ---
  const prepaidmenu = page.locator('li').filter({ hasText: 'Prepaid' }).first();
  await prepaidmenu.waitFor({ state: 'visible' });
  await prepaidmenu.hover();
  await page.waitForTimeout(1000);

  const rechargeLink = prepaidmenu.getByRole('link', { name: 'Recharge', exact: true }).first();
  await rechargeLink.waitFor({ state: 'visible' });
  await rechargeLink.click();

  // We are now on the Recharge page.


  // --- Data Packs link ---
  // Hover Prepaid again after navigation
  const prepaidmenuvalidate = page.locator('li').filter({ hasText: 'Prepaid' }).first();
  await prepaidmenuvalidate.waitFor({ state: 'visible' });
  await prepaidmenuvalidate.hover();
  await page.waitForTimeout(1000);

  const DataPacklink = prepaidmenuvalidate.getByRole('link', { name: 'Data Packs', exact: true }).first();
  await DataPacklink.waitFor({ state: 'visible' });
  await DataPacklink.click();

  // Go back to the recharge page and assert URL
  await page.goBack({ waitUntil: 'load' });


  // --- Hero Packs link ---
  const prepaidmenuAfterBack1 = await page.locator('li').filter({ hasText: 'Prepaid' }).first();
  await prepaidmenuAfterBack1.waitFor({ state: 'visible' });
  await prepaidmenuAfterBack1.hover();
  await page.waitForTimeout(1000);

  const HeroPacklink = await prepaidmenuAfterBack1.getByRole('link', { name: 'Hero Packs', exact: true }).first();
  await HeroPacklink.waitFor({ state: 'visible' });
  await HeroPacklink.click();

  // Close hero pack drawer
  const heropackclosebutton = await page.locator('button.PopupDrawer_desktopCloseBtn__chFTR');
  await heropackclosebutton.waitFor({ state: 'visible', timeout: 10000 });
  await heropackclosebutton.click();

  // --- Annual Packs link ---
  await prepaidmenuAfterBack1.hover();
  await page.waitForTimeout(1000);

  const AnnualPackslink = await prepaidmenuAfterBack1.getByRole('link', { name: 'Annual Packs', exact: true }).first();
  await AnnualPackslink.waitFor({ state: 'visible' });
  await AnnualPackslink.click();

  // --NewPrepaidSIM
   await prepaidmenuAfterBack1.hover();
   await page.waitForTimeout(1000);

   const NewPrepaidSIMlink = await prepaidmenuAfterBack1.getByRole('link',{name:'New Prepaid SIM',exact:'true'}).first();
   await NewPrepaidSIMlink.waitFor({state:'visible'});
   await NewPrepaidSIMlink.click();
   await page.goBack();

   // Instant eSIM Activation
   await prepaidmenuAfterBack1.hover();
   await page.waitForTimeout(1000);

   const InstanteSIMActivationLink = await prepaidmenu.getByRole("link",{name:'Instant eSIM Activation',exact:'true'})
   await InstanteSIMActivationLink.waitFor({state:'visible'});
   await InstanteSIMActivationLink.click();
   

  // 2) NOW DO THE MOBILE NUMBER VALIDATION
  const cancelPopup1 =await page.locator('#wzrk-cancel');
  try {
    await cancelPopup1.waitFor({ state: 'visible', timeout: 3000 });
    await cancelPopup1.click();
  } catch {
    // popup didn't appear; ignore
  }

  const prepaidmenuinput = page.locator('li').filter({ hasText: 'Prepaid' }).first();
  await prepaidmenuinput.waitFor({ state: 'visible' });
  await prepaidmenuinput.hover();
  await page.waitForTimeout(1000);

  const rechargeLinkinput = prepaidmenuinput.getByRole('link', { name: 'Recharge', exact: true }).first();
  await rechargeLinkinput.waitFor({ state: 'visible' });
  await rechargeLinkinput.click();
  const mobileNumber = page.locator(MOBILE_SELECTOR);

  // Fill a valid number first
  await mobileNumber.waitFor({ state: 'visible', timeout: 10000 });
  await mobileNumber.fill('9886683736');
  await page.waitForTimeout(1000);

  // Wait for circle (Karnataka) to appear
  const circle = page.locator('p').filter({ hasText: 'Karnataka' });
  await circle.waitFor({ state: 'visible' });

  // Now fill a non-Vi number to trigger error
  await mobileNumber.clear();
  await mobileNumber.fill('7815042877');

  const errorMsg = page.locator('p.ORCMobileInput_errorMsg__TecyC');
  await expect(errorMsg).toBeVisible();
  await expect(errorMsg).toContainText(
    'Seems like you have entered a non Vi number. Looking for a new connection ?'
  );

  const cancelPopup2 = page.locator('#wzrk-cancel');
  try {
    await cancelPopup1.waitFor({ state: 'visible', timeout: 3000 });
    await cancelPopup1.click();
  } catch {
    // popup didn't appear; ignore
  }
  const joinViLink = page.getByRole('link', { name: 'Join Vi' });
  await expect(joinViLink).toBeVisible();
  await joinViLink.click();

  

  // Go back from Join Vi
  await page.goBack({ waitUntil: 'load' });

  // Final popup close if needed
  const cancelPopupFinal = page.locator('#wzrk-cancel');
  try {
    await cancelPopupFinal.waitFor({ state: 'visible', timeout: 3000 });
    await cancelPopupFinal.click();
  } catch {
    // popup didn't appear; ignore
  }

});