# Through Their Eyes

> *See Beyond What You Know.*

**Through Their Eyes** is an interactive, English-only educational website that helps visitors build empathy and understanding around four mental health conditions: **Schizophrenia, OCD, PTSD and Bipolar Disorder**. It combines short guided experiences, reflection questions and an evidence-based learning section, wrapped in a calm "glass" visual style.

It is a plain static site (HTML, CSS and vanilla JavaScript). There is no build step, framework or backend.

> **Educational use only.** The experiences are simplified, fictional illustrations. They do not represent every person living with these conditions, do not provide a diagnosis, and do not replace advice from a qualified healthcare professional.

---

## Features

- **Four conditions, four perspectives**, browsed in a full-width slider (scroll, swipe or use the arrow buttons).
- **Guided experiences** with five questions per condition (Schizophrenia and Bipolar Disorder).
- **"See it through their eyes" moments**: an optional ~20-second exercise where short thoughts interrupt a simple reading task, with its own look and sound for each condition. Visitors can skip it or stop at any time.
- **Results and feedback** tailored to the condition (see [How each condition works](#how-each-condition-works)).
- **Clinical Foundation & Insights**, a learning hub with three areas: *Disease Insight*, *Assessment & Sources* and *Myths*.
- **Glass design**: translucent panels with background blur, a looping video hero, falling-leaf effect on the home and explore pages, and a fixed glass header.
- **Responsive layout** with phone-specific adjustments.
- **Optional sound** (on by default, toggle next to the Start button) using the Web Audio API and the browser's speech synthesis.

## How each condition works

| Condition | Flow |
| :--- | :--- |
| **Schizophrenia** | 5 questions with 3 answers each → "See it through their eyes" moment → Results → Insights hub. Feedback for questions 1–4 is a shared, non-judgmental text; question 5 gives custom feedback based on the chosen answer. A banner image appears above the questions. |
| **Bipolar Disorder** ("Inside My Mind") | 5 questions with 4 answers each, scored. After pressing **Check**, the visitor sees *Correct!* / *Incorrect*, the correct answer and the explanation. → moment → Learning Results (score and review of every question) → Insights hub. |
| **PTSD** | Educational content only (no questions yet). Opens the short "moment" first, then the Insights hub. |
| **OCD** | Currently opens only the short "moment" (no questions or insights yet), then returns to the conditions page. |

A progress indicator is centered at the bottom of every screen.

## Pages and navigation

The site is a single `index.html` with hash-based pages (`#home`, `#explore`, `#about`, `#resources`). Sections carry a `data-p` attribute and only the active one is shown. The experiences open in a full-screen overlay on top of the page.

## Project structure

```
.
├── index.html                 # Pages, cards, popup, simulation overlay, insights hub
├── style.css                  # Palette, glass effects, layouts, animations
├── script.js                  # Core logic: pages, questions, scoring, results, insights
├── experience.js              # "See it through their eyes" moments (all four conditions)
├── xpsound.js                 # Per-condition sound/voice effects and the Sound toggle
├── slider.js                  # Explore slider arrows and optional card videos
├── hubfx.js                   # Insights hub details (book icon effect, "Back to conditions")
├── content-schizophrenia.js   # Content for Schizophrenia (CONTENT.schizophrenia)
├── content-bipolar.js         # Content for Bipolar Disorder (CONTENT.bipolar)
├── content-ptsd.js            # Content for PTSD (CONTENT.ptsd)
└── images/                    # Backgrounds, card pictures and videos
```

> The three `content-*.js` files are required. `index.html` loads them before `script.js`, and the site will not start without them.

## Running locally

Open `index.html` in a browser. For the most reliable video playback, serve the folder instead:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploying

It is a static site, so any static host works. With **GitHub Pages**: *Settings → Pages → Deploy from a branch → `main` / root*.

## Editing content

All text for the questions, answers, feedback, results and insights lives in the `content-*.js` files. Each file fills `CONTENT.<condition>` with:

- `title` and `mode`: `"feedback"` (Schizophrenia), `"scored"` (Bipolar) or `"edu"` (PTSD, insights only).
- `image` and `imageAlt`: optional banner shown above the questions.
- `ui`: button labels, results titles and the educational disclaimer.
- `questions`: `text`, `options` and `feedback`. In scored mode each question also has a `correct` index (0 = first option). Question 5 in feedback mode uses `feedback.A`, `feedback.B` and `feedback.C`.
- `insights`: tabs made of `blocks` (`h` heading, `p` paragraphs, `ul` list items). HTML such as links and `<strong>` is allowed.

The insights hub groups tabs by name: *Definition, Symptoms, Causes, Treatment* and *Support & Safety* go to **Disease Insight**, *Assessment* and *References* go to **Assessment & Sources**, and *Myths* (shown as expandable items) goes to **Myths**. Keep those tab names when adding content.

The "moment" lines for each condition are in the `X` object at the top of `experience.js`. Sound and voice behavior is in `xpsound.js`.

## Customizing the look

- Colors are CSS variables in `:root`. The first block is the original dark purple palette; the later block overrides it with the current soft green glass palette.
- Condition card pictures are set through `--pic` on `.c-s`, `.c-o`, `.c-p` and `.c-b`.
- The hero video is `images/Video10.MP4` (muted, looping, autoplay).
- Each card can show an optional looping video. Add `images/schizophrenia.mp4`, `images/ocd.mp4`, `images/ptsd.mp4` or `images/bipolar.mp4` and it will be used automatically; if the file is missing, the card keeps its picture.
- The falling-leaf effect is disabled for visitors who prefer reduced motion.
- Stylesheet and script links in `index.html` carry `?v=` numbers. Increase them after an update to bypass browser caching.

## Notes

- The Lora font loads from Google Fonts, so an internet connection is needed for it. The site falls back to system fonts otherwise.
- Voices for the sound effects come from the browser, so they vary between devices. If speech synthesis is unavailable, only the tones play.
- Audio starts only after the visitor presses **Start**, following browser autoplay rules.
- The videos are about 4 MB each. `Video9.MP4` is currently not used by the code.
- Before publishing, add verified local emergency and mental health contacts to the safety sections of the content files.

## Sources

- World Health Organization (WHO)
- National Institute of Mental Health (NIMH)
- National Health Service (NHS)
- U.S. Department of Veterans Affairs, National Center for PTSD
- American Psychiatric Association, *DSM-5*
- International OCD Foundation (IOCDF)

Full reference lists for each condition are in the **References** tab of the site.
