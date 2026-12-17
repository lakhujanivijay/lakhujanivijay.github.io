# Gemini prompt: create Google Form via code

Copy everything inside the fenced block below into **Google Gemini** (or another assistant). Run the resulting script at [script.google.com](https://script.google.com) while logged into the Google account that should own the form.

---

## Prompt (copy from here)

```text
You are helping me create a Google Form programmatically for my personal mentorship site (bioinformatics starter pack lead magnet). I do not want a manual click-through tutorial—I want runnable Google Apps Script that creates and configures the form.

## Goal
Create a form titled "Free bioinformatics starter pack" that collects leads and links to my static site after submit.

## Form fields (in this order)
1. Full name — short answer, REQUIRED
2. Email — short answer, REQUIRED, with validation that the answer looks like an email address
3. Phone (optional — for one WhatsApp tip about the pack only) — short answer, NOT required

## Form settings
- Description (form subtitle): "Get the roadmap, 30-day checklist, curated videos, and portfolio ideas. Name and email required. Phone is optional."
- Collect responses in a linked Google Sheet (create a new spreadsheet named "Bioinformatics starter pack — responses")
- Limit to 1 response per email if the API supports it; if not, note that in comments
- After submit, redirect the respondent to: https://lakhujanivijay.github.io/thanks/
  (Use FormApp / Forms API confirmation redirect, not only a thank-you message.)
- Do not require Google sign-in unless required by the platform

## What you must deliver
1. A single Google Apps Script file `createStarterPackForm.gs` with a function `createStarterPackForm()` that:
   - Creates the form with the fields and validation above
   - Sets the post-submit redirect URL
   - Creates/links the response spreadsheet
   - Logs to the execution log:
     - `publishedUrl` (normal view link ending in /viewform)
     - `embedUrl` (same but with ?embedded=true for iframe embed)
     - `spreadsheetUrl`
2. Brief steps: Extensions → Apps Script → paste → Run `createStarterPackForm` → authorize → copy URLs from Logs
3. The exact YAML snippet I should paste into my site repo:

starter_pack:
  google_form_embed: "PASTE_EMBED_URL_HERE"
  google_form_url: "PASTE_VIEW_URL_HERE"

4. OPTIONAL second script `onFormSubmitSendStarterPackEmail.gs` with an installable `onFormSubmit` trigger that:
   - Reads the new row (name, email)
   - Sends one email from my Gmail to the submitter with:
     Subject: Your bioinformatics starter pack
     Body includes: https://lakhujanivijay.github.io/starter-pack/
     and optional CTA: https://topmate.io/lakhujanivijay
   - Includes error handling and comments that I must run `createStarterPackForm()` first and bind the trigger to the correct spreadsheet
   - Does NOT send marketing follow-ups—only this one transactional email

## Constraints
- Use only Google Apps Script services available to a standard Google account (FormApp, SpreadsheetApp, MailApp).
- Do not use placeholder pseudo-code—provide complete, copy-pasteable script.
- Add comments where I must edit (e.g. my display name in the email signature: Vijay Lakhujani, lakhujanivijay@gmail.com).
- Mention GDPR/India-friendly practice: phone is optional; email explains one pack delivery + optional 1:1 link.

## If redirect on submit is not possible via FormApp alone
Explain the limitation and give the closest workaround (confirmation message with full URL to thanks page and starter pack), plus any newer Forms Service REST approach in a separate appendix.

Start by outputting the main script, then setup steps, then optional email automation.
```

---

## After Gemini gives you the script

1. Open [Google Apps Script](https://script.google.com) → **New project**.
2. Paste `createStarterPackForm.gs` → **Run** `createStarterPackForm` → review **Execution log** for URLs.
3. Paste URLs into [`data/landing.yaml`](../data/landing.yaml) under `starter_pack.google_form_embed` and `google_form_url`.
4. Test embed on `/#starter-pack` and a test submission through to `/thanks/` and `/starter-pack/`.
5. Optional: add the email trigger script and test with your own email.

See also [`STARTER_PACK.md`](./STARTER_PACK.md) for delivery workflow.