# Usage notes

AuroraDocs stays deliberately minimal. I keep a folder of Markdown notes and a simple CLI to remind me what tags are overdue.

- `notes/` holds daily sparks and idea fragments with front matter like `category` and `mood`.
- `src/report.js` reads every file and summarizes moods, then checks for `[[link]]` references.
- Running `npm run analyze` prints a quick freshness report to the console (no build or runtime assumptions).

This repository mirrors my hobbyist pace, so each commit adds a single convenience rather than a wholesale rewrite.
