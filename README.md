# The Correction Desk

A clickable prototype of a reading-comprehension news site for French and Spanish classes.

Students choose French or Spanish, pick their interests and a reading level (Lexile band), and read a short news story that has three deliberate factual errors. They open the original article, click the sentences they think are false, rewrite them in the target language, and get a score for **truthfulness** (did the fact get fixed?) and **language** (spelling, accents, punctuation, closeness to a model sentence).

## What is real and what is mocked

- The six stories in `js/stories.js` are samples written for the prototype, with the errors planted by hand. In the full site, stories will be pulled from real news by interest and rewritten at each Lexile level.
- "Open the original article" shows the true text in a panel. In the full site it links to the real article.
- Scoring in `js/app.js` (`grade`) is a simple keyword and similarity check. The full site would use an AI grader.
- Progress is saved in the browser's localStorage only.

## Run it

It is a static site with no build step. Open `index.html` in a browser, or publish with GitHub Pages:
**Settings → Pages → Deploy from a branch → `main` / root**.

## Files

- `index.html`: page shell and the five views (home, setup, stories, read, results)
- `css/site.css`: styles (black bands, light grey reading floor, red-orange accent, Noto Serif + Archivo)
- `js/topics.js`: the topic list and the French and Spanish news sources each topic will pull from
- `js/stories.js`: sample stories and their planted errors
- `js/app.js`: routing, flagging, corrections and mock scoring
