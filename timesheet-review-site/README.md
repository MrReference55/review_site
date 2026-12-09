# Internship Timesheet Review Site

Static site for GitHub Pages: shows the PDFs, collects name + drawn signature + date, and sends it to your Google Sheet.

## 1. Set up the Google Sheet backend
1. Create a new Google Sheet.
2. Extensions > Apps Script. Delete the sample code and paste in `apps-script/Code.gs`.
3. Deploy > New deployment > type "Web app". Execute as: Me. Who has access: Anyone. Deploy and authorize.
4. Copy the Web app URL (ends in /exec).
5. Paste it into `config.js` as SUBMIT_URL.

Each submission adds a row (timestamp, name, date, document, comments, link) and saves the signature PNG in a Drive folder called "Timesheet Signatures".
After editing Code.gs later, use Deploy > Manage deployments > Edit > New version.

## 2. Publish on GitHub Pages
1. Create a public repo and upload everything in this folder (keep the pdfs/ folder).
2. Settings > Pages > Deploy from a branch > main / (root).
3. Your site appears at https://YOUR-USERNAME.github.io/REPO-NAME/

## Notes
- Site size is about 6 MB, far below the 1 GB Pages limit.
- The Apps Script URL is visible in the page source, so anyone can post to it. The honeypot and size checks reduce spam but this is not strong identity verification.
- The repo and PDFs are public. Don't publish them if they contain information you don't want public.
