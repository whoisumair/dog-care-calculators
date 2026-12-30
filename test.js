const assert = require('node:assert');
const { dogAgeInHumanYears, puppyAdultWeight, dailyCalories } = require('./app.js');

assert.strictEqual(dogAgeInHumanYears(1, 5), 15);
assert.strictEqual(dogAgeInHumanYears(2, 5), 24);
assert.strictEqual(dogAgeInHumanYears(5, 5), 39);
assert.strictEqual(dogAgeInHumanYears(5, 7), 45); // giant breeds age faster

assert.ok(Math.abs(puppyAdultWeight(4, 16) - 10) < 0.01); // 40% of adult weight
assert.ok(Math.abs(puppyAdultWeight(9, 36) - 10) < 0.01); // 90% of adult weight

assert.strictEqual(dailyCalories(10, 1.6), Math.round(70 * Math.pow(10, 0.75) * 1.6));

console.log('All calculator tests passed.');
