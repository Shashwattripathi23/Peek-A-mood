import { useEffect, useRef, useState } from "react";
import { boxStyle, hitTest, intendedObject, isAnswer } from "../lib/scenes.js";
import { fmt } from "../lib/util.js";
import { FeelingName, TopBar } from "./Ornaments.jsx";
import SceneView, { Pin } from "./SceneView.jsx";

/** Level 1, the demo: the player knows the feeling and gets feedback on every click. */
export default function PlayScreen({ scene, feeling, total, onFound }) {
  const name = feeling.name.toLowerCase();
  const hintTarget = intendedObject(scene);
  const [found, setFound] = useState(null); // the object the player found
  const [pin, setPin] = useState(null);
  const [hint, setHint] = useState(false);
  const [info, setInfo] = useState({ title: "Look closely", text: `Somewhere in this crowd is one small sign of ${name}. ${feeling.line}` });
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
    if (isAnswer(scene, o)) {
      stopped.current = true;
      const ms = Date.now() - t0.current;
      setElapsed(ms);
      setFound(o);
      setInfo({ title: "Found it", text: `The ${o.label}.` });
      setTimeout(() => onFound({ ms, misses: misses.current, hint, objectId: o.id }), 1400);
      return;
    }
    misses.current += 1;
    if (!o) setInfo({ title: "Nothing there", text: `Keep looking for ${name}.` });
    else if (o.feeling) setInfo({ title: `That's ${o.tag}`, text: `The ${o.label} is a different feeling. Keep looking for ${name}.` });
    else setInfo({ title: "Just an ordinary thing", text: `The ${o.label} hides no feeling. Keep looking for ${name}.` });
  };

  const showHint = () => {
    setHint(true);
    setInfo({ title: "A hint", text: `It's somewhere inside the dashed circle.` });
  };

  return (
    <section className="screen">
      <TopBar right={`Painting 1 of ${total} · Practice`} />
      <div className="screen-head">
        <p className="eyebrow">Practice</p>
        <h1 className="page-title">Find <FeelingName feeling={feeling} /></h1>
        <p className="muted">The whole scene feels one way. What you're looking for feels the opposite.</p>
      </div>

      <div className="layout">
        <aside className="side">
          <div className={`wall-label${found ? " good" : ""}`} aria-live="polite">
            <p className="wl-title">{info.title}</p>
            <p className="wl-text">{info.text}</p>
          </div>
          <dl className="stats">
            <div><dt>Time</dt><dd>{fmt(elapsed)}</dd></div>
            <div><dt>Misses</dt><dd>{misses.current}</dd></div>
          </dl>
          <button className="ghost" type="button" disabled={hint || Boolean(found)} onClick={showHint}>Show a hint</button>
        </aside>
        <SceneView scene={scene} onPick={pick}>
          {hint && !found && <div className="box hint" style={boxStyle(hintTarget.hit, 6)} />}
          {found ? <div className="box found" style={boxStyle(found.hit, 1)} /> : pin && <Pin key={`${pin.x},${pin.y}`} {...pin} />}
        </SceneView>
      </div>
    </section>
  );
}
