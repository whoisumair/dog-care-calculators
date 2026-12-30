![Dog Care Calculators](thumbnail.svg)

# Dog Care Calculators

Three free, no-sign-up tools for dog owners, in one fast page:

1. **Dog Age** — dog years to human years, adjusted for size (larger dogs age faster)
2. **Puppy Weight** — estimated adult weight from current weight and age in weeks
3. **Food Calories** — daily kcal from the standard RER formula (`70 × kg^0.75`) with life-stage factors, converted to cups

- **Live:** https://whoisumair.github.io/dog-care-calculators/
- Live versions of these tools also run on [WagMentor](https://wagmentor.com/), the dog-training site I build and run.

## Tech

HTML, CSS and vanilla JavaScript. Calculation logic lives in pure functions in `app.js` and is covered by unit tests. Deployed on GitHub Pages from the `main` branch.

## Run and test

```bash
npx serve .   # open the page
node test.js  # run the calculator unit tests
```

## Note

Estimates for healthy dogs only — not a substitute for veterinary advice.
