import { test, expect } from '@playwright/test';

test('Pos_Fun_0001 - Simple daily sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const singlishInput = page.locator('textarea').first();
  const sinhalaOutput = page.locator('textarea').nth(1);

  await singlishInput.fill('mata adha bath oonee');

  await expect(sinhalaOutput).toContainText('මට අද බත්');
});
