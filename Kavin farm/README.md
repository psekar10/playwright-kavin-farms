# Kavin Farms browser tests

Run these PowerShell commands from the play project root. The local configuration selects the browsers and limits discovery to the eight files in tests.

```powershell
npx.cmd playwright test -c "Kavin farm/playwright.config.js"
npx.cmd playwright test -c "Kavin farm/playwright.config.js" --grep "@smoke"
npx.cmd playwright test -c "Kavin farm/playwright.config.js" --grep "KF-NAV-001" --headed
npx.cmd playwright test -c "Kavin farm/playwright.config.js" --ui
npx.cmd playwright show-report "Kavin farm/reports/html-report"
```

From inside the Kavin farm directory, use `npx.cmd playwright test`. To install missing browser binaries use `npx.cmd playwright install chromium firefox webkit`.

## Reading a test

Start with tests/03-navigation.spec.js. Follow the numbered CMMT comments. The fixtures in fixtures/testFixtures.js create HomePage and GalleryPage on one isolated tab. Both inherit from BasePage and share the header and footer components. Edit selectors in pages or components, expected values in test-data, and photo or network checks in utils.

## Results

Each run replaces the local HTML report. Open a failure in the report to review any available screenshot, video and trace. To rerun failed tests, append `--last-failed` to the full suite command. The original single-file suite is retained in archive with a .bak extension.
