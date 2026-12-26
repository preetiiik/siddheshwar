import { test, expect } from '@playwright/test';

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test(`About page is accessible at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');
    if (viewport.width < 901) await page.getByRole('button', { name: 'Open navigation' }).click();
    await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'About Us' })).toBeVisible();
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'About Us' }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.locator('.s-about-page')).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Explore footer' }).getByRole('link', { name: 'About Us' })).toBeAttached();
    await page.goto('/about#our-team');
    await expect(page).toHaveURL(/\/about#our-team$/);
    await expect(page.locator('.s-about-page')).toBeVisible();
  });
}
