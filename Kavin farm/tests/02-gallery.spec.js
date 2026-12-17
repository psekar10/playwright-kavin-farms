const { test, expect } = require('../fixtures/testFixtures');
const { title } = require('../test-data/expectedContent');

test.describe('Gallery', { tag: ['@regression', '@P1', '@gallery'] }, () => {
  test('KF-GAL-001 Gallery opens directly with its header and footer', { tag: '@smoke' }, async ({ page, galleryPage }) => {
    // CMMT 1 - Open the gallery directly and check the response, address and heading.
    const response = await galleryPage.open();
    expect(response?.status()).toBe(200);
    await galleryPage.assertContent();
    await expect(page).toHaveTitle(title);

    // CMMT 2 - Verify the farm name links back to the homepage.
    await expect(galleryPage.header.brand).toBeVisible();
    await expect(galleryPage.header.brand).toHaveAttribute('href', '/');

    // CMMT 3 - Scroll down and check the contact details in the gallery footer.
    await galleryPage.footer.assertContent();
  });

  test('KF-GAL-002 Reload the gallery and enlarge the first photograph', async ({ page, galleryPage }) => {
    // CMMT 4 - Start with a fresh visit to the gallery.
    const response = await galleryPage.open();
    expect(response?.status()).toBe(200);
    await galleryPage.assertContent();

    // CMMT 5 - Refresh the page and confirm the gallery still loads.
    const refreshed = await page.reload();
    expect(refreshed?.status()).toBe(200);
    await galleryPage.assertContent();

    // CMMT 6 - Click the thumbnail and check that a second copy opens in the viewer.
    const photo = galleryPage.photo(1);
    await photo.click();
    await expect(photo).toHaveCount(2);
    await expect(photo.last()).toBeVisible();
  });
});
