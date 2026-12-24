# Through Their Eyes

Interactive educational website (English only). **Schizophrenia** and **Bipolar Disorder** (Inside My Mind) have the 5-question experience. **PTSD** opens its educational content directly (no questions yet). **OCD** opens a "Coming soon" popup.

## Run / upload
Unzip and open `index.html`, or upload all files to your host keeping them in the same folder. No build step or server needed.

## Files
- `index.html` — home page, condition cards, popup, simulation overlay
- `style.css` — colour palette (variables at the top: midnight navy, deep purple, rich violet, soft lavender, warm gold). No animations or moving elements.
- `content-schizophrenia.js`, `content-bipolar.js`, `content-ptsd.js` — ALL editable text of each condition (questions, answers, feedback, results, insights)
- `script.js` — logic (rarely needs edits)

## Flow
5 questions × 3 answers → feedback panel (right on desktop, below on mobile) → Continue. Feedback for Q1–Q4 is identical text, but each question has its own editable element. Question 5 shows custom feedback (A, B or C) on the Results screen, with the **Explore More Insights** button → tabs: Definition & Symptoms, Causes, Treatment, Myths. A progress indicator is centred at the bottom.
Scenes/videos are not included yet.

## Editing
Open the condition's content file: change `text`/`options`/`feedback` of any question separately. In question 5, `feedback.A/B/C` map to answers A/B/C. Insight tabs are in `insights`.

## Disclaimer
Educational only; not a diagnosis. Sources: NIMH, IOCDF, Mayo Clinic.

## Before publishing
Add verified local emergency and mental-health contacts to the "Safety" sections (the source documents ask for this).

## Bipolar flow
4 options per question, Check shows only Correct!/Incorrect!, Skip Question available; the final "Your Learning Results" screen shows the score, every question with your answer, the correct answer and full feedback.

## Images
All pictures are in `images/`: `hero.jpg` (blurred header background), one image per condition card (`schizophrenia.jpg`, `ocd.jpg`, `ptsd.jpg`, `bipolar.jpg`) and `schizophrenia-sim.jpg` (banner inside the Schizophrenia experience). Replace a file keeping the same name to swap an image. Hero blur: `filter: blur(4px)` in `style.css` (`.hero::before`).
