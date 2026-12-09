# Internship Timesheet Review Site

- `index.html` is a blank page with no links.
- The real review page is `review-4c3579f965.html`. Your private link: https://YOUR-USERNAME.github.io/REPO-NAME/review-4c3579f965.html
- Both pages carry a noindex tag so search engines are asked not to list them.

## 1. Set up the Google Sheet backend
1. Create a new Google Sheet.
2. Extensions > Apps Script. Paste in `apps-script/Code.gs`.
3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
4. Copy the Web app URL (ends in /exec) into `config.js` as SUBMIT_URL.

## 2. Publish on GitHub Pages
1. Create a public repo and upload everything here (keep the pdfs/ folder).
2. Settings > Pages > Deploy from a branch > main / (root).

## Notes
- The hidden link is obscurity, not security. Anyone with the link can open it, and the PDFs at /pdfs/ are reachable by anyone who guesses their file names.
- Don't publish a repo that contains information you want kept private.
