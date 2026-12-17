// CMMT 1 - Use the same missing-page checks for refresh and recovery.
const { test } = require('../fixtures/testFixtures');
const { origin, missing } = require('../test-data/urls');
const { checkMissing } = require('../utils/networkUtils');
const HomePage = require('../pages/HomePage');
const GalleryPage = require('../pages/GalleryPage');

test('KF-REL-001 Recover from a missing page', { tag: ['@reliability', '@regression', '@P1'] },
  async ({ page, homePage, galleryPage }) => {
    // CMMT 2 - Reload the error page before returning through browser history.
    const visitMissing = () => page.goto(origin + missing[0]);
    await homePage.openAndVerify();
    await checkMissing(page, await visitMissing());
    await checkMissing(page, await page.reload());
    await page.goBack();
    await homePage.assertContent();

    // CMMT 3 - Confirm both valid destinations still work after a 404.
    for (const destination of [galleryPage, homePage]) {
      await checkMissing(page, await visitMissing());
      await destination.openAndVerify();
    }
  });

test('KF-REL-002 Independent gallery tabs', { tag: ['@reliability', '@regression', '@P2'] },
  async ({ context, galleryPage }) => {
    // CMMT 4 - The second tab shares the session but has its own page objects.
    const tab = await context.newPage();
    const other = new GalleryPage(tab);
    await Promise.all([galleryPage.openAndVerify(), other.openAndVerify()]);
    await other.header.clickLogo();
    await new HomePage(tab).assertContent();
    await galleryPage.assertContent();
  });
