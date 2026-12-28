import { expect, test } from '@playwright/test';

test('starts the Angular application', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('app-root')).toBeVisible();
});
