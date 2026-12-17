// CMMT 1 - Both pages reuse these components and navigation checks.
const { expect } = require('@playwright/test');
const Header = require('../components/HeaderComponent');
const Footer = require('../components/FooterComponent');
const { origin } = require('../test-data/urls');

class BasePage {
  constructor(page, path, heading) {
    // CMMT 2 - All locators belong to the current browser tab.
    this.page = page;
    this.url = origin + path;
    this.heading = page.getByRole('heading', { level: 1, name: heading, exact: true });
    this.header = new Header(page);
    this.footer = new Footer(page);
    this.photos = page.locator('main img:not(nav img, footer img)');
  }

  // CMMT 3 - Return the response so tests can check HTTP status separately.
  async open() {
    return this.page.goto(this.url);
  }

  // CMMT 4 - Verify both routing and rendered content, including any expected query string.
  async assertContent(expectedURL = this.url) {
    await expect(this.page).toHaveURL(expectedURL, { timeout: 20_000 });
    await expect(this.heading).toBeVisible();
  }

  // CMMT 5 - Use this shortcut when a successful page load is a prerequisite.
  async openAndVerify() {
    const response = await this.open();
    expect(response.status(), this.url).toBe(200);
    await this.assertContent();
  }
}

module.exports = BasePage;
