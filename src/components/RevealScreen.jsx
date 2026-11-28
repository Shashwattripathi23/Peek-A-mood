import { useEffect, useRef } from "react";
import { intendedObject, objectById } from "../lib/scenes.js";
import { fmt } from "../lib/util.js";
import { FeelingName, TopBar } from "./Ornaments.jsx";
import SceneSummary from "./SceneSummary.jsx";

/** After the demo: a close-up of the object, then the rules for the blind levels. */
export default function RevealScreen({ scene, feeling, result, blindCount, onNext, onRestart }) {
  const canvas = useRef(null);
  const obj = objectById(scene, result.objectId) || intendedObject(scene);
  const t = obj.box;

  useEffect(() => {
    const c = canvas.current, g = c.getContext("2d");
    const img = new Image();
    img.onload = () => {
      const W = img.naturalWidth, H = img.naturalHeight;
      const sw = Math.max(W * 0.15, (t.w / 100) * W * 3);
      const sh = (sw * c.height) / c.width;
      const cx = ((t.x + t.w / 2) / 100) * W, cy = ((t.y + t.h / 2) / 100) * H;
      const sx = Math.min(Math.max(0, cx - sw / 2), W - sw);
      const sy = Math.min(Math.max(0, cy - sh / 2), H - sh);
      g.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
    };
    img.src = scene.src;
  }, [scene, t]);

  return (
    <section className="screen">
      <TopBar right={`Painting 1 of ${blindCount + 1} · Practice`} />
      <div className="reveal">
        <figure className="detail">
          <div className="frame">
            <canvas ref={canvas} width="640" height="400" role="img" aria-label={`Close-up of the ${obj.label}`} />
          </div>
          <figcaption>Detail, enlarged</figcaption>
        </figure>
        <div className="reveal-text">
          <p className="eyebrow">Found it</p>
          <h1 className="page-title">The {obj.label}</h1>
          <p className="lead">
            A small sign of <FeelingName feeling={feeling} />. {obj.meaning || feeling.line}
          </p>
          <h2 className="summary-title">About this painting</h2>
          <SceneSummary scene={scene} />
          <dl className="stats">
            <div><dt>Time</dt><dd>{fmt(result.ms)}</dd></div>
            <div><dt>Misses</dt><dd>{result.misses}</dd></div>
            <div><dt>Hint</dt><dd>{result.hint ? "Yes" : "No"}</dd></div>
          </dl>
          {blindCount > 0 && (
            <div className="wall-label">
              <p className="wl-title">Next: {blindCount === 1 ? "a blind painting" : `${blindCount} blind paintings`}</p>
              <p className="wl-text">
                Nobody will tell you which feeling is hidden, or whether you're right. Find a small thing that feels out
                of place, mark it, and name the feeling it gives you. You'll see how you did at the end.
              </p>
            </div>
          )}
          <div className="row">
            {blindCount > 0 && <button type="button" onClick={onNext}>Start <span aria-hidden="true">→</span></button>}
            <button className="ghost" type="button" onClick={onRestart}>Back to start</button>
          </div>
        </div>
      </div>
    </section>
  );
}
