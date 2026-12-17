// CMMT 1 - The logo and brand share a link inside the navigation region.
class HeaderComponent {
  constructor(page) {
    this.brand = page.getByRole('navigation').getByRole('link', { name: /Kavin Farms/ });
  }

  // CMMT 2 - Click the actual link so a broken destination is visible to the test.
  async clickLogo() {
    await this.brand.click();
  }
}

module.exports = HeaderComponent;
