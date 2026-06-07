import { test, expect } from '@playwright/test';

test('Home page displays 7 content rows', async ({ page }) => {
  await page.goto('/');

  // Wait for content to load (mock delay is 500ms)
  await page.waitForSelector('h2');

  const rows = [
    'Trending Now',
    'New Releases',
    'Popular Movies',
    'TV Series',
    'Continue Watching',
    'Recommended For You',
    'Top 10'
  ];

  for (const row of rows) {
    await expect(page.getByText(row)).toBeVisible();
  }

  await page.screenshot({ path: 'verification/home-rows.png', fullPage: true });
});

test('Legal routes are accessible', async ({ page }) => {
  await page.goto('/privacy');
  await expect(page.getByRole('heading', { name: 'Privacy Policy' })).toBeVisible();
  await page.screenshot({ path: 'verification/privacy.png' });

  await page.goto('/terms');
  await expect(page.getByRole('heading', { name: 'Terms of Service' })).toBeVisible();
  await page.screenshot({ path: 'verification/terms.png' });
});
