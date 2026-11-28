import { useRef, useState } from "react";
import { EDITABLE } from "../lib/scenes.js";

// Dev-only tool for correcting object boxes. Opened with ?edit (or ?edit=<scene file name>).

const IDS = Object.keys(EDITABLE).sort();
const clamp = (v) => Math.min(Math.max(v, 0), 100);
const clone = (j) => JSON.parse(JSON.stringify(j));

/** box_2d [ymin, xmin, ymax, xmax] (0-1000) <-> percent rect. */
const toRect = (b) =>
  Array.isArray(b) && b.length === 4 && b.every((n) => Number.isFinite(Number(n)))
    ? { x: b[1] / 10, y: b[0] / 10, w: (b[3] - b[1]) / 10, h: (b[2] - b[0]) / 10 }
    : null;
const toBox2d = (r) => [r.y, r.x, r.y + r.h, r.x + r.w].map((v) => Math.round(clamp(v) * 10));
const rectStyle = (r) => ({ left: `${r.x}%`, top: `${r.y}%`, width: `${r.w}%`, height: `${r.h}%` });
const norm = (d) => ({ x: Math.min(d.x0, d.x1), y: Math.min(d.y0, d.y1), w: Math.abs(d.x1 - d.x0), h: Math.abs(d.y1 - d.y0) });

export default function EditorScreen() {
  const first = new URLSearchParams(location.search).get("edit");
  const [sceneId, setSceneId] = useState(IDS.includes(first) ? first : IDS[0]);
  const [json, setJson] = useState(() => (sceneId ? clone(EDITABLE[sceneId].json) : null));
  const [sel, setSel] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [drag, setDrag] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [status, setStatus] = useState("");
  const stage = useRef(null);

  if (!sceneId) return <p className="err">No images with JSON files found in the images folder.</p>;
  const objects = json.objects || [];
  const current = objects[sel];

  const open = (id) => {
    if (dirty && !confirm("Discard unsaved changes to this painting?")) return;
    setSceneId(id);
    setJson(clone(EDITABLE[id].json));
    setSel(0);
    setDirty(false);
    setStatus("");
    history.replaceState(null, "", `?edit=${encodeURIComponent(id)}`);
  };

  const point = (e) => {
    const r = stage.current.getBoundingClientRect();
    return { x: clamp(((e.clientX - r.left) / r.width) * 100), y: clamp(((e.clientY - r.top) / r.height) * 100) };
  };

  const down = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = point(e);
    setDrag({ x0: p.x, y0: p.y, x1: p.x, y1: p.y });
  };
  const move = (e) => { if (drag) { const p = point(e); setDrag({ ...drag, x1: p.x, y1: p.y }); } };
  const up = () => {
    if (!drag) return;
    const r = norm(drag);
    setDrag(null);
    if (r.w < 0.3 || r.h < 0.3) {
      // A click rather than a drag: select the smallest box under the pointer.
      let best = -1, area = Infinity;
      objects.forEach((o, i) => {
        const b = toRect(o.box_2d);
        if (b && drag.x0 >= b.x && drag.x0 <= b.x + b.w && drag.y0 >= b.y && drag.y0 <= b.y + b.h && b.w * b.h < area) { best = i; area = b.w * b.h; }
      });
      if (best >= 0) setSel(best);
      return;
    }
    if (!current) return;
    const next = clone(json);
    next.objects[sel] = { ...next.objects[sel], box_2d: toBox2d(r), found: true };
    setJson(next);
    setDirty(true);
    setStatus("");
  };

  const save = async () => {
    setStatus("Saving…");
    try {
      const r = await fetch(`/__scene/${encodeURIComponent(sceneId)}`, { method: "POST", body: JSON.stringify(json) });
      if (!r.ok) throw new Error(await r.text());
      EDITABLE[sceneId].json = clone(json);
      setDirty(false);
      setStatus(`Saved images/${sceneId}.json`);
    } catch (e) {
      setStatus(`Not saved: ${e.message}`);
    }
  };

  const reset = () => { setJson(clone(EDITABLE[sceneId].json)); setDirty(false); setStatus("Changes discarded"); };
  const copy = () => navigator.clipboard.writeText(JSON.stringify(json, null, 2)).then(() => setStatus("JSON copied"));

  return (
    <section>
      <h2>Box editor <span className="note">(dev only)</span></h2>
      <p className="lede">
        Pick an object on the right, then drag a box around it on the painting. Click a box to select it. Save writes
        the JSON file in the images folder.
      </p>
      <div className="row">
        <label htmlFor="scene" style={{ margin: 0 }}>Painting</label>
        <select id="scene" value={sceneId} onChange={(e) => open(e.target.value)}>
          {IDS.map((id) => <option key={id} value={id}>{id}</option>)}
        </select>
        <button type="button" onClick={save} disabled={!dirty}>Save</button>
        <button type="button" className="ghost" onClick={reset} disabled={!dirty}>Discard changes</button>
        <button type="button" className="ghost" onClick={copy}>Copy JSON</button>
        <a href="./">Back to game</a>
        <span className="note" aria-live="polite">{dirty ? "Unsaved changes. " : ""}{status}</span>
      </div>

      <div className="editor">
        <div>
          <div className="row zoom" role="group" aria-label="Zoom">
            <span className="note">Zoom</span>
            {[1, 2, 3, 4].map((z) => (
              <button key={z} type="button" className={z === zoom ? "" : "ghost"} aria-pressed={z === zoom} onClick={() => setZoom(z)}>{z}×</button>
            ))}
          </div>
          <div className="viewport">
            <div ref={stage} className="stage pickable" style={{ width: `${zoom * 100}%`, touchAction: "none" }}
              onPointerDown={down} onPointerMove={move} onPointerUp={up}>
              <img src={EDITABLE[sceneId].src} alt={`Painting ${sceneId}`} draggable={false} />
              {objects.map((o, i) => {
                const r = toRect(o.box_2d);
                if (!r || o.found === false) return null;
                return (
                  <div key={`${o.id}-${i}`} className={`ebox${i === sel ? " sel" : ""}${o.id === json.intendedObjectId ? " intended" : ""}`} style={rectStyle(r)}>
                    <span>{o.id}</span>
                  </div>
                );
              })}
              {drag && <div className="ebox drawing" style={rectStyle(norm(drag))} />}
            </div>
          </div>
        </div>

        <div className="card objlist">
          <p className="stat" style={{ margin: "0 0 8px" }}>
            Intended: <b>{json.intendedFeeling}</b> / <b>{json.intendedObjectId}</b>
          </p>
          <ul>
            {objects.map((o, i) => {
              const r = toRect(o.box_2d);
              return (
                <li key={`${o.id}-${i}`}>
                  <button type="button" className={i === sel ? "" : "ghost"} onClick={() => setSel(i)}>
                    <b>{o.id}</b> {o.label && o.label !== o.id && <span>{o.label}</span>}
                    <span className="note"> {o.feeling ?? "no feeling"}{!r || o.found === false ? " · no box" : ""}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          {current?.location && <p className="note" style={{ margin: "10px 0 0" }}>Model said: “{current.location}”</p>}
        </div>
      </div>
    </section>
  );
}
