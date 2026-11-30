import { useState } from "react";
import { TopBar } from "./Ornaments.jsx";
import { Pin } from "./SceneView.jsx";
import { canSend } from "../lib/results.js";

// Shown in the consent text.
const TEAM_EMAIL = "1anjaliyadav5@gmail.com";
// How many paintings the participant answers the Section 3 questions about.
const SCENE_SECTIONS = 2;

// Counts in the consent text are written as words.
const inWords = (n) => ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][n] ?? n;

const YES_NO = ["Yes", "No"];
const CONSENT = [
  { id: "q1_agreeToTakePart", n: 1, text: "I have read the information above and agree to take part.", options: ["Yes, I agree", "No, I do not agree"] },
  { id: "q2_adult", n: 2, text: "I am 18 years or older.", options: YES_NO },
  { id: "q3_mayQuote", n: 3, text: "You may quote my written answers anonymously in the report and poster.", options: YES_NO },
];

/** Answering "No" to question 1 or 2 ends the survey. A "No" to question 3 does not. */
const declined = (a) => a.q1_agreeToTakePart === CONSENT[0].options[1] || a.q2_adult === "No";

const Question = ({ n, text, children }) => (
  <fieldset className="question">
    <legend><span className="q-num">{n}</span>{text}</legend>
    {children}
  </fieldset>
);

const Choices = ({ name, options, value, onChange }) => (
  <div className="choices">
    {options.map((o) => (
      <label key={o} className="choice">
        <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} required />
        {o}
      </label>
    ))}
  </div>
);

/** A 1 to 5 linear scale. */
const Scale = ({ name, value, onChange }) => (
  <div className="scale">
    <span>Not at all</span>
    {[1, 2, 3, 4, 5].map((i) => (
      <label key={i} className="scale-point">
        <input type="radio" name={name} value={i} checked={value === i} onChange={() => onChange(i)} required />
        {i}
      </label>
    ))}
    <span>Very much</span>
  </div>
);

