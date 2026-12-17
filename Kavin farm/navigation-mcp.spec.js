const { test, expect } = require('@playwright/test');

const homeUrl = 'https://kavin-farms.vercel.app/';
const picsUrl = new URL('pics', homeUrl).href;
const navigationTimeout = 20_000;

test.describe('Kavin Farms gallery navigation', () => {
  test.use({ navigationTimeout });

  test('TC01 - Homepage loads and displays the View our gallery link', async ({ page }) => {
    const response = await page.goto(homeUrl);

    expect(response?.ok(), `Homepage HTTP status: ${response?.status() ?? 'no response'}`).toBe(true);
    await expect(page).toHaveURL(homeUrl);
    await expect(page.getByRole('link', { name: 'View our gallery', exact: true })).toBeVisible();
  });

  test('TC02 - View our gallery navigates to /pics', async ({ page }) => {
    await page.goto(homeUrl);

    await page.getByRole('link', { name: 'View our gallery', exact: true }).click();
    await expect(page).toHaveURL(picsUrl, { timeout: navigationTimeout });
  });
});
