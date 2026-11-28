# StudyLune — The Scholar's Sanctuary

A browser-based personal study workspace for BCA students. Built with HTML, CSS and vanilla JavaScript. No build step or backend is required for the included local features.

## Run locally
1. Extract this ZIP.
2. Open the `studylune-work` folder.
3. Open `index.html` in a modern browser, or use VS Code Live Server.

## Publish on GitHub Pages
Upload the **contents** of `studylune-work` to the repository root (not the containing folder): `index.html`, `styles.css`, `app.js`, `README.md`, and `assets/`. Replace the old root files together so the HTML, CSS and JavaScript all come from the same version. Keep `assets/themes/` in the same relative location.

## Included
- Dashboard goals and completion tracking
- Weekly timetable with add/delete and PNG export
- Schedule Studio: image OCR (Tesseract.js CDN) or pasted text, editable draft, explicit confirmation before saving
- Subject and chapter library
- Teach Me guided lesson template and Feynman write-back
- Ten guided study methods
- User-created MCQ / true-false / short-answer question bank, practice tests, scoring and test history
- Focus timer and session history
- Exam dates, study journal, progress summary
- Six themes and basic appearance customization

## Important notes
- Data is stored in this browser's `localStorage`. It is not synced between devices or browsers. Export/backup is not yet included.
- Schedule OCR needs an internet connection to load Tesseract.js. It currently accepts image files; PDF pages should be converted to images first. OCR results are suggestions and must be reviewed.
- Teach Me is an interactive lesson scaffold with built-in example explanations for selected common DBMS topics. It is not a live AI tutor and does not automatically understand uploaded PDFs/notes. AI-generated teaching from arbitrary documents requires an AI service and a secure backend/API integration.
- Quizzes are generated from questions you add to the question bank; this package does not include a verified TU past-paper question database.
- Google Fonts and Tesseract.js are external CDN dependencies. The site still opens without them, but custom fonts/OCR may be unavailable offline.
