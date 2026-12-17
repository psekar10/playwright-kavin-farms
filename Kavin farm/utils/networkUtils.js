// CMMT 1 - Attach listeners before opening the page to capture initial load errors.
const { origin } = require('../test-data/urls');
const { expect } = require('@playwright/test');

function monitor(page) {
  const errors = [];
  const local = url => url.startsWith(origin + '/');
  const essential = request => local(request.url()) &&
    ['document', 'stylesheet', 'script', 'image'].includes(request.resourceType());

  // CMMT 2 - Separate JavaScript exceptions from application console errors.
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error' && local(message.location().url)) errors.push(message.text());
  });

  // CMMT 3 - HTTP errors and connections that fail without a response use different events.
  page.on('response', response => {
    if (essential(response.request()) && response.status() >= 400)
      errors.push(response.status() + ' ' + response.url());
  });
  page.on('requestfailed', request => {
    if (essential(request)) errors.push(request.url() + ' ' + request.failure().errorText);
  });
  return errors;
}

// CMMT 4 - A missing page must provide both a 404 status and a visible explanation.
async function checkMissing(page, response) {
  expect(response.status(), response.url()).toBe(404);
  await expect(page.getByText(/404|not found|could not be found/i).first()).toBeVisible();
}

module.exports = { monitor, checkMissing };
