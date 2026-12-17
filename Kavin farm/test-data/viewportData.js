// CMMT 1 - These viewport sizes simulate layout dimensions without emulating device hardware.
module.exports = [
  ['chromium', 390, 844],
  ['chromium', 768, 1024],
  ['chromium', 1440, 900],
  // CMMT 2 - Compare the same desktop width across all three browser engines.
  ['firefox', 1440, 900],
  ['webkit', 1440, 900],
];
