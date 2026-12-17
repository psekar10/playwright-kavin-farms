// CMMT 1 - The dedicated configuration selects one browser project per matching test.
const { test, expect } = require('../fixtures/testFixtures');
const sizes = require('../test-data/viewportData');

for (const [index, [engine, width, height]] of sizes.entries()) {
  test.describe(engine + ' ' + width + 'x' + height, () => {
    // CMMT 2 - Set dimensions before Playwright creates the tab.
    test.use({ viewport: { width, height } });
    const tags = ['@regression', '@responsive', '@crossbrowser', '@P2', '@' + engine];
    test('KF-UI-00' + (index + 1) + ' Navigation and overflow', { tag: tags },
      async ({ page, browserName, homePage, galleryPage }) => {
        expect(browserName, 'Use the Kavin farm configuration').toBe(engine);
        await homePage.openAndVerify();

        // CMMT 3 - Check both pages even if the homepage overflows by using a soft assertion.
        for (const target of [homePage, galleryPage]) {
          if (target === galleryPage) {
            await homePage.clickGallery();
            await galleryPage.assertContent();
          }
          await expect(target.header.brand).toBeVisible();
          await expect(target.footer.root).toBeVisible();
          const overflow = await page.evaluate(() =>
            document.documentElement.scrollWidth - document.documentElement.clientWidth);
          expect.soft(overflow, target.url).toBeLessThanOrEqual(1);
        }
      });
  });
}
