# Through Their Eyes

Interactive educational website (English only). Currently only **Schizophrenia** is playable; OCD, PTSD and Bipolar Disorder open a "Coming soon" popup.

## Run / upload
Unzip and open `index.html`, or upload all files to your host keeping them in the same folder. No build step or server needed.

## Files
- `index.html` — home page, condition cards, popup, simulation overlay
- `style.css` — colour palette (variables at the top: midnight navy, deep purple, rich violet, soft lavender, warm gold). No animations or moving elements.
- `content.js` — ALL editable text (questions, answers, feedback, results, insights)
- `script.js` — logic (rarely needs edits)

## Flow
5 questions × 3 answers → feedback panel (right on desktop, below on mobile) → Continue. Feedback for Q1–Q4 is identical text, but each question has its own editable element. Question 5 shows custom feedback (A, B or C) on the Results screen, with the **Explore More Insights** button → tabs: Definition & Symptoms, Causes, Treatment, Myths. A progress indicator is centred at the bottom.
Scenes/videos are not included yet.

## Editing
Open `content.js`: change `text`/`options`/`feedback` of any question separately. In question 5, `feedback.A/B/C` map to answers A/B/C. Insight tabs are in `insights`.

## Disclaimer
Educational only; not a diagnosis. Sources: NIMH, IOCDF, Mayo Clinic.
