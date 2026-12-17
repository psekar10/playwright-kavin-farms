const { test, expect } = require('@playwright/test');

const homeUrl = 'https://kavin-farms.vercel.app/';
const picsUrl = new URL('pics', homeUrl).href;
const pageLoadTimeout = 20_000;

test.describe.serial('Kavin Farms navigation', () => {
  test('homepage loads successfully', async ({ page }) => {
    const response = await page.goto(homeUrl, { waitUntil: 'load', timeout: pageLoadTimeout });

    expect(response?.ok(), `Homepage HTTP status: ${response?.status() ?? 'no response'}`).toBe(true);
    await expect(page).toHaveURL(homeUrl);
  });

  test('pictures page loads successfully', async ({ page }) => {
    const response = await page.goto(picsUrl, { waitUntil: 'load', timeout: pageLoadTimeout });

    expect(response?.ok(), `Pictures HTTP status: ${response?.status() ?? 'no response'}`).toBe(true);
    await expect(page).toHaveURL(picsUrl);
  });
});
