# Weekly story task

These are the instructions the scheduled Claude task follows. Each run makes about 15 stories and commits them to `main`; the site picks them up from `data/stories/`.

## Setup (each run)

```bash
cd news-editor-app            # the repository checkout
git checkout main && git pull
npm ci --prefix pipeline
```

## For each pair from `node pipeline/next.mjs 15`

Each line is `<topic> <lang>`, for example `sports fr`.

1. **List articles:** `node pipeline/candidates.mjs <topic> <lang>` prints recent articles from that topic's feeds (last 7 days), skipping ones already used. If it prints none, try `... <topic> <lang> 14`; if still none, skip the pair.
2. **Choose one** that fits the topic and suits a high-school classroom (ages 14 to 18):
   - Skip violent crime, war casualties, terrorism, graphic accidents or disasters, sexual content, drugs, self-harm, hate, partisan political fights, product deals and adverts, recipes without news, and gossip.
   - Prefer stories teenagers would find relevant, surprising, positive or fun: young people doing things, records, discoveries, sport results, culture, creative or quirky news.
   - It needs at least three concrete checkable facts (numbers, names, places, dates, outcomes).
3. **Read it:** `node pipeline/article.mjs <url>`. If it says it could not fetch or is too short, choose another. Read the whole text.
4. **Write the story** as JSON in `/tmp/draft.json` (format below), in the target language.
5. **Save it:** `node pipeline/save.mjs /tmp/draft.json`. If it prints problems, fix the draft and run it again.

## Writing rules

- Three versions of the same story:
  - `low` (about 600 to 750L): short simple sentences (8 to 12 words), present tense and simple past (passé composé / pretérito), everyday words.
  - `mid` (about 750 to 950L): medium sentences (12 to 18 words), some linking words and past tenses, some topic vocabulary.
  - `high` (about 950 to 1150L): longer varied sentences (15 to 25 words) with subordinate clauses and richer vocabulary.
- 7 to 10 sentences each, in 2 or 3 paragraphs, written in your own words. Never copy more than a few words in a row from the article, and never add facts that are not in it.
- Exactly **three planted errors** in each version. Each error changes ONE verifiable detail that the article states (a number, a name, a place, a date, an outcome) into something plausible but false. The false sentence must still be grammatical and natural. No error in the first sentence, in a quotation, or in an opinion. Use the same three facts at every level when possible.
- For each planted error:
  - `accept`: short phrases, any one of which shows the true fact (several forms; numbers as digits and as words; accents optional).
  - `bad`: short phrases of the false detail, which a correct rewrite must not contain.
  - `why`: one sentence in English saying what the original article says.
- `title`, `kicker` (1 to 3 words) and `blurb` (one teaser sentence) are in the target language and contain no errors.

## Story format (`/tmp/draft.json`)

```json
{
  "lang": "fr",
  "topic": "sports",
  "url": "https://… (the article you read)",
  "source": "franceinfo Sports",
  "published": "2026-12-10",
  "title": "…",
  "kicker": "Sport",
  "blurb": "…",
  "levels": {
    "low":  { "lexile": 680,  "s": [ { "t": "True sentence.", "p": false }, { "t": "True sentence.", "err": "Same sentence with one false detail.", "accept": ["huit", "8"], "bad": ["trois", "3"], "why": "The article says she scored eight goals.", "p": true } ] },
    "mid":  { "lexile": 860,  "s": [ … ] },
    "high": { "lexile": 1060, "s": [ … ] }
  }
}
```

`p: true` starts a new paragraph after that sentence. `topic` is the topic id from the pair, and `source` is the feed name that `candidates.mjs` printed.

## Finish: open a pull request (never push to main)

```bash
D=$(date -u +%F)
git checkout -b stories/$D
git add data/stories
git commit -m "Add stories for $D"
git push -u origin stories/$D
```

Then open a PR into `main` with `gh api repos/grownupmonkey/news-editor-app/pulls -f title="Stories for $D" -f head=stories/$D -f base=main -F body=@/tmp/pr.md`, and assign `grownupmonkey` to it (`gh api -X POST repos/grownupmonkey/news-editor-app/issues/<number>/assignees -f 'assignees[]=grownupmonkey'`). The PR body lists each story as `topic, language, title, source` and any pairs skipped with the reason. Josh merges it, and the stories go live.

If `pipeline/` is not on `main` yet, stop and say so: the setup PR has not been merged.
