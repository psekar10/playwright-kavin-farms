// CMMT 1 - Every route variation receives its own result and isolated browser tab.
const { test, expect } = require('../fixtures/testFixtures');
const { origin, variants, suffixes } = require('../test-data/urls');
const { checkMissing } = require('../utils/networkUtils');
const options = { tag: ['@url', '@regression', '@P2'] };

for (const [index, path] of variants.entries()) {
  test('KF-URL-00' + (index + 1) + ' Normalize ' + path, options, async ({ page, galleryPage }) => {
    // CMMT 2 - Concatenation preserves the double slash within the original host.
    const response = await page.goto(origin + path);
    if (path !== '/pics/' && response.status() === 404) return checkMissing(page, response);
    expect(response.status()).toBe(200);
    const keepSlash = path === '/pics/' && page.url() === galleryPage.url + '/';
    await galleryPage.assertContent(galleryPage.url + (keepSlash ? '/' : ''));
  });
}

// CMMT 3 - Check that query parameters and fragments preserve the gallery content.
for (const [index, suffix] of suffixes.entries()) {
  const id = String(index + 5).padStart(3, '0');
  test('KF-URL-' + id + ' Gallery with ' + suffix, options, async ({ page, galleryPage }) => {
    const url = galleryPage.url + suffix;
    expect((await page.goto(url)).status()).toBe(200);
    await galleryPage.assertContent(url);
    await expect(galleryPage.photo(1)).toBeVisible();
  });
}

// CMMT 4 - Verify the final HTTPS address after starting from HTTP.
test('KF-URL-012 HTTP upgrades to HTTPS', options, async ({ page, homePage }) => {
  await page.goto(homePage.url.replace('https:', 'http:'));
  await homePage.assertContent();
});
