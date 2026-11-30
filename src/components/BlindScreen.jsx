import { useRef, useState } from "react";
import { matchFeeling } from "../lib/game.js";
import { hitTest } from "../lib/scenes.js";
import { TopBar } from "./Ornaments.jsx";
import SceneView, { Pin } from "./SceneView.jsx";

/** Levels 2+: no feeling given and no feedback. The player marks one spot and names the feeling. */
export default function BlindScreen({ scene, level, total, onSubmit }) {
  const [pin, setPin] = useState(null);
  const [text, setText] = useState("");
  const t0 = useRef(Date.now());
  const ready = pin && text.trim();

  const pick = (x, y) => {
    const o = hitTest(scene, x, y);
    setPin({ x, y, objectId: o?.id ?? null, feeling: o?.feeling ?? null });
  };

  const submit = (e) => {
    e.preventDefault();
    if (!ready) return;
    onSubmit({
      sceneId: scene.id,
      intendedFeeling: scene.intendedFeeling,
      intendedObjectId: scene.intendedObjectId,
      selectedObjectId: pin.objectId,
      selectedObjectFeeling: pin.feeling,
      pin: { x: pin.x, y: pin.y },
      typedFeeling: text.trim(),
      matchedFeeling: matchFeeling(text),
      ms: Date.now() - t0.current,
    });
  };

  return (
    <section className="screen">
      <TopBar right={`Painting ${level} of ${total}`} />
      <div className="screen-head">
        <p className="eyebrow">Blind</p>
        <h1 className="page-title">What doesn't belong?</h1>
        <p className="muted">Something small here feels different from everything around it. Mark it, then name the feeling.</p>
      </div>

      <div className="layout">
        <form className="side" onSubmit={submit}>
          <div className="wall-label" aria-live="polite">
            <p className="wl-title">{pin ? "Marked" : "1. Mark it"}</p>
            <p className="wl-text">{pin ? "Click somewhere else to move your mark." : "Click the painting where you find it."}</p>
          </div>
          <div className="answer">
            <label htmlFor="feeling-input">2. It makes me feel</label>
            <input id="feeling-input" value={text} onChange={(e) => setText(e.target.value)} placeholder="a feeling…" autoComplete="off" />
          </div>
          <button type="submit" disabled={!ready}>
            {level === total ? "Continue to survey" : "Next painting"} <span aria-hidden="true">→</span>
          </button>
        </form>
        <SceneView scene={scene} onPick={pick}>
          {pin && <Pin key={`${pin.x},${pin.y}`} {...pin} />}
        </SceneView>
      </div>
    </section>
  );
}
