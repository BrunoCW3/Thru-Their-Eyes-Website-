# Through Their Eyes

An interactive, empathy-focused website: *See Beyond What You Know. Experience. Understand. Support.*
Explore four conditions (Schizophrenia, OCD, PTSD, Bipolar Disorder) through short branching simulations.

## Run it
1. Unzip the folder.
2. Double-click `index.html` (any modern browser). No install, server or internet needed.

## Files
- `index.html` — landing page (hero, conditions, how it works, mission, resources) and simulation overlay
- `style.css` — dark purple/gold theme, responsive layout, per-condition scene animations
- `script.js` — all scenario content and logic

## How the simulations work
Each condition has 2 steps: Step 1 (scene + question, options A/B/C) leads to one of three branches (1A/1B/1C), each with its own animated scene, a second question with 3 options, and a closing reflection with clinical background. The journey chips track which conditions you completed.

## Editing content
Scenarios live in the `S` array at the top of `script.js` (`m` = scene movement text, `q` = question, `o` = options, `b` = branches, `out` = outcome, `basis` = clinical note).

## Sources
NIMH, International OCD Foundation (IOCDF), Mayo Clinic.

## Disclaimer
Simulations are illustrative, meant to promote empathy and understanding. They do not replace clinical evaluation or a medical diagnosis.
