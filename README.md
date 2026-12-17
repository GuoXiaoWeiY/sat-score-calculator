# SAT Score Calculator

A free, no-signup Digital SAT score calculator. Enter the number of correct answers for each module and get an estimated **400–1600** score, section breakdowns, and the percentile your score falls into.

**Live site: [satcalcpro.com](https://satcalcpro.com/)**

---

## What it does

- **Score estimation** — converts raw correct-answer counts from the Reading & Writing and Math modules into a scaled 400–1600 score, using the College Board's practice-test conversion tables as a reference.
- **Section breakdown** — shows the Reading & Writing and Math section scores (200–800 each) alongside the total.
- **Percentile lookup** — tells you roughly what percentage of test takers scored below you.
- **Score prediction** — project a future SAT score from a PSAT result or practice test and the time you have left to study.
- **Measured accuracy report** — a point-by-point comparison of our conversion function against two published Digital SAT tables, with every data point shown.
- **Score range calculator** — shows a band around the estimate, derived from measured table-to-table differences, instead of a false-precision single number.
- **Target score calculator** — works backward from a goal to rough correct-answer requirements under a stated equal-difficulty assumption.
- **PSAT percentiles by grade** — PSAT scores are interpreted within your grade (320–1520 scale), with National Merit Selection Index cutoffs explained.
- **No account required** — calculations run in your browser, and calculator answers are not uploaded. The optional practice-test tracker saves attempts in this browser on this device. Basic traffic and calculator-interaction analytics do not receive your answers or calculated scores.

## Pages

| Page | What's on it |
|---|---|
| [Home / calculator](https://satcalcpro.com/) | The calculator itself, plus how scoring works |
| [SAT practice test tracker](https://satcalcpro.com/sat-practice-test-scores/?utm_source=github&utm_medium=referral&utm_campaign=readme) | Find Bluebook results and track section scores over time in your browser |
| [SAT Score Calculator 2026](https://satcalcpro.com/sat-score-calculator-2026/) | 2026-specific scoring notes and estimator |
| [College Board score tables](https://satcalcpro.com/college-board/) | How the official conversion tables are built |
| [What is a good SAT score?](https://satcalcpro.com/good-sat-score/) | Benchmarks by college selectivity |
| [SAT percentiles](https://satcalcpro.com/sat-percentiles/) | Full 400–1600 percentile chart |
| [Average SAT score](https://satcalcpro.com/average-sat-score/) | National averages and recent trends |
| [Accuracy report](https://satcalcpro.com/accuracy-report/) | Measured MAE, source tables, and every comparison point |
| [SAT score range calculator](https://satcalcpro.com/sat-score-range-calculator/) | Estimate plus a measured table-to-table band |
| [SAT target score calculator](https://satcalcpro.com/sat-target-score-calculator/) | Work backward from a goal to rough raw scores |
| [SAT score predictor](https://satcalcpro.com/sat-score-predictor/) | Predict a future SAT score from your PSAT or practice test |
| [PSAT percentiles](https://satcalcpro.com/psat-percentiles/) | PSAT percentiles by grade (10th/11th) and National Merit cutoffs |

## Why we built it

Most "SAT score calculators" online either ask you to sign up, hide the result behind a paywall, or return a number with no explanation. This one is a single static page: no login, no upload, and it shows the arithmetic so you can sanity-check the estimate.

## Technical notes

- Plain static HTML/CSS/JS — no framework, no build step, no server-side code.
- Hosted on GitHub Pages behind a custom domain, served over HTTPS.
- Score conversion tables are approximations derived from publicly released College Board practice-test scales. Official scores are produced only by the College Board; this tool is an independent estimator and is not affiliated with or endorsed by the College Board.

## Disclaimer

This is an independent study aid. It is not affiliated with, endorsed by, or sponsored by the College Board. "SAT" is a trademark of the College Board.
