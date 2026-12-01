# NutriTrack — Product Backlog

## v0.2 — Automatic nutrient calculation from food and quantity

### Requirement
Users should be able to enter a food item and its amount/portion without manually knowing its calories or macronutrients. NutriTrack should calculate the estimated nutrition values automatically.

### Input examples
- 2 slices of sandwich bread
- 150 g chicken breast
- 3 eggs
- 200 g cooked rice
- 1 scoop of protein powder

### Automatic outputs
- Calories (kcal)
- Protein (g)
- Carbohydrates (g)
- Fat (g)

### UX / behavior
- Food name search or quick text entry.
- Quantity field and unit/portion selector (g, ml, piece, slice, scoop, etc. where appropriate).
- Show estimated nutrients for the selected amount before saving.
- Allow correction/override if the estimate is inaccurate; support saving user-defined foods and portion sizes.
- Clearly label estimates and their source; do not silently assume brand or food preparation when it materially changes nutrition.
- Add food to the selected meal and update daily totals, macro progress, calories, score and weekly view.

### Future options to evaluate
- Food database lookup integration.
- User food catalog / favorites and recent foods.
- Recipe builder and ingredient-based nutrition calculation.
- Barcode or nutrition-label capture; photo recognition is a later feature, not required for v0.2.

## Current MVP verified manually
- PWA install on iPhone.
- Dashboard opens and renders.
- Food entry can be saved with manually entered macros.
- Dashboard reflects logged meal and score.
