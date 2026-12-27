# Quantum Sikka

A coin that is not heads and not tails, until you look.

**Play it: https://shineyrbl-byte.github.io/quantum-sikka/**

![Quantum Sikka](screenshot.png)

## How to play

Ten puzzles with one, two or three coins. Spin, flip, twist and link them until the green bars reach the pink marks. Then look at them a hundred times.

## How it works

A small, real quantum simulator: the moves are the X, H, Z and CNOT gates. A search finds the shortest answer for every puzzle, and the tests check that the chances always add up to one.

Plain HTML, CSS and JavaScript. No build step and no accounts. The rules are in `logic.js` and the screen is in `app.js`.

## Run it

```
npm run dev
npm test
```

Then open http://localhost:4190.
