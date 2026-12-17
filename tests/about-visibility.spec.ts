import { test, expect } from '@playwright/test';

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test(`About page is hidden at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');
    if (viewport.width < 901) await page.getByRole('button', { name: 'Open navigation' }).click();
    await expect(page.locator('a[href^="/about"]')).toHaveCount(0);
    await expect(page.getByText('Discover Our Story')).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'Support', exact: true }).first()).toBeVisible();
    await page.goto('/about?team=vinay#our-team');
    await expect(page).toHaveURL(/\/$/);
    await page.goto('/team/vinay');
    await expect(page.locator('a[href^="/about"]')).toHaveCount(0);
  });
}
