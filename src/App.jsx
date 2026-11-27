import { useState } from "react";
import WelcomeScreen from "./components/WelcomeScreen.jsx";
import PlayScreen from "./components/PlayScreen.jsx";
import RevealScreen from "./components/RevealScreen.jsx";
import BlindScreen from "./components/BlindScreen.jsx";
import ResultsScreen from "./components/ResultsScreen.jsx";
import { LEVEL_SCENES, SCENES, demoScene } from "./lib/scenes.js";

const shuffle = (a) => {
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
  const total = 1 + LEVEL_SCENES.length;

  const go = (s) => { setScreen(s); window.scrollTo(0, 0); };

  function pick(f) {
    setFeeling(f);
    setDemo(null);
    setAnswers([]);
    setOrder(shuffle(LEVEL_SCENES));
    go("demo");
  }

  function answer(a) {
    const next = [...answers, a];
    setAnswers(next);
    go(next.length < order.length ? "blind" : "results");
  }

  const restart = () => go("welcome");
  const step = answers.length; // index of the current blind level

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
      {screen === "results" && <ResultsScreen feeling={feeling} demo={demo} answers={answers} onRestart={restart} />}
    </main>
  );
}
