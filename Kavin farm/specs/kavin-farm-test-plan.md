# Kavin Farms regression coverage

The original 32 tests are grouped by purpose. Use the KF identifier or tag with Playwright's --grep option to select a group.

| Spec | IDs | Tag | Expected behavior |
| --- | --- | --- | --- |
| 01-homepage | KF-HP-001 | @homepage | HTTP 200, correct title, heading, branding, gallery link and footer |
| 02-gallery | KF-GAL-001–002 | @gallery | Direct entry, header, footer, reload and enlarged photograph |
| 03-navigation | KF-NAV-001 | @navigation | Gallery link, Back, Forward, logo and repeat visit |
| 04-url-validation | KF-URL-001–012 | @url | Route normalization, query strings, fragments and HTTPS destination |
| 05-negative-testing | KF-NEG-001–007 | @negative | Missing routes return HTTP 404 with a visible message |
| 06-reliability | KF-REL-001–002 | @reliability | Recovery after 404 and independent tabs |
| 07-performance | KF-PERF-001–002 | @performance | Images load with nonempty alt text and essential resources succeed |
| 08-responsive | KF-UI-001–005 | @responsive | Navigation and horizontal overflow at three Chromium sizes and desktop Firefox and WebKit |

The smoke group covers homepage, gallery entry and navigation. All tests carry @regression. The layout checks use viewport dimensions. Resource checks do not measure concurrent load or Core Web Vitals.
