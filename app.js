'use strict';

// --- Pure calculation helpers (also unit-tested in test.js) ---

function dogAgeInHumanYears(years, yearlyRateAfterTwo) {
  if (years <= 0) return 0;
  if (years <= 1) return Math.round(years * 15);
  if (years <= 2) return Math.round(15 + (years - 1) * 9);
  return Math.round(24 + (years - 2) * yearlyRateAfterTwo);
}

// Share of adult weight typically reached at a given age in weeks.
const PUPPY_GROWTH = [
  [8, 0.20], [12, 0.30], [16, 0.40], [20, 0.50], [24, 0.60],
  [28, 0.70], [32, 0.80], [36, 0.90], [40, 0.95], [52, 1.00],
];

function puppyAdultWeight(currentKg, ageWeeks) {
  const weeks = Math.min(52, Math.max(6, ageWeeks));
  let share = PUPPY_GROWTH[PUPPY_GROWTH.length - 1][1];
  for (let i = 0; i < PUPPY_GROWTH.length - 1; i++) {
    const [w1, s1] = PUPPY_GROWTH[i];
    const [w2, s2] = PUPPY_GROWTH[i + 1];
    if (weeks >= w1 && weeks <= w2) {
      share = s1 + ((weeks - w1) / (w2 - w1)) * (s2 - s1);
      break;
    }
  }
  if (weeks < PUPPY_GROWTH[0][0]) share = PUPPY_GROWTH[0][1];
  return currentKg / share;
}

function dailyCalories(weightKg, factor) {
  const rer = 70 * Math.pow(weightKg, 0.75);
  return Math.round(rer * factor);
}

if (typeof module !== 'undefined') {
  module.exports = { dogAgeInHumanYears, puppyAdultWeight, dailyCalories };
}

// --- Browser UI ---

if (typeof document !== 'undefined') {
  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.panel').forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab).classList.add('active');
    });
  });

  const num = (id) => parseFloat(document.getElementById(id).value);

  document.getElementById('ageBtn').addEventListener('click', () => {
    const years = num('ageYears');
    const rate = num('ageSize');
    const human = dogAgeInHumanYears(years, rate);
    document.getElementById('ageResult').textContent =
      years > 0 ? `Your dog is about ${human} in human years.` : 'Enter an age above 0.';
  });

  document.getElementById('pupBtn').addEventListener('click', () => {
    const adult = puppyAdultWeight(num('pupWeight'), num('pupWeeks'));
    document.getElementById('pupResult').textContent =
      `Estimated adult weight: about ${adult.toFixed(1)} kg.`;
  });

  document.getElementById('foodBtn').addEventListener('click', () => {
    const kcal = dailyCalories(num('foodWeight'), num('foodFactor'));
    const cups = kcal / num('foodKcal');
    document.getElementById('foodResult').textContent =
      `About ${kcal} kcal per day — roughly ${cups.toFixed(1)} cups of this food.`;
  });
}
