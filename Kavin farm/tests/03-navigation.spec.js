const { test, expect } = require('../fixtures/testFixtures');

test.describe('Navigation', { tag: ['@regression', '@P1', '@navigation'] }, () => {
  test('KF-NAV-001 Visit the gallery, use browser history and return via the logo', { tag: '@smoke' }, async ({ page, homePage, galleryPage }) => {
    // CMMT 1 - Check that the homepage loads successfully.
    const response = await homePage.open();
    expect(response?.status()).toBe(200);
    await homePage.assertContent();

    // CMMT 2 - Check the link destination before following it to the gallery.
    await expect(homePage.galleryLink).toHaveAttribute('href', '/pics');
    await homePage.clickGallery();
    await galleryPage.assertContent();

    // CMMT 3 - Use Back to return home and Forward to revisit the gallery.
    await page.goBack();
    await homePage.assertContent();
    await page.goForward();
    await galleryPage.assertContent();

    // CMMT 4 - Return home by clicking the farm logo.
    await galleryPage.header.clickLogo();
    await homePage.assertContent();

    // CMMT 5 - Follow the gallery link again to verify repeat navigation.
    await expect(homePage.galleryLink).toHaveAttribute('href', '/pics');
    await homePage.clickGallery();
    await galleryPage.assertContent();
  });
});
