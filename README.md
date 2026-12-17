# English-lessons

משחק ללימוד אותיות ומילים באנגלית, באתר GitHub Pages.

- `site/` – קבצי האתר (index.html, data, audio).
- `scripts/build-pages.mjs` – בונה את האתר לתיקייה `_site/` ומכניס את קוד הפתיחה.
- `.github/workflows/pages.yml` – מעלה את האתר ל-GitHub Pages בכל דחיפה ל-`main`.

## קוד הפתיחה

הקוד נשמר כ-Secret בשם `UNLOCK_CODE`:
Settings ← Secrets and variables ← Actions ← New repository secret.
הקוד עצמו לא נכנס לקוד ולא לאתר. האתר מקבל רק מפתח PBKDF2 שנגזר ממנו.
אחרי שינוי הקוד צריך להריץ מחדש את ה-workflow (Actions ← Deploy to GitHub Pages ← Run workflow).
