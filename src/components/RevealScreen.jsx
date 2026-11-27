import { useEffect, useRef } from "react";
import { intendedObject } from "../lib/scenes.js";
import { fmt } from "../lib/util.js";

/** After the demo: a close-up of the object, then the rules for the blind levels. */
export default function RevealScreen({ scene, feeling, result, blindCount, onNext, onRestart }) {
  const canvas = useRef(null);
  const t = intendedObject(scene).box;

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
    <section>
      <h1 style={{ fontSize: "clamp(2rem,5vw,3rem)" }}>Demo complete.</h1>
      <div className="reveal">
        <canvas ref={canvas} width="560" height="330" role="img" aria-label="Close-up of the hidden object" />
        <div>
          <p>There it was: the {intendedObject(scene).label}. {feeling.line} Everything around it said the opposite.</p>
          <p className="stat">
            Found in {fmt(result.ms)}
            {result.misses ? `, after ${result.misses} wrong click${result.misses > 1 ? "s" : ""}` : ", first try"}
            {result.hint ? ", with a hint." : "."}
          </p>
          {blindCount > 0 && (
            <div className="card" style={{ margin: "16px 0" }}>
              <h2>Now the real levels</h2>
              <p style={{ margin: 0 }}>
                In the next {blindCount} paintings you won't be told which feeling is hidden, and you won't be told if
                you're right. Find the one small thing that feels out of place, click it, and name the feeling it gives
                you. You'll see how your answers compare at the end.
              </p>
            </div>
          )}
          <div className="row">
            {blindCount > 0 && <button type="button" onClick={onNext}>Start level 2</button>}
            <button className="ghost" type="button" onClick={onRestart}>Back to start</button>
          </div>
        </div>
      </div>
    </section>
  );
}
