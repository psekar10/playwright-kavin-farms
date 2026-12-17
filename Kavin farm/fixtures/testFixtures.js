// CMMT 1 - Extend Playwright so each test can request only the page objects it needs.
const { test: base, expect } = require('@playwright/test');
const HomePage = require('../pages/HomePage');
const GalleryPage = require('../pages/GalleryPage');

// CMMT 2 - Both fixtures use the same isolated tab within a test.
const test = base.extend({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  galleryPage: async ({ page }, use) => {
    await use(new GalleryPage(page));
  },
});

// CMMT 3 - Specs import the extended test and Playwright assertions together.
module.exports = { test, expect };
