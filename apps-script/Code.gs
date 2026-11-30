/**
 * Receives the game's survey results and adds one row per participant to this Google Sheet.
 * The last column holds the complete results as JSON.
 *
 * Setup (once):
 *  1. Create a Google Sheet. In it, open Extensions > Apps Script.
 *  2. Replace the contents of Code.gs with this file and save.
 *  3. Deploy > New deployment > type "Web app". Execute as: Me. Who has access: Anyone.
 *  4. Approve the permissions, then copy the web app URL (it ends in /exec).
 *  5. In Vercel: Project > Settings > Environment Variables, add VITE_RESULTS_URL = that URL,
 *     then redeploy. The URL is read when the site is built.
 *
 * After changing this script: Deploy > Manage deployments > Edit > Version: New version.
 * That keeps the same URL.
 *
 * "Anyone" lets participants send results without signing in. It does not let them read the sheet.
 * The URL is visible in the website's code, so someone could send made-up rows to it.
 */
const SHEET_NAME = "Results";
const MAX_CHARS = 45000; // a sheet cell holds at most 50,000 characters

const SURVEY_KEYS = [
  "q1_agreeToTakePart", "q2_adult", "q3_mayQuote", "q5_playsSearchGames",
  "q13_projectIdea", "q14_personalised", "q15_comments",
];
const SCENE_KEYS = [
  "q6_sceneId", "q6_sceneName", "sceneFeeling", "q7_paintingFeltNegative", "q8_objectFeeling",
  "q9_objectFeltPositive", "q10_hardToFind", "q11_negativeDetailsFirst", "q12_findingChangedFeeling",
];
const HEADER = ["receivedAt", "submittedAt", "testerId"]
  .concat(SURVEY_KEYS)
  .concat(...[1, 2].map((n) => SCENE_KEYS.map((k) => "scene" + n + "_" + k)))
  .concat(["practiceFeeling", "practiceMs", "practiceMisses", "practiceHint", "json"]);

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const body = e.postData.contents;
    if (body.length > MAX_CHARS) throw new Error("too large");
    const data = JSON.parse(body);
    const survey = data.survey;
    if (!survey || survey.q1_agreeToTakePart !== "Yes, I agree" || survey.q2_adult !== "Yes") {
      throw new Error("no consent");
    }

    lock.waitLock(20000);
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADER);
    if (alreadySaved(sheet, survey)) return reply({ ok: true });

    const demo = data.demo || {};
    const scenes = survey.scenes || [];
    const row = [new Date().toISOString(), survey.submittedAt, survey.testerId]
      .concat(SURVEY_KEYS.map((k) => survey[k]))
      .concat(...[0, 1].map((i) => SCENE_KEYS.map((k) => (scenes[i] || {})[k])))
      .concat([demo.feeling, demo.ms, demo.misses, demo.hint, body]);
    sheet.appendRow(row.map(safe));
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err.message || err) });
  } finally {
    lock.releaseLock();
  }
}

/** A "Try again" after a lost reply must not add the same submission twice. */
function alreadySaved(sheet, survey) {
  const rows = sheet.getLastRow() - 1;
  if (rows < 1) return false;
  return sheet.getRange(2, 2, rows, 2).getDisplayValues()
    .some((r) => r[0] === String(survey.submittedAt) && r[1] === String(survey.testerId));
}

/** Keeps typed answers as text, so one starting with "=" is never run as a formula. */
function safe(value) {
  if (value === undefined || value === null) return "";
  return typeof value === "string" && /^[=+\-@]/.test(value) ? "'" + value : value;
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
