# Starter pack (Google Forms)

Students request the **free bioinformatics starter pack** via an embedded Google Form on the site. You deliver the pack manually or by automation after each response.

## 1. Create the Google Form

**Via Apps Script (recommended):** use the ready-made scripts in [`google-apps-script/`](./google-apps-script/README.md) → [script.google.com](https://script.google.com) → run `createStarterPackForm`.

**Via Gemini:** copy the prompt from [`GEMINI_GOOGLE_FORM_PROMPT.md`](./GEMINI_GOOGLE_FORM_PROMPT.md) if you want to regenerate or extend the scripts.

**Manually:**

1. Go to [Google Forms](https://forms.google.com) → Blank form.
2. Title: **Free bioinformatics starter pack**
3. Add questions:

| Question | Type | Required |
|----------|------|----------|
| Full name | Short answer | Yes |
| Email | Short answer | Yes (add response validation → Email) |
| Phone (optional — WhatsApp tip only) | Short answer | No |

4. **Settings** → Responses → collect email addresses (optional if you use an Email field).
5. **Settings** → Presentation → **Confirmation message** or redirect:
   - Redirect: `https://lakhujanivijay.github.io/thanks/` (or your domain + `/thanks/`).

## 2. Embed URL on the site

1. Click **Send** → **<>** embed → copy the `src` URL (ends with `viewform?embedded=true`).
2. Copy the normal form link from the browser (ends with `viewform`, no `embedded=true`).
3. Edit repo-root [`data/landing.yaml`](../data/landing.yaml):

```yaml
starter_pack:
  google_form_embed: "https://docs.google.com/forms/d/e/YOUR_ID/viewform?embedded=true"
  google_form_url: "https://docs.google.com/forms/d/e/YOUR_ID/viewform"
```

4. Redeploy Hugo and/or rebuild Astro.

**Local preview:** Google blocks the embedded iframe on `localhost` (403). Use **Open form in a new tab** on the Starter pack section, or test the embed after deploy on `https://lakhujanivijay.github.io`.

## 3. Deliver the pack

The **live starter pack** is a site page you maintain in git:

- **URL:** [https://lakhujanivijay.github.io/starter-pack/](https://lakhujanivijay.github.io/starter-pack/)
- **Source:** [`content/starter-pack.md`](../content/starter-pack.md) (videos, checklist, links, portfolio ideas)

After someone submits the form:

**Manual (start here):** Form responses → Google Sheet → send a short email:

```text
Subject: Your bioinformatics starter pack

Hi [Name],

Here’s your starter pack (videos, 30-day checklist, project ideas):
https://lakhujanivijay.github.io/starter-pack/

If you want this tailored to your background, book a 1:1: https://topmate.io/lakhujanivijay

— Vijay
```

**Automate later:** Apps Script on the Sheet, or Zapier/Make: new row → send the email above.

You can also redirect the form straight to `/thanks/`, which links to `/starter-pack/`. Do not store student emails in the repo.

## 4. Form fields must match

The site copy assumes **name + email required, phone optional**. Keep those labels close so students know phone is optional.

## 5. Privacy

- Link to your email for questions: lakhujanivijay@gmail.com
- Do not export student emails to GitHub
- India: use phone/WhatsApp only with clear opt-in (optional field + privacy note on the page)