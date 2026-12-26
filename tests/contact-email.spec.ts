import { test, expect } from '@playwright/test';

test('contact enquiry opens an addressed email draft with all details', async ({ page }) => {
  await page.addInitScript(() => {
    HTMLAnchorElement.prototype.click = function () { (window as unknown as { draft: string }).draft = this.href; };
  });
  await page.goto('/contact?product=Panel%20%26%20Switch&brand=Example&model=A1');
  await page.getByLabel('Full Name').fill('Alex & Sam');
  await page.getByLabel('Phone Number').fill('+91 9876543210');
  await page.getByLabel('Email Address').fill('alex@example.com');
  await page.getByLabel('Service Interested In').selectOption({ index: 1 });
  await page.getByLabel('Project Type').selectOption({ label: 'Apartment' });
  await page.getByLabel('Message', { exact: true }).fill('Please contact us about lighting & controls.');
  const service = await page.getByLabel('Service Interested In').inputValue();
  await page.getByRole('button', { name: 'Send Enquiry' }).click();
  const draft = await page.evaluate(() => (window as unknown as { draft: string }).draft);
  const url = new URL(draft);
  expect(url.pathname).toBe('info@ssthomeautomation.in');
  expect(url.searchParams.get('subject')).toBe('Website Enquiry');
  for (const value of ['Alex & Sam', '+91 9876543210', 'alex@example.com', service, 'Apartment', 'Panel & Switch', 'Example', 'A1', 'Please contact us about lighting & controls.']) expect(url.searchParams.get('body')).toContain(value);
  await expect(page.getByText('This opens an email draft.', { exact: false })).toBeVisible();
});
