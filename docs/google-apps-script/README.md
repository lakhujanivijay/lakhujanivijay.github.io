# Google Apps Script — starter pack form

Copy these files into one project at [script.google.com](https://script.google.com).

| File | Purpose |
|------|---------|
| `createStarterPackForm.gs` | **Run once** — creates form + response sheet, logs embed URLs |
| `onFormSubmitSendStarterPackEmail.gs` | **Optional** — emails pack link on each submission |

## Quick start

1. **New project** → paste both `.gs` files (two files in the left sidebar, or merge into one).
2. Run **`createStarterPackForm`** (select function → Run).
3. **Authorize** the app (Google account that owns the form).
4. **View → Executions** (or Logs) — copy `google_form_embed` and `google_form_url` into repo [`data/landing.yaml`](../../data/landing.yaml).
5. Open the form **edit** link from logs → **Settings** → **Presentation** → turn on **Go to a webpage** →  
   `https://lakhujanivijay.github.io/thanks/`  
   (Apps Script cannot set this redirect; the confirmation message in code is the fallback.)

## Optional auto-email

1. Copy **`spreadsheetId`** from `createStarterPackForm` logs into `SPREADSHEET_ID` in `onFormSubmitSendStarterPackEmail.gs`.
2. Run **`installFormSubmitTrigger`** once.
3. Submit a test response with your own email.

## Site wiring

```yaml
starter_pack:
  google_form_embed: "https://docs.google.com/forms/d/e/…/viewform?embedded=true"
  google_form_url: "https://docs.google.com/forms/d/e/…/viewform"
```

Pack content lives at `/starter-pack/` ([`content/starter-pack.md`](../../content/starter-pack.md)).

## Privacy

- Responses stay in **your** Google Sheet — not in GitHub.
- Phone is optional; email copy is one transactional message only (customize in `EMAIL_CONFIG`).