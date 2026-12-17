// CMMT 1 - Share the same expected contact details across both pages.
const { expect } = require('@playwright/test');
const content = require('../test-data/expectedContent');

class FooterComponent {
  constructor(page) {
    this.root = page.locator('footer');
  }

  async assertContent() {
    // CMMT 2 - Scrolling checks that a visitor can reach the footer.
    await this.root.scrollIntoViewIfNeeded();
    await expect(this.root).toBeInViewport();

    // CMMT 3 - Search only within the footer to avoid matching text elsewhere.
    for (const text of content.footer) {
      await expect(this.root.getByText(text).first()).toBeVisible();
    }
  }
}

module.exports = FooterComponent;