/** A required text answer; spaces alone don't count. */
function Text({ id, value, onChange, long, optional }) {
  const Tag = long ? "textarea" : "input";
  return (
    <Tag
      aria-labelledby={id}
      className="text-answer"
      rows={long ? 3 : undefined}
      value={value || ""}
      required={!optional}
      autoComplete="off"
      ref={(el) => el?.setCustomValidity(!optional && el.value && !el.value.trim() ? "Please write an answer." : "")}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

/**
 * The survey after the last painting. It comes before the results page, which shows the hidden answers.
 * `paintings` are the ones the survey can ask about: { sceneId, name, src, pin, feeling }.
 * `played` is how many paintings the game has, including any the survey leaves out.
 */
export default function SurveyScreen({ paintings, played, onSubmit, onSkip }) {
  const sceneCount = Math.min(SCENE_SECTIONS, paintings.length);
  const pages = ["consent", "about", ...Array.from({ length: sceneCount }, (_, i) => `scene${i}`), "final"];
  const [page, setPage] = useState(0);
  const [a, setA] = useState({}); // answers to questions 1-5 and 13-15
  const [scenes, setScenes] = useState(() => Array.from({ length: sceneCount }, () => ({})));
  const current = pages[page];
  const sceneIndex = current.startsWith("scene") ? Number(current.slice(5)) : -1;

  const set = (key) => (v) => setA((prev) => ({ ...prev, [key]: v }));
  const setScene = (key) => (v) => setScenes((prev) => prev.map((s, i) => (i === sceneIndex ? { ...s, [key]: v } : s)));
  const turn = (to) => { setPage(to); window.scrollTo(0, 0); };

  const submit = (e) => {
    e.preventDefault();
    // Without consent nothing is recorded.
    if (current === "consent" && declined(a)) return onSubmit(null);
    if (current !== "final") return turn(page + 1);
    const trimmed = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === "string" ? v.trim() : v]));
    const { q4_testerId, ...rest } = trimmed(a);
    onSubmit({
      submittedAt: new Date().toISOString(),
      testerId: q4_testerId,
      q15_comments: "",
      ...rest,
      scenes: scenes.map(({ sceneId, ...s }) => {
        const p = paintings.find((x) => x.sceneId === sceneId);
        return { q6_sceneId: sceneId, q6_sceneName: p.name, sceneFeeling: p.feeling, ...trimmed(s) };
      }),
    });
  };

  const scene = scenes[sceneIndex] || {};
  const chosen = paintings.find((p) => p.sceneId === scene.sceneId);
  const takenElsewhere = scenes.filter((_, i) => i !== sceneIndex).map((s) => s.sceneId);
  const last = current === "final" || (current === "consent" && declined(a));

  return (
    <section className="screen">
      <TopBar right={`Survey · ${page + 1} of ${pages.length}`} />
      {/* The key remounts the fields on each page, so no field keeps another's state. */}
      <form className="survey" onSubmit={submit} key={current}>
        {current === "consent" && (
          <>
            <h1 className="page-title">Peek-a-mood: find the hidden object</h1>
            <h2 className="summary-title">Information and consent</h2>
            <p>
              We are students on the AI &amp; Art course at Leiden University. We are testing a small interactive painting
              game. You will search {inWords(played)} paintings for a hidden object, then answer a few questions, some of them
              about {inWords(sceneCount)} of the paintings. It takes about 5 minutes.
            </p>
            <ul>
              <li>Taking part is voluntary, and you can stop at any time without giving a reason.</li>
              <li>We do not collect your name, email or any personal data. Your answers are anonymous.</li>
              <li>Your answers are only used in our course report and poster.</li>
              {canSend && <li>When you submit, your answers and game results are sent to a Google Sheet used by our team.</li>}
              <li>There are no right or wrong answers. Some paintings show sad or tense scenes.</li>
              <li>Questions? {TEAM_EMAIL}</li>
            </ul>
            {CONSENT.map((q) => (
              <Question key={q.id} n={q.n} text={q.text}>
                <Choices name={q.id} options={q.options} value={a[q.id]} onChange={set(q.id)} />
              </Question>
            ))}
          </>
        )}

        {current === "about" && (
          <>
            <h1 className="page-title">About the test</h1>
            <Question n={4} text={<span id="q4">Tester ID (given to you by the person running the test)</span>}>
              <Text id="q4" value={a.q4_testerId} onChange={set("q4_testerId")} />
            </Question>
            <Question n={5} text="How often do you play hidden-object or search-and-find games?">
              <Choices name="q5" options={["Often", "Sometimes", "Never"]} value={a.q5_playsSearchGames} onChange={set("q5_playsSearchGames")} />
            </Question>
          </>
        )}

        {sceneIndex >= 0 && (
          <>
            <h1 className="page-title">Painting questions{sceneCount > 1 ? ` (${sceneIndex + 1} of ${sceneCount})` : ""}</h1>
            <p className="muted">
              Answer about {sceneIndex === 0 ? "one" : "another"} of the paintings you just played. Choose it first.
            </p>
            <Question n={6} text={<span id="q6">Which scene did you just play?</span>}>
              <select aria-labelledby="q6" value={scene.sceneId || ""} onChange={(e) => setScene("sceneId")(e.target.value)} required>
                <option value="" disabled>Choose a painting…</option>
                {paintings.map((p) => (
                  <option key={p.sceneId} value={p.sceneId} disabled={takenElsewhere.includes(p.sceneId)}>{p.name}</option>
                ))}
              </select>
              {chosen && (
                <figure className="survey-painting">
                  <div className="stage">
                    <img src={chosen.src} alt={chosen.name} />
                    {chosen.pin && <Pin {...chosen.pin} />}
                  </div>
                  <figcaption className="muted small">{chosen.pin ? "The ring is your mark." : "The practice painting."}</figcaption>
                </figure>
              )}
            </Question>
            <Question n={7} text="The painting as a whole felt negative (sad, tense or hostile).">
              <Scale name="q7" value={scene.q7_paintingFeltNegative} onChange={setScene("q7_paintingFeltNegative")} />
            </Question>
            <Question n={8} text={<span id="q8">What feeling do you think the hidden object stood for?</span>}>
              <Text id="q8" value={scene.q8_objectFeeling} onChange={setScene("q8_objectFeeling")} />
            </Question>
            <Question n={9} text="The hidden object felt positive (warm, hopeful or kind).">
              <Scale name="q9" value={scene.q9_objectFeltPositive} onChange={setScene("q9_objectFeltPositive")} />
            </Question>
            <Question n={10} text="It was hard to find the hidden object.">
              <Scale name="q10" value={scene.q10_hardToFind} onChange={setScene("q10_hardToFind")} />
            </Question>
            <Question n={11} text="My eyes were pulled to the negative details first.">
              <Choices name="q11" options={[...YES_NO, "Not sure"]} value={scene.q11_negativeDetailsFirst} onChange={setScene("q11_negativeDetailsFirst")} />
            </Question>
            <Question n={12} text="Finding the object changed how I felt about the painting.">
              <Scale name="q12" value={scene.q12_findingChangedFeeling} onChange={setScene("q12_findingChangedFeeling")} />
            </Question>
          </>
        )}

        {current === "final" && (
          <>
            <h1 className="page-title">Final questions</h1>
            <Question n={13} text={<span id="q13">In one sentence, what do you think this project is about?</span>}>
              <Text id="q13" long value={a.q13_projectIdea} onChange={set("q13_projectIdea")} />
            </Question>
            <Question n={14} text="Would a personalised version, where you choose the feeling and object, be more meaningful to you, or too personal?">
              <Choices name="q14" options={["More meaningful", "Too personal", "No difference"]} value={a.q14_personalised} onChange={set("q14_personalised")} />
            </Question>
            <Question n={15} text={<span id="q15">Any comments or suggestions? (optional)</span>}>
              <Text id="q15" long optional value={a.q15_comments} onChange={set("q15_comments")} />
            </Question>
          </>
        )}

        <div className="row end">
          {/* Skipping records and sends nothing. */}
          <button type="button" className="ghost skip" onClick={onSkip}>Skip survey and see results</button>
          {page > 0 && <button type="button" className="ghost" onClick={() => turn(page - 1)}>Back</button>}
          <button type="submit">{last ? "Submit" : "Next"} <span aria-hidden="true">→</span></button>
        </div>
      </form>
    </section>
  );
}

