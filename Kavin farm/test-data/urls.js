// CMMT 1 - Keep the deployment address and the two valid routes together.
module.exports = {
  origin: 'https://kavin-farms.vercel.app',
  home: '/',
  gallery: '/pics',

  // CMMT 2 - These variants exercise trailing slashes, case, repeated separators and spaces.
  variants: ['/pics/', '/PICS', '//pics', '/pics%20'],

  // CMMT 3 - Append each suffix to the gallery URL without changing the expected photo.
  suffixes: ['?source=test', '?id=123', '?id=', '?name=test&sort=asc', '?page=-1', '?lang=xyz', '#gallery'],

  // CMMT 4 - Each missing route must return a real HTTP 404.
  missing: ['/invalid-page', '/pic', '/picss', '/pisc', '/pics/123', '/pics.html', '/pics.jpg'],
};
