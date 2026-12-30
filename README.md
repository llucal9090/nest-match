# Nest Match v3
Independent Temple housing decision tool. Open index.html in a browser, or use the standalone Nest Match v3.html file. No build step or backend required.

## Source files
- index.html: page shell
- styles.css: responsive styling
- data.js: room-level rates, hall amenities, meal plans, source URLs and sample image mappings
- app.js: matching, budget calculations, questionnaire, comparison, custom listings, private visit notes and saved shortlist
- assets/: compressed supplied floor plans and sourced hall photographs (photographs appear on the home page, not in room details)
- build.js: generates a self-contained HTML file. Run `node build.js`.
- test.js: automated logic and generated HTML checks (Node.js, no dependencies). Run `node test.js`.

The rate data is 2026–2027; 2027–2028 housing selection information is provided separately. Match scores are weighted estimates, not official placements. Room vacancies are not checked. Morgan's returning-student availability is conditional. Unknown amenities are not accepted as mandatory matches. First-year/transfer on-campus plans are adjusted to at least 12 meals weekly. Refundable deposits are shown separately from expenses.

Off-campus listings, favorites and private notes use browser localStorage; data is not transmitted. Preference saving is opt-in. Hypothetical rental scenarios appear only in the budget planner. Map embeds and external walking directions require a network connection. Walk times are never fabricated. There is no multi-user backend, real-time rental feed, or shared student-review database. Public redistribution rights for Temple or third-party photographs have not been established; confirm rights before public launch.

For updates, edit data.js and assets. Published rates, eligibility, selection deadlines and meal plan details should be verified each year against the linked official sources.

## UI refresh
The 2026–27 housing data, room floor plans, matching logic, cost estimates and local-storage schema are retained from v2. The responsive UI now uses a flatter design system, a focused browse search, collapsed advanced controls, and a persistent comparison tray. The previous HTML is kept separately.

Homepage residence hall cards use exterior photographs. The Temple Towers West preview is credited to Chris Patriarca / SKYDB and retains its watermark; replace with your own or a licensed photograph before a public launch. Credits for all residence hall photographs appear in the Sources page.
