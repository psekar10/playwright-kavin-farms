// CMMT 1 - Supply the gallery-specific route and heading to the shared page class.
const BasePage = require('./BasePage');
const { galleryHeading } = require('../test-data/expectedContent');
const { gallery } = require('../test-data/urls');

class GalleryPage extends BasePage {
  constructor(page) {
    super(page, gallery, galleryHeading);
  }

  // CMMT 2 - Exact matching keeps photo 1 distinct from photos 10 through 19.
  photo(number) {
    return this.page.getByRole('img', { name: 'Gallery image ' + number, exact: true });
  }
}

module.exports = GalleryPage;
