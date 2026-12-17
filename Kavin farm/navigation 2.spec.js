const { test, expect } = require('@playwright/test');

const homeUrl = 'https://kavin-farms.vercel.app/';
const picsUrl = new URL('pics', homeUrl).href;
const pageLoadTimeout = 20_000;
const picturesLinkSelector = 'a[href="/pics"], a[href="pics"], a[href="./pics"], a[href="' + picsUrl + '"]';

test.describe('Kavin Farms navigation with locators', () => {
  test('homepage displays the pictures link', async ({ page }) => {
    const response = await page.goto(homeUrl, { waitUntil: 'load', timeout: pageLoadTimeout });

    expect(response?.ok(), `Homepage HTTP status: ${response?.status() ?? 'no response'}`).toBe(true);
    await expect(page).toHaveURL(homeUrl);
    await expect(page.locator(picturesLinkSelector).filter({ visible: true }).first()).toBeVisible();
  });

  test('pictures page opens from the homepage', async ({ page }) => {
    await page.goto(homeUrl, { waitUntil: 'load', timeout: pageLoadTimeout });

    const picturesLink = page.locator(picturesLinkSelector).filter({ visible: true }).first();
    await picturesLink.click();
    await expect(page).toHaveURL(picsUrl);
  });
});
