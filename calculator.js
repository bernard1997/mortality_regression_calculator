(() => {
  "use strict";

  const form = document.getElementById("risk-form");
  const resultSection = document.getElementById("result");
  const breakdownBody = document.getElementById("breakdown-body");

  const binaryRules = [
    { name: "sex", label: "Sex", yesValue: "male", yesCategory: "Male", noCategory: "Female", points: 1 },
    { name: "adl", label: "ADL dependence", yesValue: "yes", yesCategory: "Yes", noCategory: "No", points: 3 },
    { name: "crrt", label: "CRRT during admission", yesValue: "yes", yesCategory: "Yes", noCategory: "No", points: 1 },
    { name: "cva", label: "Cerebrovascular accident", yesValue: "yes", yesCategory: "Yes", noCategory: "No", points: 3 },
    { name: "pvd", label: "Peripheral vascular disease", yesValue: "yes", yesCategory: "Yes", noCategory: "No", points: 3 },
    { name: "mi", label: "Myocardial infarction", yesValue: "yes", yesCategory: "Yes", noCategory: "No", points: 1 },
    { name: "chf", label: "Chronic heart failure", yesValue: "yes", yesCategory: "Yes", noCategory: "No", points: 1 },
    { name: "dementia", label: "Dementia", yesValue: "yes", yesCategory: "Yes", noCategory: "No", points: 2 },
    { name: "liver", label: "Liver disease", yesValue: "yes", yesCategory: "Yes", noCategory: "No", points: 3 }
  ];

  function selectedValue(name) {
    return form.querySelector(`input[name="${name}"]:checked`)?.value ?? null;
  }

  function setError(field, message) {
    const element = document.getElementById(`${field}-error`);
    if (element) element.textContent = message;
  }

  function clearErrors() {
    form.querySelectorAll(".error").forEach((el) => { el.textContent = ""; });
  }

  function readNumber(id, min, max, label) {
    const input = document.getElementById(id);
    const raw = input.value.trim();
    if (raw === "") {
      setError(id, `${label} is required.`);
      return null;
    }

    const value = Number(raw);
    if (!Number.isFinite(value) || value < min || value > max) {
      setError(id, `Enter a value from ${min} to ${max}.`);
      return null;
    }
    return value;
  }

  function validate() {
    clearErrors();
    let valid = true;

    const numbers = {
      age: readNumber("age", 65, 120, "Age"),
      albumin: readNumber("albumin", 1, 80, "Albumin"),
      egfr: readNumber("egfr", 0, 200, "eGFR"),
      phosphate: readNumber("phosphate", 0, 10, "Phosphate")
    };

    if (Object.values(numbers).some((value) => value === null)) valid = false;

    binaryRules.forEach(({ name, label }) => {
      if (selectedValue(name) === null) {
        setError(name, `Select an option for ${label}.`);
        valid = false;
      }
    });

    return valid ? numbers : null;
  }

  function scoreAge(age) {
    if (age <= 74) return { category: age <= 70 ? "65–70" : "71–74", points: 0 };
    if (age <= 79) return { category: "75–79", points: 2 };
    if (age <= 84) return { category: "80–84", points: 3 };
    return { category: "≥85", points: 3 };
  }

  function scoreAlbumin(value) {
    if (value >= 35) return { category: "≥35 g/L", points: 0 };
    if (value >= 30) return { category: "30–34 g/L", points: 2 };
    if (value >= 25) return { category: "25–29 g/L", points: 3 };
    return { category: "≤24 g/L", points: 6 };
  }

  function scoreEgfr(value) {
    if (value <= 9) return { category: "≤9 mL/min/1.73 m²", points: 0 };
    if (value < 15) return { category: "10–14 mL/min/1.73 m²", points: 1 };
    return { category: "≥15 mL/min/1.73 m²", points: 3 };
  }

  function scorePhosphate(value) {
    return value < 1.6
      ? { category: "<1.6 mmol/L", points: 0 }
      : { category: "≥1.6 mmol/L", points: 3 };
  }

  function classifyRisk(total) {
    if (total <= 3) return { range: "<5%", category: "Low" };
    if (total <= 6) return { range: "5–15%", category: "Intermediate" };
    if (total <= 9) return { range: "15–30%", category: "High" };
    return { range: ">30%", category: "Very high" };
  }

  function addRow(label, category, points) {
    const row = document.createElement("tr");
    [label, category, String(points)].forEach((text) => {
      const cell = document.createElement("td");
      cell.textContent = text;
      row.appendChild(cell);
    });
    breakdownBody.appendChild(row);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const numbers = validate();

    if (!numbers) {
      resultSection.hidden = true;
      form.querySelector(".error:not(:empty)")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const breakdown = [];

    const age = scoreAge(numbers.age);
    breakdown.push({ label: "Age", ...age });

    binaryRules.forEach((rule) => {
      const value = selectedValue(rule.name);
      const positive = value === rule.yesValue;
      breakdown.push({
        label: rule.label,
        category: positive ? rule.yesCategory : rule.noCategory,
        points: positive ? rule.points : 0
      });
    });

    breakdown.push({ label: "Serum albumin", ...scoreAlbumin(numbers.albumin) });
    breakdown.push({ label: "eGFR", ...scoreEgfr(numbers.egfr) });
    breakdown.push({ label: "Serum phosphate", ...scorePhosphate(numbers.phosphate) });

    const total = breakdown.reduce((sum, item) => sum + item.points, 0);
    const risk = classifyRisk(total);

    document.getElementById("total-score").textContent = `${total} points`;
    document.getElementById("risk-range").textContent = risk.range;
    document.getElementById("risk-category").textContent = risk.category;

    breakdownBody.replaceChildren();
    breakdown.forEach((item) => addRow(item.label, item.category, item.points));

    resultSection.hidden = false;
    resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  form.addEventListener("reset", () => {
    clearErrors();
    resultSection.hidden = true;
    breakdownBody.replaceChildren();
  });
})();
