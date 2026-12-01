# NutriTrack — Product Backlog

## v0.2 — Smart food logging
- Harden parser: quantity-word support (un/una/dos/tres/media), accents and singular/plural normalization, common Mexican Spanish food aliases, and tolerant catalog matching.
- Ingredient-level recognition must be complete before saving: unknown ingredients block save, show the exact text, and cannot be silently excluded from totals.
- Regression test cases for breakfast example and common foods; keep parser tests as release gate.
- Enter food name and quantity; app estimates kcal, protein, carbs and fat.
- Units/portions: grams, ml, pieces, slices, scoops, servings where appropriate.
- Food search/autocomplete; show nutrient estimate before saving.
- Clearly label estimates and source; ask/allow clarification for brand/preparation that materially affects values.
- User corrections, custom foods/portions, favorites and recent foods.
- Edit/delete logged foods.


## v0.3 — Meals and recipes
- Saved meal templates/frequent meals.
- Recipe builder from ingredients and amounts; servings and nutrition per serving.
- Barcode and nutrition label entry.


## v0.4 — Personal tracking
- Weight and body measurements.
- Trend charts for weight, waist, macros.
- Daily closeout: score breakdown, one win and one action for tomorrow.
- Weekly/monthly reports from actual logs only.
- Local data export/backup.


## v0.5 — UX and reliability
- Responsive/accessibility refinements.
- Validation and safer edit/delete.
- Offline and persistence testing.
- Optional reminders; explain iOS PWA notification limitations.


## QA confirmed by user
- PWA installed and dashboard opens on iPhone.
- Manual meal logging saves; dashboard updates kcal/macros and score.
- Water button increments hydration by 250 ml; display/progress update and user reports the water test worked.

## Product principles
- Mobile-first, simple dark-green design.
- Personal nutrition logs remain on-device by default; never commit health logs to GitHub.
- Estimates labeled; no false precision.
- User can edit, delete, export.
- Prioritize usability.