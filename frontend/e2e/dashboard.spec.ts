import { expect, test } from '@playwright/test';

test('starts the Angular application', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('app-root')).toBeVisible();
});

test('opens the mobile navigation and scrolls to the sidebar promo', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 667 });
  await page.goto('/dashboard');

  const menuButton = page.getByRole('button', { name: 'Abrir menú' });
  await menuButton.click();

  const navigation = page.locator('#mobile-navigation');
  await expect(navigation).toHaveClass(/mobile-open/);
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true');

  await page.locator('.promo').scrollIntoViewIfNeeded();
  await expect(page.locator('.promo strong')).toHaveText('Tu banco, más cerca de ti');

  await page.locator('.close-menu').click();
  await expect(navigation).not.toHaveClass(/mobile-open/);
});
