// CMMT 1 - Collect browser errors while checking the images on each page.
const { test, expect } = require('../fixtures/testFixtures');
const { monitor } = require('../utils/networkUtils');
const { checkImages } = require('../utils/imageUtils');

for (const [index, name] of ['Homepage', 'Gallery'].entries()) {
  test('KF-PERF-00' + (index + 1) + ' ' + name + ' resources and photos',
    { tag: ['@performance', '@regression', '@P1'] }, async ({ page, homePage, galleryPage }) => {
      // CMMT 2 - Start monitoring before navigation and evaluate errors after lazy images load.
      const errors = monitor(page);
      const target = index === 0 ? homePage : galleryPage;
      await target.openAndVerify();
      await checkImages(target.photos);
      expect(errors).toEqual([]);
    });
}
