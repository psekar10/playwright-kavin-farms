// CMMT 1 - Inherit the shared header, footer and navigation behavior.
const BasePage = require('./BasePage');
const content = require('../test-data/expectedContent');
const routes = require('../test-data/urls');

class HomePage extends BasePage {
  constructor(page) {
    super(page, routes.home, content.homeHeading);
    // CMMT 2 - Match the exact accessible name visitors see.
    this.galleryLink = page.getByRole('link', { name: content.galleryLink, exact: true });
  }

  // CMMT 3 - Let Playwright wait for the link to become actionable.
  async clickGallery() {
    await this.galleryLink.click();
  }
}

module.exports = HomePage;
