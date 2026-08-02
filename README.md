# 6-Month Mortality Risk Calculator

A static, browser-based implementation of a simplified categorical point score for estimating 6-month mortality risk in older adults initiating haemodialysis.

## Files

- `index.html` — calculator interface
- `style.css` — responsive styling
- `calculator.js` — validation, point assignment, risk classification and result breakdown
- `.nojekyll` — tells GitHub Pages to serve the files without Jekyll processing

## How users interact with the calculator

Users enter:

- actual age;
- actual serum albumin, eGFR and phosphate values;
- explicit Yes/No selections for clinical conditions;
- sex as Female or Male.

The website automatically converts numeric entries into the published categorical bands, sums the applicable points and displays:

1. total score;
2. estimated 6-month mortality-risk range;
3. risk category;
4. predictor-by-predictor point breakdown.

All processing occurs locally in the user's browser. The website has no backend and does not store or transmit entered data.

## Point assignments implemented

| Predictor | Categories and points |
|---|---|
| Age | 65–70: 0; 71–74: 0; 75–79: 2; 80–84: 3; ≥85: 3 |
| Sex | Female: 0; Male: 1 |
| ADL dependence | No: 0; Yes: 3 |
| CRRT during admission | No: 0; Yes: 1 |
| Cerebrovascular accident | No: 0; Yes: 3 |
| Peripheral vascular disease | No: 0; Yes: 3 |
| Myocardial infarction | No: 0; Yes: 1 |
| Chronic heart failure | No: 0; Yes: 1 |
| Dementia | No: 0; Yes: 2 |
| Liver disease | No: 0; Yes: 3 |
| Serum albumin, g/L | ≥35: 0; 30–34: 2; 25–29: 3; ≤24: 6 |
| eGFR, mL/min/1.73 m² | ≤9: 0; 10–14: 1; ≥15: 3 |
| Serum phosphate, mmol/L | <1.6: 0; ≥1.6: 3 |

## Risk groups

| Total score | Estimated 6-month mortality risk | Risk category |
|---|---:|---|
| 0–3 | <5% | Low |
| 4–6 | 5–15% | Intermediate |
| 7–9 | 15–30% | High |
| ≥10 | >30% | Very high |

## Publish with GitHub Pages

1. Create a new public GitHub repository.
2. Upload all files from this folder to the repository root.
3. Commit the files to the `main` branch.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and the `/(root)` folder.
7. Save the settings.
8. GitHub will provide the published website address.

It will usually follow this format:

```text
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY-NAME/
```

## Before public release

Replace the placeholder footer in `index.html` with:

- full publication citation;
- study or model name;
- responsible institution;
- contact details;
- model version and date;
- any licensing or governance statement required by the institution.

Have the deployed calculator independently checked against hand-calculated test cases before publication.

## Disclaimer

This calculator is intended to support prognostic discussions and shared decision-making. It should not be used in isolation to mandate treatment decisions.
