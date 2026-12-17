/**
 * Bioinformatics starter pack — create Google Form + response spreadsheet
 *
 * Setup:
 * 1. https://script.google.com → New project
 * 2. Paste this file → Save
 * 3. Run createStarterPackForm → Authorize when prompted
 * 4. View → Logs (or Executions) for publishedUrl, embedUrl, spreadsheetUrl
 * 5. Forms UI (optional): Settings → Presentation → "Go to a webpage"
 *    → https://lakhujanivijay.github.io/thanks/
 *    (FormApp cannot set redirect URL; confirmation message below is the fallback.)
 */

var CONFIG = {
  formTitle: 'Free bioinformatics starter pack',
  formDescription:
    'Get the roadmap, 30-day checklist, curated videos, and portfolio ideas. ' +
    'Name and email required. Phone is optional (one WhatsApp tip about the pack only).',
  confirmationMessage:
    'Thank you! Open your starter pack here:\n' +
    'https://lakhujanivijay.github.io/starter-pack/\n\n' +
    'Or continue via our thanks page: https://lakhujanivijay.github.io/thanks/',
  spreadsheetName: 'Bioinformatics starter pack — responses',
  thanksPageUrl: 'https://lakhujanivijay.github.io/thanks/',
  starterPackUrl: 'https://lakhujanivijay.github.io/starter-pack/',
};

/**
 * Creates the form and links a new spreadsheet for responses.
 * @returns {{formId: string, publishedUrl: string, embedUrl: string, spreadsheetUrl: string, spreadsheetId: string}}
 */
function createStarterPackForm() {
  var form = FormApp.create(CONFIG.formTitle);
  form.setDescription(CONFIG.formDescription);
  form.setConfirmationMessage(CONFIG.confirmationMessage);
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);
  form.setPublishingSummary(false);
  form.setShowLinkToRespondAgain(false);

  var nameItem = form.addTextItem();
  nameItem.setTitle('Full name').setRequired(true);

  var emailItem = form.addTextItem();
  emailItem
    .setTitle('Email')
    .setRequired(true)
    .setHelpText('We will send your starter pack link to this address.')
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().build());

  var phoneItem = form.addTextItem();
  phoneItem
    .setTitle('Phone (optional — for one WhatsApp tip about the pack only)')
    .setRequired(false)
    .setHelpText('Optional. Not required to receive the pack by email.');

  var ss = SpreadsheetApp.create(CONFIG.spreadsheetName);
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  var publishedUrl = form.getPublishedUrl();
  var embedUrl = publishedUrl.indexOf('?') === -1 ? publishedUrl + '?embedded=true' : publishedUrl + '&embedded=true';

  var out = {
    formId: form.getId(),
    publishedUrl: publishedUrl,
    embedUrl: embedUrl,
    spreadsheetUrl: ss.getUrl(),
    spreadsheetId: ss.getId(),
  };

  Logger.log('=== Paste into data/landing.yaml ===');
  Logger.log('google_form_embed: "' + embedUrl + '"');
  Logger.log('google_form_url: "' + publishedUrl + '"');
  Logger.log('=== URLs ===');
  Logger.log(JSON.stringify(out, null, 2));
  Logger.log('=== Manual step (recommended) ===');
  Logger.log('Open form in edit mode: ' + form.getEditUrl());
  Logger.log('Settings → Presentation → Go to a webpage → ' + CONFIG.thanksPageUrl);

  return out;
}