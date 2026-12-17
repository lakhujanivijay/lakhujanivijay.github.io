/**
 * Optional: send one email with the starter pack link when a new form response arrives.
 *
 * Prerequisites:
 * 1. Run createStarterPackForm.gs first (form + spreadsheet exist).
 * 2. Set SPREADSHEET_ID below (from createStarterPackForm logs).
 * 3. Run installFormSubmitTrigger() once.
 * 4. First email send will ask for MailApp permission.
 */

var SPREADSHEET_ID = 'PASTE_SPREADSHEET_ID_FROM_LOGS';

var EMAIL_CONFIG = {
  senderName: 'Vijay Lakhujani',
  replyTo: 'lakhujanivijay@gmail.com',
  subject: 'Your bioinformatics starter pack',
  starterPackUrl: 'https://lakhujanivijay.github.io/starter-pack/',
  topmateUrl: 'https://topmate.io/lakhujanivijay',
};

/**
 * Run once after setting SPREADSHEET_ID.
 * Creates an installable onFormSubmit trigger (required for MailApp on submit).
 */
function installFormSubmitTrigger() {
  if (SPREADSHEET_ID.indexOf('PASTE_') === 0) {
    throw new Error('Set SPREADSHEET_ID to your response spreadsheet ID first.');
  }

  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === 'onFormSubmitSendStarterPackEmail') {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }

  ScriptApp.newTrigger('onFormSubmitSendStarterPackEmail')
    .forSpreadsheet(SPREADSHEET_ID)
    .onFormSubmit()
    .create();

  Logger.log('Installed onFormSubmit trigger on spreadsheet ' + SPREADSHEET_ID);
}

/**
 * @param {GoogleAppsScript.Events.SheetsOnFormSubmit} e
 */
function onFormSubmitSendStarterPackEmail(e) {
  if (!e || !e.namedValues) {
    Logger.log('No event payload; skipping.');
    return;
  }

  var name = getNamedValue_(e.namedValues, 'Full name') || 'there';
  var email = getNamedValue_(e.namedValues, 'Email');

  if (!email) {
    Logger.log('No email in response; skipping send.');
    return;
  }

  var body =
    'Hi ' +
    name +
    ',\n\n' +
    'Here is your bioinformatics starter pack (roadmap, 30-day checklist, videos, portfolio ideas):\n' +
    EMAIL_CONFIG.starterPackUrl +
    '\n\n' +
    'If you want this tailored to your background and timeline, you can book a 1:1 here:\n' +
    EMAIL_CONFIG.topmateUrl +
    '\n\n' +
    '— ' +
    EMAIL_CONFIG.senderName +
    '\n' +
    EMAIL_CONFIG.replyTo;

  MailApp.sendEmail({
    to: email,
    name: EMAIL_CONFIG.senderName,
    replyTo: EMAIL_CONFIG.replyTo,
    subject: EMAIL_CONFIG.subject,
    body: body,
  });

  Logger.log('Sent starter pack email to ' + email);
}

/**
 * @param {Object<string, string[]>} namedValues
 * @param {string} key
 * @returns {string}
 */
function getNamedValue_(namedValues, key) {
  var row = namedValues[key];
  if (!row || !row.length) return '';
  return String(row[0]).trim();
}