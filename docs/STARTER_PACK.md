# Starter pack (Google Forms)

Students request the **free bioinformatics starter pack** via an embedded Google Form on the site. You deliver the pack manually or by automation after each response.

## 1. Create the Google Form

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

## 3. Deliver the pack

**Manual (start here):** Form responses → Google Sheet → email each student a Drive link to your PDF/Doc.

**Automate later:** Apps Script on the Sheet, or Zapier/Make: new row → Gmail with link.

Store the PDF on Google Drive (link sharing: anyone with link). Do not put a private mailing list in the public repo.

## 4. Form fields must match

The site copy assumes **name + email required, phone optional**. Keep those labels close so students know phone is optional.

## 5. Privacy

- Link to your email for questions: lakhujanivijay@gmail.com
- Do not export student emails to GitHub
- India: use phone/WhatsApp only with clear opt-in (optional field + privacy note on the page)