// CMMT 1 - Read the invalid routes from one shared list.
const { test } = require('../fixtures/testFixtures');
const { origin, missing } = require('../test-data/urls');
const { checkMissing } = require('../utils/networkUtils');

// CMMT 2 - Keep each missing path independent so one failure cannot hide the others.
for (const [index, path] of missing.entries()) {
  test('KF-NEG-00' + (index + 1) + ' Missing page ' + path,
    { tag: ['@negative', '@regression', '@P2'] }, async ({ page }) => {
      await checkMissing(page, await page.goto(origin + path));
    });
}
