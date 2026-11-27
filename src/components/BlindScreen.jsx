import { useRef, useState } from "react";
import { matchFeeling } from "../lib/game.js";
import { hitTest } from "../lib/scenes.js";
import SceneView, { Pin } from "./SceneView.jsx";

/** Levels 2+: no feeling given and no feedback. The player marks one spot and names the feeling. */
export default function BlindScreen({ scene, level, total, onSubmit }) {
  const [pin, setPin] = useState(null);
  const [text, setText] = useState("");
  const t0 = useRef(Date.now());
  const ready = pin && text.trim();

  const pick = (x, y) => setPin({ x, y, objectId: hitTest(scene, x, y)?.id ?? null });

  const submit = (e) => {
    e.preventDefault();
    if (!ready) return;
    onSubmit({
      sceneId: scene.id,
      intendedFeeling: scene.intendedFeeling,
      intendedObjectId: scene.intendedObjectId,
      selectedObjectId: pin.objectId,
      pin: { x: pin.x, y: pin.y },
      typedFeeling: text.trim(),
      matchedFeeling: matchFeeling(text),
      ms: Date.now() - t0.current,
    });
  };

  return (
    <section>
      <h2>Level {level} of {total}</h2>
      <p className="lede">
        One small thing in this scene feels different from everything around it. Find it, click it, and name the
        feeling it gives you.
      </p>
      <form className="card answer" onSubmit={submit}>
        <p className="note" style={{ margin: 0 }}>
          {pin ? "Marker placed. Click elsewhere to move it." : "Click the painting to place your marker."}
        </p>
        <label htmlFor="feeling-input">What feeling does it represent?</label>
        <div className="row">
          <input id="feeling-input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a feeling" autoComplete="off" style={{ flex: 1, minWidth: 180 }} />
          <button type="submit" disabled={!ready}>{level === total ? "Finish" : "Next level"}</button>
        </div>
      </form>
      <SceneView scene={scene} onPick={pick}>{pin && <Pin {...pin} />}</SceneView>
    </section>
  );
}
