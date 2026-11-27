import { useEffect, useRef, useState } from "react";
import { feelingById } from "../lib/game.js";
import { boxStyle, hitTest, intendedObject } from "../lib/scenes.js";
import { fmt } from "../lib/util.js";
import SceneView, { Pin } from "./SceneView.jsx";

/** Level 1, the demo: the player knows the feeling and gets feedback on every click. */
export default function PlayScreen({ scene, feeling, total, onFound }) {
  const name = feeling.name.toLowerCase();
  const target = intendedObject(scene);
  const [found, setFound] = useState(false);
  const [pin, setPin] = useState(null);
  const [hint, setHint] = useState(false);
  const [info, setInfo] = useState({
    title: "Look closely",
    text: `Somewhere in this scene is one small sign of ${name}. ${feeling.line} Zoom in and click it.`,
  });
  const [elapsed, setElapsed] = useState(0);
  const t0 = useRef(Date.now());
  const misses = useRef(0);
  const stopped = useRef(false);

  useEffect(() => {
    const id = setInterval(() => { if (!stopped.current) setElapsed(Date.now() - t0.current); }, 500);
    return () => clearInterval(id);
  }, []);

  const pick = (x, y) => {
    if (found) return;
    setPin({ x, y });
    const o = hitTest(scene, x, y);
    if (o && o.id === target.id) {
      stopped.current = true;
      const ms = Date.now() - t0.current;
      setElapsed(ms);
      setFound(true);
      setInfo({ title: "Found it", text: `The ${o.label}.` });
      setTimeout(() => onFound({ ms, misses: misses.current, hint }), 1200);
      return;
    }
    misses.current += 1;
    if (!o) setInfo({ title: "Nothing hidden there", text: `Keep looking for ${name}.` });
    else if (o.feeling) setInfo({
      title: `That is ${feelingById[o.feeling].name.toLowerCase()}`,
      text: `The ${o.label} stands for a different feeling. Keep looking for ${name}.`,
    });
    else setInfo({ title: "Just an ordinary thing", text: `The ${o.label} doesn't hide a feeling. Keep looking for ${name}.` });
  };

  const showHint = () => {
    setHint(true);
    setInfo({ title: "A hint", text: `The sign of ${name} is somewhere inside the dotted circle.` });
  };

  return (
    <section>
      <h2>Level 1 of {total} (demo): find {name}</h2>
      <p className="lede">The whole scene says one thing. The object you want says the opposite.</p>
      <div className="info">
        <div className="card" aria-live="polite">
          <h2>{info.title}</h2>
          <p style={{ margin: 0 }}>{info.text}</p>
        </div>
        <div className="card">
          <p className="stat">Time <b>{fmt(elapsed)}</b></p>
          <p className="stat">Wrong clicks <b>{misses.current}</b></p>
          <button className="ghost" type="button" disabled={hint || found} onClick={showHint}>Give me a hint</button>
        </div>
      </div>
      <SceneView scene={scene} onPick={pick}>
        {hint && !found && <div className="box hint" style={boxStyle(target.hit, 6)} />}
        {found ? <div className="box found" style={boxStyle(target.hit, 1)} /> : pin && <Pin {...pin} />}
      </SceneView>
    </section>
  );
}
