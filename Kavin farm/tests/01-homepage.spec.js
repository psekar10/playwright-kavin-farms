const { test, expect } = require('../fixtures/testFixtures');
const { title } = require('../test-data/expectedContent');

test.describe('Homepage', { tag: ['@regression', '@P1', '@homepage'] }, () => {
  test('KF-HP-001 Homepage shows the branding, gallery link and footer', { tag: '@smoke' }, async ({ page, homePage }) => {
    // CMMT 1 - Open the homepage and check the server response, address and heading.
    const response = await homePage.open();
    expect(response?.status()).toBe(200);
    await homePage.assertContent();
    await expect(page).toHaveTitle(title);

    // CMMT 2 - Check that visitors can find the home and gallery links.
    await expect(homePage.header.brand).toBeVisible();
    await expect(homePage.header.brand).toHaveAttribute('href', '/');
    await expect(homePage.galleryLink).toBeVisible();

    // CMMT 3 - Scroll to the footer and verify the farm's contact details.
    await homePage.footer.assertContent();
  });
});
