# Verification test cases

Use these cases to verify the deployed calculator.

## Case 1: Lowest-risk inputs
Age 65; Female; all conditions No; albumin 35; eGFR 9; phosphate 1.59.
Expected total: 0 points.
Expected category: Low (<5%).

## Case 2: Boundary checks
Age 75; Male; ADL Yes; all other conditions No; albumin 30; eGFR 10; phosphate 1.60.
Expected total: 2 + 1 + 3 + 2 + 1 + 3 = 12 points.
Expected category: Very high (>30%).

## Case 3: Upper clinical combination
Age 85; Male; all conditions Yes; albumin 24; eGFR 15; phosphate 1.6.
Expected total: 28 points.
Expected category: Very high (>30%).

## Numeric boundary behaviour
- Albumin 35.0 → 0 points
- Albumin 34.9 → 2 points
- Albumin 30.0 → 2 points
- Albumin 29.9 → 3 points
- Albumin 25.0 → 3 points
- Albumin 24.9 → 6 points
- eGFR 9.0 → 0 points
- eGFR 9.1 → 1 point
- eGFR 15.0 → 3 points
- Phosphate 1.59 → 0 points
- Phosphate 1.60 → 3 points
