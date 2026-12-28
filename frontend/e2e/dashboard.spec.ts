import { expect, test } from '@playwright/test';

test('loads dashboard, toggles balances and changes period', async ({ page }) => {
  await page.goto('/dashboard');

  await expect(page.getByRole('heading', { name: 'Mis cuentas', exact: true })).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Movimientos recientes', exact: true }),
  ).toBeVisible();

  const hideButton = page.getByRole('button', { name: 'Ocultar saldos' });
  await hideButton.click();
  await expect(page.getByRole('button', { name: 'Mostrar saldos' })).toBeVisible();

  await page.getByLabel('Seleccionar periodo del resumen').selectOption('7d');
  await expect(page.getByText('Resumen financiero')).toBeVisible();
});

test('opens and closes the mobile navigation drawer', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 667 });
  await page.goto('/dashboard');

  const menuButton = page.getByRole('button', { name: 'Abrir menú' });
  await expect(menuButton).toBeVisible();
  await menuButton.click();

  await expect(page.locator('#mobile-navigation')).toHaveClass(/mobile-open/);
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
  await page.locator('.promo').scrollIntoViewIfNeeded();
  await expect(page.locator('.promo strong')).toHaveText('Tu banco, más cerca de ti');

  await page.locator('.close-menu').click();
  await expect(page.locator('#mobile-navigation')).not.toHaveClass(/mobile-open/);

  await menuButton.click();
  await page.mouse.click(350, 400);
  await expect(page.locator('#mobile-navigation')).not.toHaveClass(/mobile-open/);
});
