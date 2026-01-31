import { test, expect } from '@playwright/test';
test('Neg_Fun_0001 - Joined words cause incorrect conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const singlishInput = page.locator('textarea').first();
  const sinhalaOutput = page.locator('textarea').nth(1);

  await singlishInput.fill('Rs. 2500 dhaemma gaththa.');

  // Output exists but meaning is broken / inaccurate
  await expect(sinhalaOutput).not.toHaveText('Rs. 2500 දැම්ම ගත්තා.');
});

test('Neg_Fun_0001 - Joined words cause incorrect conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const singlishInput = page.locator('textarea').first();
  const sinhalaOutput = page.locator('textarea').nth(1);

  await singlishInput.fill('amma Kandy walata giyaa.');

  // Output exists but meaning is broken / inaccurate
  await expect(sinhalaOutput).not.toHaveText('අම්මා Kandy වලට ගියා.');
});

test('Neg_Fun_0001 - Joined words cause incorrect conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const singlishInput = page.locator('textarea').first();
  const sinhalaOutput = page.locator('textarea').nth(1);

  await singlishInput.fill('WhatsApp message eka danavaadha? Documents attach karanna epa.');

  // Output exists but meaning is broken / inaccurate
  await expect(sinhalaOutput).not.toHaveText('WhatsApp message එක දානවාද? Documents attach කරන්න එපා.');
});