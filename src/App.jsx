import { useState } from "react";
// Box editor (disabled). To turn it back on, restore this import and the blocks marked "Box editor" below,
// in WelcomeScreen.jsx, and in vite.config.js.
// import { Suspense, lazy } from "react";
import WelcomeScreen from "./components/WelcomeScreen.jsx";
import PlayScreen from "./components/PlayScreen.jsx";
import RevealScreen from "./components/RevealScreen.jsx";
import BlindScreen from "./components/BlindScreen.jsx";
import ResultsScreen from "./components/ResultsScreen.jsx";
import SurveyScreen, { ThanksScreen } from "./components/SurveyScreen.jsx";
import { feelingInfo } from "./lib/game.js";
import { buildResults, canSend, downloadResults, sendResults } from "./lib/results.js";
import { LEVEL_SCENES, SCENES, demoScene } from "./lib/scenes.js";

// Box editor (disabled): only existed under `npm run dev`, opened with ?edit.
// const EditorScreen = import.meta.env.DEV ? lazy(() => import("./components/EditorScreen.jsx")) : null;
// const editing = Boolean(EditorScreen) && new URLSearchParams(location.search).has("edit");

// Played like any other painting, but the survey doesn't ask about it: its wording assumes a positive object
// in a negative scene, and this one is the reverse.
const NOT_IN_SURVEY = ["sadness"];

const shuffle =(a) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [feeling, setFeeling] = useState(null);
  const [demo, setDemo] = useState(null);
  const [order, setOrder] = useState([]); // blind scene ids, shuffled per game
  const [answers, setAnswers] = useState([]);
  const [survey, setSurvey] = useState(null); // stays null if the player did not consent
  const [delivery, setDelivery] = useState("none"); // "none" (no consent), "sending", "sent", "failed" or "off"
  const total = 1 + LEVEL_SCENES.length;

  const go = (s) => { setScreen(s); window.scrollTo(0, 0); };

  function pick(f) {
    setFeeling(f);
    setDemo(null);
    setAnswers([]);
    setSurvey(null);
    setOrder(shuffle(LEVEL_SCENES));
    go("demo");
  }

  function answer(a) {
    const next = [...answers, a];
    setAnswers(next);
    go(next.length < order.length ? "blind" : "survey");
  }

  function finishSurvey(s) {
    setSurvey(s);
    if (s) deliver(buildResults({ feeling, demo, answers, survey: s }));
    else setDelivery("none");
    go("thanks");
  }

  // Goes straight to the results. Nothing from this game is saved or sent.
  function skipSurvey() {
    setSurvey(null);
    go("results");
  }

  // Sends the results to the team. If that isn't possible, they are downloaded so nothing is lost.
  async function deliver(data) {
    if (!canSend) {
      setDelivery("off");
      downloadResults(data);
      return;
    }
    setDelivery("sending");
    try {
      await sendResults(data);
      setDelivery("sent");
    } catch (e) {
      console.error("Could not send results:", e);
      setDelivery("failed");
      downloadResults(data);
    }
  }

  // The paintings the survey can ask about. Blind ones are named by number only, so no feeling is given away.
  const paintings = () => {
    const practice = demoScene(feeling.id);
    return [
      { sceneId: practice.id, name: `Painting 1 (practice: ${feelingInfo(practice.intendedFeeling).name})`, src: practice.src, feeling: practice.intendedFeeling },
      ...answers.map((a, i) => ({ sceneId: a.sceneId, name: `Painting ${i + 2}`, src: SCENES[a.sceneId].src, pin: a.pin, feeling: a.intendedFeeling })),
    ].filter((p) => !NOT_IN_SURVEY.includes(p.sceneId)); // filtered after naming, so numbers still match the game
  };

  const restart = () => go("welcome");
  const step = answers.length; // index of the current blind level

  // Box editor (disabled)
  // if (editing) {
  //   return (
  //     <main className="wide">
  //       <Suspense fallback={null}><EditorScreen /></Suspense>
  //     </main>
  //   );
  // }

  return (
    <main>
      {screen === "welcome" && <WelcomeScreen onPick={pick} />}
      {screen === "demo" && (
        <PlayScreen
          scene={demoScene(feeling.id)}
          feeling={feeling}
          total={total}
          onFound={(r) => { setDemo(r); go("reveal"); }}
        />
      )}
      {screen === "reveal" && (
        <RevealScreen
          scene={demoScene(feeling.id)}
          feeling={feeling}
          result={demo}
          blindCount={order.length}
          onNext={() => go("blind")}
          onRestart={restart}
        />
      )}
      {screen === "blind" && (
        <BlindScreen key={order[step]} scene={SCENES[order[step]]} level={step + 2} total={total} onSubmit={answer} />
      )}
      {screen === "survey" && <SurveyScreen paintings={paintings()} played={total} onSubmit={finishSurvey} onSkip={skipSurvey} />}
      {screen === "thanks" && (
        <ThanksScreen
          delivery={delivery}
          onRetry={() => deliver(buildResults({ feeling, demo, answers, survey }))}
          onDownload={() => downloadResults(buildResults({ feeling, demo, answers, survey }))}
          onNext={() => go("results")}
        />
      )}
      {screen === "results" && <ResultsScreen feeling={feeling} demo={demo} answers={answers} survey={survey} onRestart={restart} />}
    </main>
  );
}
