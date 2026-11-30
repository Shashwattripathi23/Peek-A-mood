// The results file: what the player did in the game, plus their survey answers.

const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export const buildResults = ({ feeling, demo, answers, survey }) => ({
  finishedAt: survey?.submittedAt ?? new Date().toISOString(),
  testerId: survey?.testerId ?? null,
  demo: { feeling: feeling.id, ...demo },
  answers,
  survey,
});

// The Google Apps Script web app that collects results (see apps-script/Code.gs). Set at build time.
const RESULTS_URL = import.meta.env.VITE_RESULTS_URL;
export const canSend = Boolean(RESULTS_URL);

/** Sends the results to the team's sheet. Throws unless the script confirms it saved them. */
export async function sendResults(data) {
  const res = await fetch(RESULTS_URL, {
    method: "POST",
    // A plain-text body needs no CORS preflight, which Apps Script can't answer.
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(data),
    keepalive: true, // lets the request finish if the tab is closed
    signal: AbortSignal.timeout(30000),
  });
  const reply = await res.json();
  if (!reply.ok) throw new Error(reply.error || "not saved");
}

export function downloadResults(data) {
  const stamp = data.finishedAt.slice(0, 19).replace(/[:T]/g, "-");
  const name = ["peek-a-mood-results", slug(data.testerId || ""), stamp].filter(Boolean).join("_");
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  Object.assign(document.createElement("a"), { href: url, download: `${name}.json` }).click();
  // Revoked late: some browsers read the file after click() returns.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
