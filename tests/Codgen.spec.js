import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/angularpractice/');
  await page.locator('form input[name="name"]').click();
  await page.locator('input[name="email"]').click();
  await page.locator('form input[name="name"]').click();
  await page.locator('form input[name="name"]').fill('Shabaz khan');
  await page.locator('input[name="email"]').click();
  await page.locator('input[name="email"]').fill('shabaz044@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('$Habaz@23121996');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('checkbox', { name: 'Check me out if you Love' }).check();
  await page.locator('div').filter({ hasText: 'Employed' }).nth(2).click();
  await page.locator('input[name="bday"]').fill('1996-12-23');
  await page.getByRole('heading', { name: 'Two-way Data Binding example' }).getByRole('textbox').click();
  await page.getByRole('heading', { name: 'Two-way Data Binding example' }).getByRole('textbox').click();
  await page.getByRole('heading', { name: 'Two-way Data Binding example' }).getByRole('textbox').click();
  await page.getByRole('heading', { name: 'Two-way Data Binding example' }).getByRole('textbox').press('ArrowRight');
  await page.locator('form input[name="name"]').click();
  await page.locator('form input[name="name"]').fill('Shabaz khan Shaiz');
  await page.getByRole('heading', { name: 'Two-way Data Binding example' }).getByRole('textbox').click();
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('× Success! The Form has been')).toBeVisible();
  await expect(page.locator('form-comp')).toContainText('× Success! The Form has been submitted successfully!.');
  await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  await page.getByRole('button', { name: 'Submit' }).click();

});