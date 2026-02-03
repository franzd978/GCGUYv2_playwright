import { test, expect } from '@playwright/test';

test('Successful login redirects to shop page', async ({ page }) => {
  await page.goto('https://dev-v2.thegcguy.com/');

  // Click the 3rd button (login)
  await page.getByRole('button').nth(2).click();

  // Fill email
  const emailInput = page.getByRole('textbox', { name: 'Email or Phone Number *' });
  await emailInput.fill('user@sample.dev');

  // Fill password
  await page.getByRole('textbox', { name: 'Password' }).fill('1234567890');

  // Click Login
  await page.getByRole('button', { name: 'Login' }).click();

  // Wait for navigation to shop page
  await page.waitForURL('https://dev-v2.thegcguy.com/shop');

  // Assert URL
  await expect(page).toHaveURL('https://dev-v2.thegcguy.com/shop');
});
