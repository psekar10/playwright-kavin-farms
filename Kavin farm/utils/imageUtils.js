// CMMT 1 - Require at least one photograph before inspecting the collection.
const { expect } = require('@playwright/test');

async function checkImages(photos) {
  await expect(photos.first()).toBeVisible();
  for (const photo of await photos.all()) {
    // CMMT 2 - Native scrolling triggers lazy loading even while the carousel moves.
    await photo.evaluate(img => img.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await expect(photo).toHaveAttribute('alt', /\S/);

    // CMMT 3 - Broken images can be complete, so also check the decoded width.
    await expect.poll(() => photo.evaluate(img => img.complete && img.naturalWidth > 0),
      { message: await photo.getAttribute('src'), timeout: 20_000 }).toBe(true);
  }
}

module.exports = { checkImages };
