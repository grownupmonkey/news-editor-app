# The Correction Desk

A clickable prototype of a reading-comprehension news site for French and Spanish classes.

Students choose French or Spanish, pick their interests and a reading level (Lexile band), and read a short news story that has three deliberate factual errors. They open the original article, click the sentences they think are false, rewrite them in the target language, and get a score for **truthfulness** (did the fact get fixed?) and **language** (spelling, accents, punctuation, closeness to a model sentence).

## What is real and what is mocked

- The six stories in `js/stories.js` are samples written for the prototype. They are shown only until an update has made real stories for that language, with the errors planted by hand. In the full site, stories will be pulled from real news by interest and rewritten at each Lexile level.
- For real stories, "Open the original article" links to the news site. For the samples it shows the true text in a panel.
- Scoring in `js/app.js` (`grade`) runs in the browser: truthfulness checks the answer key for the corrected fact, and language compares the rewrite with the true sentence (accents, capitals, punctuation, wording).
- Progress is saved in the browser's localStorage only.

## Updating the stories (real news)

Stories are updated by hand. Open the site's teacher page (**For teachers** in the footer, or `#teacher`) and click **Update stories in Claude**. That opens Claude Code with the request filled in; press send to start. Claude then follows [`pipeline/WEEKLY_TASK.md`](pipeline/WEEKLY_TASK.md) and publishes to `main`. The weekly schedule that used to do this is paused.

Each run takes the next 15 topic and language pairs in turn. For each one it lists recent articles from that topic's RSS feeds (`pipeline/feeds.json`), picks one that suits a high-school classroom, reads it, and writes it in French or Spanish at three reading levels, each with three planted factual errors and an answer key. Stories are saved in `data/stories/` and committed, and the site shows them in place of the samples. Each update also deletes stories older than 28 days; between updates nothing is removed.

Helper scripts (run from the repo root after `npm ci --prefix pipeline`):
- `node pipeline/next.mjs 15`: the topic and language pairs for this run
- `node pipeline/candidates.mjs <topic> <fr|es>`: recent articles for a pair
- `node pipeline/article.mjs <url>`: the text of one article
- `node pipeline/save.mjs <draft.json>`: checks a drafted story and adds it to the site

No API key or paid service is needed.

## Run it

It is a static site with no build step. Open `index.html` in a browser, or publish with GitHub Pages:
**Settings → Pages → Deploy from a branch → `main` / root**.

## Files

- `index.html`: page shell and the six views (home, setup, stories, read, results, teacher)
- `css/site.css`: styles (black bands, light grey reading floor, red-orange accent, Noto Serif + Archivo)
- `js/topics.js`: the topic list and the French and Spanish news sources each topic will pull from
- `js/stories.js`: sample stories and their planted errors
- `js/app.js`: routing, flagging, corrections and mock scoring