const STATUS = {
  none: "You did not take part in the survey, so no results were saved.",
  sending: "Sending your answers… please keep this page open.",
  sent: "Your answers have been sent. Thank you for helping us.",
  failed: "Your answers could not be sent. Check your connection and try again. A copy was saved in your downloads folder.",
  off: "Your results were saved as a JSON file in your downloads folder.",
};

/** The confirmation message. The project's idea is only revealed here, after question 13. */
export function ThanksScreen({ delivery, onRetry, onDownload, onNext }) {
  return (
    <section className="screen">
      <TopBar right="Survey" />
      <div className="survey">
        <h1 className="page-title">Thank you!</h1>
        <p className="lead">
          Most paintings hid one positive feeling (such as joy, hope or kindness) inside a negative scene; one did the
          reverse and hid sadness. We wanted to see whether you would find the hidden feeling, and what you noticed first.
        </p>
        <p className={delivery === "failed" ? "err" : "muted"} role="status">{STATUS[delivery]}</p>
        <div className="row end">
          {delivery !== "none" && delivery !== "sending" && (
            <button type="button" className="ghost" onClick={onDownload}>Download a copy</button>
          )}
          {delivery === "failed" && <button type="button" onClick={onRetry}>Try sending again</button>}
          {/* Waits for the send to finish, so a failure can't go unnoticed. */}
          <button type="button" disabled={delivery === "sending"} onClick={onNext}>
            See what was hidden <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
